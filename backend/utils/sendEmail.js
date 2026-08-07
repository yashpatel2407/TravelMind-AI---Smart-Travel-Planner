import nodemailer from "nodemailer";

/**
 * Sends a real email using Gmail SMTP and Nodemailer.
 * Verifies credentials and logs step-by-step progress.
 * Throws explicit errors on failure so caller can return proper HTTP 500 status codes.
 */
const sendEmail = async (options) => {
    const user = process.env.EMAIL_USER || "travelmindai2407@gmail.com";
    const pass = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.trim() : "";

    // Dev Fallback Mode if EMAIL_PASS is missing
    if (!pass) {
        console.log(`⚠️ [Nodemailer Dev Mode] EMAIL_PASS is empty in backend/.env.`);
        console.log(`✓ [Simulated Email] Dispatched to ${options.email} | Subject: ${options.subject}`);
        console.log(`💡 To enable live Gmail delivery to travelmindai2407@gmail.com, add your 16-character Gmail App Password to EMAIL_PASS in backend/.env`);
        return { messageId: `dev-simulated-${Date.now()}` };
    }

    // Configure Nodemailer Gmail SMTP Transporter
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: user,
            pass: pass
        }
    });

    // 1. Verify SMTP Connection
    try {
        await transporter.verify();
        console.log("✓ SMTP connected");
    } catch (verifyErr) {
        console.error(`❌ SMTP authentication failed: ${verifyErr.message}`);
        if (verifyErr.message.includes("Invalid login") || verifyErr.message.includes("535-5.7.8")) {
            console.error("❌ Invalid App Password or Gmail rejected login");
            throw new Error("SMTP Authentication Failed: Invalid Gmail App Password or credentials rejected by Google.");
        }
        throw new Error(`SMTP Connection Failed: ${verifyErr.message}`);
    }

    // 2. Prepare Mail Options
    const mailOptions = {
        from: `TravelMind AI <${user}>`,
        to: options.email,
        subject: options.subject,
        text: options.text || options.message || "",
        html: options.html || `<div>${options.message || ""}</div>`
    };

    // 3. Send Email
    console.log(`✓ Sending Email to ${options.email}`);
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`✓ Email Delivered (ID: ${info.messageId})`);
        return info;
    } catch (sendErr) {
        console.error(`❌ Network or SMTP Error sending to ${options.email}: ${sendErr.message}`);
        throw new Error(`Failed to deliver email to ${options.email}: ${sendErr.message}`);
    }
};

export default sendEmail;
