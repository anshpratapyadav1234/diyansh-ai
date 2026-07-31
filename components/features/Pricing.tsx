"use client";

import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "₹0",
    period: "/month",
    description: "Perfect for getting started with AI travel planning.",
    popular: false,
    button: "Get Started Free",
    features: [
      "AI Travel Chat",
      "3 Saved Itineraries",
      "Basic Route Comparison",
      "Community Support",
    ],
  },
  {
    name: "Explorer",
    price: "₹999",
    period: "/month",
    description: "Best choice for frequent travelers.",
    popular: true,
    button: "Start Free Trial",
    features: [
      "Everything in Starter",
      "Unlimited Itineraries",
      "Budget Planner",
      "Hotel Recommendations",
      "Priority AI Response",
      "Email Support",
    ],
  },
  {
    name: "Premium",
    price: "₹2,499",
    period: "/month",
    description: "Advanced tools for professionals.",
    popular: false,
    button: "Start Premium",
    features: [
      "Everything in Explorer",
      "Voice Assistant",
      "Expense Tracker",
      "Offline Access",
      "Dedicated Support",
      "Early Access Features",
    ],
  },
];

function PricingCard({
  plan,
}: {
  plan: (typeof plans)[0];
}) {
  return (
    <div
      className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
        plan.popular
          ? "bg-blue-600 text-white border-blue-600 scale-105"
          : "bg-white border-slate-200"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-white">
          MOST POPULAR
        </div>
      )}

      <h3 className="text-3xl font-bold">
        {plan.name}
      </h3>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-5xl font-bold">
          {plan.price}
        </span>

        <span
          className={`mb-2 ${
            plan.popular
              ? "text-blue-100"
              : "text-slate-500"
          }`}
        >
          {plan.period}
        </span>
      </div>

      <Link href="/auth/signup"
        className={`mt-8 w-full rounded-xl py-4 font-semibold transition ${
          plan.popular
            ? "bg-white text-blue-600 hover:bg-slate-100"
            : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
        }`}
      >
        {plan.button}
      </Link>

      <div className="mt-8 space-y-4">
        {plan.features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <Check
              size={18}
              className={
                plan.popular
                  ? "text-white"
                  : "text-blue-600"
              }
            />

            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-24 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-600">
            <Sparkles size={18} />
            Pricing Plans
          </div>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Simple, Transparent Pricing
          </h2>

          <p className="mt-5 text-xl text-slate-500">
            Start free and upgrade whenever you need.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-lg">
            No hidden charges • Cancel anytime • Secure payments
          </p>
        </div>

      </div>
    </section>
  );
}
