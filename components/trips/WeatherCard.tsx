"use client";

import { useEffect, useState } from "react";

interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  icon: string;
  sunrise: number;
  sunset: number;
}

interface WeatherCardProps {
  destination: string;
}

export default function WeatherCard({ destination }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          `/api/weather?destination=${encodeURIComponent(destination)}`
        );

        const data = await res.json();

        if (data.success) {
          setWeather(data.weather);
        }
      } catch (error) {
        console.error("Weather fetch failed:", error);
      } finally {
        setLoading(false);
      }
    }

    if (destination) {
      fetchWeather();
    }
  }, [destination]);

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">🌤 Current Weather</h2>
        <p className="text-gray-500">Loading weather...</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">🌤 Current Weather</h2>
        <p className="text-red-500">Unable to load weather.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">🌤 Current Weather</h2>

      <div className="flex items-center gap-4">
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.condition}
          className="h-20 w-20"
        />

        <div>
          <h3 className="text-4xl font-bold">
            {Math.round(weather.temperature)}°C
          </h3>

          <p className="text-gray-600 capitalize">
            {weather.condition}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Feels Like</p>
          <p className="font-semibold">
            {Math.round(weather.feelsLike)}°C
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Humidity</p>
          <p className="font-semibold">
            {weather.humidity}%
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Wind</p>
          <p className="font-semibold">
            {weather.windSpeed} m/s
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-4">
          <p className="text-sm text-gray-500">Condition</p>
          <p className="font-semibold capitalize">
            {weather.condition}
          </p>
        </div>
      </div>
    </div>
  );
}