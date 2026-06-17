import Groq from "groq-sdk";

let groqClient = null;

/**
 * Devuelve una instancia singleton del cliente Groq.
 * Solo se puede usar en el servidor (API Routes).
 */
export function getGroqClient() {
  if (!groqClient) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error(
        "GROQ_API_KEY no está definida. Añádela a tu archivo .env.local"
      );
    }
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqClient;
}

export const GROQ_MODEL = "llama-3.3-70b-versatile";