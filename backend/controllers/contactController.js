import sendEmail from "../utils/sendEmail.js";

/**
 * @desc    Handle Contact Form Submission & Email Dispatching
 * @route   POST /api/contact
 * @access  Public
 */
export const handleContactFormSubmission = async (req, res) => {
    console.log("✓ Contact request received");

    try {
        const { name, email, phone, subject, message } = req.body;

        // 1. Validation
        if (!name || !name.trim()) {
            return res.status(400).json({ success: false, message: "Full Name is required." });
        }
        if (!email || !email.trim()) {
            return res.status(400).json({ success: false, message: "Email Address is required." });
        }
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ success: false, message: "Valid Email Address is required." });
        }
        if (!phone || !phone.trim()) {
            return res.status(400).json({ success: false, message: "Phone Number is required." });
        }
        if (!subject || !subject.trim()) {
            return res.status(400).json({ success: false, message: "Subject is required." });
        }
        if (!message || !message.trim() || message.trim().length < 5) {
            return res.status(400).json({ success: false, message: "Message must be at least 5 characters long." });
        }

        // 2. Format Date and Time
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

        // 3. Email Plain Texts & HTML Layouts
        const adminTextBody = `
New Contact Request

--------------------------------------

Name:
${name.trim()}

Email:
${email.trim()}

Phone:
${phone.trim()}

Subject:
${subject.trim()}

Message:

${message.trim()}

--------------------------------------

Submitted via TravelMind AI

Date:
${currentDate}

Time:
${currentTime}
`.trim();

        const adminHtmlBody = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #0f172a;">
                <h2 style="color: #2563eb; margin-top: 0; font-size: 20px;">📩 New Contact Request</h2>
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
                
                <p style="margin: 8px 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: bold;">Name</p>
                <p style="margin: 0 0 14px 0; font-size: 15px; font-weight: bold; color: #0f172a;">${name.trim()}</p>

                <p style="margin: 8px 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: bold;">Email</p>
                <p style="margin: 0 0 14px 0; font-size: 15px; font-weight: bold; color: #2563eb;"><a href="mailto:${email.trim()}" style="color: #2563eb; text-decoration: none;">${email.trim()}</a></p>

                <p style="margin: 8px 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: bold;">Phone</p>
                <p style="margin: 0 0 14px 0; font-size: 15px; font-weight: bold; color: #0f172a;">${phone.trim()}</p>

                <p style="margin: 8px 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: bold;">Subject</p>
                <p style="margin: 0 0 14px 0; font-size: 15px; font-weight: bold; color: #0f172a;">${subject.trim()}</p>

                <p style="margin: 8px 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: bold;">Message</p>
                <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 14px; color: #1e293b; white-space: pre-wrap; line-height: 1.6;">${message.trim()}</div>

                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0 16px 0;" />
                <div style="font-size: 12px; color: #64748b; line-height: 1.6;">
                    <p style="margin: 0; font-weight: bold; color: #334155;">Submitted via TravelMind AI</p>
                    <p style="margin: 6px 0 0 0;"><strong>Date:</strong> ${currentDate}</p>
                    <p style="margin: 2px 0 0 0;"><strong>Time:</strong> ${currentTime}</p>
                </div>
            </div>
        `;

        const userTextBody = `
Hello ${name.trim()},

Thank you for contacting TravelMind AI. We have received your message successfully. Our team will review your inquiry and reply soon.

--------------------------------------
📋 COPY OF YOUR SUBMISSION DETAILS:
--------------------------------------
Name: ${name.trim()}
Email: ${email.trim()}
Phone: ${phone.trim()}
Subject: ${subject.trim()}

Message:
${message.trim()}

--------------------------------------
Date: ${currentDate}
Time: ${currentTime}
--------------------------------------

Regards,
TravelMind AI Team
`.trim();

        const userHtmlBody = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #0f172a;">
                <p style="font-size: 15px; color: #0f172a; margin-top: 0;">Hello <strong>${name.trim()}</strong>,</p>
                <p style="font-size: 14px; color: #334155; line-height: 1.6;">Thank you for contacting TravelMind AI. We have received your message successfully.</p>
                <p style="font-size: 14px; color: #334155; line-height: 1.6;">Our team will review your inquiry and get back to you soon.</p>
                
                <div style="margin-top: 20px; padding: 18px; background-color: #f8fafc; border-radius: 10px; border: 1px solid #e2e8f0;">
                    <h4 style="margin: 0 0 12px 0; color: #2563eb; font-size: 14px; text-transform: uppercase;">📋 Copy of Your Submitted Details</h4>
                    
                    <p style="margin: 6px 0 2px 0; font-size: 12px; color: #64748b; font-weight: bold;">Subject</p>
                    <p style="margin: 0 0 10px 0; font-size: 14px; font-weight: bold; color: #0f172a;">${subject.trim()}</p>

                    <p style="margin: 6px 0 2px 0; font-size: 12px; color: #64748b; font-weight: bold;">Phone Number</p>
                    <p style="margin: 0 0 10px 0; font-size: 14px; font-weight: bold; color: #0f172a;">${phone.trim()}</p>

                    <p style="margin: 6px 0 2px 0; font-size: 12px; color: #64748b; font-weight: bold;">Message</p>
                    <div style="margin: 0; font-size: 13px; color: #1e293b; white-space: pre-wrap; line-height: 1.5; background: #ffffff; padding: 12px; border-radius: 6px; border: 1px solid #cbd5e1;">${message.trim()}</div>
                    
                    <div style="margin-top: 12px; font-size: 11px; color: #64748b; font-weight: 500;">
                        <span>Submitted on ${currentDate} at ${currentTime}</span>
                    </div>
                </div>

                <br />
                <p style="font-size: 14px; color: #334155; margin: 0;">Regards,</p>
                <p style="font-size: 15px; font-weight: bold; color: #2563eb; margin: 4px 0 0 0;">TravelMind AI Team</p>
            </div>
        `;

        // 4. Send Email to Admin (travelmindai2407@gmail.com)
        await sendEmail({
            email: adminEmailTarget,
            subject: "📩 New Contact Form - TravelMind AI",
            text: adminTextBody,
            html: adminHtmlBody
        });

        // 5. Send Auto-Reply Email to User
        await sendEmail({
            email: email.trim(),
            subject: "Thank you for contacting TravelMind AI",
            text: userTextBody,
            html: userHtmlBody
        });

        return res.status(200).json({
            success: true,
            message: "Message sent successfully. We will contact you soon."
        });
    } catch (error) {
        console.error(`❌ Contact Controller Error: ${error.message}`);
        return res.status(500).json({
            success: false,
            message: `Unable to send email: ${error.message}`
        });
    }
};
