"use client";
import { useCms } from '@/hooks/use-cms';
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, AlertCircle, Clock, Users, ChevronDown, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
;
import { useToast } from "@/hooks/use-toast";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { fetchGames, fetchAgeGroups, fetchServiceOptions, fetchAvailability, createBooking } from "@/lib/api";

// ─────────────────────────────────────────────
// CONFIG — update this once payment gateway is ready
// ─────────────────────────────────────────────

const PAYMENT_URL = "#"; // TODO: replace with payment gateway link

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

type SessionGroup = "level" | "guided" | "bundle";

const DEFAULT_STATIC_SESSIONS = [
  // ── Levels ──
  {
    id: "foundation",        group: "level"  as SessionGroup, num: 1,
    label: "Foundation",
    tagline: "Learn the essentials — 3 games covered.",
    description: "Best for complete beginners and anyone who wants confidence before joining other games. Includes 3 games across 3 hours.",
    duration: "3 hrs", price: "AED 400", priceVal: 400, min: 3, max: 8,
  },
  {
    id: "joker-strategy",    group: "level"  as SessionGroup, num: 2,
    label: "Joker Strategy",
    tagline: "Turn Jokers into winning opportunities — 3 games.",
    description: "For players who understand the fundamentals and want to take their skills further through strategic Joker play.",
    duration: "2 hrs", price: "AED 200", priceVal: 200, min: 3, max: 8,
  },
  {
    id: "advanced-play-m1",  group: "level"  as SessionGroup, num: 3,
    label: "Advanced Game Play – Module 1",
    tagline: "Build advanced pattern recognition — 2 games.",
    description: "Module 1 of 4 in the Advanced Game Play series. Deepen your strategic toolkit beyond the fundamentals.",
    duration: "1.5 hrs", price: "AED 125 / module", priceVal: 125, min: 3, max: 8,
  },
  {
    id: "advanced-play-m2",  group: "level"  as SessionGroup, num: 3,
    label: "Advanced Game Play – Module 2",
    tagline: "Sharpen tile-reading and defensive play — 2 games.",
    description: "Module 2 of 4. Focus on reading the table, defensive strategy, and maximising your hand options.",
    duration: "1.5 hrs", price: "AED 125 / module", priceVal: 125, min: 3, max: 8,
  },
  {
    id: "advanced-play-m3",  group: "level"  as SessionGroup, num: 3,
    label: "Advanced Game Play – Module 3",
    tagline: "Master offensive strategy and timing — 2 games.",
    description: "Module 3 of 4. Develop assertive play, optimal timing, and winning hand construction under pressure.",
    duration: "1.5 hrs", price: "AED 125 / module", priceVal: 125, min: 3, max: 8,
  },
  {
    id: "advanced-play-m4",  group: "level"  as SessionGroup, num: 3,
    label: "Advanced Game Play – Module 4",
    tagline: "Integrate all advanced techniques — 2 games.",
    description: "Module 4 of 4. Bring everything together — full-table awareness, complex scenarios, and advanced decision-making.",
    duration: "1.5 hrs", price: "AED 125 / module", priceVal: 125, min: 3, max: 8,
  },
  {
    id: "partnership",       group: "level"  as SessionGroup, num: 4,
    label: "Partnership",
    tagline: "Think, play, and win as a team — 2 games.",
    description: "Designed for players who want to experience the social and collaborative side of Mahjong. Minimum 4 players.",
    duration: "1.5 hrs", price: "AED 150", priceVal: 150, min: 4, max: 8,
  },
  {
    id: "concealed-hands",   group: "level"  as SessionGroup, num: 5,
    label: "Concealed Hands",
    tagline: "Master the highest level of planning and strategy — 2 games.",
    description: "For players who want to challenge themselves with higher-level strategy and patience.",
    duration: "1.5 hrs", price: "AED 200", priceVal: 200, min: 3, max: 8,
  },
  {
    id: "scoring",           group: "level"  as SessionGroup, num: 6,
    label: "Scoring & Game Management",
    tagline: "Complete mastery — from scoring to game control.",
    description: "The culmination of your journey. Master the complete scoring system and competitive game strategies.",
    duration: "1.5 hrs", price: "AED 200", priceVal: 200, min: 3, max: 8,
  },
  // ── Guided Play ──
  {
    id: "guided-1hr",        group: "guided" as SessionGroup, num: undefined,
    label: "1 Hr Guided Play",
    tagline: "Supervised play for any level — 2 games.",
    description: "A structured guided play session. Great for practising recently learned skills in a real game setting.",
    duration: "1 hr", price: "AED 125", priceVal: 125, min: 3, max: 8,
  },
  {
    id: "guided-2hr",        group: "guided" as SessionGroup, num: undefined,
    label: "2 Hr Guided Play",
    tagline: "Extended supervised play — deeper practise.",
    description: "An extended guided play session ideal for groups wanting more time at the table. 2 games.",
    duration: "2 hrs", price: "AED 200", priceVal: 200, min: 3, max: 8,
  },
  // ── Fastrack Bundles ──
  {
    id: "launchpad",         group: "bundle" as SessionGroup, num: undefined,
    label: "Mahjong Success Launchpad",
    tagline: "5-hour accelerated learning over 2 days.",
    description: "Day 1: 3 hrs · Day 2: 2 hrs. Covers all the essentials to get you playing confidently from scratch.",
    duration: "5 hrs (2 days)", price: "AED 500", priceVal: 500, min: 3, max: 8,
  },
  {
    id: "masterclass",       group: "bundle" as SessionGroup, num: undefined,
    label: "Mahjong Success Masterclass",
    tagline: "4-hour mastery programme over 2 days.",
    description: "Day 1: 2 hrs · Day 2: 2 hrs. Advanced hand strategies, concealed hands, and competitive play.",
    duration: "4 hrs (2 days)", price: "AED 400", priceVal: 400, min: 3, max: 8,
  },
  {
    id: "partnership-bundle", group: "bundle" as SessionGroup, num: undefined,
    label: "Partnership Discount",
    tagline: "Team up and save — 2 games, 4-player bundle.",
    description: "Book as a group of 4 and benefit from our discounted partnership rate. Ideal for friends or colleagues who want to learn and play together.",
    duration: "1.5 hrs", price: "AED 100 / person", priceVal: 100, min: 4, max: 8,
  },
  {
    id: "concealed-bundle",  group: "bundle" as SessionGroup, num: undefined,
    label: "Concealed Hands Package",
    tagline: "2-player bundle offer — master the art of concealed hands.",
    description: "A special 2-player bundle for those ready to tackle the highest level of Mahjong strategy. Includes 2 games with expert guidance.",
    duration: "1.5 hrs", price: "AED 150 / person", priceVal: 150, min: 2, max: 8,
  },
];

