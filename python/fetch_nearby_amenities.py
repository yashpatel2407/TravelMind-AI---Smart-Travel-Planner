import sys
import json
import math
import requests
from bs4 import BeautifulSoup

# User Agent header for public requests
HEADERS = {
    "User-Agent": "TravelMindAI/1.0 (Student Project; travelmindai2407@gmail.com)"
}

def get_coordinates_and_summary(destination):
    """
    Fetch lat, lon and summary from Wikipedia & Nominatim APIs
    """
    coords = None
    summary = f"Popular travel destination: {destination}."

    # 1. Try Nominatim Geocoding API
    try:
        nom_url = f"https://nominatim.openstreetmap.org/search?q={requests.utils.quote(destination)}&format=json&limit=1"
        res = requests.get(nom_url, headers=HEADERS, timeout=6)
        if res.status_code == 200 and res.json():
            data = res.json()[0]
            coords = [float(data["lat"]), float(data["lon"])]
    except Exception as e:
        sys.stderr.write(f"Nominatim error: {e}\n")

    # 2. Try Wikipedia REST API for summary & coordinates fallback
    try:
        wiki_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{requests.utils.quote(destination)}"
        res = requests.get(wiki_url, headers=HEADERS, timeout=6)
        if res.status_code == 200:
            wdata = res.json()
            if "extract" in wdata and wdata["extract"]:
                summary = wdata["extract"]
            if not coords and "coordinates" in wdata:
                coords = [wdata["coordinates"]["lat"], wdata["coordinates"]["lon"]]
    except Exception as e:
        sys.stderr.write(f"Wikipedia summary error: {e}\n")

    # BeautifulSoup fallback for Wikipedia summary if REST fails
    if summary.startswith("Popular travel destination:"):
        try:
            url = f"https://en.wikipedia.org/wiki/{requests.utils.quote(destination)}"
            res = requests.get(url, headers=HEADERS, timeout=6)
            if res.status_code == 200:
                soup = BeautifulSoup(res.text, "html.parser")
                paragraphs = soup.find_all("p")
                for p in paragraphs:
                    text = p.get_text().strip()
                    if len(text) > 100:
                        summary = text
                        break
        except Exception as e:
            sys.stderr.write(f"BS4 Wikipedia fallback error: {e}\n")

    if not coords:
        # Default coords if geocoding fails completely
        coords = [24.5854, 73.7125] # Udaipur fallback coords

    return coords, summary

def calculate_distance(lat1, lon1, lat2, lon2):
    """
    Calculate Haversine distance in kilometers
    """
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(R * c, 2)

