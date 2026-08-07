import { DESTINATION_IMAGE_DATABASE, auditUniqueness } from "./services/destinationImageService.js";
import { DESTINATION_GALLERIES } from "../frontend/src/services/destinationGalleryService.js";

console.log("================================================================================");
console.log("AUDITING IMAGE URL UNIQUENESS ACROSS BACKEND AND FRONTEND DATASETS");
console.log("================================================================================");

const backendPassed = auditUniqueness();

// Check Frontend Dataset
const frontendUrlMap = new Map();
let frontendDuplicates = 0;

for (const [city, photos] of Object.entries(DESTINATION_GALLERIES)) {
    photos.forEach((p, idx) => {
        if (frontendUrlMap.has(p.url)) {
            console.error(`❌ FRONTEND DUPLICATE DETECTED: ${p.url} used in "${frontendUrlMap.get(p.url)}" AND "${city}" [Photo #${idx + 1}]`);
            frontendDuplicates++;
        } else {
            frontendUrlMap.set(p.url, city);
        }
    });
}

if (frontendDuplicates === 0) {
    console.log(`✅ FRONTEND PASSED: ${frontendUrlMap.size} unique image URLs across ${Object.keys(DESTINATION_GALLERIES).length} destinations.`);
} else {
    console.error(`❌ FRONTEND FAILED: ${frontendDuplicates} duplicate URLs found.`);
}

if (backendPassed && frontendDuplicates === 0) {
    console.log("================================================================================");
    console.log("🎉 AUDIT PASSED: ZERO DUPLICATE IMAGES IN THE SYSTEM!");
    console.log("================================================================================");
    process.exit(0);
} else {
    process.exit(1);
}