type SlotDef = { id: string; label: string; remaining: number; total: number; startTime?: string; endTime?: string; };

const DEFAULT_FIVE_STD: SlotDef[] = [
  { id: "w1", label: "10:00 AM – 12:00 PM", remaining: 4, total: 4 },
  { id: "w2", label: "12:00 PM – 2:00 PM",  remaining: 3, total: 4 },
  { id: "w3", label: "2:00 PM – 4:00 PM",   remaining: 2, total: 4 },
  { id: "w4", label: "4:00 PM – 6:00 PM",   remaining: 4, total: 4 },
  { id: "w5", label: "6:00 PM – 8:00 PM",   remaining: 1, total: 4 },
];
const DEFAULT_THREE_FOUND: SlotDef[] = [
  { id: "w1", label: "10:00 AM – 1:00 PM", remaining: 4, total: 4 },
  { id: "w2", label: "2:00 PM – 5:00 PM",  remaining: 3, total: 4 },
  { id: "w3", label: "5:00 PM – 8:00 PM",  remaining: 2, total: 4 },
];
const DEFAULT_THREE_LONG: SlotDef[] = [
  { id: "w1", label: "10:00 AM – 2:00 PM", remaining: 3, total: 4 },
  { id: "w2", label: "2:00 PM – 6:00 PM",  remaining: 4, total: 4 },
  { id: "w3", label: "4:00 PM – 8:00 PM",  remaining: 2, total: 4 },
];
const DEFAULT_FIVE_1HR: SlotDef[] = [
  { id: "w1", label: "10:00 AM – 11:00 AM", remaining: 4, total: 4 },
  { id: "w2", label: "12:00 PM – 1:00 PM",  remaining: 3, total: 4 },
  { id: "w3", label: "2:00 PM – 3:00 PM",   remaining: 2, total: 4 },
  { id: "w4", label: "4:00 PM – 5:00 PM",   remaining: 4, total: 4 },
  { id: "w5", label: "6:00 PM – 7:00 PM",   remaining: 1, total: 4 },
];

