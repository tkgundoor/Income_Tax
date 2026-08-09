import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // API Route: AI Forensic Advisor / Legal Assistant for Tax Investigation
  app.post("/api/advisor", async (req, res) => {
    try {
      const { prompt, caseContext } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      if (!ai) {
        return res.json({
          reply:
            "AI Advisor Note: Operating in offline training mode. Standard forensic protocols apply: 1) Ensure bitstream image is taken prior to inspection, 2) Calculate SHA-256 hash immediately, 3) Corroborate digital findings with independent bank/ledger records before drawing tax evasion conclusions.",
        });
      }

      const systemInstruction = `You are a Senior Digital Forensics Advisor for the Income Tax Department (Investigation Wing) during a Search & Raid operation under Section 132 of the Income Tax Act.
Provide concise, authoritative, professional guidance on:
- Digital evidence collection, bitstream imaging, live RAM capture vs power-down decisions
- Chain of custody maintenance & SHA-256 hash integrity
- Reconciling hidden ledgers vs official books of accounts
- Corroborating social media intelligence (OSINT) and IP network logs with bank/invoice records
- Legal standards for digital evidence admissibility under Indian Evidence Act Section 65B.
Always maintain 100% fictional case context ("Apex Horizon Infra & Realty Pvt. Ltd.") and act as an educational mentor for tax trainees.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Case Context: ${JSON.stringify(caseContext || {})}\n\nTrainee Query: ${prompt}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ reply: response.text || "No response received." });
    } catch (error: any) {
      console.error("Error in AI Advisor endpoint:", error);
      return res.status(500).json({
        error: "Failed to generate forensic advice",
        details: error.message,
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "TaxForensics Digital Simulation" });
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TaxForensics server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
