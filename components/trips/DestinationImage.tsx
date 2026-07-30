"use client";

import Image from "next/image";

interface DestinationImageProps {
  destination: string;
  imageUrl: string;
}

export default function DestinationImage({
  destination,
  imageUrl,
}: DestinationImageProps) {
  if (!imageUrl) {
    return (
      <div className="mb-10 flex h-[350px] items-center justify-center rounded-3xl bg-slate-200 md:h-[500px]">
        <p className="text-xl font-semibold text-slate-600">
          No image available
        </p>
      </div>
    );
  }

  return (
    <div className="relative mb-10 h-[350px] overflow-hidden rounded-3xl shadow-2xl md:h-[500px]">
      <Image
        src={imageUrl}
        alt={destination}
        fill
        priority
        sizes="100vw"
        unoptimized
        className="object-cover transition-transform duration-700 hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <div className="absolute bottom-10 left-10 z-10">
        <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
          DIYANSH AI
        </span>

        <h1 className="mt-5 text-5xl font-extrabold text-white">
          🌍 {destination}
        </h1>

        <p className="mt-3 max-w-2xl text-lg text-slate-200">
          Discover attractions, hotels, restaurants, local food,
          shopping, transport, hidden gems and complete AI-powered travel
          planning.
        </p>
      </div>
    </div>
  );
}