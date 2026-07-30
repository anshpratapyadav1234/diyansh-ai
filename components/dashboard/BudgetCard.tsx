"use client";

import { Wallet } from "lucide-react";

export default function BudgetCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-xl transition">

      <Wallet
        size={38}
        className="text-green-600"
      />

      <h2 className="mt-5 text-4xl font-bold">
        ₹85,000
      </h2>

      <p className="mt-2 text-slate-500">
        Remaining Budget
      </p>

      <div className="mt-6 h-3 rounded-full bg-slate-200">

        <div className="h-3 w-3/4 rounded-full bg-green-500"></div>

      </div>

    </div>
  );
}