const WEEKDAY_SLOTS: Record<string, SlotDef[]> = {
  "foundation":         DEFAULT_THREE_FOUND,
  "joker-strategy":     DEFAULT_FIVE_STD,
  "advanced-play-m1":   DEFAULT_FIVE_STD,
  "advanced-play-m2":   DEFAULT_FIVE_STD,
  "advanced-play-m3":   DEFAULT_FIVE_STD,
  "advanced-play-m4":   DEFAULT_FIVE_STD,
  "partnership":        DEFAULT_FIVE_STD,
  "concealed-hands":    DEFAULT_FIVE_STD,
  "scoring":            DEFAULT_FIVE_STD,
  "guided-1hr":         DEFAULT_FIVE_1HR,
  "guided-2hr":         DEFAULT_FIVE_STD,
  "launchpad":          DEFAULT_THREE_LONG,
  "masterclass":        DEFAULT_THREE_LONG,
  "partnership-bundle": DEFAULT_FIVE_STD,
  "concealed-bundle":   DEFAULT_FIVE_STD,
};
const SATURDAY_SLOTS: Record<string, SlotDef[]> = {
  "foundation":          [{ id: "s1", label: "11:00 AM – 2:00 PM",  remaining: 4, total: 4 }],
  "joker-strategy":      [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
  "advanced-play-m1":    [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 3, total: 4 }],
  "advanced-play-m2":    [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 3, total: 4 }],
  "advanced-play-m3":    [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 3, total: 4 }],
  "advanced-play-m4":    [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 3, total: 4 }],
  "partnership":         [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
  "concealed-hands":     [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 2, total: 4 }],
  "scoring":             [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
  "guided-1hr":          [{ id: "s1", label: "11:00 AM – 12:00 PM", remaining: 3, total: 4 }],
  "guided-2hr":          [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
  "launchpad":           [{ id: "s1", label: "10:00 AM – 2:00 PM",  remaining: 3, total: 4 }],
  "masterclass":         [{ id: "s1", label: "10:00 AM – 2:00 PM",  remaining: 4, total: 4 }],
  "partnership-bundle":  [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
  "concealed-bundle":    [{ id: "s1", label: "11:00 AM – 1:00 PM",  remaining: 4, total: 4 }],
};

const DEFAULT_AGE_GROUPS = [
  "10–17 years (accompanied by an adult)",
  "Young Adults (18–29)",
  "30–40 years",
  "40–50 years",
  "50–60 years",
  "60 and above",
];
const DEFAULT_PREFERRED_TIMINGS = [
  "10:00 AM – 1:00 PM",
  "1:00 PM – 4:00 PM",
  "4:00 PM – 8:00 PM",
];

const DEFAULT_STATIC_GAMES = [
  "International Goulash",
  "American",
  "Western Mahjong",
  "Taiwanese Mahjong",
];

const GAME_BACK_PATHS: Record<string, string> = {
  "International Goulash": "/mahjong/goulash",
  "American":              "/mahjong/american-mahjong",
  "Western Mahjong":       "/mahjong/national-mahjong-league",
  "Taiwanese Mahjong":     "/mahjong/taiwan-mahjong",
};

type DayStatus = "available" | "filling-up" | "fully-booked" | "holiday" | "off-day" | "past";

function buildCalendar(year: number, month: number) {
  const days = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fullyBooked = new Set([12, 19, 25]);
  const fillingUp   = new Set([11, 14, 18, 24, 27]);

  return Array.from({ length: days }, (_, i) => {
    const d = i + 1;
    const date = new Date(year, month, d);
    const dow = date.getDay();
    let status: DayStatus;
    if (date < today)            status = "past";
    else if (dow === 0)          status = "off-day";
    else if (fullyBooked.has(d)) status = "fully-booked";
    else if (fillingUp.has(d))   status = "filling-up";
    else                         status = "available";
    return { day: d, status };
  });
}

const DEFAULT_MONTHS     = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const DEFAULT_DAYS_FULL  = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function formatDate(y: number, m: number, d: number) {
  const dow = new Date(y, m, d).getDay();
  return `${DEFAULT_DAYS_FULL[dow]}, ${DEFAULT_MONTHS[m].slice(0,3)} ${d}, ${y}`;
}

const DOT: Record<DayStatus, string> = {
  available:      "bg-secondary",
  "filling-up":   "bg-amber-400",
  "fully-booked": "bg-red-500",
  holiday:        "bg-gray-400",
  "off-day":      "bg-gray-300",
  past:           "",
};

function getQueryParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()).get(key);
}

type PlayerEntry = { name: string; phone: string; email: string };

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────

