import { NextResponse } from "next/server";

// The active trip-planning endpoint is /api/generate-trip.
export async function POST() {
  return NextResponse.json(
    { success: false, message: "Use /api/generate-trip for trip planning." },
    { status: 410 }
  );
}
