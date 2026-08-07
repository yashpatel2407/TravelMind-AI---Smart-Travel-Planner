import express from "express";
import fs from "fs/promises";
import path from "path";
import nodemailer from "nodemailer";
import mongoose from "mongoose";
import { exec } from "child_process";
import { fileURLToPath } from "url";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// FSD-2 Unit 2: Asynchronous File Operations
// ==========================================
router.get("/fsd/file-ops", async (req, res) => {
    const filePath = path.join(__dirname, "..", "help.txt");
    const logs = [];
    try {
        // 1. Write "You are creating a file"
        await fs.writeFile(filePath, "You are creating a file\n", "utf8");
        logs.push("Step 1: Written 'You are creating a file' to help.txt asynchronously.");

        // 2. Append "you are appending data"
        await fs.appendFile(filePath, "you are appending data\n", "utf8");
        logs.push("Step 2: Appended 'you are appending data' to help.txt asynchronously.");

        // 3. Read back content
        const data = await fs.readFile(filePath, "utf8");
        logs.push("Step 3: Read back file contents successfully.");
        logs.push("Thanks for using my program");

        res.json({
            success: true,
            logs,
            fileContent: data
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ==========================================
// FSD-2 Unit 5: express-session / cookies
// ==========================================
router.post("/fsd/session-save", (req, res) => {
    const { username } = req.body;
    if (!username) {
        return res.status(400).json({ success: false, message: "Username is required" });
    }
    // Set a feedback cookie that simulates a session
    res.cookie("feedback_session_username", username, { maxAge: 1000 * 30, httpOnly: true });
    res.json({
        success: true,
        message: `Username '${username}' stored successfully in simulated session cookie! (Expires in 30 seconds)`
    });
});

router.get("/fsd/session-fetch", (req, res) => {
    // Extract cookies manually or using req.headers.cookie parser
    const cookiesRaw = req.headers.cookie || "";
    let username = null;
    cookiesRaw.split(";").forEach(cookie => {
        const parts = cookie.split("=");
        if (parts[0].trim() === "feedback_session_username") {
            username = decodeURIComponent(parts[1].trim());
        }
    });

    if (username) {
        res.json({
            success: true,
            sessionActive: true,
            username,
            message: `Retrieved active session username: ${username}`
        });
    } else {
        res.json({
            success: true,
            sessionActive: false,
            message: "No active session cookie found or session expired."
        });
    }
});

router.post("/fsd/session-delete", (req, res) => {
    res.clearCookie("feedback_session_username");
    res.json({
        success: true,
        message: "Session cookie cleared / destroyed successfully."
    });
});

// ==========================================
// FSD-2 Unit 6.2: Nodemailer
// ==========================================
router.post("/fsd/send-email", async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: "Receiver email is required" });
    }

    try {
        // Generate Ethereal SMTP test account on the fly for real preview
        let testAccount = await nodemailer.createTestAccount();
        let transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });

        const mailOptions = {
            from: '"LJ University Examiner" <lju@gmail.com>',
            to: email,
            subject: "LJ University Exam Notification FSD-2",
            html: `
                <h3>Welcome Student</h3>
                <p>Please review your upcoming exam details below:</p>
                <table border="1" cellpadding="8" style="border-collapse: collapse;">
                    <thead>
                        <tr style="background-color: #f2f2f2;">
                            <th>Exam Name</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>FSD-2 Practical Exam</td>
                            <td>28/06/2026</td>
                        </tr>
                    </tbody>
                </table>
            `
        };

        let info = await transporter.sendMail(mailOptions);
        res.json({
            success: true,
            message: `Mock email sent successfully to ${email}!`,
            previewUrl: nodemailer.getTestMessageUrl(info)
        });
    } catch (err) {
        console.error("Nodemailer error:", err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});



// ==========================================
// FCSP-2 Unit 1: Pandas Data Analysis execution
// ==========================================
router.get("/python/pandas-eda", (req, res) => {
    const pythonScript = path.join(__dirname, "..", "..", "python", "data_analysis.py");
    exec(`python "${pythonScript}"`, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message, stderr });
        }
        
        // Read the written JSON report output
        const reportPath = path.join(__dirname, "..", "..", "python", "reports", "travel_stats_summary.json");
        fs.readFile(reportPath, "utf8")
            .then(data => {
                res.json({
                    success: true,
                    consoleOutput: stdout.trim(),
                    report: JSON.parse(data)
                });
            })
            .catch(readErr => {
                res.json({
                    success: true,
                    consoleOutput: stdout.trim(),
                    errorLoadingReport: readErr.message
                });
            });
    });
});

// ==========================================
// FCSP-2 Unit 4 & 5: Scikit-Learn Model evaluation
// ==========================================
router.post("/python/ml-eval", (req, res) => {
    const { action, destination, days, travelType, season, budget, interest } = req.body;
    const pythonScript = path.join(__dirname, "..", "..", "python", "ml_predictor.py");

    let cmd = `python "${pythonScript}"`;
    if (action === "predict_budget") {
        cmd += ` predict_budget "${destination || "Goa"}" ${days || 5} "${travelType || "Friends"}" "${season || "Winter"}"`;
    } else {
        cmd += ` recommend ${budget || 15000} "${interest || "Beach"}" "${season || "Winter"}" "${travelType || "Friends"}"`;
    }

    exec(cmd, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message, stderr });
        }
        try {
            const parsed = JSON.parse(stdout.trim());
            res.json({
                success: true,
                result: parsed
            });
        } catch (parseErr) {
            res.status(500).json({
                success: false,
                error: "Failed to parse Python model execution output",
                rawOutput: stdout
            });
        }
    });
});

// ==========================================
// FCSP-2 Unit 7: Web Scraping BeautifulSoup
// ==========================================
router.get("/python/web-scrape", (req, res) => {
    const pythonScript = path.join(__dirname, "..", "..", "python", "scraper.py");
    exec(`python "${pythonScript}" export_csv`, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message, stderr });
        }
        res.json({
            success: true,
            consoleOutput: stdout.trim()
        });
    });
});

export default router;
