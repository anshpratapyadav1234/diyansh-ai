"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  RefreshCw,
  Eye,
  Trash2,
  MapPin,
  Calendar,
  Users,
  Wallet,
  PhoneCall,
} from "lucide-react";

interface EmergencyContact {
  name: string;
  phone: string;
  type?: string;
}

interface Trip {
  _id: string;
  destination: string;
  duration: string;
  budget: string;
  travelers: string;
  itinerary: string;
  createdAt: string;
  details?: {
    toolkit?: {
      emergencyContacts?: EmergencyContact[];
    };
  };
}

interface MyTripsProps {
  refreshTrigger: number;
  externalSearch?: string;
}

export default function MyTrips({
  refreshTrigger,
  externalSearch = "",
}: MyTripsProps) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [tripImages, setTripImages] = useState<Record<string, string>>({});

  function getEmergencyContact(trip: Trip) {
    const contacts = trip.details?.toolkit?.emergencyContacts ?? [];
    return contacts.find((contact) => contact.type === "Emergency contact") ?? contacts[0];
  }

  async function loadTrips() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/trips", {
        cache: "no-store",
      });

      const data = await res.json();

     if (data.success) {
  setTrips(data.trips);
  loadTripImages(data.trips);
} else {
  setError("Unable to load trips.");
}
    } catch (err) {
      console.error(err);
      setError("Unable to load trips.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrips();
  }, [refreshTrigger]);

  useEffect(() => {
    setSearch(externalSearch);
  }, [externalSearch]);

  async function deleteTrip(id: string) {
    const ok = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!ok) return;

    try {
      const res = await fetch(`/api/trips/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setTrips((prev) =>
          prev.filter((trip) => trip._id !== id)
        );
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete trip.");
    }
  }
async function loadTripImages(tripsData: Trip[]) {
  try {
    const results = await Promise.all(
      tripsData.map(async (trip) => {
        try {
          const res = await fetch(
            `/api/image?destination=${encodeURIComponent(trip.destination)}`
          );

          const data = await res.json();

         return {
  id: trip._id,
  image:
    data.success && data.images?.length > 0
      ? (data.images[0].landscape || data.images[0].image)
      : "/images/default-destination.jpg",
};
        } catch {
          return {
            id: trip._id,
            image: "/images/default-destination.jpg",
          };
        }
      })
    );

    const imageMap: Record<string, string> = {};

    results.forEach((item) => {
      imageMap[item.id] = item.image;
    });

    setTripImages(imageMap);
  } catch (error) {
    console.error("Failed to load destination images:", error);
  }
}
  const filteredTrips = useMemo(() => {
    const filtered = trips.filter((trip) =>
      trip.destination
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return (
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
          );

        case "budgetLow":
          return Number(a.budget) - Number(b.budget);

        case "budgetHigh":
          return Number(b.budget) - Number(a.budget);

        case "destination":
          return a.destination.localeCompare(
            b.destination
          );

        default:
          return (
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          );
      }
    });

    return filtered;
  }, [trips, search, sortBy]);  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-12 shadow-lg">
        <div className="flex flex-col items-center justify-center py-12">
          <RefreshCw className="h-10 w-10 animate-spin text-blue-600" />

          <h2 className="mt-6 text-2xl font-bold text-slate-800">
            Loading Trips...
          </h2>

          <p className="mt-2 text-slate-500">
            Please wait while we fetch your trips.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-white p-12 shadow-lg">
        <div className="text-center">

          <h2 className="text-3xl font-bold text-red-600">
            Unable to Load Trips
          </h2>

          <p className="mt-3 text-slate-500">
            {error}
          </p>

          <button
            onClick={loadTrips}
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Retry
          </button>

        </div>
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 shadow-lg">
        <div className="text-center">

          <div className="text-7xl">
            ✈️
          </div>

          <h2 className="mt-6 text-3xl font-bold">
            No Trips Found
          </h2>

          <p className="mt-3 text-slate-500">
            Create your first AI trip to start exploring the world.
          </p>

          <Link
            href="/dashboard/planner"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Create Trip
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg">

      {/* Header */}

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            🌍 My Trips
          </h2>

          <p className="mt-2 text-slate-500">
            Manage all your AI generated travel plans.
          </p>

        </div>

        <button
          onClick={loadTrips}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      {/* Search & Sort */}

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="relative w-full lg:max-w-md">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search destination..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
          />

        </div>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
        >
          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>

          <option value="budgetHigh">
            Budget High → Low
          </option>

          <option value="budgetLow">
            Budget Low → High
          </option>

          <option value="destination">
            Destination A-Z
          </option>

        </select>

      </div>      {filteredTrips.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 py-16 text-center">

          <div className="text-6xl">
            🔍
          </div>

          <h3 className="mt-6 text-2xl font-bold text-slate-800">
            No Matching Trips
          </h3>

          <p className="mt-3 text-slate-500">
            Try searching with another destination.
          </p>

        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {filteredTrips.map((trip) => (

            <div
              key={trip._id}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Card Header */}

             {/* Destination Image */}

<div className="relative h-56 w-full overflow-hidden">

  <Image
    src={
      tripImages[trip._id] ||
      "/images/default-destination.jpg"
    }
    alt={trip.destination}
    fill
    className="object-cover transition duration-500 hover:scale-105"
    sizes="(max-width:768px) 100vw, 33vw"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

    <div className="flex items-start justify-between">

      <div>

        <p className="text-xs uppercase tracking-widest text-blue-100">
          Destination
        </p>

        <h3 className="mt-2 text-3xl font-bold">
          {trip.destination}
        </h3>

        <p className="mt-2 text-sm text-blue-100">
          AI Generated Travel Plan
        </p>

      </div>

      <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-bold shadow-lg">
        Active
      </span>

    </div>

  </div>

</div>

              {/* Card Body */}
             <div className="space-y-5 p-6">

  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
    <div className="flex items-center gap-3">
      <Calendar size={18} className="text-blue-600" />
      <span className="font-medium">Duration</span>
    </div>
    <span className="font-bold">{trip.duration}</span>
  </div>

  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
    <div className="flex items-center gap-3">
      <Users size={18} className="text-green-600" />
      <span className="font-medium">Travelers</span>
    </div>
    <span className="font-bold">{trip.travelers}</span>
  </div>

  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
    <div className="flex items-center gap-3">
      <Wallet size={18} className="text-orange-500" />
      <span className="font-medium">Budget</span>
    </div>
    <span className="font-bold text-green-600">
      ₹{trip.budget}
    </span>
  </div>

  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
    <div className="flex items-center gap-3">
      <MapPin size={18} className="text-red-500" />
      <span className="font-medium">Location</span>
    </div>
    <span className="font-bold">{trip.destination}</span>
  </div>

  {getEmergencyContact(trip) && (() => {
    const contact = getEmergencyContact(trip)!;
    return (
      <a
        href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
        className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-3 transition hover:bg-red-100"
        aria-label={`Call ${contact.name} at ${contact.phone}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <PhoneCall size={18} className="shrink-0 text-red-600" />
          <div className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-red-600">Emergency contact</span>
            <span className="block truncate font-semibold text-slate-800">{contact.name}</span>
          </div>
        </div>
        <span className="ml-3 shrink-0 rounded-lg bg-red-600 px-3 py-2 text-sm font-bold text-white">Call</span>
      </a>
    );
  })()}

  <div className="border-t pt-4 text-sm text-slate-500">
    Created on{" "}
    <strong>
      {new Date(trip.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })}
    </strong>
  </div>
             
        <div className="mt-6 space-y-4">

  <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3">

    <span className="text-sm font-medium text-slate-600">
      Trip Status
    </span>

    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
      Ready to Travel
    </span>

  </div>

  <div className="grid grid-cols-3 gap-3">

    <Link
      href={`/trips/${trip._id}`}
      className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
    >
      <Eye size={18} />
      View
    </Link>

    <Link
      href={`/dashboard/trips/edit/${trip._id}`}
      className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 font-semibold text-white transition hover:bg-amber-600"
    >
      ✏️ Edit
    </Link>

    <button
      onClick={() => deleteTrip(trip._id)}
      className="flex items-center justify-center rounded-xl bg-red-600 py-3 text-white transition hover:bg-red-700"
    >
      <Trash2 size={18} />
    </button>

  </div>

</div>      

 

              </div>

            </div>

          ))}

        </div>
      )}    </div>
  );
}
