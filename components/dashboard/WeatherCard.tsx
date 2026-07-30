"use client";

import { CloudSun, MapPin } from "lucide-react";

export default function WeatherCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-xl transition">

      <div className="flex items-center justify-between">

        <CloudSun
          size={38}
          className="text-yellow-500"
        />

        <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
          Live
        </span>

      </div>

      <h2 className="mt-5 text-5xl font-bold">
        28°
      </h2>

      <p className="mt-2 text-slate-500">
        Sunny
      </p>

      <div className="mt-6 flex items-center gap-2 text-slate-500">

        <MapPin size={16} />

        Goa, India

      </div>

    </div>
  );
}