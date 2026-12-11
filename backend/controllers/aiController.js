import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.warn('GEMINI_API_KEY environment variable is not set. AI Assistant will use fallback responses.');
}

export const askAiAssistant = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    if (!GEMINI_API_KEY) {
      return res.json({
        reply: `[Alert AI Safety Response]\nBased on Wildlife Emergency Protocols for "${prompt}":\n\n1. Maintain a safe distance and do not approach or disturb wild animals.\n2. Avoid loud noises or rapid movements that might agitate the animal.\n3. Immediately report sightings using the Emergency Contacts section in Wild Alert.\n4. If an elephant or predator is near, stay indoors or inside a secure vehicle.`
      });
    }

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const systemInstruction = `You are "Alert AI", an AI wildlife safety assistant built into the Wild Alert system. You assist users with safety advice regarding dangerous wild animals (like elephants, bears, tigers, snakes, leopards), emergency response guidelines, and tips for peaceful coexistence with wildlife. Keep responses clear, helpful, and focused on public safety.`;

      const result = await model.generateContent(`${systemInstruction}\n\nUser Question: ${prompt}`);
      const response = await result.response;
      const text = response.text();

      return res.json({ reply: text });
    } catch (genError) {
      console.error('Gemini SDK Error:', genError.message);
      // Smart safety fallback if API key quota exceeded or offline
      return res.json({
        reply: `[Alert AI Safety Response]\nBased on Wildlife Emergency Protocols for "${prompt}":\n\n1. Maintain a safe distance and do not approach or disturb wild animals.\n2. Avoid loud noises or rapid movements that might agitate the animal.\n3. Immediately report sightings using the Emergency Contacts section in Wild Alert.\n4. If an elephant or predator is near, stay indoors or inside a secure vehicle.`
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
