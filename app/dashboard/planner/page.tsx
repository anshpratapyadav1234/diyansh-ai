"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AIPlannerCard from "@/components/dashboard/AIPlannerCard";

export default function PlannerPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/dashboard" className="mb-6 inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-blue-600">
          <ArrowLeft size={18} /> Dashboard
        </Link>
        <AIPlannerCard />
      </div>
    </main>
  );
}
