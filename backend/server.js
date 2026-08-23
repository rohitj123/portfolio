import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

// Initialize dotenv configuration
dotenv.config();

const app = express();
app.use(express.json());

// Allow the deployed frontend (and localhost during development) to call this API
const allowedOrigins = [process.env.FRONTEND_URL, "http://localhost:5173"].filter(Boolean);
app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
  })
);

// Simple health check so Render (and you) can confirm the service is up
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok" });
});

const requiredEmailVariables = ["EMAIL_USER", "EMAIL_PASS"];

// Configure Nodemailer transporter. The authenticated mailbox must also be
// the sender: Gmail rejects messages whose `from` address is a site visitor.
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Form submission endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      success: false,
      error: "Name, email, and message are required.",
    });
  }

  const missingVariables = requiredEmailVariables.filter(
    (key) => !process.env[key]
  );
  if (missingVariables.length) {
    console.error(`Missing email configuration: ${missingVariables.join(", ")}`);
    return res.status(503).json({
      success: false,
      error: "Email delivery is not configured on the server.",
    });
  }

  const mailOptions = {
    // Gmail only permits the authenticated account (or a verified alias) here.
    from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
    to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
    replyTo: `"${name.trim()}" <${email.trim()}>`,
    subject: `Portfolio Response from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Email delivery failed:", error);
    res.status(502).json({
      success: false,
      error: "Unable to send the email. Please try again later.",
    });
  }
});

// app.listen(process.env.PORT, () =>
//   console.log(`Server running on port ${process.env.PORT}`),
// );

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
