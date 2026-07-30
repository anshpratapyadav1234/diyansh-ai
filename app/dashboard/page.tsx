"use client";

import { useState } from "react";

import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import QuickStats from "@/components/dashboard/QuickStats";
import AIPlannerCard from "@/components/dashboard/AIPlannerCard";
import MyTrips from "@/components/dashboard/MyTrips";
import RecentTrips from "@/components/dashboard/RecentTrips";

export default function DashboardPage() {
  // Refresh My Trips after a new trip is created
  const [refreshTrips, setRefreshTrips] = useState(0);

  function handleTripCreated() {
    setRefreshTrips((prev) => prev + 1);
  }

  return (
    <main className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Navbar */}
        <TopNavbar />

        {/* Dashboard Content */}
        <div className="flex-1 space-y-8 p-8">
          {/* Welcome Banner */}
          <WelcomeBanner refreshTrigger={refreshTrips} />

          {/* Dashboard Stats */}
          <QuickStats refreshTrigger={refreshTrips} />

          {/* AI Trip Planner */}
          <AIPlannerCard onTripCreated={handleTripCreated} />

          {/* My Trips (MongoDB Data) */}
          <MyTrips refreshTrigger={refreshTrips} />

          {/* Recent Trips */}
          <RecentTrips />
        </div>
      </div>
    </main>
  );
}
