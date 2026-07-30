"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, User } from "lucide-react";

type Profile = { fullName: string; email: string; avatarUrl: string; homeCity: string; travelPreferences: { travelStyle?: string; interests?: string; foodPreference?: string } };
const emptyProfile: Profile = { fullName: "", email: "", avatarUrl: "", homeCity: "", travelPreferences: {} };

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetch("/api/account").then((response) => response.json()).then((data) => data.success && setProfile(data.user)).catch(console.error); }, []);
  const updatePreference = (key: string, value: string) => setProfile((current) => ({ ...current, travelPreferences: { ...current.travelPreferences, [key]: value } }));

  async function save(event: FormEvent) {
    event.preventDefault(); setSaving(true); setMessage("");
    const response = await fetch("/api/account", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...profile, ...(newPassword ? { currentPassword, newPassword } : {}) }) });
    const data = await response.json(); setSaving(false);
    if (!data.success) return setMessage(data.message || "Could not save profile.");
    setProfile(data.user); setCurrentPassword(""); setNewPassword(""); setMessage("Profile saved successfully.");
  }

  return <main className="min-h-screen bg-slate-100 p-5 md:p-8"><form onSubmit={save} className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
    <Link href="/dashboard" className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-blue-600"><ArrowLeft size={18} /> Dashboard</Link>
    <div className="mt-8 flex items-center gap-5"><div className="grid h-20 w-20 place-items-center overflow-hidden rounded-full bg-blue-100 text-blue-700">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="Profile" className="h-full w-full object-cover" /> : <User size={38} />}</div><div><h1 className="text-3xl font-bold">Profile</h1><p className="text-slate-500">Manage your travel identity and preferences.</p></div></div>
    <section className="mt-8 grid gap-5 md:grid-cols-2"><Field label="Full name" value={profile.fullName} onChange={(value) => setProfile({ ...profile, fullName: value })} /><Field label="Email" value={profile.email} onChange={() => {}} disabled /><Field label="Profile photo URL" value={profile.avatarUrl} onChange={(value) => setProfile({ ...profile, avatarUrl: value })} /><Field label="Home city" value={profile.homeCity} onChange={(value) => setProfile({ ...profile, homeCity: value })} /></section>
    <h2 className="mt-10 text-xl font-bold">Travel preferences</h2><section className="mt-4 grid gap-5 md:grid-cols-3"><Select label="Travel style" value={profile.travelPreferences.travelStyle || "Balanced"} values={["Balanced", "Budget", "Luxury", "Adventure", "Relaxed"]} onChange={(value) => updatePreference("travelStyle", value)} /><Field label="Interests" value={profile.travelPreferences.interests || ""} onChange={(value) => updatePreference("interests", value)} placeholder="Food, culture, nature" /><Select label="Food preference" value={profile.travelPreferences.foodPreference || "Any"} values={["Any", "Vegetarian", "Vegan", "Halal", "Local food"]} onChange={(value) => updatePreference("foodPreference", value)} /></section>
    <h2 className="mt-10 text-xl font-bold">Change password</h2><p className="mt-1 text-sm text-slate-500">Leave both fields empty to keep your current password.</p><section className="mt-4 grid gap-5 md:grid-cols-2"><Field label="Current password" type="password" value={currentPassword} onChange={setCurrentPassword} /><Field label="New password" type="password" value={newPassword} onChange={setNewPassword} placeholder="At least 8 characters" /></section>
    {message && <p className="mt-6 rounded-xl bg-blue-50 p-4 text-blue-800">{message}</p>}<button disabled={saving} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-60"><Save size={18} />{saving ? "Saving..." : "Save profile"}</button>
  </form></main>;
}

function Field({ label, value, onChange, type = "text", placeholder, disabled = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string; disabled?: boolean }) { return <label className="block text-sm font-semibold text-slate-700">{label}<input type={type} value={value} placeholder={placeholder} disabled={disabled} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-normal disabled:bg-slate-100" /></label>; }
function Select({ label, value, values, onChange }: { label: string; value: string; values: string[]; onChange: (value: string) => void }) { return <label className="block text-sm font-semibold text-slate-700">{label}<select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-normal">{values.map((item) => <option key={item}>{item}</option>)}</select></label>; }
