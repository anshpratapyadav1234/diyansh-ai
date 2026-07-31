import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";
import { randomUUID } from "crypto";
import { getAuthUser } from "@/lib/auth";

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const user = getAuthUser(request);
    if (!user) return NextResponse.json({ success: false, message: "Sign in to create a trip." }, { status: 401 });

    const body = await request.json();
    const prompt = body.prompt?.trim();
    const preferences = body.preferences ?? {};

    if (!prompt) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your travel plan.",
        },
        {
          status: 400,
        }
      );
    }

    // ==========================
    // AI PROMPT
    // ==========================

    const aiPrompt = `
You are DIYANSH AI, an expert travel planner.

Generate a complete travel plan based on the user's request.

User Request:
${prompt}

Trip preferences (use them when provided):
${JSON.stringify(preferences)}

Return ONLY valid JSON.

{
  "destination":"",
  "duration":"",
  "budget":"",
  "travelers":"",
  "itineraryMarkdown":"",
  "structured":{
    "overview":"",
    "bestTime":"",
    "weather":{
      "temperature":"",
      "condition":""
    },
    "budgetBreakdown":{
      "hotel":"",
      "food":"",
      "transport":"",
      "shopping":"",
      "emergency":""
    },
    "packing":[],
    "hotels":[
      {
        "name":"",
        "price":"",
        "rating":""
      }
    ],
    "itinerary":[
      {
        "day":1,
        "title":"",
        "activities":[
          {
            "time":"08:00 AM",
            "title":""
          }
        ]
      }
    ],
    "transport":[
      {"mode":"","details":"","estimatedCost":""}
    ]
  }
}
`;
const response = await openai.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  messages: [
    {
      role: "user",
      content: aiPrompt,
    },
  ],
  temperature: 0.3,
});
const output = response.choices[0].message.content || "";

console.log("========== AI OUTPUT ==========");
console.log(output);

let data;

try {
  const jsonMatch = output.match(/\{[\s\S]*\}/);

  if (!jsonMatch) {
    throw new Error("No JSON found in AI response.");
  }

  data = JSON.parse(jsonMatch[0]);
} catch (err) {
  console.error("========== PARSE ERROR ==========");
  console.error(err);

  return NextResponse.json(
    {
      success: false,
      message: "Failed to parse AI response.",
    },
    {
      status: 500,
    }
  );
}
   const destination =
      data.destination || "Not Specified";

    const duration =
      data.duration || "Not Specified";

    const budget =
      data.budget || "Not Specified";

    const travelers =
      data.travelers || "Not Specified";

    const itinerary =
      data.itineraryMarkdown || "";

    const structured =
      data.structured || {
        overview: "",
        bestTime: "",
        weather: {
          temperature: "",
          condition: "",
        },
        budgetBreakdown: {
          hotel: "",
          food: "",
          transport: "",
          shopping: "",
          emergency: "",
        },
        packing: [],
        hotels: [],
        itinerary: [],
      };

    // ==========================
    // SAVE TRIP TO DATABASE

    // ==========================
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  destination
)}`;

let imageUrl = "";

try {
  const imageResponse = await fetch(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(
      `${destination} famous tourist places`
    )}&per_page=1`,
    {
      headers: {
        Authorization: process.env.PEXELS_API_KEY!,
      },
    }
  );

  if (imageResponse.ok) {
    const imageData = await imageResponse.json();

    if (imageData.photos?.length > 0) {
      imageUrl =
        imageData.photos[0].src.landscape ||
        imageData.photos[0].src.large ||
        "";
    }
  }
} catch (err) {
  console.error("Pexels Image Error:", err);
}

    const savedTrip = await Trip.create({
  userId: user.id,
  prompt,

  destination,

  duration,

  budget,

  travelers,

  itinerary,

  imageUrl,

  mapsUrl,

  structured,
  preferences,
  shareToken: randomUUID(),
});

    // ==========================
    // GOOGLE MAP URL
    // ==========================

     // ==========================
    // RETURN RESPONSE
    // ==========================

    return NextResponse.json({
      success: true,

      message: "Trip generated successfully.",

      itinerary,

      structured,

      trip: {
        _id: savedTrip._id,

        prompt: savedTrip.prompt,

        destination: savedTrip.destination,

        duration: savedTrip.duration,

        budget: savedTrip.budget,

        travelers: savedTrip.travelers,

        mapsUrl,
        shareToken: savedTrip.shareToken,

        createdAt: savedTrip.createdAt,
      },
    });  
  } catch (error: any) {
    console.error("========== OPENAI ERROR ==========");
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message || "Failed to generate trip.",
      },
      {
        status: 500,
      }
    );
  }
}
