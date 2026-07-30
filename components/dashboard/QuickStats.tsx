"use client";

import { useEffect, useState } from "react";
import { MapPinned, Globe2, CalendarDays } from "lucide-react";

interface Trip {
  _id: string;
  destination: string;
  createdAt: string;
}

export default function QuickStats({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [totalTrips, setTotalTrips] = useState(0);
  const [countries, setCountries] = useState(0);
  const [recentTrips, setRecentTrips] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/trips", {
          cache: "no-store",
        });

        const data = await res.json();

        if (data.success) {
          const trips: Trip[] = data.trips;

          setTotalTrips(trips.length);

          // Count unique destinations
          const uniqueDestinations = new Set(
            trips.map((trip) => trip.destination)
          );
          setCountries(uniqueDestinations.size);

          // Trips created in the last 30 days
          const now = new Date();

          const recent = trips.filter((trip) => {
            const created = new Date(trip.createdAt);

            const diff =
              (now.getTime() - created.getTime()) /
              (1000 * 60 * 60 * 24);

            return diff <= 30;
          });

          setRecentTrips(recent.length);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [refreshTrigger]);

  const stats = [
    {
      title: "Total Trips",
      value: loading ? "--" : totalTrips,
      subtitle: "Trips in MongoDB",
      icon: MapPinned,
      color: "from-blue-600 to-cyan-500",
    },
    {
      title: "Destinations",
      value: loading ? "--" : countries,
      subtitle: "Unique destinations",
      icon: Globe2,
      color: "from-green-500 to-emerald-400",
    },
    {
      title: "Recent Trips",
      value: loading ? "--" : recentTrips,
      subtitle: "Created in last 30 days",
      icon: CalendarDays,
      color: "from-purple-600 to-pink-500",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {stats.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r ${card.color} text-white`}
            >
              <Icon size={28} />
            </div>

            <h3 className="mt-6 text-lg font-semibold text-slate-500">
              {card.title}
            </h3>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {card.value}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </section>
  );
}
