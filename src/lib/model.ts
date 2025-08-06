import { createFallback } from "ai-fallback";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import dotenv from 'dotenv';

dotenv.config();

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY!,
});

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY!,
});

export const model = createFallback({
  models: [google("gemini-2.5-pro"), groq("meta-llama/llama-4-maverick-17b-128e-instruct"), ],
  onError: (error, modelId) => {
    console.log(`Error with model ${modelId}:`, error);
  },
  modelResetInterval: 60000, // Reset to first model after 1 minute of the first error
});