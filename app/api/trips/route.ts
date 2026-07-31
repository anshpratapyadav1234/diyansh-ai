import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";
import { getAuthUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const user = getAuthUser(request);
    if (!user) return NextResponse.json({ success: false, message: "Sign in to view your trips." }, { status: 401 });

    const trips = await Trip.find({ userId: user.id }).sort({ createdAt: -1 });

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
