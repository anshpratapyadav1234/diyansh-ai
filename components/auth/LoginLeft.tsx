"use client";

import Image from "next/image";
import { Plane } from "lucide-react";

export default function LoginLeft() {
  return (
    <div className="hidden lg:flex w-1/2 flex-col justify-between bg-[#162B52] p-12 text-white">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
          <Plane size={20} />
        </div>

        <h1 className="text-3xl font-bold">
          DIYANSH <span className="text-blue-400">AI</span>
        </h1>
      </div>

      {/* Main Content */}
      <div>
        <div className="overflow-hidden rounded-3xl">
          <Image
            src="/images/login/login-banner.jpg"
            alt="Travel"
            width={700}
            height={500}
            priority
            className="h-[360px] w-full rounded-3xl object-cover"
          />
        </div>

        <h2 className="mt-10 text-5xl font-bold leading-tight">
          Plan Your Dream Trip with AI
        </h2>

        <p className="mt-5 text-xl leading-8 text-slate-300">
          Join 50,000+ travelers who use DIYANSH AI to create
          personalized itineraries in minutes.
        </p>
      </div>      {/* Bottom Stats */}
      <div className="flex items-center justify-between border-t border-slate-700 pt-8 text-slate-300">
        <div>
          <h3 className="text-2xl font-bold text-white">4.9★</h3>
          <p className="text-sm">App Rating</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white">190+</h3>
          <p className="text-sm">Countries</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white">50K+</h3>
          <p className="text-sm">Trips</p>
        </div>
      </div>
    </div>
  );
}