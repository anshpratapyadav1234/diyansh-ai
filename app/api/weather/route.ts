import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.OPENWEATHER_API_KEY!;

export async function GET(request: NextRequest) {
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
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        destination
      )}&appid=${API_KEY}&units=metric`,
      {
        next: {
          revalidate: 1800,
        },
      }
    );

    if (!response.ok) {
  const errorText = await response.text();
  console.error("OpenWeather Response:", errorText);

  return NextResponse.json(
    {
      success: false,
      message: errorText,
    },
    { status: response.status }
  );
}

    const data = await response.json();

    return NextResponse.json({
      success: true,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind: data.wind.speed,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      country: data.sys.country,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch weather.",
      },
      { status: 500 }
    );
  }
}