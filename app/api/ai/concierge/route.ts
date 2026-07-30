import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { question, destination, itinerary } = await request.json();
    if (!question?.trim()) {
      return NextResponse.json({ success: false, message: "Ask a travel question first." }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.4,
      messages: [{
        role: "system",
        content: "You are a concise, practical local travel concierge. Be transparent when details may change; never invent confirmed reservations, live prices, opening times, or emergency information.",
      }, {
        role: "user",
        content: `Destination: ${destination}\nItinerary: ${itinerary}\n\nQuestion: ${question}`,
      }],
    });

    return NextResponse.json({ success: true, answer: completion.choices[0]?.message?.content || "I couldn't prepare an answer right now." });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Unable to reach the concierge." },
      { status: 500 }
    );
  }
}
