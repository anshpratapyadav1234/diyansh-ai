"use client";

import { useMemo, useState } from "react";
import { Check, Copy, FileText, Heart, Loader2, Plus, Users } from "lucide-react";

type Collaborator = { name: string; email?: string; role: "Organizer" | "Editor" | "Viewer" };
type Vote = { option: string; voters: string[] };
type TravelDocument = { title: string; type: string; reference?: string; holder?: string };
type Activity = { time: string; title: string; completed?: boolean };
type Day = { day: number; title: string; activities: Activity[] };

interface TripCompanionProps {
  tripId: string;
  destination: string;
  itinerary: string;
  shareToken?: string;
  initialCollaborators?: Collaborator[];
  initialVotes?: Vote[];
  initialDocuments?: TravelDocument[];
  packing?: string[];
  itineraryDays?: Day[];
  structured?: Record<string, unknown>;
}

export default function TripCompanion({
  tripId, destination, itinerary, shareToken, initialCollaborators = [], initialVotes = [], initialDocuments = [], packing = [], itineraryDays = [], structured = {},
}: TripCompanionProps) {
  const [collaborators, setCollaborators] = useState(initialCollaborators);
  const [votes, setVotes] = useState(initialVotes);
  const [documents, setDocuments] = useState(initialDocuments);
  const [packed, setPacked] = useState<string[]>([]);
  const [days, setDays] = useState(itineraryDays);
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [voteOption, setVoteOption] = useState("");
  const [docTitle, setDocTitle] = useState("");
  const [docReference, setDocReference] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [copied, setCopied] = useState(false);

  const collaboratorNames = useMemo(() => ["You", ...collaborators.map((member) => member.name)], [collaborators]);
  const save = async (update: Record<string, unknown>) => {
    const response = await fetch(`/api/trips/${tripId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(update) });
    if (!response.ok) alert("Your change could not be saved. Please try again.");
  };
  const copyShareLink = async () => {
    if (!shareToken) return;
    await navigator.clipboard.writeText(`${window.location.origin}/share/${shareToken}`);
    setCopied(true); window.setTimeout(() => setCopied(false), 1600);
  };
  const addMember = () => {
    if (!memberName.trim()) return;
    const next = [...collaborators, { name: memberName.trim(), email: memberEmail.trim(), role: "Editor" as const }];
    setCollaborators(next); setMemberName(""); setMemberEmail(""); void save({ collaborators: next });
  };
  const addVote = () => {
    if (!voteOption.trim()) return;
    const next = [...votes, { option: voteOption.trim(), voters: [] }];
    setVotes(next); setVoteOption(""); void save({ votes: next });
  };
  const vote = (index: number) => {
    const next = votes.map((item, itemIndex) => itemIndex === index ? { ...item, voters: item.voters.includes("You") ? item.voters.filter((name) => name !== "You") : [...item.voters, "You"] } : item);
    setVotes(next); void save({ votes: next });
  };
  const addDocument = () => {
    if (!docTitle.trim()) return;
    const next = [...documents, { title: docTitle.trim(), type: "Travel document", reference: docReference.trim(), holder: "You" }];
    setDocuments(next); setDocTitle(""); setDocReference(""); void save({ documents: next });
  };
  const toggleActivity = (dayIndex: number, activityIndex: number) => {
    const next = days.map((day, index) => index !== dayIndex ? day : { ...day, activities: day.activities.map((activity, activityIndexValue) => activityIndexValue !== activityIndex ? activity : { ...activity, completed: !activity.completed }) });
    setDays(next); void save({ structured: { ...structured, itinerary: next } });
  };
  const askConcierge = async () => {
    if (!question.trim()) return;
    setAsking(true); setAnswer("");
    try {
      const response = await fetch("/api/ai/concierge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, destination, itinerary }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setAnswer(data.answer);
    } catch (error) { setAnswer(error instanceof Error ? error.message : "Unable to answer right now."); }
    finally { setAsking(false); }
  };

  return <div className="mt-8 grid gap-6 lg:grid-cols-2">
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-bold"><Users className="mr-2 inline text-sky-600" />Travel together</h2>{shareToken && <button onClick={copyShareLink} className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white">{copied ? "Copied" : <><Copy className="mr-1 inline size-4" />Share</>}</button>}</div>
      <p className="mt-2 text-sm text-slate-500">Add your group and use the share link to send this plan.</p>
      <div className="mt-4 flex flex-wrap gap-2">{collaboratorNames.map((name) => <span key={name} className="rounded-full bg-sky-50 px-3 py-1 text-sm text-sky-800">{name}</span>)}</div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2"><input value={memberName} onChange={(event) => setMemberName(event.target.value)} placeholder="Traveller name" className="rounded-lg border p-2" /><input value={memberEmail} onChange={(event) => setMemberEmail(event.target.value)} placeholder="Email (optional)" className="rounded-lg border p-2" /></div>
      <button onClick={addMember} className="mt-2 text-sm font-semibold text-sky-700"><Plus className="inline size-4" /> Add traveller</button>
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold"><Heart className="mr-2 inline text-rose-500" />Group votes</h2><p className="mt-2 text-sm text-slate-500">Vote on a hotel, restaurant, or activity.</p>
      <div className="mt-4 space-y-2">{votes.map((item, index) => <button key={`${item.option}-${index}`} onClick={() => vote(index)} className="flex w-full items-center justify-between rounded-lg bg-slate-50 p-3 text-left hover:bg-rose-50"><span>{item.option}</span><span className="text-sm font-semibold text-rose-600">♥ {item.voters.length}</span></button>)}</div>
      <div className="mt-4 flex gap-2"><input value={voteOption} onChange={(event) => setVoteOption(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addVote()} placeholder="Add an option" className="min-w-0 flex-1 rounded-lg border p-2" /><button onClick={addVote} className="rounded-lg bg-slate-900 px-3 text-white">Add</button></div>
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold"><FileText className="mr-2 inline text-amber-600" />Travel documents</h2><p className="mt-2 text-sm text-slate-500">Keep booking references and essentials in one place.</p>
      <div className="mt-4 space-y-2">{documents.map((document, index) => <div key={`${document.title}-${index}`} className="rounded-lg bg-amber-50 p-3"><p className="font-semibold">{document.title}</p><p className="text-sm text-slate-600">{document.reference || "No reference added"} · {document.holder || "You"}</p></div>)}</div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2"><input value={docTitle} onChange={(event) => setDocTitle(event.target.value)} placeholder="e.g. Flight booking" className="rounded-lg border p-2" /><input value={docReference} onChange={(event) => setDocReference(event.target.value)} placeholder="Reference number" className="rounded-lg border p-2" /></div><button onClick={addDocument} className="mt-2 text-sm font-semibold text-amber-700"><Plus className="inline size-4" /> Add document</button>
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">✨ Local AI concierge</h2><p className="mt-2 text-sm text-slate-500">Ask about this itinerary, local ideas, or a rainy-day backup.</p>
      <div className="mt-4 flex gap-2"><input value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => event.key === "Enter" && askConcierge()} placeholder="What should we do if it rains?" className="min-w-0 flex-1 rounded-lg border p-2" /><button onClick={askConcierge} disabled={asking} className="rounded-lg bg-violet-600 px-4 text-white disabled:opacity-60">{asking ? <Loader2 className="animate-spin" /> : "Ask"}</button></div>
      {answer && <p className="mt-4 rounded-lg bg-violet-50 p-4 text-sm leading-6 text-slate-700">{answer}</p>}
    </section>

    {(packing.length > 0 || days.length > 0) && <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold">Ready-to-go itinerary</h2><div className="mt-5 grid gap-6 lg:grid-cols-2">{packing.length > 0 && <div><h3 className="font-semibold text-slate-700">Packing checklist</h3><div className="mt-3 space-y-2">{packing.map((item) => <label key={item} className="flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={packed.includes(item)} onChange={() => setPacked((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} /><span className={packed.includes(item) ? "text-slate-400 line-through" : ""}>{item}</span></label>)}</div></div>}{days.length > 0 && <div><h3 className="font-semibold text-slate-700">Live schedule</h3><div className="mt-3 space-y-3">{days.map((day, dayIndex) => <div key={day.day}><p className="font-medium">Day {day.day}: {day.title}</p>{day.activities.map((activity, activityIndex) => <button key={`${activity.time}-${activityIndex}`} onClick={() => toggleActivity(dayIndex, activityIndex)} className="mt-1 flex w-full items-center gap-2 text-left text-sm"><Check className={`size-4 ${activity.completed ? "text-emerald-600" : "text-slate-300"}`} /><span className={activity.completed ? "text-slate-400 line-through" : ""}>{activity.time} · {activity.title}</span></button>)}</div>)}</div></div>}</div></section>}
  </div>;
}
