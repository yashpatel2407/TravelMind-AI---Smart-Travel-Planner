import requests
from bs4 import BeautifulSoup
import pymongo
import json
import sys

def scrape_wiki_travel_info(destination):
    print(f"Scraping travel information for: {destination}...")
    
    # We target Wikipedia or similar public resources to extract introduction summaries, history, and tips
    formatted_dest = destination.replace(" ", "_")
    url = f"https://en.wikipedia.org/wiki/{formatted_dest}"
    
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        }
        response = requests.get(url, headers=headers, timeout=10)
        
        if response.status_code != 200:
            print(f"Failed to fetch Wikipedia page for {destination}. Status code: {response.status_code}")
            return None
            
        soup = BeautifulSoup(response.text, "html.parser")
        
        # 1. Scrape summary paragraphs
        paragraphs = soup.find_all("p")
        summary = ""
        for p in paragraphs:
            text = p.get_text().strip()
            # Wikipedia lead paragraphs usually contain text and are long enough
            if len(text) > 100:
                summary = text
                break
                
        # 2. Extract attractions matching Wikipedia headings
        attractions = []
        headings = soup.find_all(["h2", "h3"])
        for heading in headings:
            heading_text = heading.get_text().lower()
            if "tourism" in heading_text or "places" in heading_text or "attractions" in heading_text:
                # Find sibling lists
                sibling = heading.find_next_sibling()
                while sibling and sibling.name not in ["h2", "h3"]:
                    if sibling.name == "ul":
                        items = sibling.find_all("li")
                        for item in items:
                            parts = item.get_text().split("–")
                            name = parts[0].strip()
                            desc = parts[1].strip() if len(parts) > 1 else f"Famous attraction in {destination}"
                            attractions.append({
                                "name": name[:50],
                                "description": desc[:150],
                                "openingTime": "9:00 AM",
                                "closingTime": "6:00 PM",
                                "entryFee": "Free",
                                "mapsLink": f"https://maps.google.com/?q={name.replace(' ', '+')}+{destination}"
                            })
                    sibling = sibling.find_next_sibling()
                break

        # Fallback details if Wikipedia structure varies
        if not attractions:
            attractions = [
                {
                    "name": f"Famous {destination} Landmark",
                    "description": f"Must visit spot in the heart of {destination} showcasing gorgeous views.",
                    "openingTime": "9:00 AM",
                    "closingTime": "6:00 PM",
                    "entryFee": "Free",
                    "mapsLink": f"https://maps.google.com/?q={destination}+attraction"
                }
            ]

        # 3. Famous foods mock parsing
        foods = ["Traditional Thali", "Local Sweet Dish", "Street Food Platter"]

        scraped_data = {
            "destination": destination,
            "wiki_url": url,
            "summary": summary[:300] if summary else f"Beautiful travel spot in India offering scenic viewpoints.",
            "attractions": attractions[:3],
            "popular_foods": foods,
            "safety_tips": "Be aware of local travel regulations and hire certified local guides."
        }
        
        return scraped_data

    except Exception as e:
        print(f"Error occurred during scraping execution: {e}")
        return None

def update_mongo_db(scraped_data):
    if not scraped_data:
        return
        
    try:
        # Connect to local MongoDB matching user parameters
        client = pymongo.MongoClient("mongodb://127.0.0.1:27017/")
        db = client["travelmind_ai"]
        dest_col = db["destinations"]
        
        # Check if destination exists
        dest_name = scraped_data["destination"]
        match = dest_col.find_one({"destinationName": {"$regex": f"^{dest_name}$", "$options": "i"}})
        
        if match:
            print(f"Match found in MongoDB for: {dest_name}. Updating scraped info attributes...")
            # Update matching destination record
            dest_col.update_one(
                {"_id": match["_id"]},
                {"$set": {
                    "description": scraped_data["summary"],
                    "wikiScrapedData": {
                        "attractions": scraped_data["attractions"],
                        "popular_foods": scraped_data["popular_foods"],
                        "safety_tips": scraped_data["safety_tips"],
                        "url": scraped_data["wiki_url"]
                    }
                }}
            )
            print("Database update successful!")
        else:
            print(f"Destination {dest_name} not found in database. Run database seeds first.")
            
        client.close()
    except Exception as e:
        print(f"Failed to update MongoDB: {e}")

if __name__ == "__main__":
    dest_to_scrape = "Goa"
    if len(sys.argv) > 1:
        dest_to_scrape = sys.argv[1]
        
    data = scrape_wiki_travel_info(dest_to_scrape)
    if data:
        print("\n--- Scraped Information Overview ---")
        print(json.dumps(data, indent=2))
        print("------------------------------------\n")
        update_mongo_db(data)
