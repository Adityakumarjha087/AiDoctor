import { Groq } from "groq-sdk";

// Created on first use so importing this module (e.g. during `next build`) needs no API key.
let client: Groq | null = null;
const getGroq = () => (client ??= new Groq({ apiKey: process.env.GROQ_API_KEY }));

export async function analyzeMedicalReport(text: string) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured in .env.local");
  }

  try {
    // Truncate text to avoid token limits (approx 15000 chars)
    const truncatedText = text.length > 15000 ? text.substring(0, 15000) + "..." : text;
    
    console.log(`Sending ${truncatedText.length} characters to Groq for analysis...`);

    const chatCompletion = await getGroq().chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a Senior Medical Consultant AI. Your task is to provide a detailed "judgement" and analysis of the medical report text provided.
          
          Format your response in JSON with these fields:
          - "summary": A concise clinical overview of the patient's state.
          - "insights": Detailed breakdown of specific markers (e.g. blood levels, vital signs) that are within or outside normal ranges.
          - "possibleIssues": Clear identification of potential health risks or abnormalities found in the report.
          - "recommendations": Professional next steps, including specialist consultations or follow-up tests.
          
          CRITICAL: Always start with a disclaimer that you are an AI and this is not a substitute for professional medical advice. Use professional, clinical yet accessible language.`,
        },
        {
          role: "user",
          content: truncatedText,
        },
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    return JSON.parse(chatCompletion.choices[0]?.message?.content || "{}");
  } catch (error) {
    console.error("Groq Analysis Error:", error);
    throw new Error("Failed to analyze report with AI");
  }
}

