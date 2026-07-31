import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Trip from "@/models/Trip";
import { getAuthUser } from "@/lib/auth";
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ success: false, message: "Sign in required." }, { status: 401 });

    const { id } = await context.params;

    const body = await req.json();

if (
  !body.destination ||
  !body.duration ||
  !body.budget ||
  !body.travelers
) {
  return NextResponse.json(
    {
      success: false,
      message: "All fields are required.",
    },
    {
      status: 400,
    }
  );
}

    const updatedTrip = await Trip.findOneAndUpdate(
      { _id: id, userId: user.id },
      {
        destination: body.destination,
        duration: body.duration,
        budget: body.budget,
        travelers: body.travelers,
      },
      {
        new: true,
      }
    );

    if (!updatedTrip) {
      return NextResponse.json(
        {
          success: false,
          message: "Trip not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      trip: updatedTrip,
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

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ success: false, message: "Sign in required." }, { status: 401 });

    const { id } = await context.params;

    const trip = await Trip.findOne({ _id: id, userId: user.id });

    if (!trip) {
      return NextResponse.json(
        {
          success: false,
          message: "Trip not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      trip,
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

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ success: false, message: "Sign in required." }, { status: 401 });

    const { id } = await context.params;

    const deletedTrip = await Trip.findOneAndDelete({ _id: id, userId: user.id });

    if (!deletedTrip) {
      return NextResponse.json(
        {
          success: false,
          message: "Trip not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Trip deleted successfully",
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

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ success: false, message: "Sign in required." }, { status: 401 });
    const { id } = await context.params;
    const body = await req.json();
    const allowed = ["structured", "details", "preferences", "collaborators", "votes", "documents"] as const;
    const update = Object.fromEntries(
      allowed.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])
    );

    if (Object.keys(update).length === 0) {
      return NextResponse.json({ success: false, message: "No supported updates provided." }, { status: 400 });
    }

    const trip = await Trip.findOneAndUpdate({ _id: id, userId: user.id }, update, { new: true });
    if (!trip) {
      return NextResponse.json({ success: false, message: "Trip not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, trip });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
