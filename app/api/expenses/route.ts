import { NextRequest, NextResponse } from "next/server";
import {connectDB} from "@/lib/mongodb";
import Expense from "@/models/Expense";

// GET - All expenses of a trip
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const tripId = req.nextUrl.searchParams.get("tripId");

    if (!tripId) {
      return NextResponse.json(
        {
          success: false,
          message: "Trip ID is required",
        },
        { status: 400 }
      );
    }

    const expenses = await Expense.find({ tripId }).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      expenses,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch expenses",
      },
      { status: 500 }
    );
  }
}

// POST - Add Expense
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const amount = Number(body.amount);

    if (
      !body.tripId ||
      !body.name?.trim() ||
      !body.category?.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Trip, name, category, and a valid amount are required.",
        },
        { status: 400 }
      );
    }

    const expense = await Expense.create({
      tripId: body.tripId,
      name: body.name.trim(),
      category: body.category.trim(),
      amount,
      paidBy: body.paidBy?.trim() || "You",
      splitWith: Array.isArray(body.splitWith)
        ? body.splitWith.filter((name: unknown) => typeof name === "string" && name.trim()).map((name: string) => name.trim())
        : [],
    });

    return NextResponse.json({
      success: true,
      expense,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create expense",
      },
      { status: 500 }
    );
  }
}
