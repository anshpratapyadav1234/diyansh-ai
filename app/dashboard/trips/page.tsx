"use client";

import { useState } from "react";
import MyTrips from "@/components/dashboard/MyTrips";
import Link from "next/link";
import { ArrowLeft, Plane } from "lucide-react";

export default function TripsPage() {
  const [refreshTrigger] = useState(0);

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl p-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              🌍 My Trips
            </h1>

            <p className="mt-2 text-slate-600">
              View, manage, and organize all your AI-generated travel plans.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <ArrowLeft size={18} />
              Dashboard
            </Link>

            <Link
              href="/dashboard/planner"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plane size={18} />
              New Trip
            </Link>
          </div>
        </div>

        {/* Trips */}
        <MyTrips refreshTrigger={refreshTrigger} />
      </div>
    </main>
  );
}