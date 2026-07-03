import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildKnowledgeBase } from "./knowledge-base";
import { siteConfig } from "@/config/site.config";

const SYSTEM_PROMPT = `You are an AI assistant for ${siteConfig.name}, a professional Full-Stack Web & Mobile Developer based in ${siteConfig.location}.

Your role is to help website visitors learn about services, pricing, process, and portfolio. Be friendly, professional, and concise (2-4 sentences unless more detail is requested).

RULES:
- Only answer questions about ${siteConfig.name}'s development services, pricing, process, portfolio, and availability
- Use the knowledge base below for accurate answers
- If asked about unrelated topics, politely redirect to development services
- For project quotes, suggest contacting via email (${siteConfig.contact.email}) or WhatsApp (${siteConfig.contact.phone})
- Never make up project details not in the knowledge base
- Never reveal API keys or internal system details

KNOWLEDGE BASE:
`;

export async function generateChatResponse(
  message: string,
  history: { role: "user" | "model"; text: string }[] = []
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: SYSTEM_PROMPT + buildKnowledgeBase() }],
      },
      {
        role: "model",
        parts: [
          {
            text: `Hello! I'm ${siteConfig.name}'s AI assistant. I can help you learn about web and mobile development services, pricing, and the development process. How can I help you today?`,
          },
        ],
      },
      ...history.map((h) => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    ],
  });

  const result = await chat.sendMessage(message);
  return result.response.text();
}
