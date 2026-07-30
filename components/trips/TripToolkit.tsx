"use client";

import { useMemo, useState } from "react";
import { BookOpen, CalendarClock, HeartPulse, Plus, WalletCards } from "lucide-react";

type Contact = { name: string; phone: string; type: string };
type JournalEntry = { date: string; title: string; note: string };
type Toolkit = { emergencyContacts?: Contact[]; journal?: JournalEntry[]; currency?: string; exchangeRate?: number; dailyLocalBudget?: number };

interface TripToolkitProps {
  tripId: string;
  departureDate?: string;
  budget?: string;
  details?: Record<string, unknown>;
}

export default function TripToolkit({ tripId, departureDate, budget, details = {} }: TripToolkitProps) {
  const existing = (details.toolkit || {}) as Toolkit;
  const [contacts, setContacts] = useState<Contact[]>(existing.emergencyContacts || []);
  const [journal, setJournal] = useState<JournalEntry[]>(existing.journal || []);
  const [currency, setCurrency] = useState(existing.currency || "USD");
  const [rate, setRate] = useState(String(existing.exchangeRate || "83"));
  const [dailyBudget, setDailyBudget] = useState(String(existing.dailyLocalBudget || ""));
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactType, setContactType] = useState("Emergency contact");
  const [journalTitle, setJournalTitle] = useState("");
  const [journalNote, setJournalNote] = useState("");

  const daysUntilDeparture = useMemo(() => {
    if (!departureDate) return null;
    const start = new Date(`${departureDate}T00:00:00`);
    return Math.ceil((start.getTime() - new Date().setHours(0, 0, 0, 0)) / 86_400_000);
  }, [departureDate]);
  const inrBudget = Number((budget || "").replace(/[^\d.]/g, "")) || 0;
  const numericRate = Number(rate) || 0;
  const localBudget = numericRate ? inrBudget / numericRate : 0;
  const localDaily = Number(dailyBudget) || 0;

  const persist = (next: Partial<Toolkit>) => {
    void fetch(`/api/trips/${tripId}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ details: { ...details, toolkit: { ...existing, currency, exchangeRate: numericRate, dailyLocalBudget: localDaily, ...next } } }),
    }).then((response) => { if (!response.ok) alert("Unable to save toolkit changes."); });
  };
  const addContact = () => {
    if (!contactName.trim() || !contactPhone.trim()) return;
    const next = [...contacts, { name: contactName.trim(), phone: contactPhone.trim(), type: contactType }];
    setContacts(next); setContactName(""); setContactPhone(""); persist({ emergencyContacts: next });
  };
  const addJournalEntry = () => {
    if (!journalTitle.trim() || !journalNote.trim()) return;
    const next = [{ date: new Date().toLocaleDateString("en-IN"), title: journalTitle.trim(), note: journalNote.trim() }, ...journal];
    setJournal(next); setJournalTitle(""); setJournalNote(""); persist({ journal: next });
  };

  return <section className="mt-8 rounded-3xl bg-slate-900 p-6 text-white shadow-xl">
    <div className="mb-6"><p className="text-sm font-semibold uppercase tracking-widest text-sky-300">Trip toolkit</p><h2 className="mt-1 text-2xl font-bold">Everything important, ready when you are</h2></div>
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="rounded-2xl bg-white/10 p-5"><CalendarClock className="text-sky-300" /><p className="mt-4 text-sm text-slate-300">Departure countdown</p><p className="mt-1 text-3xl font-bold">{daysUntilDeparture === null ? "Add a date" : daysUntilDeparture < 0 ? "Trip started" : `${daysUntilDeparture} days`}</p><p className="mt-2 text-sm text-slate-300">{departureDate ? new Date(`${departureDate}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "full" }) : "Set departure date in the planner"}</p></div>
      <div className="rounded-2xl bg-white/10 p-5 lg:col-span-2"><WalletCards className="text-emerald-300" /><div className="mt-3 grid gap-3 sm:grid-cols-3"><input value={currency} onChange={(event) => setCurrency(event.target.value.toUpperCase())} onBlur={() => persist({})} maxLength={3} placeholder="Currency" className="rounded-lg bg-white px-3 py-2 text-slate-900" /><input value={rate} onChange={(event) => setRate(event.target.value)} onBlur={() => persist({})} type="number" min="0" placeholder="INR per 1 unit" className="rounded-lg bg-white px-3 py-2 text-slate-900" /><input value={dailyBudget} onChange={(event) => setDailyBudget(event.target.value)} onBlur={() => persist({})} type="number" min="0" placeholder="Daily local budget" className="rounded-lg bg-white px-3 py-2 text-slate-900" /></div><div className="mt-4 flex flex-wrap gap-5 text-sm"><p>₹{inrBudget.toLocaleString("en-IN")} ≈ <strong>{localBudget.toFixed(2)} {currency}</strong></p><p>Daily target: <strong>{localDaily || 0} {currency}</strong></p></div><p className="mt-3 text-xs text-slate-300">Enter your current exchange rate—this calculator works offline.</p></div>
    </div>
    <div className="mt-5 grid gap-5 lg:grid-cols-2">
      <div className="rounded-2xl bg-white p-5 text-slate-900"><h3 className="font-bold"><HeartPulse className="mr-2 inline text-rose-600" />Emergency contacts</h3><p className="mt-1 text-sm text-slate-500">Add family, hotel, insurance, embassy, or local help.</p><div className="mt-4 space-y-2">{contacts.map((contact, index) => <div key={`${contact.phone}-${index}`} className="rounded-lg bg-rose-50 p-3"><p className="font-semibold">{contact.name} <span className="font-normal text-slate-500">· {contact.type}</span></p><a className="text-sm text-rose-700" href={`tel:${contact.phone}`}>{contact.phone}</a></div>)}</div><div className="mt-4 grid gap-2 sm:grid-cols-3"><input value={contactName} onChange={(event) => setContactName(event.target.value)} placeholder="Name" className="rounded-lg border p-2" /><input value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} placeholder="Phone" className="rounded-lg border p-2" /><select value={contactType} onChange={(event) => setContactType(event.target.value)} className="rounded-lg border p-2"><option>Emergency contact</option><option>Hotel</option><option>Insurance</option><option>Embassy</option></select></div><button onClick={addContact} className="mt-3 text-sm font-semibold text-rose-700"><Plus className="inline size-4" /> Add contact</button></div>
      <div className="rounded-2xl bg-white p-5 text-slate-900"><h3 className="font-bold"><BookOpen className="mr-2 inline text-amber-600" />Travel journal</h3><p className="mt-1 text-sm text-slate-500">Save the moments you want to remember.</p><div className="mt-4 space-y-2">{journal.map((entry, index) => <article key={`${entry.date}-${entry.title}-${index}`} className="rounded-lg bg-amber-50 p-3"><p className="font-semibold">{entry.title} <span className="text-xs font-normal text-slate-500">· {entry.date}</span></p><p className="mt-1 text-sm text-slate-600">{entry.note}</p></article>)}</div><input value={journalTitle} onChange={(event) => setJournalTitle(event.target.value)} placeholder="Entry title" className="mt-4 w-full rounded-lg border p-2" /><textarea value={journalNote} onChange={(event) => setJournalNote(event.target.value)} placeholder="What happened today?" rows={2} className="mt-2 w-full rounded-lg border p-2" /><button onClick={addJournalEntry} className="mt-3 text-sm font-semibold text-amber-700"><Plus className="inline size-4" /> Save entry</button></div>
    </div>
  </section>;
}
