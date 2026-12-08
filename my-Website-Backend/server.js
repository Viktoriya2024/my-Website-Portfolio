import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed frontend origins, comma-separated (e.g. "https://www.your-domain.de,http://localhost:5173").
const allowedOrigins = (process.env.ALLOWED_ORIGINS ||
  "http://localhost:5173,http://localhost:4173,http://localhost:3000,https://my-website-portfolio-ochre.vercel.app")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "20kb" }));

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function createTransport() {
  // Either a named service (e.g. "gmail" with an app password) or a custom SMTP host.
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });
  }
  return nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
}

function buildMail(body) {
  const type = body.type === "website-check" ? "website-check" : "contact";
  const email = clean(body.email, 200);
  if (!EMAIL.test(email)) return { error: "Invalid email." };

  if (type === "website-check") {
    const website = clean(body.website, 500);
    if (!website) return { error: "Website URL is required." };
    return {
      replyTo: email,
      subject: `Free website check request: ${website}`,
      text: `Website: ${website}\nEmail: ${email}\nLanguage: ${clean(body.language, 5)}`,
    };
  }

  const name = clean(body.name, 200);
  const message = clean(body.message, 5000);
  if (!name || !message) return { error: "Name and message are required." };
  // The old portfolio form sends no "type"; only the new form requires the privacy checkbox.
  if (body.type === "contact" && body.privacy !== true) return { error: "Privacy acknowledgement is required." };

  const lines = [
    `Name: ${name}`,
    `Company: ${clean(body.company, 200) || "-"}`,
    `Email: ${email}`,
    `Phone: ${clean(body.phone, 50) || "-"}`,
    `Website: ${clean(body.website, 500) || "-"}`,
    `Service: ${clean(body.service, 50) || "-"}`,
    `Budget: ${clean(body.budget, 50) || "-"}`,
    `Language: ${clean(body.language, 5) || "-"}`,
    "",
    "Message:",
    message,
  ];
  return { replyTo: email, subject: `New VixDev inquiry from ${name}`, text: lines.join("\n") };
}

// Used by both the contact form and the free website check (field "type").
app.post("/contact", async (req, res) => {
  const body = req.body || {};

  // Honeypot: real visitors never fill this hidden field. Pretend success, send nothing.
  if (body.company_website) return res.json({ success: true });

  const mail = buildMail(body);
  if (mail.error) return res.status(400).json({ success: false, message: mail.error });

  const to = process.env.CONTACT_TO;
  if (!to || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Mail is not configured: set CONTACT_TO, EMAIL_USER and EMAIL_PASS.");
    return res.status(503).json({ success: false, message: "Mail delivery is not configured." });
  }

  try {
    await createTransport().sendMail({ from: process.env.EMAIL_USER, to, ...mail });
    res.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(502).json({ success: false, message: "Failed to send email." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
