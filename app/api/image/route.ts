import { NextRequest, NextResponse } from "next/server";

const PEXELS_API_KEY = process.env.PEXELS_API_KEY!;

export async function GET(request: NextRequest) {
     if (!PEXELS_API_KEY) {
    return NextResponse.json(
      {
        success: false,
        message: "PEXELS_API_KEY is missing.",
      },
      { status: 500 }
    );
  }
  try {
    const { searchParams } = new URL(request.url);

    const destination = searchParams.get("destination");

    if (!destination) {
      return NextResponse.json(
        {
          success: false,
          message: "Destination is required.",
        },
        { status: 400 }
      );
    }

 const response = await fetch(
  `https://api.pexels.com/v1/search?query=${encodeURIComponent(
    `${destination} famous tourist places`
  )}&per_page=6`,
  {
    headers: {
      Authorization: PEXELS_API_KEY!,
    },
    next: {
      revalidate: 86400,
    },
  }
);

    if (!response.ok) {
      throw new Error("Failed to fetch image from Pexels.");
    }

    const data = await response.json();

   if (!data.photos || data.photos.length === 0) {
  return NextResponse.json({
    success: true,
    images: [
      {
        image:
          "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg",
        landscape:
          "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg",
        photographer: "Pexels",
        photographerUrl: "",
        pexelsUrl: "",
      },
    ],
  });
}

    return NextResponse.json({
  success: true,
  images: data.photos.map((photo: any) => ({
    id: photo.id,
    image: photo.src.large,
    landscape: photo.src.landscape,
    photographer: photo.photographer,
    photographerUrl: photo.photographer_url,
    pexelsUrl: photo.url,
  })), 
});
  } catch (error) {
    console.error("Pexels API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch destination image.",
      },
      { status: 500 }
    );
  }
}