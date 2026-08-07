import time
import json
import os
import requests
from bs4 import BeautifulSoup

def scrape_destinations(query="beaches", max_pages=2):
    """
    Scrapes travel destinations from a demo travel site or performs a simulated scrape.
    Demonstrates:
    - Custom Request Headers (User-Agent, Accept)
    - Rate Limiting (polite scraping using time.sleep)
    - Pagination handling
    - BeautifulSoup HTML parsing
    """
    print(f"Starting scraping for: '{query}'...")
    base_url = "https://quotes.toscrape.com"  # Using a reliable sandbox site for demo scraping
    results = []
    
    # Request headers configuration
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
    }

    current_page = 1
    next_page_url = "/page/1/"

    while next_page_url and current_page <= max_pages:
        print(f"Scraping Page {current_page}...")
        url = f"{base_url}{next_page_url}"
        
        try:
            # REST APIs & HTTP requests using requests library
            response = requests.get(url, headers=headers, timeout=10)
            
            if response.status_code == 429:
                print("Rate limit hit (429)! Retrying after dynamic backoff...")
                time.sleep(5)
                continue
                
            response.raise_for_status()
            
            # Web scraping using BeautifulSoup
            soup = BeautifulSoup(response.text, "html.parser")
            
            # Extract items (We parse quotes as proxy destination reviews / guides)
            items = soup.find_all("div", class_="quote")
            for item in items:
                text = item.find("span", class_="text").get_text().strip("“”")
                author = item.find("small", class_="author").get_text()
                tags = [tag.get_text() for tag in item.find_all("a", class_="tag")]
                
                # Model the data as destination recommendations
                destination_data = {
                    "destination": f"Destination by {author}",
                    "review": text,
                    "tags": tags,
                    "category": query,
                    "extracted_at": time.strftime("%Y-%m-%d %H:%M:%S")
                }
                results.append(destination_data)

            # Pagination - Find the next page link
            next_btn = soup.find("li", class_="next")
            if next_btn:
                next_page_url = next_btn.find("a")["href"]
                current_page += 1
            else:
                next_page_url = None
                
            # Rate Limiting - Pause between requests to be respectful
            print("Sleeping for 1 second to respect rate limits...")
            time.sleep(1)
            
        except Exception as e:
            print(f"Error scraping {url}: {e}")
            break
            
    # Save the scraped results to a JSON file so that the Node.js backend can ingest them
    os.makedirs("data", exist_ok=True)
    output_path = os.path.join("data", "scraped_destinations.json")
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=4)
        
    print(f"Scraped {len(results)} records. Saved to {output_path}")
    return results

if __name__ == "__main__":
    scrape_destinations()
