import axios from "axios";

/**
 * Calculate driving and walking routes, distances, and travel times between attractions via OSRM API
 */
export const calculateOSRMRoutesLive = async (srcCoords, dstCoords, mode = "driving") => {
    if (!srcCoords || !dstCoords || srcCoords.length < 2 || dstCoords.length < 2) {
        return null;
    }

    const [srcLat, srcLng] = srcCoords;
    const [dstLat, dstLng] = dstCoords;

    const profile = mode === "walking" ? "foot" : "driving";
    const url = `https://router.project-osrm.org/route/v1/${profile}/${srcLng},${srcLat};${dstLng},${dstLat}?overview=full&geometries=geojson`;

    try {
        const res = await axios.get(url, { timeout: 6000 });
        if (res.data && res.data.routes && res.data.routes.length > 0) {
            const r = res.data.routes[0];
            const distKm = (r.distance / 1000).toFixed(1);
            const durMin = Math.round(r.duration / 60);
            const hours = Math.floor(durMin / 60);
            const mins = durMin % 60;
            const durationStr = hours > 0 ? `${hours} hr${hours > 1 ? "s" : ""} ${mins} min` : `${mins} min`;
            const coords = r.geometry.coordinates.map(([lng, lat]) => [lat, lng]);

            return {
                distKm,
                durationStr,
                coords,
                profile
            };
        }
    } catch (err) {
        console.warn("[OSRM Live Service] Notice:", err.message);
    }

    return null;
};
