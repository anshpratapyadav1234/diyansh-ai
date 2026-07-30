import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const destination = searchParams.get("destination");

    if (!destination) {
      return NextResponse.json(
        {
          success: false,
          message: "Destination is required",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Google Maps API Key not found",
        },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        destination
      )}&key=${apiKey}`,
      {
        next: {
          revalidate: 86400,
        },
      }
    );

    const data = await response.json();

    if (
      data.status !== "OK" ||
      !data.results ||
      data.results.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Location not found",
        },
        { status: 404 }
      );
    }

    const location = data.results[0].geometry.location;

    return NextResponse.json({
      success: true,
      lat: location.lat,
      lng: location.lng,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}