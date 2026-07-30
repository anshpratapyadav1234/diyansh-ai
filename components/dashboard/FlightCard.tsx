"use client";

import { Plane } from "lucide-react";

export default function FlightCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-xl transition">
      <Plane size={38} className="text-blue-600" />

      <h2 className="mt-5 text-3xl font-bold">
        Delhi → Goa
      </h2>

      <p className="mt-2 text-slate-500">
        IndiGo • 08:45 AM
      </p>

      <div className="mt-6 rounded-xl bg-blue-50 p-3">
        <p className="font-semibold text-blue-700">
          ₹6,250
        </p>
      </div>
    </div>
  );
}