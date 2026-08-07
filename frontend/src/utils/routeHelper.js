/**
 * Sanitizes polyline coordinates for Leaflet and checks array structures to prevent null dereferencing errors
 */
export const sanitizeCoordinates = (coordsArray) => {
    if (!coordsArray || !Array.isArray(coordsArray)) return [];
    return coordsArray.filter(point => {
        if (!point || !Array.isArray(point) || point.length < 2) return false;
        const [lat, lng] = point;
        return typeof lat === "number" && !isNaN(lat) && typeof lng === "number" && !isNaN(lng);
    });
};

export const isValidCoordinatePair = (lat, lng) => {
    const numLat = parseFloat(lat);
    const numLng = parseFloat(lng);
    return !isNaN(numLat) && !isNaN(numLng) && numLat >= -90 && numLat <= 90 && numLng >= -180 && numLng <= 180;
};
