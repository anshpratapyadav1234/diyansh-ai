"use client";

import {
  CalendarDays,
  MapPin,
  Wallet,
  Clock,
} from "lucide-react";

const itinerary = [
  {
    day: "Day 1",
    title: "Arrival & Baga Beach",
    time: "10:00 AM",
  },
  {
    day: "Day 2",
    title: "Fort Aguada",
    time: "09:00 AM",
  },
  {
    day: "Day 3",
    title: "Dudhsagar Waterfall",
    time: "08:00 AM",
  },
  {
    day: "Day 4",
    title: "Cruise Dinner",
    time: "07:00 PM",
  },
];

export default function TripResult() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold">
        ✨ AI Generated Itinerary
      </h2>

      <p className="mt-2 text-slate-500">
        Personalized travel plan created by AI.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-blue-50 p-5">
          <MapPin className="text-blue-600" />
          <h3 className="mt-3 font-semibold">Destination</h3>
          <p>Goa</p>
        </div>

        <div className="rounded-2xl bg-green-50 p-5">
          <CalendarDays className="text-green-600" />
          <h3 className="mt-3 font-semibold">Duration</h3>
          <p>4 Days</p>
        </div>

        <div className="rounded-2xl bg-purple-50 p-5">
          <Wallet className="text-purple-600" />
          <h3 className="mt-3 font-semibold">Estimated Budget</h3>
          <p>₹28,500</p>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        {itinerary.map((item) => (
          <div
            key={item.day}
            className="flex items-center justify-between rounded-2xl border p-5"
          >
            <div>
              <h3 className="font-bold">{item.day}</h3>
              <p className="text-slate-500">{item.title}</p>
            </div>

            <div className="flex items-center gap-2 text-blue-600">
              <Clock size={18} />
              {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}