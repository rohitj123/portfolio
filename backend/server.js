import express from "express";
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

const requiredEmailVariables = ["RESEND_API_KEY", "EMAIL_FROM"];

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

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-contact-form/1.0",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to: [process.env.RECEIVER_EMAIL || process.env.EMAIL_FROM],
        reply_to: email.trim(),
        subject: `Portfolio response from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
      }),
    });

    if (!resendResponse.ok) {
      const resendError = await resendResponse.text();
      console.error("Resend rejected email:", resendResponse.status, resendError);
      return res.status(502).json({
        success: false,
        error: "Unable to send the email. Please try again later.",
      });
    }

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
