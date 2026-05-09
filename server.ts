import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Enquiry API endpoint
  app.post("/api/enquiry", async (req, res) => {
    const { name, brandName, phone } = req.body;

    if (!name || !brandName || !phone) {
      return res.status(400).json({ error: "All fields are required" });
    }

    try {
      // Setup nodemailer transport
      // Note: This requires real credentials in .env to work.
      // For demo purposes, we log it and provide the implementation.
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER || 'cloutiqagency@gmail.com',
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER || 'cloutiqagency@gmail.com',
        to: 'cloutiqagency@gmail.com',
        subject: `New Agency Enquiry from ${name}`,
        text: `
          New Enquiry Details:
          -------------------
          Name: ${name}
          Brand: ${brandName}
          Phone: ${phone}
        `
      };

      console.log("Processing Enquiry:", { name, brandName, phone });

      if (process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "Enquiry submitted successfully" });
      } else {
        // Fallback for when pass is not set (typical in dev)
        console.warn("EMAIL_PASS not set in .env. Enquiry logged to console.");
        res.json({ 
          success: true, 
          message: "Enquiry logged successfully (Dev Mode: Check console). To send real emails, set EMAIL_PASS in your secrets.",
          devNote: true
        });
      }
    } catch (error) {
      console.error("Mail Error:", error);
      res.status(500).json({ error: "Failed to send enquiry" });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
