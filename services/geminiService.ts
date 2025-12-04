import { GoogleGenAI } from "@google/genai";
import { Store } from "../types";

// Safety check for API key availability
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("Gemini API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateRiskSummary = async (stores: Store[]): Promise<string> => {
  const ai = getClient();
  if (!ai) return "错误：缺少 API Key 配置";

  const criticalStores = stores.filter(s => s.score < 60);
  
  const prompt = `
    Role: You are a strict Food Safety Director at a large retail chain headquarters.
    Task: Analyze the following high-risk store data to provide an "Executive Risk Brief" in CHINESE.
    
    Data:
    ${JSON.stringify(criticalStores.map(s => ({
      name: s.name,
      score: s.score,
      region: s.region,
      vendor: s.vendorName,
      issues: s.issues.map(i => i.label).join(', ')
    })))}

    Output Rules:
    1. Tone: Strict, professional, action-oriented.
    2. Format:
       - **系统性风险**: One sentence identifying the root cause (e.g., Vendor negligence in South Region).
       - **关键行动**: 3 bullet points for immediate rectification.
    3. Language: MUST be Simplified Chinese.
    4. Limit: < 150 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "未能生成分析结果。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 服务暂不可用，请稍后重试。";
  }
};

export const sendChatQuery = async (history: { role: string; text: string }[], newMessage: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "服务连接失败";

  const systemInstruction = `
    You are an expert consultant in Commercial Pest Control (PCO) and Food Safety Management for a large retail chain.
    Your capabilities:
    1. Identify pests from descriptions.
    2. Suggest structural defense (proofing) strategies.
    3. Interpret IoT device data (rodent traps, insect light traps).
    4. Advise on vendor management and audit standards.
    
    Rules:
    - Answer in Simplified Chinese.
    - Be concise, professional, and practical.
    - If the user asks about something unrelated to pest control or food safety, politely decline.
  `;

  try {
    // Construct history for the API
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Add new message
    contents.push({
      role: 'user',
      parts: [{ text: newMessage }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "抱歉，我暂时无法回答这个问题。";
  } catch (error) {
    console.error("Chat API Error:", error);
    return "网络连接异常，请稍后重试。";
  }
};