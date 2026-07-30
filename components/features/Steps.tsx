"use client";

import { MessageSquare, Map, Plane } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell AI Your Dream",
    description:
      "Chat with DIYANSH AI about your ideal trip — destination, budget, duration, and interests.",
    icon: MessageSquare,
    color: "text-blue-600",
    bg: "bg-blue-50",
    badge: "bg-blue-600",
  },
  {
    number: "02",
    title: "Get Instant Itinerary",
    description:
      "AI generates a complete personalized itinerary with accommodations, activities, and routes.",
    icon: Map,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    badge: "bg-emerald-600",
  },
  {
    number: "03",
    title: "Book & Explore",
    description:
      "Confirm your bookings with one tap and receive real-time updates throughout your journey.",
    icon: Plane,
    color: "text-orange-500",
    bg: "bg-orange-50",
    badge: "bg-orange-500",
  },
];

export default function Steps() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <h2 className="text-5xl font-bold text-slate-900">
            Plan Your Trip in 3 Simple Steps
          </h2>

          <p className="mt-5 text-xl text-slate-500">
            From idea to adventure in just a few clicks.
          </p>
        </div>

        <div className="relative mt-24 grid gap-12 md:grid-cols-3">

          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-[2px] bg-slate-200 z-0" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="relative">

                  <div
                    className={`w-24 h-24 rounded-3xl ${step.bg} flex items-center justify-center shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl`}
                  >
                    <Icon className={`${step.color}`} size={38} />
                  </div>

                  <div
                    className={`absolute -top-3 -right-3 ${step.badge} text-white text-sm font-bold px-3 py-1 rounded-xl shadow`}
                  >
                    {step.number}
                  </div>

                </div>

                <h3 className="mt-10 text-3xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-5 text-lg leading-8 text-slate-600 max-w-sm">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}