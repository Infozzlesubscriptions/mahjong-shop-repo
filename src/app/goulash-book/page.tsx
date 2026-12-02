"use client";
import { useCms } from '@/hooks/use-cms';
import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Check, Clock, User, Mail, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const DEFAULT_DEFAULT_LEVELS = [
  { num: 1, name: "Foundation",             tag: "Learn",       price: "AED 108", min: 3, max: 4 },
  { num: 2, name: "Joker Strategy",         tag: "Enhance",     price: "AED 108", min: 3, max: 4 },
  { num: 3, name: "Advanced Hand Building", tag: "Build",       price: "AED 108", min: 3, max: 4 },
  { num: 4, name: "Partnership Play",       tag: "Collaborate", price: "AED 108", min: 2, max: 4 },
  { num: 5, name: "Concealed Hand Mastery", tag: "Master",      price: "AED 108", min: 4, max: 8 },
  { num: 6, name: "Scoring & Game Management", tag: "Achieve",  price: "AED 108", min: 3, max: 4 },
];

const DEFAULT_DEFAULT_TIME_SLOTS = [
  { id: "morning",   label: "9:00 AM – 12:00 PM", remaining: 4, total: 4 },
  { id: "afternoon", label: "1:00 PM – 4:00 PM",  remaining: 0, total: 4 },
  { id: "evening",   label: "6:00 PM – 9:00 PM",  remaining: 2, total: 4 },
];

type DayStatus = "available" | "filling-up" | "fully-booked" | "holiday" | "off-day" | "past";

function buildCalendar(year: number, month: number) {
  const days = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fullyBooked = new Set([12, 19, 25]);
  const fillingUp   = new Set([11, 14, 18, 24, 27]);
  const holidays    = new Set([15, 16]);
  return Array.from({ length: days }, (_, i) => {
    const d = i + 1;
    const date = new Date(year, month, d);
    const dow = date.getDay();
    let status: DayStatus;
    if (date < today)            status = "past";
    else if (dow === 0)          status = "off-day";
    else if (holidays.has(d))    status = "holiday";
    else if (fullyBooked.has(d)) status = "fully-booked";
    else if (fillingUp.has(d))   status = "filling-up";
    else                         status = "available";
    return { day: d, date, status };
  });
}

function getQueryParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()).get(key);
}

