"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditTripPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("");

  useEffect(() => {
    loadTrip();
  }, []);

  async function loadTrip() {
    try {
      const res = await fetch(`/api/trips/${id}`);

      const data = await res.json();

      if (data.success) {
        setDestination(data.trip.destination);
        setDuration(data.trip.duration);
        setBudget(data.trip.budget);
        setTravelers(data.trip.travelers);
      } else {
        alert("Trip not found");
        router.push("/dashboard/trips");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load trip.");
    } finally {
      setLoading(false);
    }
  }
    async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (
      !destination ||
      !duration ||
      !budget ||
      !travelers
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setSaving(true);

      const res = await fetch(`/api/trips/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          duration,
          budget,
          travelers,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Trip updated successfully.");

        router.push("/dashboard/trips");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update trip.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-3xl bg-white p-10 shadow-lg">
          <h2 className="text-2xl font-bold">
            Loading Trip...
          </h2>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10">

      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">

        <h1 className="mb-8 text-4xl font-bold">
          ✏️ Edit Trip
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>

            <label className="mb-2 block font-semibold">
              Destination
            </label>

            <input
              value={destination}
              onChange={(e) =>
                setDestination(e.target.value)
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">
              Duration
            </label>

            <input
              value={duration}
              onChange={(e) =>
                setDuration(e.target.value)
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">
              Budget
            </label>

            <input
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">
              Travelers
            </label>

            <input
              value={travelers}
              onChange={(e) =>
                setTravelers(e.target.value)
              }
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-500"
            />

          </div>
                    <div className="flex flex-col gap-4 pt-4 sm:flex-row">

            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "💾 Save Changes"}
            </button>

            <Link
              href="/dashboard/trips"
              className="flex-1 rounded-xl border border-slate-300 px-6 py-4 text-center font-semibold transition hover:bg-slate-100"
            >
              Cancel
            </Link>

          </div>

        </form>

      </div>

    </main>
  );
}