import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string }> }
) {
  try {
    await connectDB();
    const { token } = await context.params;
    const trip = await Trip.findOne({ shareToken: token }).lean();

    if (!trip) {
      return NextResponse.json({ success: false, message: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, trip });
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Unable to load trip" },
      { status: 500 }
    );
  }
}
