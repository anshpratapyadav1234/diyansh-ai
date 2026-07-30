import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import PDFDownloadButton from "@/components/trips/PDFDownloadButton";
import DestinationImage from "@/components/trips/DestinationImage";
import TripActions from "@/components/trips/TripActions";
import TripCompanion from "@/components/trips/TripCompanion";
import TripToolkit from "@/components/trips/TripToolkit";

async function getTrip(id: string) {
  const res = await fetch(
    `http://localhost:3000/api/trips/${id}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  if (!data.success) return null;

  return data.trip;
}

export default async function TripDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trip = await getTrip(id);

  if (!trip) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <section id="trip-details" className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl">

        <DestinationImage
  destination={trip.destination}
  imageUrl={trip.imageUrl}
/>

        <div className="p-8">

          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>
              <h1 className="text-4xl font-bold">
                🌍 {trip.destination}
              </h1>

              <p className="mt-2 text-slate-500">
                AI Generated Travel Itinerary
              </p>
            </div>

            <div className="flex gap-3">
              <PDFDownloadButton />

              <Link
                href="/dashboard"
                className="rounded-xl bg-slate-800 px-5 py-3 font-semibold text-white hover:bg-slate-900"
              >
                ← Back
              </Link>
            </div>

          </div>

          {trip.details?.images?.length > 0 && (
            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold">📸 Destination Gallery</h2>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {trip.details.images.slice(0, 6).map((image: { id?: string | number; landscape?: string; image?: string }, index: number) => (
                  <img key={image.id ?? index} src={image.landscape || image.image} alt={trip.destination} className="h-48 w-full rounded-2xl object-cover" />
                ))}
              </div>
            </section>
          )}

          {trip.details?.weather && (
            <section className="mb-8 rounded-2xl bg-sky-50 p-6">
              <h2 className="text-2xl font-bold">🌤 Saved weather snapshot</h2>
              <p className="mt-3 text-xl font-semibold text-sky-700">{trip.details.weather.temperature}°C · {trip.details.weather.condition}</p>
              <p className="mt-1 text-slate-600">Feels like {trip.details.weather.feelsLike}°C · Humidity {trip.details.weather.humidity}%</p>
            </section>
          )}

          {trip.structured?.hotels?.length > 0 && (
            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold">🏨 Recommended hotels</h2>
              <div className="grid gap-4 md:grid-cols-3">{trip.structured.hotels.map((hotel: { name: string; rating: string; price: string }, index: number) => <div key={index} className="rounded-2xl border p-5"><h3 className="font-bold">{hotel.name}</h3><p className="mt-2 text-slate-600">⭐ {hotel.rating}</p><p className="mt-2 font-semibold text-green-700">{hotel.price}</p></div>)}</div>
            </section>
          )}

          <div className="mb-8 grid gap-5 md:grid-cols-4">

            <div className="rounded-xl bg-slate-50 p-5 shadow">
              <p className="text-sm text-slate-500">
                Duration
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {trip.duration}
              </h3>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 shadow">
              <p className="text-sm text-slate-500">
                Budget
              </p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">
                ₹{trip.budget}
              </h3>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 shadow">
              <p className="text-sm text-slate-500">
                Travelers
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {trip.travelers}
              </h3>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 shadow">
              <p className="text-sm text-slate-500">
                Created
              </p>

              <h3 className="mt-2 text-xl font-bold">
                {new Date(
                  trip.createdAt
                ).toLocaleDateString("en-IN")}
              </h3>
            </div>

          </div>

          <div className="rounded-2xl bg-slate-50 p-8 shadow">

            <h2 className="mb-6 text-3xl font-bold">
              🗺️ Trip Itinerary
            </h2>

            <div className="prose prose-slate max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
              >
                {trip.itinerary}
              </ReactMarkdown>
            </div>

          </div>

          <TripActions itinerary={trip.itinerary} destination={trip.destination} />

          <TripCompanion
            tripId={trip._id}
            destination={trip.destination}
            itinerary={trip.itinerary}
            shareToken={trip.shareToken}
            initialCollaborators={trip.collaborators}
            initialVotes={trip.votes}
            initialDocuments={trip.documents}
            packing={trip.structured?.packing}
            itineraryDays={trip.structured?.itinerary}
            structured={trip.structured}
          />

          <TripToolkit
            tripId={trip._id}
            departureDate={trip.details?.departureDate}
            budget={trip.budget}
            details={trip.details}
          />

        </div>

      </section>
    </main>
  );
}
