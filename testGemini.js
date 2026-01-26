import { GoogleGenAI } from "@google/genai";

// Hardcoded API key
const ai = new GoogleGenAI({ apiKey: "AIzaSyCZW_VHJd-JzQ7WuXT5t2oxGfDSmS_B1fw" });

async function main() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // use your desired model
      contents: "Explain how AI works in a few words",
    });

    console.log("Gemini says:", response.text);
  } catch (err) {
    console.error("Error calling Gemini API:", err);
  }
}
main();

