/**
 * Crowd Level Calculator using rule-based seasonal analytics
 */
export const calculateCrowdLevel = (destinationName = "Goa", month = "") => {
    const clean = (destinationName || "Goa").toLowerCase().trim();
    
    // Default current month if not provided
    const monthsList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = month || monthsList[new Date().getMonth()];

    let level = "Medium"; // Low, Medium, High, Very High
    let color = "🟡";
    let bestMonths = "October - March";
    let avoidSeason = "Monsoon (July - August)";
    let peakSeason = "November - February";
    let crowdPercentage = 65;

    if (clean.includes("goa")) {
        bestMonths = "November - February";
        avoidSeason = "Monsoon (June - August)";
        peakSeason = "December - January (New Year & Sunburn Festival)";
        if (["Nov", "Dec", "Jan", "Feb"].includes(currentMonth)) {
            level = "Very High"; color = "🔴"; crowdPercentage = 95;
        } else if (["Jun", "Jul", "Aug"].includes(currentMonth)) {
            level = "Low"; color = "🟢"; crowdPercentage = 25;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 60;
        }
    } else if (clean.includes("jaipur") || clean.includes("udaipur") || clean.includes("jodhpur") || clean.includes("mount abu")) {
        bestMonths = "October - March";
        avoidSeason = "Peak Summer (May - June)";
        peakSeason = "November - February (Diwali & Winter Festivals)";
        if (["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].includes(currentMonth)) {
            level = "High"; color = "🟠"; crowdPercentage = 82;
        } else if (["May", "Jun"].includes(currentMonth)) {
            level = "Medium"; color = "🟡"; crowdPercentage = 42;
        } else {
            level = "Low"; color = "🟢"; crowdPercentage = 30;
        }
    } else if (clean.includes("manali") || clean.includes("shimla")) {
        bestMonths = "May - June & December - January";
        avoidSeason = "Heavy Monsoon (July - August)";
        peakSeason = "Summer Vacations (May - June) & Snow Season (Dec - Jan)";
        if (["May", "Jun"].includes(currentMonth)) {
            level = "Very High"; color = "🔴"; crowdPercentage = 92;
        } else if (["Dec", "Jan", "Feb"].includes(currentMonth)) {
            level = "High"; color = "🟠"; crowdPercentage = 84;
        } else if (["Jul", "Aug"].includes(currentMonth)) {
            level = "Low"; color = "🟢"; crowdPercentage = 20;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 50;
        }
    } else if (clean.includes("leh") || clean.includes("ladakh")) {
        bestMonths = "June - September";
        avoidSeason = "Freezing Winter (November - March)";
        peakSeason = "July - August (Ladakh Cultural Festival)";
        if (["Jun", "Jul", "Aug", "Sep"].includes(currentMonth)) {
            level = "High"; color = "🟠"; crowdPercentage = 85;
        } else if (["Nov", "Dec", "Jan", "Feb", "Mar"].includes(currentMonth)) {
            level = "Very Low (Closed)"; color = "🟢"; crowdPercentage = 10;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 45;
        }
    } else if (clean.includes("kashmir") || clean.includes("srinagar") || clean.includes("gulmarg")) {
        bestMonths = "April - October & December - February (Snow)";
        avoidSeason = "Late Monsoon (August)";
        peakSeason = "Tulip Festival (April) & Snow Skiing (Jan - Feb)";
        if (["Apr", "May", "Dec", "Jan"].includes(currentMonth)) {
            level = "High"; color = "🟠"; crowdPercentage = 80;
        } else if (["Jul", "Aug"].includes(currentMonth)) {
            level = "Low"; color = "🟢"; crowdPercentage = 30;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 60;
        }
    } else if (clean.includes("coorg") || clean.includes("munnar")) {
        bestMonths = "September - March";
        avoidSeason = "Heavy Torrential Rains (July - August)";
        peakSeason = "October - January (Post-Monsoon Greenery)";
        if (["Oct", "Nov", "Dec", "Jan"].includes(currentMonth)) {
            level = "High"; color = "🟠"; crowdPercentage = 78;
        } else if (["Jul", "Aug"].includes(currentMonth)) {
            level = "Low"; color = "🟢"; crowdPercentage = 25;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 55;
        }
    } else if (clean.includes("kutch") || clean.includes("rann")) {
        bestMonths = "November - February (Rann Utsav)";
        avoidSeason = "Hot Summer & Heavy Rains (April - September)";
        peakSeason = "December - January (Full Moon White Desert Nights)";
        if (["Nov", "Dec", "Jan", "Feb"].includes(currentMonth)) {
            level = "Very High"; color = "🔴"; crowdPercentage = 95;
        } else if (["May", "Jun", "Jul", "Aug"].includes(currentMonth)) {
            level = "Low"; color = "🟢"; crowdPercentage = 15;
        } else {
            level = "Medium"; color = "🟡"; crowdPercentage = 45;
        }
    }

    return {
        destinationName,
        currentMonth,
        level,
        badge: `${color} ${level}`,
        color,
        crowdPercentage,
        bestSeason: bestMonths,
        bestMonths,
        peakSeason,
        offSeason: avoidSeason,
        avoidSeason,
        recommendedMonths: bestMonths,
        estimatedCrowd: `${level} (${crowdPercentage}% occupancy estimated)`
    };
};
