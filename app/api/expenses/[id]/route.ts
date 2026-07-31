import { NextRequest, NextResponse } from "next/server";
import {connectDB }from "@/lib/mongodb";
import Expense from "@/models/Expense";
import Trip from "@/models/Trip";
import { getAuthUser } from "@/lib/auth";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const user = getAuthUser(request);
    if (!user) return NextResponse.json({ success: false, message: "Sign in required." }, { status: 401 });

    const { id } = await params;

    const expense = await Expense.findById(id);
    if (!expense || !await Trip.exists({ _id: expense.tripId, userId: user.id })) return NextResponse.json({ success: false, message: "Expense not found." }, { status: 404 });
    await Expense.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete expense",
      },
      { status: 500 }
    );
  }
}
