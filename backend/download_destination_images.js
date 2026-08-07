import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MISSING_IMAGES = [
    { name: "pondicherry.jpg", url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74221?auto=format&fit=crop&w=1920&q=90" },
    { name: "nainital.jpg", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d6?auto=format&fit=crop&w=1920&q=90" },
    { name: "kedarnath.jpg", url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a24?auto=format&fit=crop&w=1920&q=90" },
    { name: "nathdwara.jpg", url: "https://images.unsplash.com/photo-1609137144813-7d9921338f28?auto=format&fit=crop&w=1920&q=90" },
    { name: "mountabu.jpg", url: "https://images.unsplash.com/photo-1477587458883-47145ed94247?auto=format&fit=crop&w=1920&q=90" },
    { name: "mount-abu.jpg", url: "https://images.unsplash.com/photo-1477587458883-47145ed94247?auto=format&fit=crop&w=1920&q=90" },
    { name: "kathlal.jpg", url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09e?auto=format&fit=crop&w=1920&q=90" },
    { name: "darjeeling.jpg", url: "https://images.unsplash.com/photo-1544735716-392fe2489ffb?auto=format&fit=crop&w=1920&q=90" },
    { name: "ooty.jpg", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d8?auto=format&fit=crop&w=1920&q=90" },
    { name: "khajuraho.jpg", url: "https://images.unsplash.com/photo-1524217006-8c3fa2c0f70c?auto=format&fit=crop&w=1920&q=90" },
    { name: "jaisalmer.jpg", url: "https://images.unsplash.com/photo-1573812461382-9d23fbbaa5b2?auto=format&fit=crop&w=1920&q=90" },
    { name: "mahabalipuram.jpg", url: "https://images.unsplash.com/photo-1623690929440-c6726b488e84?auto=format&fit=crop&w=1920&q=90" },
    { name: "shimla.jpg", url: "https://images.unsplash.com/photo-1562640781-8c88085d5648?auto=format&fit=crop&w=1920&q=90" }
];

const targetDir = path.resolve(__dirname, "..", "frontend", "public", "images", "destinations");

async function run() {
    console.log(`Downloading ${MISSING_IMAGES.length} remaining photos...`);
    let success = 0;
    for (const item of MISSING_IMAGES) {
        const destPath = path.join(targetDir, item.name);
        try {
            const res = await axios.get(item.url, {
                responseType: "arraybuffer",
                timeout: 15000,
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                }
            });
            fs.writeFileSync(destPath, res.data);
            const stats = fs.statSync(destPath);
            console.log(`✅ Saved: ${item.name} (${(stats.size / 1024).toFixed(1)} KB)`);
            success++;
        } catch (err) {
            console.error(`❌ Failed: ${item.name} (${err.message})`);
        }
    }
    console.log(`\n🎉 COMPLETED: ${success}/${MISSING_IMAGES.length} remaining destination photos saved.`);
}

run();
