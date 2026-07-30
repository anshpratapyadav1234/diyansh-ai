"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, LogOut, UserRound } from "lucide-react";

type User = { fullName: string; email: string; avatarUrl?: string };

export default function TopNavbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => { fetch("/api/account").then((response) => response.json()).then((data) => { if (data.success) { setUser(data.user); setAvatarFailed(false); } }).catch(console.error); }, []);
  async function handleLogout() { setLoading(true); try { await fetch("/api/auth/logout", { method: "POST" }); router.replace("/auth/login"); router.refresh(); } finally { setLoading(false); } }

  const initials = user?.fullName?.split(" ").filter(Boolean).slice(0, 2).map((name) => name[0]).join("").toUpperCase() || "U";
  const hasAvatar = Boolean(user?.avatarUrl && /^(https?:\/\/|\/)/.test(user.avatarUrl));

  return <header className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-200 bg-white px-5 py-5 lg:h-28 lg:flex-nowrap lg:px-8">
    <div className="min-w-52"><h1 className="text-3xl font-bold text-slate-900">Dashboard 👋</h1><p className="mt-1 text-slate-500">Plan and manage your next adventure.</p></div>
    <div className="relative flex items-center gap-3"><button onClick={() => setShowNotifications((value) => !value)} aria-label="Notifications" className="relative rounded-xl border border-slate-300 p-3 hover:bg-slate-100"><Bell size={20} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" /></button>{showNotifications && <div className="absolute right-0 top-14 z-20 w-72 rounded-2xl border bg-white p-4 shadow-xl"><p className="font-semibold">Trip notifications</p><p className="mt-2 text-sm text-slate-500">Your latest trips and saved changes appear in My Trips.</p><button onClick={() => router.push("/dashboard/trips")} className="mt-3 text-sm font-semibold text-blue-600">Open My Trips</button></div>}{hasAvatar && !avatarFailed ? <img src={user!.avatarUrl} onError={() => setAvatarFailed(true)} alt={`${user!.fullName} profile photo`} className="h-11 w-11 rounded-full object-cover" /> : <div aria-label="No profile photo" className="grid h-11 w-11 place-items-center rounded-full bg-sky-100 font-bold text-sky-700">{user ? initials : <UserRound size={20} />}</div>}<div className="hidden sm:block"><h3 className="font-semibold">{user?.fullName || "Your account"}</h3><p className="text-sm text-slate-500">{user?.email || "Travel planner"}</p></div><button onClick={handleLogout} disabled={loading} className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 font-medium text-red-600 hover:bg-red-100 disabled:opacity-60"><LogOut size={18} /><span className="hidden xl:inline">{loading ? "Logging out..." : "Logout"}</span></button></div>
  </header>;
}
