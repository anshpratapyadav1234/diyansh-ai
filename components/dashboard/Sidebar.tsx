"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [user, setUser] = useState<{ fullName: string; avatarUrl?: string } | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const initials = user?.fullName?.split(" ").filter(Boolean).slice(0, 2).map((name) => name[0]).join("").toUpperCase() || "U";
  const hasAvatar = Boolean(user?.avatarUrl && /^(https?:\/\/|\/)/.test(user.avatarUrl));

  useEffect(() => {
    fetch("/api/account")
      .then((response) => response.json())
      .then((data) => { if (data.success) { setUser(data.user); setAvatarFailed(false); } })
      .catch(console.error);
  }, []);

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

      <div className="space-y-3 border-t border-white/15 pt-5">
        <Link href="/dashboard/profile" className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/10">
          {hasAvatar && !avatarFailed ? <img src={user!.avatarUrl} onError={() => setAvatarFailed(true)} alt={`${user!.fullName} profile photo`} className="h-11 w-11 rounded-full object-cover ring-2 ring-cyan-300" /> : <div className="grid h-11 w-11 place-items-center rounded-full bg-cyan-100 text-sm font-bold text-sky-900 ring-2 ring-cyan-300">{initials}</div>}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user?.fullName || "Your profile"}</p>
            <p className="text-xs text-slate-300">View profile</p>
          </div>
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-red-600">
          <LogOut size={22} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
