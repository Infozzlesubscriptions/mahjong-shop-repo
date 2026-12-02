"use client";
import { useCms } from '@/hooks/use-cms';
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Check, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const DEFAULT_DEFAULT_GAMES = [
  { id: "international-goulash", label: "International Goulash" },
  { id: "american",              label: "American" },
  { id: "nmjl",                  label: "Western Mahjong" },
  { id: "taiwanese",             label: "Taiwanese Mahjong" },
];

const DEFAULT_DEFAULT_LEVELS = [
  { id: "foundation",   label: "Foundation" },
  { id: "intermediate", label: "Intermediate" },
  { id: "expert",       label: "Expert" },
];

const AGE_GROUPS = ["18–30", "30–50", "50–60", "60+"];

const DEFAULT_DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const TIMES = ["10am–1pm","1pm–4pm","4pm–8pm"];

type View = "form" | "confirmed";

export default function JoinCircle() {
  const { data: cms } = useCms('join-circle');

  const cmsData = { content: cms?.content || {} };
    const DEFAULT_GAMES = cmsData?.content?.DEFAULT_GAMES || DEFAULT_DEFAULT_GAMES;
    const DEFAULT_LEVELS = cmsData?.content?.DEFAULT_LEVELS || DEFAULT_DEFAULT_LEVELS;
    const DAYS = cmsData?.content?.DAYS || DEFAULT_DAYS;

  const GAMES = cms['content']?.GAMES || DEFAULT_DEFAULT_GAMES;
  const LEVELS = cms['content']?.LEVELS || DEFAULT_DEFAULT_LEVELS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [view, setView] = useState<View>("form");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    game: "",
    level: "",
    ageGroup: "",
    days: [] as string[],
    times: [] as string[],
    groupSize: "4",
    message: "",
    friendEmail: "",
    friendPhone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function toggleArr(key: "days" | "times", val: string) {
    setForm(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val],
    }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.game) e.game = "Please select a game";
    if (!form.level) e.level = "Please select your level";
    if (!form.ageGroup) e.ageGroup = "Please select your age group";
    if (form.days.length === 0) e.days = "Select at least one day";
    if (form.times.length === 0) e.times = "Select at least one time";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setView("confirmed");
  }

  if (view === "confirmed") {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
        <SiteHeader />
        <main className="flex-1 px-4 py-6 pt-20 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-secondary" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-3">Request Received!</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Thank you for your interest in joining a Circle. We'll review your availability and be in touch within 2–3 business days to match you with the right group.
            </p>
            <div className="bg-white border border-border rounded-2xl p-6 text-left space-y-3 mb-8">
              {[
                { l: "Name",         v: `${form.firstName} ${form.lastName}` },
                { l: "Email",        v: form.email },
                { l: "Level",        v: LEVELS.find(l => l.id === form.level)?.label ?? form.level },
                { l: "Availability", v: form.days.slice(0, 2).join(", ") + (form.days.length > 2 ? ` +${form.days.length - 2} more` : "") },
              ].map(r => (
                <div key={r.l} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{r.l}</span>
                  <span className="font-medium">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate("/")}
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-3 font-semibold text-sm transition-colors"
              >
                Return to Home
              </button>
              <button
                onClick={() => navigate("/community")}
                className="border border-border w-full sm:w-auto rounded-2xl px-10 py-3 font-semibold text-sm text-foreground hover:bg-muted transition-colors"
              >
                Back to Community
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
      <SiteHeader />

      <main className="flex-1 pt-16">

        {/* ── HERO ── */}
        <section className="py-16 md:py-20 px-6 text-center relative overflow-hidden on-dark">
          <div className="relative container mx-auto max-w-2xl">
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 leading-tight">Join a Circle</h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Tell us about yourself and your availability. We'll match you with a group that fits and reach out within a few days.
            </p>
          </div>
        </section>

        {/* ── FORM ── */}
        <section className="py-12 px-6">
          <div className="container mx-auto max-w-2xl">
            <motion.form
              initial="hidden" animate="show" variants={fade}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              {/* Personal details */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-5">
                <h2 className="font-serif text-xl font-bold">Your Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">First Name <span className="text-primary">*</span></label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition ${errors.firstName ? "border-red-400 bg-red-50" : "border-border bg-muted/20"}`}
                      placeholder="Jane"
                    />
                    {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Last Name <span className="text-primary">*</span></label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition ${errors.lastName ? "border-red-400 bg-red-50" : "border-border bg-muted/20"}`}
                      placeholder="Smith"
                    />
                    {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email Address <span className="text-primary">*</span></label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition ${errors.email ? "border-red-400 bg-red-50" : "border-border bg-muted/20"}`}
                    placeholder="jane@example.com"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone Number <span className="text-primary">*</span></label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition ${errors.phone ? "border-red-400 bg-red-50" : "border-border bg-muted/20"}`}
                    placeholder="+971 50 000 0000"
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Mahjong Game */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-4">
                <h2 className="font-serif text-xl font-bold">Mahjong Game <span className="text-primary">*</span></h2>
                {errors.game && <p className="text-xs text-red-500">{errors.game}</p>}
                <div className="relative">
                  <select
                    value={form.game}
                    onChange={e => setForm(f => ({ ...f, game: e.target.value }))}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition appearance-none pr-10 cursor-pointer ${errors.game ? "border-red-400 bg-red-50" : "border-border bg-muted/20"}`}
                  >
                    <option value="">Select a game…</option>
                    {GAMES.map(({ id, label }) => (
                      <option key={id} value={id}>{label}</option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>

              {/* Level */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-4">
                <h2 className="font-serif text-xl font-bold">Your Level <span className="text-primary">*</span></h2>
                <p className="text-sm text-muted-foreground">Select the level you have completed or are currently studying.</p>
                {errors.level && <p className="text-xs text-red-500">{errors.level}</p>}
                <div className="space-y-2.5">
                  {LEVELS.map(({ id, label }) => (
                    <label
                      key={id}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                        form.level === id
                          ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        form.level === id ? "border-primary" : "border-muted-foreground/40"
                      }`}>
                        {form.level === id && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <input type="radio" name="level" value={id} className="sr-only" onChange={() => setForm(f => ({ ...f, level: id }))} />
                      <span className="text-sm font-medium">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Group */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-4">
                <h2 className="font-serif text-xl font-bold">Age Group <span className="text-primary">*</span></h2>
                {errors.ageGroup && <p className="text-xs text-red-500">{errors.ageGroup}</p>}
                <div className="flex flex-wrap gap-2">
                  {AGE_GROUPS.map(ag => (
                    <button
                      key={ag}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, ageGroup: ag }))}
                      className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                        form.ageGroup === ag
                          ? "bg-primary text-white border-primary"
                          : "border-border text-foreground/70 hover:border-primary/40"
                      }`}
                    >
                      {ag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-6">
                <h2 className="font-serif text-xl font-bold">Your Availability <span className="text-primary">*</span></h2>

                <div>
                  <p className="text-sm font-medium mb-3">Preferred days <span className="text-muted-foreground font-normal">(select all that apply)</span></p>
                  {errors.days && <p className="text-xs text-red-500 mb-2">{errors.days}</p>}
                  <div className="flex flex-wrap gap-2">
                    {DEFAULT_DAYS.map(day => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleArr("days", day)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                          form.days.includes(day)
                            ? "bg-primary text-white border-primary"
                            : "border-border text-foreground/70 hover:border-primary/40"
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-3">Preferred times <span className="text-muted-foreground font-normal">(select all that apply)</span></p>
                  {errors.times && <p className="text-xs text-red-500 mb-2">{errors.times}</p>}
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => toggleArr("times", t)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                          form.times.includes(t)
                            ? "bg-primary text-white border-primary"
                            : "border-border text-foreground/70 hover:border-primary/40"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Invite a Friend */}
              <div className="bg-white border border-border/70 rounded-2xl p-6 md:p-8 space-y-5">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-3">Invite a Friend to Join the Mahjong Success Circle</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Mahjong is always more enjoyable when shared with friends, family, and fellow enthusiasts.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Do you know someone who would enjoy learning Mahjong, joining our guided games, attending our social events, or becoming part of the Mahjong Success Circle?
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Simply complete the form below with their details, and we will send them an invitation to learn more about Mahjong Success and our upcoming activities.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Whether they are complete beginners or experienced players looking for a friendly community, we would be delighted to welcome them.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    Let's grow our Mahjong Success community — one player at a time.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Friend's Email Address</label>
                  <input
                    type="email"
                    value={form.friendEmail}
                    onChange={e => setForm(f => ({ ...f, friendEmail: e.target.value }))}
                    className="w-full border border-border bg-muted/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    placeholder="friend@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Friend's Contact Number</label>
                  <input
                    type="tel"
                    value={form.friendPhone}
                    onChange={e => setForm(f => ({ ...f, friendPhone: e.target.value }))}
                    className="w-full border border-border bg-muted/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                    placeholder="+971 50 000 0000"
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-14 text-base font-semibold"
              >
                Submit Request
              </Button>
            </motion.form>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <SiteFooter />
    </div>
  );
}
