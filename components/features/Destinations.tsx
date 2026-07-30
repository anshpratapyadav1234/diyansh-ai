"use client";

import Image from "next/image";
import { Heart, Star } from "lucide-react";

const destinations = [
  {
    title: "Santorini",
    country: "Greece",
    image: "/images/destinations/santorini.jpg",
    price: "₹1,02,000",
    rating: 4.9,
    badge: "Trending",
  },
  {
    title: "Bali",
    country: "Indonesia",
    image: "/images/destinations/bali.jpg",
    price: "₹74,000",
    rating: 4.8,
    badge: "Popular",
  },
  {
    title: "Tokyo",
    country: "Japan",
    image: "/images/destinations/tokyo.jpg",
    price: "₹1,29,000",
    rating: 4.9,
    badge: "Hot",
  },
  {
    title: "Maldives",
    country: "Maldives",
    image: "/images/destinations/maldives.jpg",
    price: "₹1,72,000",
    rating: 5.0,
    badge: "Luxury",
  },
  {
    title: "Paris",
    country: "France",
    image: "/images/destinations/paris.jpg",
    price: "₹1,08,000",
    rating: 4.7,
    badge: "Classic",
  },
  {
    title: "New York",
    country: "USA",
    image: "/images/destinations/newyork.jpg",
    price: "₹1,20,000",
    rating: 4.6,
    badge: "Urban",
  },
];

export default function Destinations() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-14">

          <div>

            <h2 className="text-5xl font-bold text-slate-900">
              Popular Destinations
            </h2>

            <p className="mt-4 text-xl text-slate-500">
              Curated by AI based on traveler preferences
            </p>

          </div>

          <button className="hidden md:flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-50 transition">
            View All →
          </button>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {destinations.map((item, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl group"
            >

              <div className="relative h-64 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
                  {item.badge}
                </span>

                <button className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-lg transition hover:scale-110">

                  <Heart
                    size={18}
                    className="text-red-500"
                  />

                </button>

              </div>

              <div className="p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-slate-500">
                      {item.country}
                    </p>

                  </div>

                  <div className="flex items-center gap-1 text-amber-500 font-semibold">

                    <Star
                      size={18}
                      fill="currentColor"
                    />

                    {item.rating}

                  </div>

                </div>

                <p className="mt-6 text-slate-500">
                  Starting from
                </p>

                <div className="mt-2 text-3xl font-bold text-blue-600">
                  {item.price}
                </div>              </div>

            </div>

          ))}

        </div>

        {/* Mobile Button */}

        <div className="mt-12 flex justify-center md:hidden">
          <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-50 transition">
            View All →
          </button>
        </div>

      </div>
    </section>
  );
}