export default function BookSession() {
  const { data: cms } = useCms('book-session');

  const cmsData = { content: cms?.content || {} };
    const STATIC_SESSIONS = cmsData?.content?.STATIC_SESSIONS || DEFAULT_STATIC_SESSIONS;
    const FIVE_STD = cmsData?.content?.FIVE_STD || DEFAULT_FIVE_STD;
    const THREE_FOUND = cmsData?.content?.THREE_FOUND || DEFAULT_THREE_FOUND;
    const THREE_LONG = cmsData?.content?.THREE_LONG || DEFAULT_THREE_LONG;
    const FIVE_1HR = cmsData?.content?.FIVE_1HR || DEFAULT_FIVE_1HR;
    const AGE_GROUPS = cmsData?.content?.AGE_GROUPS || DEFAULT_AGE_GROUPS;
    const PREFERRED_TIMINGS = cmsData?.content?.PREFERRED_TIMINGS || DEFAULT_PREFERRED_TIMINGS;
    const STATIC_GAMES = cmsData?.content?.STATIC_GAMES || DEFAULT_STATIC_GAMES;
    const MONTHS = cmsData?.content?.MONTHS || DEFAULT_MONTHS;
    const DAYS_FULL = cmsData?.content?.DAYS_FULL || DEFAULT_DAYS_FULL;

  const router = useRouter();
  const navigate = (path) => router.push(path);
  const { toast } = useToast();

  const [dbGames, setDbGames] = useState<string[]>(DEFAULT_STATIC_GAMES);
  const [dbSessions, setDbSessions] = useState<any[]>(DEFAULT_STATIC_SESSIONS);
  const [dbAgeGroups, setDbAgeGroups] = useState<any[]>(DEFAULT_AGE_GROUPS.map(name => ({ name })));
  const [dbServiceOptions, setDbServiceOptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedGame, setSelectedGame] = useState(getQueryParam("game") ?? "International Goulash");
  const sessionIdParam = getQueryParam("session");
  const levelParam     = parseInt(getQueryParam("level") ?? "1", 10);
  
  const initialSession =
    (sessionIdParam ? dbSessions.find(s => s.id === sessionIdParam) : null) ??
    dbSessions.find(s => s.num === levelParam) ??
    dbSessions[0] ?? DEFAULT_STATIC_SESSIONS[0];

  const [session,    setSession]    = useState(initialSession);
  
  useEffect(() => {
    Promise.all([
      fetchGames(),
      fetchAgeGroups(),
      fetchServiceOptions()
    ]).then(([gamesData, ageGroupsData, serviceOptionsData]) => {
      // 1. Process Games and Sessions
      const names = gamesData.map((g: any) => g.name);
      if (names.length > 0) {
        setDbGames(names);
        
        const activeGame = gamesData.find((g: any) => g.name === selectedGame) || gamesData[0];
        if (activeGame) {
          const sessions: any[] = [];
          activeGame.categories?.forEach((cat: any) => {
            const isLevel = cat.name.toLowerCase().includes('level');
            cat.sessions?.forEach((s: any) => {
              const numMatch = s.title.match(/Level (\d+)/i);
              const num = numMatch ? parseInt(numMatch[1], 10) : undefined;
              
              sessions.push({
                id: `db-${s.id}`,
                group: isLevel ? "level" : "guided",
                num: num,
                label: s.title,
                tagline: s.subtitle || `Book this ${s.duration} mins session`,
                description: s.description || "Join us for an exciting Mahjong session.",
                duration: `${s.duration} mins`,
                price: `AED ${s.pricePerPerson}`,
                priceVal: Number(s.pricePerPerson),
                min: s.minPlayers,
                max: s.maxPlayers,
                _dbId: s.id,
                category: cat.name
              });
            });
          });
          
          if (sessions.length > 0) {
            setDbSessions(sessions);
            const newInitial = 
              (sessionIdParam ? sessions.find(s => s.id === sessionIdParam || s.id === `db-${sessionIdParam}`) : null) ??
              sessions.find(s => s.num === levelParam) ??
              sessions[0];
            setSession(newInitial);
          }
        }
      }

      // 2. Process Age Groups
      if (ageGroupsData && ageGroupsData.length > 0) {
        setDbAgeGroups(ageGroupsData);
      }

      // 3. Process Service Options
      if (serviceOptionsData && serviceOptionsData.length > 0) {
        setDbServiceOptions(serviceOptionsData);
        // We do not change default selection here, it will dynamically calculate extra fee below
      }

      setLoading(false);
    }).catch(e => {
      console.error(e);
      setLoading(false);
    });
  }, [selectedGame]);
  const today = new Date();
  const [calYear,    setCalYear]    = useState(today.getFullYear());
  const [calMonth,   setCalMonth]   = useState(today.getMonth());
  const [selDate,    setSelDate]    = useState<{ y: number; m: number; d: number } | null>(null);
  const [selSlot,    setSelSlot]    = useState<SlotDef | null>(null);
  const [ageGroup,   setAgeGroup]   = useState("");
  const [experience, setExperience] = useState<any>(null);
  const [advOpen,    setAdvOpen]    = useState(initialSession.id.startsWith("advanced-play"));
  const [showNotice, setShowNotice] = useState(false);
  const [showForm,   setShowForm]   = useState(false);
  const [numPlayers, setNumPlayers] = useState(1);
  const [players,    setPlayers]    = useState<PlayerEntry[]>([{ name: "", phone: "", email: "" }]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  
  const [availabilityData, setAvailabilityData] = useState<any[]>([]);
  const [calLoading, setCalLoading] = useState(false);

  useEffect(() => {
    setCalLoading(true);
    setAvailabilityData([]);
    fetchAvailability(calYear, calMonth + 1)
      .then(res => setAvailabilityData(res))
      .catch(err => console.error("Failed to load availability:", err))
      .finally(() => setCalLoading(false));
  }, [calYear, calMonth]);

  const calDays  = availabilityData.length > 0 ? availabilityData : Array.from({ length: new Date(calYear, calMonth + 1, 0).getDate() }, (_, i) => ({ day: i + 1, status: "loading" as any }));
  const firstDow = new Date(calYear, calMonth, 1).getDay();

  function prevMonth() { calMonth === 0 ? (setCalMonth(11), setCalYear(y => y - 1)) : setCalMonth(m => m - 1); }
  function nextMonth() { calMonth === 11 ? (setCalMonth(0), setCalYear(y => y + 1)) : setCalMonth(m => m + 1); }

  const dateStr = selDate ? formatDate(selDate.y, selDate.m, selDate.d) : "";

  // Dynamic slot generation from backend data
  const dayAvailability = selDate ? availabilityData.find(d => d.day === selDate.d) : null;
  const activeSlots: SlotDef[] = dayAvailability?.slots || [];

  const isYouth        = ageGroup === "10–17 years (accompanied by an adult)";
  const extraPerPerson = experience ? Number(experience.price || 0) : 0;
  const pricePerPerson = session.priceVal + extraPerPerson;
  const canProceed     = selDate !== null && selSlot !== null && ageGroup !== "" && experience !== null;

  function handleAgeGroupChange(ag: string) {
    setAgeGroup(ag);
    setExperience(null);
    if (ag === "10–17 years (accompanied by an adult)") {
      handleNumPlayersChange(Math.max(numPlayers, 2));
    }
  }

  function handleNumPlayersChange(n: number) {
    setNumPlayers(n);
    setPlayers(prev => {
      const next = [...prev];
      while (next.length < n) next.push({ name: "", phone: "", email: "" });
      return next.slice(0, n);
    });
  }

  function updatePlayer(i: number, field: keyof PlayerEntry, val: string) {
    setPlayers(prev => prev.map((p, idx) => idx === i ? { ...p, [field]: val } : p));
  }

  return (
    <PageShell>
      {/* Page hero */}
      <div className="on-dark px-4 pt-10 pb-12">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => {
              const from = (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()).get("from");
              if (from) { window.location.href = from; } else { window.history.back(); }
            }}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Back
          </button>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-2">Book a Session</p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">Reserve Your Seat</h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md">
                Select your game, session, date, time, age group, and experience — then confirm your booking.
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {["Date", "Time", "Age Group", "Experience", "Book"].map((label, i) => (
                <div key={label} className="flex items-center gap-1.5">
                  {i > 0 && <div className="w-4 h-px bg-white/20" />}
                  <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1">
                    <span className="w-4 h-4 rounded-full bg-[#D4AF6A]/20 flex items-center justify-center text-[9px] font-bold text-[#D4AF6A]">{i + 1}</span>
                    <span className="text-[10px] font-semibold text-white/70 tracking-wide hidden sm:block">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking content */}
      <div className="px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-4">

        {/* Game selector */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <div className="w-5 h-5 rounded-full bg-[#D4AF6A]/15 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#D4AF6A]" />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Select Game</span>
          </div>
          <div className="px-6 py-5">
            {loading ? (
              <div className="text-sm text-muted-foreground animate-pulse">Loading games...</div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {dbGames.map(game => (
                  <button
                    key={game}
                    onClick={() => setSelectedGame(game)}
                    className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase border-2 transition-all duration-150 ${
                      selectedGame === game
                        ? "bg-foreground text-white border-foreground"
                        : "border-border text-foreground/50 hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >{game}</button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Session selector */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <div className="w-5 h-5 rounded-full bg-[#D4AF6A]/15 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#D4AF6A]" />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Choose Session</span>
          </div>
          <div className="px-6 py-5">
            {Array.from(new Set(dbSessions.map(s => s.category || "General"))).map(catName => (
              <div key={catName} className="mb-5">
                <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-2">{catName}</p>
                <div className="flex flex-wrap gap-2">
                  {dbSessions.filter(s => (s.category || "General") === catName).map(s => (
                    <button key={s.id}
                      onClick={() => { setSession(s); setSelSlot(null); }}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border-2 transition-all duration-150 flex items-center justify-center gap-1.5 ${
                        session.id === s.id ? "bg-foreground text-white border-foreground" : "border-border text-foreground/50 hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >
                      {s.num !== undefined ? `${s.num}. ` : ""}
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#071F1B]/[0.03] border border-[#071F1B]/10">
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center text-white text-[11px] font-bold shrink-0 mt-0.5">
                {session.num ?? "★"}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground mb-0.5">
                  {session.num ? `Level ${session.num} – ` : ""}{session.label}
                </p>
                <p className="text-sm text-foreground/70 font-medium leading-snug">{session.tagline}</p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{session.description}</p>
                <div className="flex items-center gap-4 mt-2">
                  <p className="text-xs font-bold text-foreground/80">{session.price}</p>
                  <span className="text-[10px] text-muted-foreground">· {session.duration} · Min {session.min} / Max {session.max} pax</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: Book a Date */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <StepBadge n={1} />
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Book a Date</span>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold tracking-wide uppercase">{DEFAULT_MONTHS[calMonth]} {calYear}</span>
              <button onClick={nextMonth} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-7 mb-1">
              {DAYS_SHORT.map(d => (
                <div key={d} className="text-center text-[10px] font-bold text-muted-foreground/70 py-1 tracking-wider">{d}</div>
              ))}
            </div>
            <div className={`grid grid-cols-7 transition-opacity duration-300 ${calLoading ? 'opacity-30' : 'opacity-100'}`}>
              {Array.from({ length: firstDow }).map((_, i) => <div key={`e${i}`} />)}
              {calDays.map(({ day, status }) => {
                const isSelected = selDate?.d === day && selDate?.m === calMonth && selDate?.y === calYear;
                const disabled   = status === "past" || status === "off-day" || status === "fully-booked" || status === "loading";
                return (
                  <button
                    key={day}
                    disabled={disabled}
                    onClick={() => { setSelDate({ y: calYear, m: calMonth, d: day }); setSelSlot(null); setAgeGroup(""); setExperience(null); }}
                    className={`relative h-10 w-full flex flex-col items-center justify-center text-sm font-medium transition-all duration-100 rounded-lg ${
                      isSelected ? "bg-foreground text-white"
                      : disabled  ? "text-muted-foreground/30 cursor-not-allowed"
                      : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <span>{day}</span>
                    {!disabled && !isSelected && DOT[status as DayStatus] && (
                      <span className={`absolute bottom-1 w-1 h-1 rounded-full ${DOT[status as DayStatus]}`} />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-5 pt-4 border-t border-border/50">
              <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                {([
                  { s: "available",    label: "Available" },
                  { s: "filling-up",   label: "Filling Up" },
                  { s: "fully-booked", label: "Fully Booked" },
                ] as { s: DayStatus; label: string }[]).map(({ s, label }) => (
                  <div key={s} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className={`w-2 h-2 rounded-full ${DOT[s]}`} />
                    {label}
                  </div>
                ))}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-gray-300" />
                  Sunday (Day Off)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Select a Time */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <StepBadge n={2} />
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Select a Time</span>
          </div>
          <div className="p-5">
            {!selDate ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground/60">Pick a date first to see available times</p>
              </div>
            ) : (
              <div>
                <p className="text-xs text-muted-foreground mb-4">{dateStr} · {session.duration}</p>
                <div className="flex flex-wrap gap-2">
                  {activeSlots.map(slot => {
                    const full  = slot.remaining === 0;
                    const isSel = selSlot?.id === slot.id;
                    return (
                      <button
                        key={slot.id}
                        disabled={full}
                        onClick={() => { setSelSlot(slot); setAgeGroup(""); setExperience(null); }}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide border-2 transition-all duration-150 ${
                          isSel  ? "bg-foreground text-white border-foreground"
                          : full ? "border-border/40 text-muted-foreground/40 cursor-not-allowed line-through"
                          : "border-border text-foreground/70 hover:border-foreground/40 hover:text-foreground"
                        }`}
                      >
                        {slot.label}
                        {!full && !isSel && (
                          <span className="ml-1.5 text-[10px] font-normal text-muted-foreground normal-case">
                            · {slot.remaining} left
                          </span>
                        )}
                        {full && <span className="ml-1.5 text-[10px] normal-case font-normal">Full</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Step 3: Age Group */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <StepBadge n={3} />
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Age Group</span>
          </div>
          <div className="p-5">
            {!selSlot ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Users className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground/60">Select a time slot to continue</p>
              </div>
            ) : (
              <div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {dbAgeGroups.map((ag: any) => (
                    <button
                      key={ag.name}
                      type="button"
                      onClick={() => setAgeGroup(ag.name)}
                      className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                        ageGroup === ag.name
                          ? "bg-foreground text-white border-foreground"
                          : "border-border text-foreground/60 hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >{ag.name}</button>
                  ))}
                </div>
                {isYouth && (
                  <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-900 leading-relaxed">
                      Players aged 10–17 must be accompanied by an adult. <strong>2 players have been automatically selected</strong> — one for the young player and one for the accompanying adult.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Step 4: Select Experience */}
        <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40 bg-muted/20">
            <StepBadge n={4} />
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground/50">Select Experience</span>
          </div>
          <div className="px-6 py-5">
            {!ageGroup ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground/60">Select your age group to continue</p>
              </div>
            ) : (
              <div>
                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dbServiceOptions.map(so => {
                    const active = experience?.id === so.id;
                    const priceNum = Number(so.price || 0);
                    const isPremium = priceNum > 0;
                    const totalSessionPrice = session.priceVal + priceNum;

                    return (
                      <button
                        key={so.id}
                        onClick={() => setExperience(so)}
                        className={`text-left rounded-xl border-2 p-5 transition-all duration-150 flex flex-col h-full ${
                          active ? "border-foreground bg-foreground/[0.04]" : "border-border hover:border-foreground/30"
                        }`}
                      >
                        <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center mb-3 ${active ? "bg-foreground" : "bg-muted"}`}>
                          {isPremium ? (
                            <MapPin className={`w-4 h-4 ${active ? "text-white" : "text-muted-foreground"}`} strokeWidth={1.75} />
                          ) : (
                            <CheckCircle2 className={`w-4 h-4 ${active ? "text-white" : "text-muted-foreground"}`} strokeWidth={1.75} />
                          )}
                        </div>
                        <p className="font-semibold text-sm text-foreground mb-1">{so.name}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1">{so.description || "Select this experience."}</p>
                        <div className="mt-auto">
                          <p className="text-sm font-bold text-[#071F1B]">AED {totalSessionPrice} / person</p>
                          {isPremium && (
                            <p className="text-[10px] font-medium text-muted-foreground mt-0.5">Includes +AED {priceNum} / person fee</p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Proceed Button */}
        {canProceed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-border/60 p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-foreground">{session.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{dateStr} · {selSlot?.label}</p>
                <p className="text-xs text-muted-foreground">{experience?.name || ""} · AED {pricePerPerson} / person · {ageGroup}</p>
              </div>
              <button
                onClick={() => setShowNotice(true)}
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-xl px-8 py-3 text-xs font-bold tracking-widest uppercase transition-all shrink-0"
              >
                Proceed to Booking
              </button>
            </div>
          </motion.div>
        )}

        </div>
      </div>

      {/* Notice modal */}
      <AnimatePresence>
        {showNotice && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              onClick={() => setShowNotice(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-md bg-amber-50 border border-amber-200 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 pt-6 pb-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <p className="text-sm font-bold text-amber-800">Before You Proceed</p>
                </div>
                <p className="text-sm text-amber-900 leading-relaxed mb-3">
                  A minimum of <strong>{session.min} players</strong> is required for this session to go ahead. If the minimum is not met, we will contact you to reschedule or offer an alternative.
                </p>
                <p className="text-sm text-amber-900 leading-relaxed mb-3">{session.description}</p>
                <p className="text-sm text-amber-900 leading-relaxed">
                  You can book for yourself or for multiple players. Each player's details can be entered on the next screen.
                </p>
              </div>
              <div className="px-6 pb-6 flex gap-3">
                <button
                  onClick={() => setShowNotice(false)}
                  className="flex-1 border border-amber-300 text-amber-800 rounded-xl py-2.5 text-xs font-bold tracking-widest uppercase"
                >
                  Back
                </button>
                <button
                  onClick={() => { setShowNotice(false); setShowForm(true); }}
                  className="flex-1 bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-xl py-2.5 text-xs font-bold tracking-widest uppercase transition-all"
                >
                  I Understand — Continue
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Form Modal */}
      <AnimatePresence>
        {showForm && selSlot && selDate && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-y-auto"
              style={{ maxHeight: "min(92vh, 700px)" }}
            >
              <div className="px-6 pt-6 pb-4 border-b border-border/50">
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <p className="text-[11px] font-bold tracking-widest uppercase text-muted-foreground mb-1.5">Booking Request</p>
                <h2 className="font-serif text-xl font-bold uppercase mb-1">{session.label}</h2>
                <p className="text-primary font-bold text-sm leading-snug">{dateStr} · {selSlot.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {experience?.name || ""} {extraPerPerson > 0 ? `· +AED ${extraPerPerson}/person` : ""} · {ageGroup}
                </p>
                <p className="text-xs font-bold text-foreground mt-1">AED {pricePerPerson} / person</p>
              </div>

              <div className="px-6 py-4 space-y-4">
                {/* Number of players */}
                <div>
                  <label className="text-[11px] font-bold tracking-widest uppercase text-foreground/60 mb-1.5 block">
                    Number of Players {isYouth && <span className="text-amber-600 normal-case font-normal">(min 2 — youth + adult)</span>}
                  </label>
                  <div className="relative">
                    <select
                      value={numPlayers}
                      onChange={e => handleNumPlayersChange(Number(e.target.value))}
                      className="w-full border border-border rounded-xl h-10 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white appearance-none pr-10 cursor-pointer"
                    >
                      {Array.from({ length: session.max }, (_, i) => i + 1)
                        .filter(n => !isYouth || n >= 2)
                        .map(n => (
                          <option key={n} value={n}>{n} Player{n > 1 ? "s" : ""}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Per-player fields */}
                {players.map((player, i) => (
                  <div key={i} className="space-y-2.5">
                    <p className="text-[11px] font-bold tracking-widest uppercase text-foreground/60">
                      {isYouth && i === 0 ? "Young Player (10–17)" : isYouth && i === 1 ? "Accompanying Adult" : `Player ${i + 1}`}
                    </p>
                    <FormField label="Full Name" placeholder={`${isYouth && i === 0 ? "Young player" : isYouth && i === 1 ? "Adult" : `Player ${i + 1}`} name`} value={player.name} onChange={v => updatePlayer(i, "name", v)} />
                    <PhoneField label="Contact Number" placeholder="50 000 0000" value={player.phone} onChange={v => updatePlayer(i, "phone", v)} />
                    <FormField label="Email" placeholder="you@example.com" value={player.email} onChange={v => updatePlayer(i, "email", v)} />
                  </div>
                ))}

                
                  {/* Submit / Review */}
                  {!isReviewing ? (
                    <button
                      onClick={() => {
                        // Validation
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        for (let i = 0; i < players.length; i++) {
                          const p = players[i];
                          if (!p.name || p.name.trim().length < 2) {
                            toast({ title: "Validation Error", description: `Please enter a valid name for Player ${i + 1}`, variant: "destructive" });
                            return;
                          }
                          if (!p.email || !emailRegex.test(p.email)) {
                            toast({ title: "Validation Error", description: `Please enter a valid email for Player ${i + 1}`, variant: "destructive" });
                            return;
                          }
                          if (!p.phone || p.phone.trim().length < 5) {
                            toast({ title: "Validation Error", description: `Please enter a valid phone number for Player ${i + 1}`, variant: "destructive" });
                            return;
                          }
                        }
                        setIsReviewing(true);
                      }}
                      className="block w-full text-white rounded-xl py-3 text-xs font-bold tracking-widest uppercase transition-all text-center bg-[#891A1A] hover:bg-[#6E1515]"
                    >
                      Review Details
                    </button>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-stone-50 p-4 rounded-xl border border-border text-sm">
                        <h4 className="font-bold text-stone-800 mb-2">Booking Summary</h4>
                        <p><span className="text-stone-500">Date:</span> <span className="font-medium">{selDate?.y}-{selDate?.m! + 1}-{selDate?.d}</span></p>
                        <p><span className="text-stone-500">Time:</span> <span className="font-medium">{selSlot?.label}</span></p>
                        <p><span className="text-stone-500">Participants:</span> <span className="font-medium">{players.length}</span></p>
                        <p><span className="text-stone-500">Total Amount:</span> <span className="font-medium">{players.length * pricePerPerson} AED</span></p>
                        <button onClick={() => setIsReviewing(false)} className="text-xs text-primary underline mt-2">Edit Details</button>
                      </div>
                      <button
                        onClick={async () => {
                          try {
                            const payload = {
                              sessionId: session._dbId || 23,
                              serviceOptionId: experience?.id || 1,
                              bookingDate: selDate ? `${selDate.y}-${String(selDate.m + 1).padStart(2, '0')}-${String(selDate.d).padStart(2, '0')}` : "",
                              startTime: selSlot?.startTime || selSlot?.label.split(' - ')[0]?.trim() || "10:00",
                              endTime: selSlot?.endTime || selSlot?.label.split(' - ')[1]?.trim() || "12:00",
                              contactName: players[0].name,
                              contactEmail: players[0].email,
                              contactPhone: players[0].phone,
                              participants: players.map(p => {
                                const selectedAg = dbAgeGroups.find((a: any) => a.name === ageGroup);
                                return {
                                  ageGroupId: selectedAg?.id || 1, 
                                  name: p.name,
                                  email: p.email,
                                  phone: p.phone,
                                  isOwner: p === players[0]
                                };
                              })
                            };
                            setIsSubmitting(true);
                            const res = await createBooking(payload);
                            if (res.paymentUrl) {
                              window.location.href = res.paymentUrl;
                            } else {
                              setIsSubmitting(false);
                              toast({
                                title: "Payment Error",
                                description: "No payment link generated. Please try again.",
                                variant: "destructive",
                              });
                            }
                          } catch (e) {
                            console.error(e);
                            setIsSubmitting(false);
                            toast({
                              title: "Failed to proceed to payment",
                              description: "An unexpected error occurred. Please try again.",
                              variant: "destructive",
                            });
                          }
                        }}
                        disabled={isSubmitting}
                        className={`block w-full text-white rounded-xl py-3 text-xs font-bold tracking-widest uppercase transition-all text-center ${
                          isSubmitting ? "bg-[#6E1515] opacity-70 cursor-not-allowed" : "bg-[#891A1A] hover:bg-[#6E1515]"
                        }`}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Processing...
                          </span>
                        ) : (
                          "Confirm & Pay"
                        )}
                      </button>
                    </div>
                  )}
  
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
      <SiteHeader />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

function StepBadge({ n }: { n: number }) {
  return (
    <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center text-white text-[11px] font-bold shrink-0">
      {n}
    </div>
  );
}

function FormField({ label, placeholder, value, onChange }: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-[11px] font-bold tracking-widest uppercase text-foreground/60 mb-1 block">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full border border-border rounded-xl h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white placeholder:text-muted-foreground/40"
      />
    </div>
  );
}


function PhoneField({ label, placeholder, value, onChange }: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-[11px] font-bold tracking-widest uppercase text-foreground/60 mb-1 block">{label}</label>
      <div className="flex gap-2">
        <select className="border border-border rounded-xl h-10 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white bg-white/50 text-foreground shrink-0 w-[80px]">
          <option value="+971">+971</option>
        </select>
        <input
          type="tel"
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full border border-border rounded-xl h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white placeholder:text-muted-foreground/40"
        />
      </div>
    </div>
  );
}

