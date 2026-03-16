import { GoogleGenAI } from "@google/genai";
import fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt: string, filename: string) {
  console.log(`Generating ${filename}...`);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        fs.writeFileSync(`./public/${filename}`, Buffer.from(base64Data, 'base64'));
        console.log(`Saved ${filename}`);
        return;
      }
    }
  } catch (e) {
    console.error(`Failed to generate ${filename}:`, e);
  }
}

async function main() {
  if (!fs.existsSync('./public')) fs.mkdirSync('./public');
  await generateImage("A 3D Pixar style animation character portrait of a professional woman, friendly, wearing business casual attire, smiling, soft lighting, clean background, headshot.", "team-melissa.png");
  await generateImage("A 3D Pixar style animation character portrait of a brown-skinned man with backwards dreadlocks, friendly, wearing professional business attire, smiling confidently, soft lighting, clean background, headshot.", "team-abel.png");
  await generateImage("A 3D Pixar style animation character portrait of a professional woman with glasses, friendly, wearing business casual attire, smiling, soft lighting, clean background, headshot.", "team-jennifer.png");
}

main();
