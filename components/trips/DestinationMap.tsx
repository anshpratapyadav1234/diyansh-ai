"use client";

import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { useEffect, useState } from "react";

interface DestinationMapProps {
  destination: string;
}

interface Coordinates {
  lat: number;
  lng: number;
}

const containerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "24px",
};

const defaultCenter: Coordinates = {
  lat: 20.5937,
  lng: 78.9629,
};

export default function DestinationMap({
  destination,
}: DestinationMapProps) {
  const [center, setCenter] = useState(defaultCenter);
  const [loadingLocation, setLoadingLocation] = useState(true);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  useEffect(() => {
    async function getCoordinates() {
      if (!destination) {
        setLoadingLocation(false);
        return;
      }

      try {
        const response = await fetch(
          `/api/geocode?destination=${encodeURIComponent(destination)}`
        );

        const data = await response.json();

        if (data.success) {
          setCenter({
            lat: data.lat,
            lng: data.lng,
          });
        } else {
          console.error("Geocoding Error:", data.message);
        }
      } catch (error) {
        console.error("Map Error:", error);
      } finally {
        setLoadingLocation(false);
      }
    }

    getCoordinates();
  }, [destination]);

  if (loadError) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-3xl border border-red-200 bg-red-50">
        <div className="text-center">
          <h3 className="text-xl font-bold text-red-600">
            Failed to Load Google Maps
          </h3>
          <p className="mt-2 text-red-500">
            Please check your Google Maps configuration.
          </p>
        </div>
      </div>
    );
  }

  if (!isLoaded || loadingLocation) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-3xl bg-slate-100">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="font-medium text-slate-600">
            Loading Google Map...
          </p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={13}
      options={{
        fullscreenControl: true,
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: true,
      }}
    >
      <Marker
        position={center}
        title={destination}
      />
    </GoogleMap>
  );
}