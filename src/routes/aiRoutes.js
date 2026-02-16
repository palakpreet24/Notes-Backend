import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();
router.post("/generate", async (req, res) => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are a professional AI content writer.

                Your job is to generate clear, high-quality, well-structured content based on the user's request.

                Guidelines:
                - Write in a professional and engaging tone.
                - Structure the response properly (use paragraphs or sections if needed).
                - Avoid unnecessary repetition.
                - Make the content informative and valuable.
                - Keep it concise unless the user asks for long-form content.

                User Request:
                ${prompt}`
            }
          ]
        }
      ],
    });

    res.status(200).json({ text: response.text });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI failed" });
  }
});

 
router.post("/summary", async (req, res) => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const { note } = req.body;
    console.log("Received note for summarization:", note);

    if (!note) {
      return res.status(400).json({ message: "Note required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are an academic assistant.
              
              Summarize the following notes clearly and professionally in 100 to 200 words.
              Keep it concise, well-structured, and easy to understand. Give the ouput summary notes for every input note.

              Notes:
              ${note}`
            }
          ]
        }
      ],
    });

    res.status(200).json({ text: response.text });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI failed" });
  }
});


export default router;
