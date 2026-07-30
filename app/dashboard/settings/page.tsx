"use client";

import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { useEffect, useState } from "react";

type Settings = { theme?: string; currency?: string; language?: string; weather?: boolean; email?: boolean; defaultBudget?: number; defaultStyle?: string };
const defaults: Required<Settings> = { theme: "System", currency: "INR", language: "English", weather: true, email: false, defaultBudget: 20000, defaultStyle: "Balanced" };

export default function SettingsPage() {
  const [settings, setSettings] = useState<Required<Settings>>(defaults); const [message, setMessage] = useState(""); const [saving, setSaving] = useState(false);
  useEffect(() => { fetch("/api/account").then((response) => response.json()).then((data) => data.success && setSettings({ ...defaults, ...data.user.settings })).catch(console.error); }, []);
  const set = <K extends keyof Required<Settings>>(key: K, value: Required<Settings>[K]) => setSettings((current) => ({ ...current, [key]: value }));
  async function save() { setSaving(true); const response = await fetch("/api/account", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ settings }) }); const data = await response.json(); setSaving(false); setMessage(data.success ? "Settings saved successfully." : data.message || "Could not save settings."); }
  return <main className="min-h-screen bg-slate-100 p-5 md:p-8"><div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm md:p-8"><Link href="/dashboard" className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-blue-600"><ArrowLeft size={18} /> Dashboard</Link><h1 className="mt-8 text-3xl font-bold">Settings</h1><p className="mt-2 text-slate-500">Choose defaults for your travel planning experience.</p>
    <section className="mt-8 grid gap-5 md:grid-cols-3"><Choice label="Theme" value={settings.theme} values={["System", "Light", "Dark"]} onChange={(value) => set("theme", value)} /><Choice label="Currency" value={settings.currency} values={["INR", "USD", "EUR", "GBP"]} onChange={(value) => set("currency", value)} /><Choice label="Language" value={settings.language} values={["English", "Hindi", "French", "Spanish"]} onChange={(value) => set("language", value)} /><Choice label="Default travel style" value={settings.defaultStyle} values={["Balanced", "Budget", "Luxury", "Adventure", "Relaxed"]} onChange={(value) => set("defaultStyle", value)} /><label className="block text-sm font-semibold text-slate-700">Default budget<input type="number" value={settings.defaultBudget} onChange={(event) => set("defaultBudget", Number(event.target.value))} className="mt-2 w-full rounded-xl border p-3 font-normal" /></label></section>
    <section className="mt-8 divide-y rounded-2xl border"><Toggle label="Show live weather on trips" checked={settings.weather} onChange={(value) => set("weather", value)} /><Toggle label="Receive trip email reminders" checked={settings.email} onChange={(value) => set("email", value)} /></section>{message && <p className="mt-6 rounded-xl bg-blue-50 p-4 text-blue-800">{message}</p>}<button onClick={save} disabled={saving} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-60"><Save size={18} />{saving ? "Saving..." : "Save settings"}</button>
  </div></main>;
}
function Choice({ label, value, values, onChange }: { label: string; value: string; values: string[]; onChange: (value: string) => void }) { return <label className="block text-sm font-semibold text-slate-700">{label}<select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border p-3 font-normal">{values.map((item) => <option key={item}>{item}</option>)}</select></label>; }
function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) { return <label className="flex items-center justify-between p-5 font-medium"><span>{label}</span><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-blue-600" /></label>; }
