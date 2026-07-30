"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { StructuredTrip, TripPreferences } from "@/types/trip";

import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import {
  Sparkles,
  Loader2,
  Copy,
  Download,
  MapPin,
  CalendarDays,
  Wallet,
  Users,
} from "lucide-react";

interface AIPlannerCardProps {
  onTripCreated?: () => void;
}

export default function AIPlannerCard({
  onTripCreated,
}: AIPlannerCardProps) {

  // ==========================
  // STATES
  // ==========================

  const [prompt, setPrompt] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [fromCity, setFromCity] = useState("");
const [departureDate, setDepartureDate] = useState("");
const tripTemplates = [
  { name: "Weekend getaway", prompt: "Plan a relaxed 3-day weekend getaway with great food, a scenic stay, and a balanced budget." },
  { name: "Family vacation", prompt: "Plan a family-friendly 5-day holiday with easy transport, kid-friendly activities, and comfortable hotels." },
  { name: "Honeymoon", prompt: "Plan a romantic 6-day honeymoon with beautiful stays, memorable dinners, and relaxed sightseeing." },
  { name: "Backpacking", prompt: "Plan a 7-day backpacking adventure with hostels, local transport, outdoor experiences, and a tight budget." },
  { name: "Pilgrimage", prompt: "Plan a comfortable spiritual trip with temple visits, practical travel timings, and suitable stays." },
];
const [preferences, setPreferences] = useState<TripPreferences>({
  travelStyle: "Balanced",
  interests: [],
  hotelPreference: "Comfort",
  foodPreference: "Any",
});

  // AI Extracted Values
const [tripId, setTripId] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("");

  // UI States

  const [loading, setLoading] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState("");
  const [structuredTrip, setStructuredTrip] =
  useState<StructuredTrip | null>(null);
  const [liveWeather, setLiveWeather] = useState<any>(null);
const [flights, setFlights] = useState<
  {
    airline: string;
    airlineLogo?: string;
    flightNumber?: string;

    departureAirport?: string;
    departureTime?: string;

    arrivalAirport?: string;
    arrivalTime?: string;

    duration: string;
    price: string;
    stops: string;

    travelClass?: string;
    airplane?: string;
    bookingUrl?: string;
  }[]
>([]);
const [flightSort, setFlightSort] = useState<"price" | "duration">("price");
const [nonStopOnly, setNonStopOnly] = useState(false);
const [expenseName, setExpenseName] = useState("");
const [expenseCategory, setExpenseCategory] = useState("Food");
const [expenseAmount, setExpenseAmount] = useState("");
const [expensePaidBy, setExpensePaidBy] = useState("You");
const [expenseSplitWith, setExpenseSplitWith] = useState("");
const [savingExpense, setSavingExpense] = useState(false);

const [expenses, setExpenses] = useState<
{
  _id: string;
  name: string;
  category: string;
  amount: number;
  paidBy?: string;
  splitWith?: string[];
}[]
>([]);
  const [images, setImages] = useState<
  {
    id: number;
    image: string;
    landscape: string;
  }[]
>([]);
function getPrice(price: string) {
  return Number(price.replace(/[^\d]/g, ""));
}

function getDuration(duration: string) {
  const match = duration.match(/(\d+)h\s*(\d+)m/);

  if (!match) return 99999;

  return Number(match[1]) * 60 + Number(match[2]);
}
async function updateActivity(dayNumber: number, activityIndex: number, update: { title?: string; completed?: boolean }) {
  if (!structuredTrip) return;

  const nextStructured = {
    ...structuredTrip,
    itinerary: structuredTrip.itinerary.map((day) =>
      day.day !== dayNumber
        ? day
        : {
            ...day,
            activities: day.activities.map((activity, index) =>
              index === activityIndex ? { ...activity, ...update } : activity
            ),
          }
    ),
  };
  setStructuredTrip(nextStructured);

  if (tripId) {
    fetch(`/api/trips/${tripId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ structured: nextStructured }),
    }).catch((error) => console.error("Unable to save itinerary update:", error));
  }
}
async function addExpense() {
  const amount = Number(expenseAmount);

  if (!expenseName.trim() || !Number.isFinite(amount) || amount <= 0) {
    alert("Enter an expense name and an amount greater than zero.");
    return;
  }

  if (!tripId) {
    alert("Generate a trip before adding expenses.");
    return;
  }

  try {
    setSavingExpense(true);

    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tripId,
        name: expenseName.trim(),
        category: expenseCategory,
        amount,
        paidBy: expensePaidBy.trim() || "You",
        splitWith: expenseSplitWith.split(",").map((name) => name.trim()).filter(Boolean),
      }),
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to add expense.");
    }

    setExpenses((prev) => [data.expense, ...prev]);
    setExpenseName("");
    setExpenseAmount("");
    setExpensePaidBy("You");
    setExpenseSplitWith("");
  } catch (error) {
    console.error("Add expense error:", error);
    alert(error instanceof Error ? error.message : "Failed to add expense.");
  } finally {
    setSavingExpense(false);
  }
}

async function deleteExpense(id: string) {
  try {
    const res = await fetch(`/api/expenses/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to delete expense.");
    }

    setExpenses((prev) => prev.filter((item) => item._id !== id));
  } catch (error) {
    console.error("Delete expense error:", error);
    alert(error instanceof Error ? error.message : "Failed to delete expense.");
  }
}
useEffect(() => {
  if (!tripId) return;

  async function loadExpenses() {
    const res = await fetch(
      `/api/expenses?tripId=${tripId}`
    );

    const data = await res.json();

    if (data.success) {
      setExpenses(data.expenses);
    }
  }

  loadExpenses();
}, [tripId]);

const totalSpent = expenses.reduce(
  (sum, item) => sum + item.amount,
  0
);

const tripBudget = Number(
  budget.replace(/[^\d]/g, "")
);

const remainingBudget =
  tripBudget > 0
    ? tripBudget - totalSpent
    : 0;

const progress =
  tripBudget > 0
    ? Math.min((totalSpent / tripBudget) * 100, 100)
    : 0;
  // ==========================
  // GENERATE AI TRIP
  // ==========================

function applyTemplate(name: string) {
  const template = tripTemplates.find((item) => item.name === name);
  if (template) setPrompt(template.prompt);
}

function surpriseMe() {
  const choices = [
    "Plan a surprising 4-day coastal escape for two, with local food, one adventure activity, and a moderate budget.",
    "Plan a 5-day mountain retreat with easy hikes, a cozy stay, scenic cafés, and a sensible budget.",
    "Plan a culture-first 4-day city break with markets, museums, local food, and memorable evening activities.",
  ];
  setPrompt(choices[Math.floor(Math.random() * choices.length)]);
  setPreferences((current) => ({ ...current, travelStyle: "Balanced", interests: ["local food", "culture", "scenery"] }));
}

async function generateTrip() {

    const userPrompt = prompt.trim();

    if (!userPrompt) {
      alert("Please describe your trip.");
      return;
    }
    if (!fromCity) {
  alert("Please enter departure city.");
  return;
}
if (!departureDate) {
  alert("Please select departure date.");
  return;
}

    try {

      setLoading(true);

      setResult("");
      setStructuredTrip(null);
      setImages([]);
      setLiveWeather(null);
      setFlights([]);


      const response = await fetch("/api/generate-trip", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          prompt: userPrompt,
          preferences,
        }),

      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to generate trip."
        );
      }

      // AI Extracted Details
     setTripId(data.trip?._id ?? "");
      setDestination(
        data.trip?.destination ?? ""
      );

      setDuration(
        data.trip?.duration ?? ""
      );

      setBudget(
        data.trip?.budget ?? ""
      );

      setTravelers(
        data.trip?.travelers ?? ""
      );
      setMapsUrl(
  data.trip?.mapsUrl ?? ""
);
let generatedWeather: unknown = null;
let generatedImages: unknown[] = [];
let generatedFlights: unknown[] = [];
try {
  const weatherRes = await fetch(
    `/api/weather?destination=${encodeURIComponent(
      data.trip.destination
    )}`
  );

  const weatherData = await weatherRes.json();

  if (weatherData.success) {
    setLiveWeather(weatherData);
    generatedWeather = weatherData;
  }
} catch (err) {
  console.error("Weather Error:", err);
}
try {
  const imageRes = await fetch(
    `/api/image?destination=${encodeURIComponent(
      data.trip.destination
    )}`
  );

  const imageData = await imageRes.json();

  if (imageData.success) {
    setImages(imageData.images ?? []);
    generatedImages = imageData.images ?? [];
  }
} catch (err) {
  console.error("Image Error", err);
}
try {
  const flightRes = await fetch(
    `/api/flights?from=${encodeURIComponent(
      fromCity
    )}&to=${encodeURIComponent(
      data.trip.destination
    )}&date=${departureDate}`
  );

  const flightData = await flightRes.json();

  if (flightData.success) {
    setFlights(flightData.flights);
    generatedFlights = flightData.flights;
  }
} catch (err) {
  console.error("Flight Error:", err);
}
      // AI Itinerary

      setResult(
        data.itinerary ?? ""
      );
      setStructuredTrip(
  data.structured ?? null
);
      fetch(`/api/trips/${data.trip._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preferences,
          details: {
            fromCity,
            departureDate,
            weather: generatedWeather,
            images: generatedImages,
            flights: generatedFlights,
          },
        }),
      }).catch((error) => console.error("Unable to save trip details:", error));
      // Refresh My Trips

      onTripCreated?.();

      // Clear Prompt

      setPrompt("");

    } catch (error) {

      console.error(error);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Something went wrong.");
      }

    } finally {

      setLoading(false);

    }

  }

  // ==========================
  // COPY RESULT
  // ==========================

  function copyResult() {

  navigator.clipboard.writeText(result);

  alert("Copied successfully.");

}

async function downloadPDF() {

  if (!pdfRef.current) return;

  try {

    const dataUrl = await toPng(pdfRef.current, {
      cacheBust: true,
      pixelRatio: 2,
    });

    const pdf = new jsPDF("p", "mm", "a4");

    const imgProps = pdf.getImageProperties(dataUrl);

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(
      dataUrl,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      `${destination || "Trip"}-Itinerary.pdf`
    );

  } catch (error) {

    console.error(error);

    alert("Unable to generate PDF.");

  }

}

  
  // ==========================
  // UI START
  // ==========================
  const cheapestPrice =
  flights.length > 0
    ? Math.min(...flights.map((f) => getPrice(f.price)))
    : 0;

const fastestDuration =
  flights.length > 0
    ? Math.min(...flights.map((f) => getDuration(f.duration)))
    : 0;
const visibleFlights = [...flights]
  .filter((flight) => !nonStopOnly || flight.stops === "Non-stop")
  .sort((first, second) =>
    flightSort === "price"
      ? getPrice(first.price) - getPrice(second.price)
      : getDuration(first.duration) - getDuration(second.duration)
  );

  return (

    <section className="rounded-3xl bg-white p-8 shadow-xl">

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-4 text-white">

          <Sparkles size={32} />

        </div>

        <div>

          <h2 className="text-3xl font-bold text-slate-800">

            DIYANSH AI Trip Planner

          </h2>

          <p className="mt-1 text-slate-500">

            Describe your dream vacation naturally.
            AI will automatically understand your destination,
            duration, budget and travelers.

          </p>

        </div>

      </div>

      {/* PROMPT */}

      <div className="mt-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <select defaultValue="" onChange={(event) => applyTemplate(event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500">
            <option value="" disabled>Start with a trip template</option>
            {tripTemplates.map((template) => <option key={template.name}>{template.name}</option>)}
          </select>
          <button type="button" onClick={surpriseMe} className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 font-semibold text-violet-700 hover:bg-violet-100">🎲 Surprise me</button>
        </div>
        <div className="mb-4 grid gap-4 md:grid-cols-2">
  <input
    type="text"
    placeholder="From City (e.g. Delhi)"
    value={fromCity}
    onChange={(e) => setFromCity(e.target.value)}
    className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
  />

  <input
    type="date"
    value={departureDate}
    onChange={(e) => setDepartureDate(e.target.value)}
    className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
  />
</div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <select
            value={preferences.travelStyle}
            onChange={(e) => setPreferences((current) => ({ ...current, travelStyle: e.target.value }))}
            className="rounded-xl border border-slate-300 px-4 py-3"
          >
            <option>Balanced</option><option>Budget</option><option>Luxury</option><option>Adventure</option><option>Relaxed</option>
          </select>
          <input
            value={preferences.interests?.join(", ") ?? ""}
            onChange={(e) => setPreferences((current) => ({ ...current, interests: e.target.value.split(",").map((item) => item.trim()).filter(Boolean) }))}
            placeholder="Interests (culture, food, nature)"
            className="rounded-xl border border-slate-300 px-4 py-3"
          />
          <select
            value={preferences.hotelPreference}
            onChange={(e) => setPreferences((current) => ({ ...current, hotelPreference: e.target.value }))}
            className="rounded-xl border border-slate-300 px-4 py-3"
          >
            <option>Budget</option><option>Comfort</option><option>Luxury</option><option>Homestay</option>
          </select>
          <select
            value={preferences.foodPreference}
            onChange={(e) => setPreferences((current) => ({ ...current, foodPreference: e.target.value }))}
            className="rounded-xl border border-slate-300 px-4 py-3"
          >
            <option>Any</option><option>Vegetarian</option><option>Vegan</option><option>Halal</option><option>Local food</option>
          </select>
        </div>

        <textarea

          rows={6}

          value={prompt}

          onChange={(e) =>
            setPrompt(e.target.value)
          }

          placeholder="Example:

Plan a 7-day Kedarnath trip under ₹20,000 for 2 people with trekking, temples, local food and sightseeing."

          className="w-full rounded-2xl border border-slate-300 p-5 text-lg outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"

        />

      </div>

      {/* BUTTON */}

      <button

        onClick={generateTrip}

        disabled={loading}

        className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-5 text-lg font-bold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"

      >

        {loading ? (

          <>

            <Loader2
              className="animate-spin"
              size={22}
            />

            Generating Your AI Trip...

          </>

        ) : (

          <>

            <Sparkles size={22} />

            Generate AI Trip

          </>

        )}

      </button>      {/* AI EXTRACTED DETAILS */}

      {(destination ||
        duration ||
        budget ||
        travelers) && (

        <div className="mt-10">

          <h3 className="mb-5 text-2xl font-bold text-slate-800">

            AI Understood Your Trip

          </h3>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            {/* Destination */}

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">

              <div className="flex items-center gap-3">

                <MapPin
                  className="text-blue-600"
                  size={24}
                />

                <span className="font-semibold">

                  Destination

                </span>

              </div>

              <p className="mt-4 text-xl font-bold text-slate-800">

                {destination}

              </p>

            </div>

            {/* Duration */}

            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">

              <div className="flex items-center gap-3">

                <CalendarDays
                  className="text-green-600"
                  size={24}
                />

                <span className="font-semibold">

                  Duration

                </span>

              </div>

              <p className="mt-4 text-xl font-bold text-slate-800">

                {duration}

              </p>

            </div>

            {/* Budget */}

            <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">

              <div className="flex items-center gap-3">

                <Wallet
                  className="text-purple-600"
                  size={24}
                />

                <span className="font-semibold">

                  Budget

                </span>

              </div>

              <p className="mt-4 text-xl font-bold text-slate-800">

                ₹ {budget}

              </p>

            </div>

            {/* Travelers */}

            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">

              <div className="flex items-center gap-3">

                <Users
                  className="text-orange-600"
                  size={24}
                />

                <span className="font-semibold">

                  Travelers

                </span>

              </div>

              <p className="mt-4 text-xl font-bold text-slate-800">

                {travelers}

              </p>

            </div>

          </div>

        </div>

      )}

      {/* AI RESULT */}
      {images.length > 0 && (
  <div className="mt-10">
    <h3 className="mb-5 text-2xl font-bold text-slate-800">
      📸 Destination Gallery
    </h3>

    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {images.map((img) => (
        <img
          key={img.id}
          src={img.landscape}
          alt={destination}
          className="h-56 w-full rounded-2xl object-cover shadow transition hover:scale-105"
        />
      ))}
    </div>
  </div>

)}
{liveWeather && (
  <div className="mt-10 rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-50 to-cyan-50 p-6 shadow-sm">

    <div className="mb-5 flex items-center justify-between">
      <h3 className="text-2xl font-bold text-slate-800">
        🌤 Live Weather
      </h3>

      {liveWeather.icon && (
        <img
          src={liveWeather.icon}
          alt={liveWeather.condition}
          className="w-14 h-14"
        />
      )}
    </div>

    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">
          Temperature
        </p>

        <p className="mt-2 text-3xl font-bold text-sky-600">
          {liveWeather?.temperature ?? "N/A"}°C
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">
          Condition
        </p>

        <p className="mt-2 text-3xl font-bold text-sky-600">
          {liveWeather?.condition ?? "N/A"}
        </p>
      </div>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
      <div>
        <p className="text-gray-500">Feels Like</p>
        <p>{liveWeather?.feelsLike}°C</p>
      </div>

      <div>
        <p className="text-gray-500">Humidity</p>
        <p>{liveWeather?.humidity}%</p>
      </div>

      <div>
        <p className="text-gray-500">Wind</p>
        <p>{liveWeather?.wind} m/s</p>
      </div>

      <div>
        <p className="text-gray-500">Pressure</p>
        <p>{liveWeather?.pressure} hPa</p>
      </div>
    </div>

    <div className="mt-5 border-t pt-4">
      <p className="text-gray-700 capitalize">
        {liveWeather?.description}
      </p>

      <p className="text-sm text-gray-500">
        📍 {liveWeather?.country}
      </p>
    </div>

  </div>
)}
    
{structuredTrip?.budgetBreakdown && (
  <div className="mt-10 rounded-3xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-6 shadow-sm">
    <h3 className="mb-6 text-2xl font-bold text-slate-800">
      💰 Budget Breakdown
    </h3>

    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">🏨 Hotel</p>
        <p className="mt-2 text-2xl font-bold text-purple-600">
          ₹ {structuredTrip.budgetBreakdown.hotel || "0"}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">🍽 Food</p>
        <p className="mt-2 text-2xl font-bold text-purple-600">
          ₹ {structuredTrip.budgetBreakdown.food || "0"}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">🚕 Transport</p>
        <p className="mt-2 text-2xl font-bold text-purple-600">
          ₹ {structuredTrip.budgetBreakdown.transport || "0"}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">🛍 Shopping</p>
        <p className="mt-2 text-2xl font-bold text-purple-600">
          ₹ {structuredTrip.budgetBreakdown.shopping || "0"}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">🚑 Emergency</p>
        <p className="mt-2 text-2xl font-bold text-purple-600">
          ₹ {structuredTrip.budgetBreakdown.emergency || "0"}
        </p>
      </div>

    </div>
  </div>
)}
{structuredTrip?.hotels &&
  structuredTrip.hotels.length > 0 && (
    <div className="mt-10 rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-6 shadow-sm">
      <h3 className="mb-6 text-2xl font-bold text-slate-800">
        🏨 Recommended Hotels
      </h3>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {structuredTrip.hotels.map((hotel, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-5 shadow transition hover:shadow-lg"
          >
            <h4 className="text-xl font-bold text-slate-800">
              {hotel.name}
            </h4>

            <p className="mt-3 text-slate-600">
              ⭐ Rating: {hotel.rating}
            </p>

            <p className="mt-2 text-lg font-semibold text-green-600">
              💰 {hotel.price}
            </p>
          </div>
        ))}
      </div>
    </div>
)}
{structuredTrip?.packing &&
  structuredTrip.packing.length > 0 && (
    <div className="mt-10 rounded-3xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6 shadow-sm">
      <h3 className="mb-6 text-2xl font-bold text-slate-800">
        🎒 Packing Checklist
      </h3>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {structuredTrip.packing.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl bg-white p-4 shadow"
          >
            <span className="text-2xl">✅</span>

            <span className="font-medium text-slate-700">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
)}
{structuredTrip?.transport && structuredTrip.transport.length > 0 && (
  <div className="mt-10 rounded-3xl border border-cyan-200 bg-cyan-50 p-6 shadow-sm">
    <h3 className="mb-5 text-2xl font-bold text-slate-800">🚆 Local transport</h3>
    <div className="grid gap-4 md:grid-cols-3">
      {structuredTrip.transport.map((option, index) => (
        <div key={index} className="rounded-2xl bg-white p-5 shadow-sm">
          <h4 className="font-bold text-cyan-800">{option.mode}</h4>
          <p className="mt-2 text-sm text-slate-600">{option.details}</p>
          <p className="mt-3 font-semibold text-cyan-700">{option.estimatedCost}</p>
        </div>
      ))}
    </div>
  </div>
)}
{structuredTrip?.itinerary &&
  structuredTrip.itinerary.length > 0 && (
    <div className="mt-10 rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-blue-50 p-6 shadow-sm">
      <h3 className="mb-6 text-2xl font-bold text-slate-800">
        📅 Day-wise Timeline
      </h3>

      <div className="space-y-8">
        {structuredTrip.itinerary.map((day) => (
          <div
            key={day.day}
            className="rounded-2xl bg-white p-6 shadow"
          >
            <h4 className="text-xl font-bold text-indigo-700">
              Day {day.day} • {day.title}
            </h4>

            <div className="mt-5 space-y-4">
              {day.activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 border-l-4 border-indigo-500 pl-4"
                >
                  <div className="min-w-[70px] rounded-lg bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                    {activity.time}
                  </div>

                  <label className="flex flex-1 items-center gap-3 font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(activity.completed)}
                      onChange={(event) => updateActivity(day.day, index, { completed: event.target.checked })}
                      className="h-4 w-4 accent-indigo-600"
                    />
                    <span className={activity.completed ? "text-slate-400 line-through" : ""}>{activity.title}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const title = window.prompt("Update activity", activity.title);
                      if (title?.trim()) updateActivity(day.day, index, { title: title.trim() });
                    }}
                    className="text-sm font-semibold text-indigo-600 hover:underline"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
)}
{mapsUrl && (
  <div className="mt-10 rounded-3xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-6 shadow-sm">
    <h3 className="mb-5 text-2xl font-bold text-slate-800">
      📍 Explore Destination
    </h3>

    <p className="mb-5 text-slate-600">
      Open your destination directly in Google Maps.
    </p>

    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-2xl bg-red-600 px-6 py-4 font-semibold text-white transition hover:bg-red-700"
    >
      <MapPin size={22} />
      Open in Google Maps
    </a>
  </div>
)}{flights.length > 0 && (
  <div className="mt-10 rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm">
    <h3 className="mb-5 text-2xl font-bold text-slate-800">
      ✈ Flight Suggestions
    </h3>

    <div className="mb-5 flex flex-wrap items-center gap-4">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        Sort by
        <select value={flightSort} onChange={(event) => setFlightSort(event.target.value as "price" | "duration")} className="rounded-lg border px-3 py-2">
          <option value="price">Lowest price</option>
          <option value="duration">Shortest duration</option>
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <input type="checkbox" checked={nonStopOnly} onChange={(event) => setNonStopOnly(event.target.checked)} />
        Non-stop only
      </label>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      
      {visibleFlights.map((flight, index) => (
       <div
  key={index}
  className="rounded-3xl border bg-white p-6 shadow transition hover:shadow-lg"
><div className="mb-4 flex flex-wrap gap-2">

  {getPrice(flight.price) === cheapestPrice && (
    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
      🏆 Cheapest
    </span>
  )}

  {getDuration(flight.duration) === fastestDuration && (
    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
      ⚡ Fastest
    </span>
  )}

</div>
  {flight.airlineLogo && (
    <img
      src={flight.airlineLogo}
      alt={flight.airline}
      className="mb-4 h-10 object-contain"
    />
  )}

  <h4 className="text-xl font-bold">
    {flight.airline}
  </h4>

  <p className="text-sm text-slate-500">
    {flight.flightNumber}
  </p>

  <div className="mt-5 flex items-center justify-between">

    <div>
      <p className="text-lg font-bold">
        {flight.departureAirport}
      </p>

      <p>{flight.departureTime}</p>
    </div>

    <div className="text-center">
      ✈
    </div>

    <div className="text-right">
      <p className="text-lg font-bold">
        {flight.arrivalAirport}
      </p>

      <p>{flight.arrivalTime}</p>
    </div>

  </div>

  <div className="mt-5 space-y-2">

    <p>⏱ {flight.duration}</p>

    <p>🛑 {flight.stops}</p>

    <p>🎫 {flight.travelClass}</p>

    <p>🛩 {flight.airplane}</p>

  </div>

  <div className="mt-6 flex items-center justify-between">

    <span className="text-3xl font-bold text-indigo-600">
      {flight.price}
    </span>

   <button
  onClick={() =>
    window.open(
      flight.bookingUrl,
      "_blank"
    )
  }
  className="rounded-xl bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
>
  Book Now
</button>

  </div>
</div> 
      ))}
    </div>
    {visibleFlights.length === 0 && (
      <p className="mt-4 rounded-xl bg-slate-50 p-4 text-slate-600">No flights match these filters.</p>
    )}
  </div>
)}
{destination && (
  <div className="mt-10 rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">

    <h3 className="mb-6 text-2xl font-bold text-slate-800">
      💰 Expense Tracker
    </h3>

    <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">

      <input
        type="text"
        placeholder="Expense Name"
        value={expenseName}
        onChange={(e) => setExpenseName(e.target.value)}
        className="rounded-xl border p-3"
      />

      <input
        type="text"
        placeholder="Paid by"
        value={expensePaidBy}
        onChange={(e) => setExpensePaidBy(e.target.value)}
        className="rounded-xl border p-3"
      />

      <input
        type="text"
        placeholder="Split with (names)"
        value={expenseSplitWith}
        onChange={(e) => setExpenseSplitWith(e.target.value)}
        className="rounded-xl border p-3"
      />

      <select
        value={expenseCategory}
        onChange={(e) => setExpenseCategory(e.target.value)}
        className="rounded-xl border p-3"
      >
        <option>Food</option>
        <option>Hotel</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Tickets</option>
        <option>Other</option>
      </select>

      <input
        type="number"
        placeholder="Amount"
        value={expenseAmount}
        onChange={(e) => setExpenseAmount(e.target.value)}
        className="rounded-xl border p-3"
      />

      <button
        onClick={addExpense}
        disabled={savingExpense}
        className="rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {savingExpense ? "Adding..." : "Add Expense"}
      </button>

    </div>

    <div className="mt-8 grid gap-4 md:grid-cols-3">

      <div className="rounded-2xl bg-green-50 p-5">
        <p>Total Budget</p>
        <p className="text-3xl font-bold">
          ₹ {tripBudget}
        </p>
      </div>

      <div className="rounded-2xl bg-red-50 p-5">
        <p>Total Spent</p>
        <p className="text-3xl font-bold text-red-600">
          ₹ {totalSpent}
        </p>
      </div>

      <div className="rounded-2xl bg-blue-50 p-5">
        <p>Remaining</p>
        <p className="text-3xl font-bold text-blue-600">
          ₹ {remainingBudget}
        </p>
      </div>

    </div>

    <div className="mt-6">
      <div className="h-4 w-full rounded-full bg-slate-200">

        <div
          className="h-4 rounded-full bg-green-500"
          style={{ width: `${progress}%` }}
        />

      </div>

      <p className="mt-2 text-sm text-slate-500">
        {progress.toFixed(1)}% of budget used
      </p>
    </div>

    {expenses.length > 0 && (
      <div className="mt-8 overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th className="py-3 text-left">Name</th>
              <th className="py-3 text-left">Category</th>
              <th className="py-3 text-left">Amount</th>
              <th className="py-3 text-left">Split</th>
              <th className="py-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((item) => (
              <tr
                key={item._id}
                className="border-b"
              >
                <td className="py-3">{item.name}</td>
                <td>{item.category}</td>
                <td>₹ {item.amount}</td>
                <td>{item.paidBy || "You"}{item.splitWith?.length ? ` → ${item.splitWith.join(", ")}` : ""}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteExpense(item._id)
                    }
                    className="rounded-lg bg-red-500 px-3 py-1 text-white"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    )}

  </div>
)}
      {result && (
        

       <div
    ref={pdfRef}
  className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg"
>

          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>

              <h2 className="text-3xl font-bold text-slate-800">

                ✨ AI Generated Itinerary

              </h2>

              <p className="mt-2 text-slate-500">

                Your personalized travel plan is ready.

              </p>

            </div>

            <div className="flex gap-3">

              <button

                onClick={copyResult}

                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"

              >

                <Copy size={18} />

                Copy

              </button>

              <button

                onClick={downloadPDF}

                className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"

              >

                <Download size={18} />

                Download

              </button>

            </div>

          </div>

          <div className="prose max-w-none text-base leading-7 text-slate-700 prose-headings:mb-4 prose-headings:mt-8 prose-headings:text-slate-900 prose-h1:text-3xl prose-h1:leading-tight prose-h2:text-2xl prose-h2:leading-tight prose-h3:text-xl prose-h3:leading-tight prose-p:my-3 prose-li:my-1 prose-ul:my-3 prose-strong:text-slate-900">

            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h3 className="text-3xl font-bold text-blue-700">
                    {children}
                  </h3>
                ),
                h2: ({ children }) => (
                  <h4 className="text-2xl font-bold text-blue-700">
                    {children}
                  </h4>
                ),
              }}
            >

              {result}

            </ReactMarkdown>

          </div>

        </div>

      )}    </section>

  );

}
