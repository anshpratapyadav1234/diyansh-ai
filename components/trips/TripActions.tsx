"use client";

interface TripActionsProps {
  itinerary: string;
  destination: string;
}

export default function TripActions({
  itinerary,
  destination,
}: TripActionsProps) {
  function copyItinerary() {
    navigator.clipboard.writeText(itinerary);
    alert("✅ Itinerary copied successfully!");
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert("✅ Link copied successfully!");
  }

  function downloadItinerary() {
    const blob = new Blob([itinerary], {
      type: "text/markdown",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${destination}-Itinerary.md`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  }

  function printTrip() {
    window.print();
  }

  return (
    <div className="mt-8 flex flex-wrap gap-4">

      <button
        onClick={copyItinerary}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        📋 Copy Itinerary
      </button>

      <button
        onClick={copyLink}
        className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        🔗 Copy Link
      </button>

      <button
        onClick={downloadItinerary}
        className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
      >
        📥 Download
      </button>

      <button
        onClick={printTrip}
        className="rounded-xl bg-slate-800 px-5 py-3 font-semibold text-white transition hover:bg-black"
      >
        🖨 Print
      </button>

    </div>
  );
}