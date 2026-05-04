import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const generateAIResponse = async (
  prompt: string, 
  history: { role: 'user' | 'assistant'; content: string }[],
  integrations: { shopify: boolean; crm: boolean }
) => {
  if (!process.env.GEMINI_API_KEY) {
    return {
      content: "Gemini API key is missing. Please add GEMINI_API_KEY to your environment variables.",
      steps: ["Checking API Key", "Failed to connect to AI Service"]
    };
  }

  // System instruction based on toggles
  let systemContext = "You are a professional AI Assistant. ";
  if (integrations.shopify) {
    systemContext += "You have access to Shopify store data (mocked). You can help with order status and inventory. ";
  }
  if (integrations.crm) {
    systemContext += "You have access to CRM data (mocked). You can help with customer info and lead status. ";
  }

  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
    systemInstruction: systemContext
  });

  const chat = model.startChat({
    history: history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }],
    })),
    generationConfig: {
      maxOutputTokens: 1000,
    },
  });

  try {
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const text = response.text();

    const steps = ["Analyzing query"];
    if (integrations.shopify && (prompt.toLowerCase().includes('order') || prompt.toLowerCase().includes('inventory'))) {
      steps.push("Querying Shopify integration");
    }
    if (integrations.crm && (prompt.toLowerCase().includes('customer') || prompt.toLowerCase().includes('lead'))) {
      steps.push("Querying CRM integration");
    }
    steps.push("Generating response");

    return {
      content: text,
      steps
    };
  } catch (error) {
    console.error("AI Generation Error:", error);
    return {
      content: "Sorry, I encountered an error while processing your request.",
      steps: ["Analyzing query", "AI Error occurred"]
    };
  }
};
