import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";

export async function GET() {
  try {
    await connectDB();

    const trips = await Trip.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      trips,
    });
  } catch (error: any) {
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