const path = require("path");
const fs = require("fs");

const getDestinationImageUrl = (name) => {
  const clean = (name || "").toLowerCase().trim();
  if (clean.includes("udaipur")) return "/images/destinations/udaipur.jpg";
  if (clean.includes("manali")) return "/images/destinations/manali.jpg";
  if (clean.includes("coorg")) return "/images/destinations/coorg.jpg";
  if (clean.includes("goa")) return "/images/destinations/goa.jpg";
  if (clean.includes("leh") || clean.includes("ladakh")) return "/images/destinations/leh-ladakh.jpg";
  if (clean.includes("kashmir") || clean.includes("srinagar")) return "/images/destinations/kashmir.jpg";
  if (clean.includes("jaipur")) return "/images/destinations/jaipur.jpg";
  if (clean.includes("munnar")) return "/images/destinations/munnar.jpg";
  if (clean.includes("saputara")) return "/images/destinations/saputara.jpg";
  if (clean.includes("kutch") || clean.includes("rann")) return "/images/destinations/rann-of-kutch.jpg";
  if (clean.includes("ahmedabad")) return "/images/destinations/ahmedabad.jpg";
  return "/images/destinations/fallback-destination.jpg";
};

const dataPath = path.resolve("backend", "data", "destinationsData.json");
if (fs.existsSync(dataPath)) {
  const items = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  let updated = false;
  items.forEach(item => {
    const imgUrl = getDestinationImageUrl(item.destinationName);
    if (item.image !== imgUrl || item.imageUrl !== imgUrl) {
      item.image = imgUrl;
      item.imageUrl = imgUrl;
      updated = true;
    }
  });
  if (updated) {
    fs.writeFileSync(dataPath, JSON.stringify(items, null, 2), "utf-8");
    console.log("Updated destinationsData.json with imageUrl and image fields.");
  } else {
    console.log("destinationsData.json already up to date.");
  }
}
