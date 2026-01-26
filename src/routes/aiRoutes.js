import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: "Prompt required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.status(200).json({ text: response.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI failed" });
  }
});

export default router;
