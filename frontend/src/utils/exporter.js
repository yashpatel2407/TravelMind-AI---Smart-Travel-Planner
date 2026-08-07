/**
 * Export utilities for TravelMind AI Itineraries
 * Includes iCalendar (.ics) export for Google/Apple/Outlook Calendar
 * and PDF / Print View Exporter
 */

/**
 * Export itinerary daily activities as an iCalendar (.ics) file
 */
export const exportToIcsCalendar = (itinerary, startDateStr) => {
    if (!itinerary || !itinerary.destination) return;

    const dest = itinerary.destination;
    const days = itinerary.dailyPlan || [];
    const baseDate = startDateStr ? new Date(startDateStr) : new Date();

    let icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//TravelMind AI//Smart Travel Planner//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH"
    ];

    days.forEach((dayObj, index) => {
        const currentDate = new Date(baseDate);
        currentDate.setDate(baseDate.getDate() + index);

        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, "0");
        const day = String(currentDate.getDate()).padStart(2, "0");

        const dtStart = `${year}${month}${day}T090000Z`;
        const dtEnd = `${year}${month}${day}T180000Z`;

        const dayNum = dayObj.day || (index + 1);
        const theme = dayObj.theme || "Sightseeing";
        const summary = `TravelMind AI: ${dest} - Day ${dayNum} (${theme})`;

        const attractions = (dayObj.attractions || [])
            .map((a) => (typeof a === "object" ? a.name || a.title : String(a)))
            .join(", ");

        const description = `Daily Plan: ${dayObj.summary || theme}. Attractions: ${attractions}`;

        icsContent.push(
            "BEGIN:VEVENT",
            `UID:travelmind_${Date.now()}_${index}@travelmind.ai`,
            `DTSTAMP:${year}${month}${day}T000000Z`,
            `DTSTART:${dtStart}`,
            `DTEND:${dtEnd}`,
            `SUMMARY:${summary}`,
            `DESCRIPTION:${description.replace(/\n/g, " ")}`,
            `LOCATION:${dest}, India`,
            "END:VEVENT"
        );
    });

    icsContent.push("END:VCALENDAR");

    const blob = new Blob([icsContent.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `TravelMind_${dest.replace(/\s+/g, "_")}_Itinerary.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Print & Save as PDF View
 */
export const printItineraryPdf = (itinerary, sourceLocation, departureDate, returnDate) => {
    if (!itinerary) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
        alert("Please allow popups to generate the printable PDF itinerary.");
        return;
    }

    const dest = itinerary.destination || "Destination";
    const days = itinerary.dailyPlan || [];

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>TravelMind AI - Itinerary for ${dest}</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #0f172a; margin: 30px; line-height: 1.5; }
                .header { border-bottom: 2px solid #2563eb; padding-bottom: 15px; margin-bottom: 20px; }
                .title { font-size: 24px; font-weight: 800; color: #1e3a8a; }
                .subtitle { font-size: 13px; color: #64748b; margin-top: 5px; }
                .badge { background: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: bold; }
                .day-card { border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; margin-bottom: 15px; page-break-inside: avoid; }
                .day-title { font-size: 15px; font-weight: 700; color: #0f172a; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; margin-bottom: 10px; }
                .attraction-tag { display: inline-block; background: #f1f5f9; color: #334155; padding: 4px 10px; border-radius: 6px; font-size: 12px; margin: 3px; font-weight: 600; }
                .budget-box { background: #f8fafc; border: 1px dashed #cbd5e1; padding: 12px; border-radius: 8px; font-size: 12px; margin-top: 20px; }
                .footer { margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 15px; font-size: 11px; color: #94a3b8; text-align: center; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="title">✈️ TravelMind AI Custom Itinerary</div>
                <div class="subtitle">
                    <strong>Origin:</strong> ${sourceLocation || "Ahmedabad"} &nbsp;|&nbsp; 
                    <strong>Destination:</strong> ${dest} &nbsp;|&nbsp; 
                    <strong>Dates:</strong> ${departureDate || "N/A"} to ${returnDate || "N/A"}
                </div>
            </div>

            <p style="font-size:13px; color:#475569; margin-bottom:20px;">
                ${itinerary.summary || `Complete personalized trip plan for ${dest}.`}
            </p>

            <h3>📅 Daily Schedule</h3>
            ${days.map((day, idx) => `
                <div class="day-card">
                    <div class="day-title">
                        Day ${day.day || idx + 1}: ${day.theme || "Sightseeing & Exploration"}
                    </div>
                    <p style="font-size:12px; color:#334155; margin-bottom:10px;">${day.summary || ""}</p>
                    <div>
                        <strong>Featured Spots:</strong><br/>
                        ${(day.attractions || []).map(a => `<span class="attraction-tag">📍 ${typeof a === "object" ? a.name || a.title : a}</span>`).join(" ")}
                    </div>
                </div>
            `).join("")}

            <div class="budget-box">
                <strong>💰 Total Estimated Budget:</strong> ₹${(itinerary.totalEstimatedBudget || 15000).toLocaleString("en-IN")} INR
            </div>

            <div class="footer">
                Generated by TravelMind AI Platform &bull; www.travelmind.ai
            </div>

            <script>
                window.onload = function() { window.print(); }
            </script>
        </body>
        </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
};
