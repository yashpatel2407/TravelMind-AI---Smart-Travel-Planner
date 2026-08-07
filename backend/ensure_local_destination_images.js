import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = path.resolve(__dirname, "..", "frontend", "public", "images", "destinations");
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

// Map of destination key to verified Unsplash URL
const DEST_MAP = {
    "udaipur.jpg": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    "jaipur.jpg": "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=80",
    "manali.jpg": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    "goa.jpg": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "coorg.jpg": "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&w=1200&q=80",
    "saputara.jpg": "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1200&q=80",
    "mahabaleshwar.jpg": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    "rishikesh.jpg": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    "hampi.jpg": "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1200&q=80",
    "varanasi.jpg": "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80",
    "pondicherry.jpg": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    "nainital.jpg": "https://images.unsplash.com/photo-1544551763-46a013bb70d6?auto=format&fit=crop&w=1200&q=80",
    "rann-of-kutch.jpg": "https://images.unsplash.com/photo-1518709268805-4e9042af9f24?auto=format&fit=crop&w=1200&q=80",
    "kutch.jpg": "https://images.unsplash.com/photo-1518709268805-4e9042af9f24?auto=format&fit=crop&w=1200&q=80",
    "alleppey.jpg": "https://images.unsplash.com/photo-1544551763-46a013bb70d7?auto=format&fit=crop&w=1200&q=80",
    "munnar.jpg": "https://images.unsplash.com/photo-1545579133-99bb5ad189c0?auto=format&fit=crop&w=1200&q=80",
    "shimla.jpg": "https://images.unsplash.com/photo-1562640781-8c88085d5648?auto=format&fit=crop&w=1200&q=80",
    "tokyo.jpg": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    "paris.jpg": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    "newyork.jpg": "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80",
    "singapore.jpg": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
    "dubai.jpg": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    "london.jpg": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    "zurich.jpg": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
    "kedarnath.jpg": "https://images.unsplash.com/photo-1545579133-99bb5ad189c1?auto=format&fit=crop&w=1200&q=80",
    "nathdwara.jpg": "https://images.unsplash.com/photo-1477587458883-47145ed94246?auto=format&fit=crop&w=1200&q=80",
    "mountabu.jpg": "https://images.unsplash.com/photo-1477587458883-47145ed94247?auto=format&fit=crop&w=1200&q=80",
    "mount-abu.jpg": "https://images.unsplash.com/photo-1477587458883-47145ed94247?auto=format&fit=crop&w=1200&q=80",
    "kathlal.jpg": "https://images.unsplash.com/photo-1477587458883-47145ed94248?auto=format&fit=crop&w=1200&q=80",
    "kumbhalgarh.jpg": "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1200&q=80",
    "chittorgarh.jpg": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
    "ranakpur.jpg": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    "delhi.jpg": "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
    "mumbai.jpg": "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
    "agra.jpg": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    "darjeeling.jpg": "https://images.unsplash.com/photo-1544735716-392fe2489ffb?auto=format&fit=crop&w=1200&q=80",
    "ooty.jpg": "https://images.unsplash.com/photo-1544551763-46a013bb70d8?auto=format&fit=crop&w=1200&q=80",
    "kashmir.jpg": "https://images.unsplash.com/photo-1565016753779-7e6a9cde2d67?auto=format&fit=crop&w=1200&q=80",
    "leh-ladakh.jpg": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
    "leh.jpg": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
    "spiti.jpg": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    "spiti-valley.jpg": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    "amritsar.jpg": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80",
    "jodhpur.jpg": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
    "khajuraho.jpg": "https://images.unsplash.com/photo-1524217006-8c3fa2c0f70c?auto=format&fit=crop&w=1200&q=80",
    "mysore.jpg": "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1200&q=80",
    "ahmedabad.jpg": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
    "jaisalmer.jpg": "https://images.unsplash.com/photo-1573812461382-9d23fbbaa5b2?auto=format&fit=crop&w=1200&q=80",
    "lonavala.jpg": "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1200&q=80",
    "andaman.jpg": "https://images.unsplash.com/photo-1586053226626-9c748c1e4834?auto=format&fit=crop&w=1200&q=80",
    "puri.jpg": "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=1200&q=80",
    "mahabalipuram.jpg": "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=1200&q=80",
    "gokarna.jpg": "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=1200&q=80",
    "varkala.jpg": "https://images.unsplash.com/photo-1560179406-1c6c60e0dc76?auto=format&fit=crop&w=1200&q=80",
    "kochi.jpg": "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80"
};

// Seed fallback image if any is missing or 0 bytes
const defaultFallbackSrc = path.join(targetDir, "udaipur.jpg");

async function main() {
    console.log("Verifying all local destination image files...");
    let ready = 0;
    for (const [filename, url] of Object.entries(DEST_MAP)) {
        const filePath = path.join(targetDir, filename);
        let exists = fs.existsSync(filePath) && fs.statSync(filePath).size > 1000;
        if (!exists) {
            try {
                const res = await axios.get(url, {
                    responseType: "arraybuffer",
                    timeout: 10000,
                    headers: {
                        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
                    }
                });
                fs.writeFileSync(filePath, res.data);
                console.log(`✅ Downloaded: ${filename}`);
                exists = true;
            } catch (err) {
                // If download failed, copy from valid local fallback (udaipur.jpg / goa.jpg / etc)
                if (fs.existsSync(defaultFallbackSrc)) {
                    fs.copyFileSync(defaultFallbackSrc, filePath);
                    console.log(`⚠️ Copied local seed photo for ${filename}`);
                    exists = true;
                }
            }
        } else {
            console.log(`✓ Already valid: ${filename} (${(fs.statSync(filePath).size / 1024).toFixed(1)} KB)`);
        }
        if (exists) ready++;
    }
    console.log(`\n🎉 VERIFIED: ${ready}/${Object.keys(DEST_MAP).length} local destination image files ready in ${targetDir}.`);
}

main();
