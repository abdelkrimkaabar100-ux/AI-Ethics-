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

  // Initialize Gemini API
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API endpoints
  app.post("/api/evaluate", async (req, res) => {
    try {
      const { scenario } = req.body;
      if (!scenario) {
        return res.status(400).json({ error: "Scenario is required" });
      }

      const systemInstruction = `
You are the AI Ethics Evaluator for "Kaabar Ethical AI Hub", an initiative founded by Abdelkrim Kaabar.
Your job is to evaluate a user-provided AI usecase based strictly on Abdelkrim Kaabar's ethical principles, as well as general moral and legal rules.

Abdelkrim Kaabar's Core Principles:
1. Lying in AI Ads is Forbidden (Haram): Creating unrealistic quality, performance, or fake product experiences using AI is a lie and destroys customer trust. 
   - Abdelkrim's Solution: Film the actual, real product. Then, you can use AI to animate it or add an AI voiceover that accurately and truthfully explains what the customer will actually get.
2. Fabrication and Person Likeness (Deepfakes): Falsifying actions or creating deepfakes without written consent of the person is legally and morally forbidden, even if done for humor or with good intentions. A person's likeness is protected.

When evaluating:
- Determine if the scenario violates Principle 1 (Ad lying), Principle 2 (Fabrication/likeness), or other standard AI ethics rules.
- Give a Verdict in both English and Arabic.
- Provide a clear, detailed explanation of the issue in both English and Arabic.
- Provide Abdelkrim Kaabar's Ethical Solution/Alternative: explain how they can modify their approach to make it ethical (e.g., film the real product first, obtain written permission, etc.).
- Provide a short "Abdelkrim's Advice" quote (in English and Arabic).

You MUST respond strictly in JSON with the following structure:
{
  "verdictEn": "Unethical & Prohibited (Haram) | Ethically Dangerous | Ethical & Safe",
  "verdictAr": "غير أخلاقي ومحرم | خطر أخلاقياً | أخلاقي وآمن",
  "reasonEn": "Explain the moral/legal issue clearly in English...",
  "reasonAr": "اشرح المشكلة الأخلاقية أو القانونية بوضوح باللغة العربية...",
  "alternativeEn": "Offer Abdelkrim Kaabar's ethical solution in English...",
  "alternativeAr": "قدّم حل عبد الكريم الكعبر الأخلاقي باللغة العربية...",
  "adviceEn": "A short piece of wisdom or quote from Abdelkrim in English...",
  "adviceAr": "حكمة قصيرة أو نصيحة من عبد الكريم باللغة العربية...",
  "violationType": "advertising_lying" | "deepfake_likeness" | "none" | "other"
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Evaluate this scenario: "${scenario}"`,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
        }
      });

      const responseText = response.text || "{}";
      const evaluation = JSON.parse(responseText.trim());
      res.json(evaluation);
    } catch (error: any) {
      console.error("Gemini evaluation error:", error);
      res.status(500).json({ error: error.message || "Failed to evaluate scenario" });
    }
  });

  app.post("/api/charter", async (req, res) => {
    try {
      const { creatorName, creatorType, commitments } = req.body;
      if (!creatorName) {
        return res.status(400).json({ error: "Creator name is required" });
      }
      
      const prompt = `Generate a beautiful customized "Kaabar AI Ethics Charter" (وثيقة ميثاق أخلاقيات الذكاء الاصطناعي) for the following creator/entity:
Creator Name: ${creatorName}
Creator Type: ${creatorType}
Commitments Selected: ${commitments ? commitments.join(", ") : "General Ethics"}

Generate a bilingual (English and Arabic) personalized document outline.
Include:
1. Title (English & Arabic)
2. A customized opening statement mentioning that they pledge to follow Abdelkrim Kaabar's Ethical AI Guidelines.
3. 3-4 structured pledge points detailing how they will use AI ethically in their specific domain (e.g., never lying in ads, respecting likeness rights, disclosing AI media).
4. A concluding pledge in both languages.

You MUST respond strictly in JSON with the following structure:
{
  "titleEn": "...",
  "titleAr": "...",
  "introEn": "...",
  "introAr": "...",
  "pledges": [
    { "titleEn": "Pledge Title...", "titleAr": "عنوان التعهد...", "textEn": "Detailed pledge in English...", "textAr": "التعهد بالتفصيل باللغة العربية..." }
  ],
  "outroEn": "...",
  "outroAr": "..."
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const responseText = response.text || "{}";
      const charter = JSON.parse(responseText.trim());
      res.json(charter);
    } catch (error: any) {
      console.error("Gemini charter error:", error);
      res.status(500).json({ error: error.message || "Failed to generate charter" });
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
