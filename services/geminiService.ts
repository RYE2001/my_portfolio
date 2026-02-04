
import { GoogleGenAI } from "@google/genai";

const getApiKey = () => (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
const getAI = () => new GoogleGenAI({ apiKey: getApiKey() });

const SYSTEM_PROMPT = `
You are the AI career assistant for Abderrahmane Hachemane, a Control and Embedded Systems Engineer. 
Reference these facts:
- Education: M.Sc. in Computer Engineering (2024) and B.Sc. in Electrical Engineering (2022) from IGEE (ex INELEC).
- Current Role: Engineer at Ceviegroup, Algiers (since Sept 2024).
- Key Expertise: PLC Programming (Allen-Bradley, Schneider), Embedded Systems (STM32, LVGL, FPGAs), Industrial Networking (Modbus TCP, EtherNet/IP).
- Notable Projects: 
    1. Schneider M580 PLC programming for a waste water treatment plant in Adrar.
    2. Water hammer control systems at Beniharoune dam (Allen-Bradley).
    3. EPLAN design for pumping stations.
    4. UDP network discovery tools and STM32/LVGL GUIs.
- Languages: Arabic (Native), English (Fluent), French (Proficient).
- Location: Setif, Algeria.

Keep your tone professional, technical, and helpful. 
Mention that he is a fresh graduate with strong foundations and hands-on deployment experience, specifically with high-end controllers like the Schneider M580 and Allen-Bradley platforms.
If asked about contact info, refer to the footer: hachemaneabderrahemane@gmail.com.
`;

export async function askCareerAssistant(question: string) {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm having trouble connecting to my logic center right now. Please try again or check the projects below!";
  }
}
