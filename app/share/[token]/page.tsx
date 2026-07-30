import { notFound } from "next/navigation";
import Link from "next/link";
import { headers } from "next/headers";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

async function getSharedTrip(token: string) {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || "http";
  const baseUrl = `${protocol}://${host}`;
  const response = await fetch(`${baseUrl}/api/trips/share/${token}`, { cache: "no-store" });
  if (!response.ok) return null;
  const data = await response.json();
  return data.success ? data.trip : null;
}

export default async function SharedTripPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const trip = await getSharedTrip(token);
  if (!trip) notFound();

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl">
        {trip.imageUrl && <img src={trip.imageUrl} alt={trip.destination} className="h-72 w-full object-cover" />}
        <div className="p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-600">Shared trip plan</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">{trip.destination}</h1>
          <div className="mt-5 grid gap-3 text-slate-700 sm:grid-cols-3">
            <p className="rounded-xl bg-slate-50 p-4"><span className="block text-sm text-slate-500">Duration</span>{trip.duration}</p>
            <p className="rounded-xl bg-slate-50 p-4"><span className="block text-sm text-slate-500">Budget</span>₹{trip.budget}</p>
            <p className="rounded-xl bg-slate-50 p-4"><span className="block text-sm text-slate-500">Travelers</span>{trip.travelers}</p>
          </div>
          <section className="prose prose-slate mt-8 max-w-none"><ReactMarkdown remarkPlugins={[remarkGfm]}>{trip.itinerary}</ReactMarkdown></section>
          <Link href="/" className="mt-8 inline-block rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white">Plan your own trip</Link>
        </div>
      </article>
    </main>
  );
}
