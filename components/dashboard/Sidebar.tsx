"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Plane,
  Map,
  User,
  Settings,
  LogOut,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Planner",
    href: "/dashboard/planner",
    icon: Plane,
  },
  {
    name: "My Trips",
    href: "/dashboard/trips",
    icon: Map,
  },
  {
    name: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/auth/login");
    router.refresh();
  }

  return (
    <aside className="flex min-h-screen w-72 flex-col justify-between bg-[#162848] p-6 text-white">
      <div>
        <h1 className="mb-10 text-3xl font-bold">
          DIYANSH <span className="text-cyan-400">AI</span>
        </h1>

        <nav className="space-y-3">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-cyan-500"
              >
                <Icon size={22} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <button onClick={logout} className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-red-600">
        <LogOut size={22} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
