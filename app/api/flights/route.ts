import { NextRequest, NextResponse } from "next/server";
import { getAirportCode } from "@/lib/airport";

const API_KEY = process.env.SEARCHAPI_API_KEY!;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const date = searchParams.get("date");

    if (!from || !to || !date) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required parameters.",
        },
        { status: 400 }
      );
    }

    const departureId = getAirportCode(from);
    const arrivalId = getAirportCode(to);

    if (!departureId || !arrivalId) {
      return NextResponse.json(
        {
          success: false,
          message: "Airport not found.",
        },
        { status: 404 }
      );
    }

    const url = new URL("https://www.searchapi.io/api/v1/search");

    url.searchParams.set("engine", "google_flights");
    url.searchParams.set("flight_type", "one_way");
    url.searchParams.set("departure_id", departureId);
    url.searchParams.set("arrival_id", arrivalId);
    url.searchParams.set("outbound_date", date);
    url.searchParams.set("gl", "in");
    url.searchParams.set("hl", "en");
    url.searchParams.set("currency", "INR");
    url.searchParams.set("api_key", API_KEY);

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("SearchAPI request failed");
    }

    const data = await response.json();

    const flights = (data.best_flights || []).map((flight: any) => {
      console.log("SEARCH API RESPONSE:");
console.log(JSON.stringify(data, null, 2));
console.log("Departure:", departureId);
console.log("Arrival:", arrivalId);
console.log("Date:", date);
      const firstFlight = flight.flights?.[0];

      return {
        airline: firstFlight?.airline,
        airlineLogo: firstFlight?.airline_logo,
        flightNumber: firstFlight?.flight_number,

        departureAirport:
          firstFlight?.departure_airport?.id,

        departureTime:
          firstFlight?.departure_airport?.time,

        arrivalAirport:
          firstFlight?.arrival_airport?.id,

        arrivalTime:
          firstFlight?.arrival_airport?.time,

        duration:
          flight.total_duration
            ? `${Math.floor(flight.total_duration / 60)}h ${
                flight.total_duration % 60
              }m`
            : "N/A",

        price: `₹${flight.price}`,

        stops:
          flight.flights.length === 1
            ? "Non-stop"
            : `${flight.flights.length - 1} Stop`,

        travelClass:
          firstFlight?.travel_class,

        airplane:
          firstFlight?.airplane,
          bookingUrl: `https://www.google.com/travel/flights?hl=en`,
      };
     
    });

    return NextResponse.json({
      success: true,
      flights,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch live flights.",
      },
      { status: 500 }
    );
  }
}