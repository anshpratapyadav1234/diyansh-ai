"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight } from "lucide-react";

type Trip = { destination: string; createdAt: string; budget: string };

export default function WelcomeBanner({ refreshTrigger }: { refreshTrigger: number }) {
  const router = useRouter(); const [name, setName] = useState("Traveler"); const [trips, setTrips] = useState<Trip[]>([]);
  useEffect(() => { Promise.all([fetch("/api/account").then((response) => response.json()), fetch("/api/trips", { cache: "no-store" }).then((response) => response.json())]).then(([account, tripData]) => { if (account.success) setName(account.user.fullName || "Traveler"); if (tripData.success) setTrips(tripData.trips); }).catch(console.error); }, [refreshTrigger]);
  const destinations = new Set(trips.map((trip) => trip.destination.toLowerCase()).filter(Boolean)).size; const totalBudget = trips.reduce((sum, trip) => sum + Number(String(trip.budget).replace(/[^\d]/g, "")), 0);
  const stats = [[String(trips.length), "Trips planned"], [String(destinations), "Destinations"], [trips.length ? new Date(trips[0].createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric" }) : "—", "Latest trip"], [totalBudget ? `₹${totalBudget.toLocaleString("en-IN")}` : "₹0", "Planned budget"]];
  return <section className="rounded-3xl bg-gradient-to-r from-[#162848] via-[#20457B] to-[#1C8BD9] p-8 text-white shadow-xl"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"><div><p className="mb-3 flex items-center gap-2 font-medium text-cyan-200"><Sparkles size={18} /> AI Travel Assistant</p><h1 className="text-4xl font-bold leading-tight md:text-5xl">Welcome back,<br />{name} 👋</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Create a personalized itinerary, then manage your hotels, flights, expenses and day-by-day activities in one place.</p><button onClick={() => router.push("/dashboard/planner")} className="mt-8 flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-[#162848] transition hover:scale-105">Start AI Planning <ArrowRight size={18} /></button></div><div className="grid grid-cols-2 gap-5">{stats.map(([value, label]) => <div key={label} className="min-w-36 rounded-2xl bg-white/10 p-6 backdrop-blur"><h3 className="text-3xl font-bold">{value}</h3><p className="mt-2 text-cyan-100">{label}</p></div>)}</div></div></section>;
}
