import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="bg-[#162848] text-white pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}

          <div>

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300 text-sm mb-8">
              ⚡ AI-Powered Travel Intelligence
            </div>

            <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">

              Your Personal

              <br />

              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                AI Travel
              </span>

              <br />

              Companion

            </h1>

            <p className="mt-8 text-xl text-slate-300 leading-9 max-w-xl">
              Plan perfect trips in seconds with intelligent AI.
              From visa requirements to hidden gems —
              DIYANSH AI makes every journey extraordinary.
            </p>

            <div className="mt-10 flex gap-5">

              <Link
  href="/auth/login"
  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-cyan-500/40 px-8 py-4 rounded-xl font-semibold"
>
  Start Planning Free
  <ArrowRight size={20} />
</Link>

              <Link href="/dashboard/planner" className="flex items-center gap-2 border border-slate-500 hover:border-cyan-400 hover:bg-white/5 transition-all duration-300 px-8 py-4 rounded-xl">

                <MessageSquare size={20} />

                Try AI Chat

              </Link>

            </div>

            <div className="mt-14 flex gap-16">

              <div>
                <h2 className="text-4xl font-bold">50K+</h2>
                <p className="text-slate-400">Happy Travelers</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">190+</h2>
                <p className="text-slate-400">Countries</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">4.9★</h2>
                <p className="text-slate-400">Rating</p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="relative">

            <div className="relative bg-[#23395d] rounded-[32px] p-8 shadow-2xl border border-blue-400/20">

              <div className="relative">

  <div className="relative h-[230px] rounded-3xl overflow-hidden animate-float">

    <Image
      src="/images/hero/beach.jpg"
      alt="Beach"
      fill
      className="object-cover"
    />

  </div>

  {/* AI Assistant */}

  <div className="absolute -top-8 right-4 bg-white rounded-2xl shadow-xl px-5 py-4 flex gap-3 items-center animate-float">

    <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center text-white">
      💬
    </div>

    <div>

      <p className="text-gray-500 text-sm">
        AI Assistant
      </p>

      <h3 className="text-black font-bold">
        Always Available
      </h3>

    </div>

  </div>

</div>

              {/* Part 2 starts here */}
             <div className="bg-[#425d86] rounded-3xl p-6 mt-6 shadow-lg border border-white/5">

<div className="flex justify-between items-center">

  <p className="text-slate-300 text-sm">
    AI Suggestion
  </p>

  <p className="text-green-400 text-sm font-semibold">
    ✓ Personalized
  </p>

</div>

<p className="mt-4 text-white leading-7">
🏝 Maldives — 7 Days

<br />

All-inclusive resort with snorkeling excursions.

<br />

Estimated Budget: <span className="font-bold">₹78,500</span>
</p>



</div>
<div className="grid grid-cols-3 gap-3 mt-5">

<div className="bg-blue-600 rounded-xl p-4">
<p className="text-sm text-slate-300">Flight</p>
<h3 className="text-xl font-bold">₹22,400</h3>
</div>

<div className="bg-cyan-700 rounded-xl p-4">
<p className="text-sm text-slate-300">Hotel</p>
<h3 className="text-xl font-bold">₹18,500</h3>
</div>

<div className="bg-amber-700 rounded-xl p-4">
<p className="text-sm text-slate-300">Activities</p>
<h3 className="text-xl font-bold">₹9,000</h3>
</div>

</div>
<div className="absolute -bottom-8 left-8 bg-white rounded-2xl shadow-xl px-5 py-3 animate-float">
<p className="text-gray-500 text-sm">
✈ Trips Planned
</p>

<h3 className="text-black font-bold">
50,000+ this month
</h3>

</div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
