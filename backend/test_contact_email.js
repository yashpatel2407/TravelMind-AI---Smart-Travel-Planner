import dotenv from "dotenv";
import sendEmail from "./utils/sendEmail.js";

dotenv.config();

const runContactTest = async () => {
    console.log("================================================================================");
    console.log("TESTING REAL GMAIL SMTP EMAIL DISPATCH FOR TRAVELMIND AI CONTACT FORM");
    console.log("================================================================================");
    console.log(`[Config Check] EMAIL_USER: ${process.env.EMAIL_USER || "NOT SET"}`);
    console.log(`[Config Check] EMAIL_PASS: ${process.env.EMAIL_PASS ? "****" + process.env.EMAIL_PASS.slice(-4) : "NOT SET (Empty)"}`);
    console.log("--------------------------------------------------------------------------------");

    const testPayload = {
        name: "Test User",
        email: "test@example.com",
        phone: "9876543210",
        subject: "Testing Contact Form",
        message: "Testing email delivery from TravelMind AI."
    };

    console.log("✓ Contact request received");
    console.log(`[Payload] Name: ${testPayload.name} | Email: ${testPayload.email} | Phone: ${testPayload.phone}`);

    const now = new Date();
    const currentDate = now.toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Kolkata"
    });
    const currentTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata"
    }) + " IST";

    const adminEmailTarget = "travelmindai2407@gmail.com";

    const adminTextBody = `
New Contact Request

--------------------------------------

Name:
${testPayload.name}

Email:
${testPayload.email}

Phone:
${testPayload.phone}

Subject:
${testPayload.subject}

Message:

${testPayload.message}

--------------------------------------

Submitted via TravelMind AI

Date:
${currentDate}

Time:
${currentTime}
`.trim();

    try {
        console.log(`Attempting SMTP dispatch to ${adminEmailTarget}...`);
        await sendEmail({
            email: adminEmailTarget,
            subject: "📩 New Contact Form - TravelMind AI",
            text: adminTextBody
        });

        console.log("--------------------------------------------------------------------------------");
        console.log("✅ CONTACT EMAIL TEST PASSED! Real email delivered to " + adminEmailTarget);
        console.log("================================================================================");
        process.exit(0);
    } catch (err) {
        console.log("--------------------------------------------------------------------------------");
        console.error(`❌ CONTACT EMAIL TEST FAILED: ${err.message}`);
        console.log("================================================================================");
        process.exit(1);
    }
};

runContactTest();
