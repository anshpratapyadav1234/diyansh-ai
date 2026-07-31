"use client";

import {
  Bot,
  Map,
  DollarSign,
  Route,
  Globe,
  Mic,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Bot,
    title: "AI Travel Assistant",
    description:
      "Chat with our intelligent AI to plan every detail of your perfect trip — from visa requirements to hidden gems.",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
  },
  {
    icon: Map,
    title: "Smart Itinerary Builder",
    description:
      "Generate personalized day-by-day itineraries optimized for your interests, budget, and travel style.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
  },
  {
    icon: DollarSign,
    title: "Budget Intelligence",
    description:
      "Real-time cost tracking, expense predictions, and smart savings suggestions to maximize your travel budget.",
    color: "from-orange-500 to-yellow-500",
    bg: "bg-orange-50",
  },
  {
    icon: Route,
    title: "Route Optimizer",
    description:
      "Compare flights, trains, buses, and rental cars across hundreds of providers to find the perfect route.",
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-50",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description:
      "Access information on 190+ countries, 50,000+ destinations, and millions of curated travel experiences.",
    color: "from-red-500 to-rose-500",
    bg: "bg-red-50",
  },
  {
    icon: Mic,
    title: "Voice Navigation",
    description:
      "Hands-free travel planning with our advanced voice assistant that understands natural conversations.",
    color: "from-teal-500 to-green-500",
    bg: "bg-teal-50",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Badge */}

        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-600">
            ⚡ Powerful Features
          </div>
        </div>

        {/* Heading */}

        <h2 className="text-center text-5xl font-bold text-slate-900 leading-tight">
          Everything You Need
          <br />
          to Travel Smarter
        </h2>

        <p className="mt-6 text-center text-xl text-slate-500 max-w-3xl mx-auto leading-9">
          From AI-powered planning to real-time budget tracking —
          DIYANSH AI handles every aspect of your journey.
        </p>

        {/* Cards */}

        <div className="grid gap-8 mt-20 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <div
                key={index}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-blue-200"
              >

                <div
                  className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-8`}
                >

                  <div
                    className={`rounded-xl bg-gradient-to-r ${feature.color} p-3 text-white transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`}
                  >
                    <Icon size={28} />
                  </div>

                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-5 text-slate-600 leading-8 text-lg">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-blue-600 opacity-0 transition-all duration-300 group-hover:opacity-100">

                  Learn More

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>

                </div>

              </div>

            );

          })}          
        </div>

        {/* Bottom CTA */}

        <div className="mt-20 flex justify-center">
          <Link href="/dashboard/planner" className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40">
            Explore All Features
          </Link>
        </div>

      </div>
    </section>
  );
}
