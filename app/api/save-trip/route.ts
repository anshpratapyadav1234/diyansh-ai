import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";
import { getAuthUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ success: false, message: "Sign in to save a trip." }, { status: 401 });

    const body = await req.json();

   const destination = body.destination?.trim();
const duration = body.duration?.trim();
const budget = Number(body.budget);
const travelers = Number(body.travelers);
const prompt = body.prompt?.trim();
const itinerary = body.itinerary?.trim();

if (
  !destination ||
  destination === "Suggested Destination"
) {
  return NextResponse.json(
    {
      success: false,
      message: "Please enter a valid destination.",
    },
    { status: 400 }
  );
}

if (!duration) {
  return NextResponse.json(
    {
      success: false,
      message: "Duration is required.",
    },
    { status: 400 }
  );
}

if (!budget || budget <= 0) {
  return NextResponse.json(
    {
      success: false,
      message: "Please enter a valid budget.",
    },
    { status: 400 }
  );
}

if (!travelers || travelers <= 0) {
  return NextResponse.json(
    {
      success: false,
      message: "Please enter the number of travelers.",
    },
    { status: 400 }
  );
}

if (!itinerary) {
  return NextResponse.json(
    {
      success: false,
      message: "AI itinerary was not generated.",
    },
    { status: 400 }
  );
}

const trip = await Trip.create({
  userId: user.id,
  destination,
  duration,
  budget,
  travelers,
  prompt: prompt || "",
  itinerary,
});

    return NextResponse.json({
      success: true,
      trip,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}
