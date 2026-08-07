/**
 * Centralized Planner Navigation & Payload Helper
 * Ensures all "Plan" buttons (Destination Card, Destination Details, Hero Search)
 * use the exact same request format, state clearance, and navigation logic.
 */

export const planDestination = (destinationData, navigate) => {
    if (!destinationData || !navigate) return;

    const destName = typeof destinationData === "string" 
        ? destinationData 
        : destinationData.name || destinationData.destinationName || destinationData.destination || "Destination";

    const payload = {
        autoSubmit: true,
        destinationId: destinationData.destinationId || destinationData.id || destinationData._id || `dest_${Date.now()}`,
        destination: destName,
        name: destName,
        city: destinationData.city || destName,
        country: destinationData.country || "India",
        state: destinationData.state || "",
        category: destinationData.category || destinationData.type || "sightseeing",
        duration: destinationData.duration || destinationData.days || 5,
        days: destinationData.duration || destinationData.days || 5,
        travelers: destinationData.travelers || "2 Adults",
        budget: destinationData.budget || (destinationData.cost === "luxury" ? "Luxury" : destinationData.cost === "economy" ? "Low" : "Medium"),
        startLocation: destinationData.startLocation || destinationData.sourceLocation || "Ahmedabad",
        sourceLocation: destinationData.startLocation || destinationData.sourceLocation || "Ahmedabad",
        image: destinationData.image || destinationData.imageUrl || "",
        coordinates: destinationData.coordinates || {
            lat: destinationData.lat || destinationData.latitude || 20.5937,
            lng: destinationData.lng || destinationData.longitude || 78.9629
        },
        estimatedBudget: destinationData.estimatedBudget || "₹15,000",
        bestSeason: destinationData.bestSeason || "October to March",
        description: destinationData.description || `Explore ${destName} with customized AI travel itinerary.`,
        timestamp: Date.now()
    };

    console.log("Selected Destination", destinationData);
    console.log("Planner Payload", payload);

    // Clear old planner session storage
    sessionStorage.removeItem("plannerData");
    sessionStorage.removeItem("generatedTrip");
    sessionStorage.removeItem("selectedDestination");
    sessionStorage.removeItem("tripData");
    localStorage.removeItem("plannerSession");

    // Save planner state
    sessionStorage.setItem("plannerData", JSON.stringify(payload));
    sessionStorage.setItem("selectedDestination", JSON.stringify(payload));
    localStorage.setItem("pendingTripState", JSON.stringify(payload));

    console.log("Session Storage plannerData", sessionStorage.getItem("plannerData"));

    // Navigate to /planner with state payload
    navigate("/planner", { state: payload });
};
