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

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Form submission endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    // Shows the sender's actual name in your inbox snippet
    from: `"${name}" ${email}`,
    
    to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
    // Setting replyTo allows you to click "Reply" in Gmail and message them directly
    
    subject: `Portfolio Response from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
    res
      .status(200)
      .json({ success: true, message: "Email sent successfully!" });
  });
});

// app.listen(process.env.PORT, () =>
//   console.log(`Server running on port ${process.env.PORT}`),
// );

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