def fetch_overpass_amenities(lat, lon, destination):
    """
    Query OpenStreetMap Overpass API for real nearby nodes
    """
    query = f"""
    [out:json][timeout:25];
    (
      node(around:10000, {lat}, {lon})["tourism"];
      node(around:10000, {lat}, {lon})["amenity"];
      node(around:10000, {lat}, {lon})["railway"="station"];
      node(around:10000, {lat}, {lon})["aeroway"~"aerodrome|terminal"];
      node(around:10000, {lat}, {lon})["shop"="mall"];
    );
    out body 120;
    """

    categories = {
        "nearbyHotels": [],
        "nearbyRestaurants": [],
        "nearbyCafes": [],
        "nearbyTouristPlaces": [],
        "nearbyHospitals": [],
        "nearbyPetrolPumps": [],
        "nearbyBusStation": [],
        "nearbyRailwayStation": [],
        "nearbyAirport": [],
        "nearbyShoppingMall": []
    }

    try:
        overpass_url = "https://overpass-api.de/api/interpreter"
        res = requests.post(overpass_url, data={"data": query}, headers=HEADERS, timeout=12)
        
        if res.status_code == 200:
            elements = res.json().get("elements", [])
            for elem in elements:
                tags = elem.get("tags", {})
                name = tags.get("name") or tags.get("name:en") or tags.get("brand")
                if not name:
                    continue

                n_lat = elem.get("lat")
                n_lon = elem.get("lon")
                dist = calculate_distance(lat, lon, n_lat, n_lon) if n_lat and n_lon else 1.0

                # Formulate address string
                addr_street = tags.get("addr:street", "")
                addr_suburb = tags.get("addr:suburb", "")
                addr_city = tags.get("addr:city", destination)
                address = f"{addr_street} {addr_suburb}, {addr_city}".strip(", ")
                if not address or address == ",":
                    address = f"{name}, {destination}"

                hours = tags.get("opening_hours", "24 Hours" if tags.get("amenity") in ["hospital", "fuel"] else "9:00 AM - 9:00 PM")
                
                # Image selection base
                tourism = tags.get("tourism", "")
                amenity = tags.get("amenity", "")
                railway = tags.get("railway", "")
                aeroway = tags.get("aeroway", "")
                shop = tags.get("shop", "")

                rating = round(4.0 + (hash(name) % 10) * 0.1, 1)

                item = {
                    "name": name,
                    "rating": rating,
                    "cost": "Varies",
                    "hours": hours,
                    "address": address,
                    "distance": f"{dist} km",
                    "coords": [n_lat, n_lon] if n_lat and n_lon else [lat, lon],
                    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
                }

                # Categorization
                if tourism in ["hotel", "hostel", "resort", "guest_house", "motel"]:
                    item["cost"] = f"₹{(2000 + (hash(name) % 50) * 100):,}/night"
                    item["image"] = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyHotels"]) < 10:
                        categories["nearbyHotels"].append(item)

                elif amenity == "restaurant":
                    item["cost"] = f"₹{(400 + (hash(name) % 15) * 50):,} for two"
                    item["image"] = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyRestaurants"]) < 10:
                        categories["nearbyRestaurants"].append(item)

                elif amenity == "cafe":
                    item["cost"] = f"₹{(250 + (hash(name) % 8) * 50):,} for two"
                    item["image"] = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyCafes"]) < 10:
                        categories["nearbyCafes"].append(item)

                elif tourism in ["attraction", "museum", "viewpoint", "theme_park", "artwork"] or tags.get("historic"):
                    item["cost"] = "Free" if (hash(name) % 2 == 0) else f"₹{(50 + (hash(name) % 10) * 50)}"
                    item["image"] = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyTouristPlaces"]) < 10:
                        categories["nearbyTouristPlaces"].append(item)

                elif amenity in ["hospital", "clinic", "doctors"]:
                    item["cost"] = "Emergency / OPD"
                    item["image"] = "https://images.unsplash.com/photo-1586773860418-d3b3de97e663?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyHospitals"]) < 10:
                        categories["nearbyHospitals"].append(item)

                elif amenity == "fuel":
                    item["cost"] = "Market Fuel Rate"
                    item["image"] = "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyPetrolPumps"]) < 10:
                        categories["nearbyPetrolPumps"].append(item)

                elif amenity == "bus_station":
                    item["cost"] = "Local Bus Fares"
                    item["image"] = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyBusStation"]) < 10:
                        categories["nearbyBusStation"].append(item)

                elif railway == "station":
                    item["cost"] = "IRCTC Ticket Rates"
                    item["image"] = "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyRailwayStation"]) < 10:
                        categories["nearbyRailwayStation"].append(item)

                elif aeroway in ["aerodrome", "terminal"]:
                    item["cost"] = "Flight Fares"
                    item["image"] = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyAirport"]) < 10:
                        categories["nearbyAirport"].append(item)

                elif shop in ["mall", "supermarket"]:
                    item["cost"] = "Free Entry"
                    item["image"] = "https://images.unsplash.com/photo-1567401893930-79094df83c44?auto=format&fit=crop&w=400&q=80"
                    if len(categories["nearbyShoppingMall"]) < 10:
                        categories["nearbyShoppingMall"].append(item)

    except Exception as e:
        sys.stderr.write(f"Overpass API error: {e}\n")

    return categories

def main():
    if len(sys.argv) < 2:
        sys.stderr.write("Usage: python fetch_nearby_amenities.py <destination_name> [current_location]\n")
        sys.exit(1)

    destination = sys.argv[1]
    current_location = sys.argv[2] if len(sys.argv) > 2 else "Ahmedabad"

    coords, summary = get_coordinates_and_summary(destination)
    categories = fetch_overpass_amenities(coords[0], coords[1], destination)

    result = {
        "destinationName": destination.title(),
        "currentLocation": current_location.title(),
        "summary": summary,
        "coords": coords,
        "nearbyHotels": categories["nearbyHotels"],
        "nearbyRestaurants": categories["nearbyRestaurants"],
        "nearbyCafes": categories["nearbyCafes"],
        "nearbyTouristPlaces": categories["nearbyTouristPlaces"],
        "nearbyHospitals": categories["nearbyHospitals"],
        "nearbyPetrolPumps": categories["nearbyPetrolPumps"],
        "nearbyBusStation": categories["nearbyBusStation"],
        "nearbyRailwayStation": categories["nearbyRailwayStation"],
        "nearbyAirport": categories["nearbyAirport"],
        "nearbyShoppingMall": categories["nearbyShoppingMall"]
    }

    print(json.dumps(result))

if __name__ == "__main__":
    main()
