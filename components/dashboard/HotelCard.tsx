"use client";

import { Hotel } from "lucide-react";

export default function HotelCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-xl transition">

      <Hotel size={38} className="text-purple-600" />

      <h2 className="mt-5 text-3xl font-bold">
        Sea View Resort
      </h2>

      <p className="mt-2 text-slate-500">
        ★★★★★ • Goa
      </p>

      <div className="mt-6 rounded-xl bg-purple-50 p-3">

        <p className="font-semibold text-purple-700">
          ₹4,800 / night
        </p>

      </div>

    </div>
  );
}