const DEFAULT_MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_NAMES   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function GoulashBook() {
  const { data: cms } = useCms('goulash-book');
  const cmsData = { content: cms?.content || {} };

    const DEFAULT_LEVELS = cmsData?.content?.DEFAULT_LEVELS || DEFAULT_DEFAULT_LEVELS;
    const DEFAULT_TIME_SLOTS = cmsData?.content?.DEFAULT_TIME_SLOTS || DEFAULT_DEFAULT_TIME_SLOTS;
    const MONTH_NAMES = cmsData?.content?.MONTH_NAMES || DEFAULT_MONTH_NAMES;

  const LEVELS = cmsData?.content?.LEVELS || DEFAULT_DEFAULT_LEVELS;
  const TIME_SLOTS = cms['content']?.TIME_SLOTS || DEFAULT_DEFAULT_TIME_SLOTS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);

  const levelParam = parseInt(getQueryParam("level") ?? "1", 10);
  const initialLevel = LEVELS.find(l => l.num === levelParam) ?? LEVELS[0];

  const [selectedLevel,   setSelectedLevel]   = useState(initialLevel);
  const [sessionType,     setSessionType]     = useState<"private" | "group">("private");
  const [participants,    setParticipants]    = useState(3);
  const now = new Date();
  const [calYear,  setCalYear]  = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate]       = useState<Date | null>(null);
  const [selectedTime, setSelectedTime]       = useState<string | null>(null);
  const [firstName,    setFirstName]          = useState("");
  const [lastName,     setLastName]           = useState("");
  const [email,        setEmail]              = useState("");
  const [phone,        setPhone]              = useState("");
  const [errors,       setErrors]             = useState<Record<string, string>>({});
  const [levelOpen,    setLevelOpen]          = useState(false);

  const calDays = useMemo(() => buildCalendar(calYear, calMonth), [calYear, calMonth]);
  const firstDow = new Date(calYear, calMonth, 1).getDay();

  function prevMonth() {
    if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11); }
    else setCalMonth(m => m - 1);
  }
  function nextMonth() {
    if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0); }
    else setCalMonth(m => m + 1);
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "Required";
    if (!lastName.trim())  e.lastName  = "Required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "Valid email required";
    if (!phone.trim()) e.phone = "Required";
    if (!selectedDate)     e.date = "Please select a date";
    if (!selectedTime)     e.time = "Please select a time slot";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleContinue() {
    if (!validate()) return;
    const params = new URLSearchParams({
      level:     String(selectedLevel.num),
      levelName: selectedLevel.name,
      session:   sessionType,
      date:      selectedDate!.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "long", year: "numeric" }),
      time:      TIME_SLOTS.find(t => t.id === selectedTime)!.label,
      price:     selectedLevel.price,
      firstName, lastName, email, phone,
    });
    navigate(`/games/goulash/payment?${params.toString()}`);
  }

  const statusColor: Record<DayStatus, string> = {
    available:    "hover:bg-primary hover:text-white cursor-pointer",
    "filling-up": "hover:bg-amber-500 hover:text-white cursor-pointer",
    "fully-booked": "opacity-40 cursor-not-allowed line-through",
    holiday:      "opacity-30 cursor-not-allowed",
    "off-day":    "opacity-25 cursor-not-allowed text-muted-foreground",
    past:         "opacity-25 cursor-not-allowed",
  };

  const inputBase = "w-full border border-border bg-muted/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF]">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20">

        {/* Page header — dark */}
        <div className="on-dark px-6 py-12">
          <div className="container mx-auto max-w-3xl">
            <button
              onClick={() => navigate("/games/goulash")}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ChevronLeft className="w-4 h-4" /> Back to International Goulash
            </button>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">Book Your Session</h1>
            <p className="text-muted-foreground">International Goulash · Fill in the details below to reserve your place.</p>
          </div>
        </div>

        {/* Form content — light */}
        <div className="px-6 pt-10">
          <div className="container mx-auto max-w-3xl">
            <div className="space-y-6">

            {/* Course + Level */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Course Details</h2>

              {/* Course name (static) */}
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Course</label>
                <div className="flex items-center gap-3 bg-muted/20 border border-border rounded-xl px-4 py-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="font-serif text-primary font-bold text-sm">中</span>
                  </div>
                  <span className="font-semibold text-sm">International Goulash</span>
                </div>
              </div>

              {/* Level selector */}
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Level</label>
                <div className="relative">
                  <button
                    className="w-full flex items-center justify-between bg-muted/20 border border-border rounded-xl px-4 py-3 text-sm hover:border-primary/40 transition-colors"
                    onClick={() => setLevelOpen(o => !o)}
                  >
                    <span className="font-medium">Level {selectedLevel.num} – {selectedLevel.name}</span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${levelOpen ? "rotate-180" : ""}`} />
                  </button>
                  {levelOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                      {LEVELS.map(lv => (
                        <button
                          key={lv.num}
                          className={`w-full text-left px-4 py-3 text-sm hover:bg-muted/40 transition-colors flex items-center justify-between ${selectedLevel.num === lv.num ? "bg-primary/5 text-primary font-semibold" : ""}`}
                          onClick={() => { setSelectedLevel(lv); setLevelOpen(false); }}
                        >
                          <span>Level {lv.num} – {lv.name}</span>
                          {selectedLevel.num === lv.num && <Check className="w-4 h-4 text-primary" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Session type */}
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Session Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["private","group"] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setSessionType(type)}
                      className={`border-2 rounded-xl px-4 py-3 text-sm font-medium text-left transition-all ${
                        sessionType === type
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <p className="font-semibold capitalize">{type}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {type === "private" ? "1-on-1 with instructor" : `Up to ${selectedLevel.max} players`}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Participants (group only) */}
              {sessionType === "group" && (
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                    Participants ({selectedLevel.min}–{selectedLevel.max})
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setParticipants(p => Math.max(selectedLevel.min, p - 1))}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-lg hover:bg-muted transition-colors"
                    >−</button>
                    <span className="w-8 text-center font-semibold">{participants}</span>
                    <button
                      onClick={() => setParticipants(p => Math.min(selectedLevel.max, p + 1))}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-lg hover:bg-muted transition-colors"
                    >+</button>
                    <span className="text-xs text-muted-foreground ml-2">{selectedLevel.price} per person</span>
                  </div>
                </div>
              )}
            </div>

            {/* Date & Time */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Select Date & Time</h2>

              {/* Calendar */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button onClick={prevMonth} className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-sm">{DEFAULT_MONTH_NAMES[calMonth]} {calYear}</span>
                  <button onClick={nextMonth} className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {DAY_NAMES.map(d => (
                    <div key={d} className="text-center text-[11px] font-semibold text-muted-foreground py-1">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDow }, (_, i) => <div key={`e${i}`} />)}
                  {calDays.map(({ day, date, status }) => {
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const clickable = status === "available" || status === "filling-up";
                    return (
                      <button
                        key={day}
                        disabled={!clickable}
                        onClick={() => clickable && setSelectedDate(date)}
                        className={`
                          aspect-square rounded-lg text-sm font-medium transition-all flex items-center justify-center
                          ${isSelected ? "bg-[#D4AF6A] text-[#071F1B] shadow-sm" : statusColor[status]}
                          ${status === "filling-up" && !isSelected ? "text-amber-700 bg-amber-50" : ""}
                        `}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                {/* Legend */}
                <div className="flex items-center gap-4 mt-4 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />Filling up</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40 inline-block" />Fully booked</span>
                </div>
                {errors.date && <p className="text-red-500 text-xs mt-2">{errors.date}</p>}
              </div>

              {/* Time slots */}
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Time Slot</label>
                <div className="space-y-2">
                  {TIME_SLOTS.map(slot => {
                    const available = slot.remaining > 0;
                    const selected  = selectedTime === slot.id;
                    return (
                      <button
                        key={slot.id}
                        disabled={!available}
                        onClick={() => available && setSelectedTime(slot.id)}
                        className={`w-full flex items-center justify-between border-2 rounded-xl px-4 py-3 text-sm transition-all ${
                          selected
                            ? "border-primary bg-primary/5 text-primary"
                            : available
                            ? "border-border hover:border-primary/40"
                            : "border-border/40 opacity-50 cursor-not-allowed"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span className="font-medium">{slot.label}</span>
                        </div>
                        <span className={`text-xs ${slot.remaining === 0 ? "text-red-500" : slot.remaining <= 2 ? "text-amber-600" : "text-muted-foreground"}`}>
                          {slot.remaining === 0 ? "Full" : `${slot.remaining} left`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.time && <p className="text-red-500 text-xs mt-2">{errors.time}</p>}
              </div>
            </div>

            {/* Participant Info */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8 space-y-5">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Your Information</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      placeholder="Jane"
                      className={`${inputBase} pl-10 ${errors.firstName ? "border-red-400 bg-red-50" : ""}`}
                    />
                  </div>
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      placeholder="Smith"
                      className={`${inputBase} pl-10 ${errors.lastName ? "border-red-400 bg-red-50" : ""}`}
                    />
                  </div>
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className={`${inputBase} pl-10 ${errors.email ? "border-red-400 bg-red-50" : ""}`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+971 50 000 0000"
                    className={`${inputBase} pl-10 ${errors.phone ? "border-red-400 bg-red-50" : ""}`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Order summary strip */}
            <div className="bg-white border border-border/60 rounded-2xl px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="font-serif font-bold text-xl">
                  {sessionType === "group"
                    ? `${selectedLevel.price} × ${participants} = AED ${108 * participants}`
                    : selectedLevel.price}
                </p>
              </div>
              <Button
                onClick={handleContinue}
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 font-semibold text-sm"
              >
                Continue to Payment →
              </Button>
            </div>

            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
