import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Telegram Appointment Booking API
  app.post("/api/book", async (req, res) => {
    try {
      const {
        name,
        phone,
        email,
        location,
        date,
        time,
        service,
        message,
      } = req.body;

      // Validate required fields
      if (!name || !phone || !location) {
        return res.status(400).json({ error: "Name, phone, and location are required." });
      }

      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      // If tokens are missing (e.g. not configured yet), we simulate success
      // so the UI works, but log a warning on the server.
      if (!botToken || !chatId) {
        console.warn("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing. Simulating success.");
        return res.status(200).json({ success: true, simulated: true });
      }

      const text = `
🆕 *New Appointment Request*

*Patient Name:* ${name}
*Phone:* ${phone}
*Email:* ${email || "Not provided"}
*Preferred Clinic Location:* ${location}
*Preferred Date:* ${date || "Not specified"}
*Preferred Time:* ${time || "Not specified"}
*Service:* ${service || "Not specified"}
*Message:* ${message || "None"}
      `;

      const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown",
        }),
      });

      if (!telegramResponse.ok) {
        const errData = await telegramResponse.text();
        console.error("Telegram API Error:", errData);
        throw new Error("Failed to send notification to Telegram.");
      }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Booking API Error:", error);
      res.status(500).json({ error: "Failed to process appointment request." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Support React Router HTML5 history
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
