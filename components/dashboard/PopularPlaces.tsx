"use client";

const places = [
  {
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800",
  },
  {
    name: "Santorini",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
  },
  {
    name: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
  },
];

export default function PopularPlaces() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Popular Destinations
      </h2>

      <div className="mt-6 space-y-5">
        {places.map((place) => (
          <div
            key={place.name}
            className="flex items-center gap-4 rounded-2xl border p-3 transition hover:bg-slate-50"
          >
            <img
              src={place.image}
              alt={place.name}
              className="h-20 w-20 rounded-2xl object-cover"
            />

            <div>
              <h3 className="text-lg font-semibold">{place.name}</h3>
              <p className="text-sm text-slate-500">
                AI Recommended Destination
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}