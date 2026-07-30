"use client";

import { MapPin, Navigation, Plane } from "lucide-react";

export default function MapSection() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Travel Map
          </h2>
          <p className="text-slate-500">
            Your upcoming destinations and routes
          </p>
        </div>

        <button className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
          Open Map
        </button>
      </div>

      {/* Placeholder */}
      <div className="relative flex h-[420px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100">
        <div className="text-center">
          <Navigation className="mx-auto text-blue-600" size={60} />

          <h3 className="mt-4 text-2xl font-semibold">
            Google Maps Integration
          </h3>

          <p className="mt-2 text-slate-500">
            Live map will appear here after API integration.
          </p>
        </div>

        {/* Sample Pins */}
        <div className="absolute left-20 top-16 text-red-500">
          <MapPin size={28} />
        </div>

        <div className="absolute right-24 bottom-24 text-green-600">
          <Plane size={28} />
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 text-blue-600">
          <MapPin size={28} />
        </div>
      </div>
    </div>
  );
}