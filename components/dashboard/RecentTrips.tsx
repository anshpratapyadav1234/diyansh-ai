"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";

export default function RecentTrips() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Recent Trips
      </h2>

      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
        <MapPin className="mx-auto mb-4 h-12 w-12 text-slate-400" />

        <h3 className="text-lg font-semibold text-slate-800">
          View Your Trips
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Your recent trips are available in the My Trips section.
        </p>

        <Link
          href="/dashboard/trips"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
        >
          Open My Trips
        </Link>
      </div>
    </div>
  );
}