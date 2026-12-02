"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle, BookOpen, Users, TrendingUp, Award, Star, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
const DEFAULT_LEVELS = [{
  id: "foundation",
  num: 1,
  tag: "Learn",
  tagBg: "bg-secondary/10 text-secondary",
  dotColor: "bg-secondary",
  name: "Foundation",
  tagline: "Build your confidence from the very first tile.",
  description: "Foundation introduces you to Western Mahjong from the ground up. You will learn the tiles, the rules, and the structure of the game in a clear and accessible way. This level is designed so that anyone — regardless of prior experience — can start playing with confidence and understanding.",
  keyTakeaways: ["Introduction to Western Mahjong tiles and their roles", "Understanding the suits, honours, and bonus tiles", "How a game is set up and played", "Basic winning hand structures", "Drawing, discarding, and claiming procedures", "Western Mahjong-specific rules and variations", "Table etiquette and game conduct", "Building your first complete hands"],
  outcomes: "By the end of this level, you will have a solid understanding of Western Mahjong and feel comfortable sitting down to play a complete game with other players."
}, {
  id: "core-strategies",
  num: 2,
  tag: "Enhance",
  tagBg: "bg-primary/10 text-primary",
  dotColor: "bg-primary",
  name: "Core Strategies",
  tagline: "Start thinking strategically from the very start of every game.",
  description: "With the fundamentals in place, this level introduces the core strategic principles that separate players who simply play from players who think. You will learn how to assess your tiles, choose a direction, and start making decisions with purpose rather than instinct alone.",
  keyTakeaways: ["How to evaluate your starting hand", "Choosing between multiple viable hand options", "Tile efficiency: keeping and discarding strategically", "Offensive play: building quickly and decisively", "Early defensive instincts: avoiding dangerous discards", "Adapting your strategy as the game unfolds"],
  outcomes: "After this level, you will approach every game with a clear strategic mindset — making deliberate choices rather than reactive ones from the very first draw."
}, {
  id: "hand-development",
  num: 3,
  tag: "Build",
  tagBg: "bg-amber-100 text-amber-700",
  dotColor: "bg-amber-500",
  name: "Hand Development",
  tagline: "Build hands that are both strong and adaptable.",
  description: "This level focuses on developing hands with greater complexity and higher value. You will learn the principles of flexible hand building — how to keep your options open while progressing toward a strong winning hand, and how to maximise your tiles' potential at every stage of the game.",
  keyTakeaways: ["Building towards high-value winning hands", "Managing tile flexibility and avoiding over-commitment", "Understanding hand efficiency and speed", "Recognising and using bonus tiles effectively", "Developing backup hands and knowing when to switch", "Balancing hand strength with defensive safety"],
  outcomes: "You will develop the ability to build stronger, more versatile hands — giving you more winning options and more resilience when your primary strategy is disrupted."
}, {
  id: "tactical-play",
  num: 4,
  tag: "Collaborate",
  tagBg: "bg-blue-100 text-blue-700",
  dotColor: "bg-blue-500",
  name: "Tactical Play",
  tagline: "Make smarter moves by understanding the whole table.",
  description: "Tactical play is about using information from the entire table to your advantage. This level teaches you how to track discards, read the state of the game, understand what your opponents are likely building, and respond tactically — whether by accelerating, defending, or disrupting.",
  keyTakeaways: ["Reading the discard pile to assess opponent strategies", "Understanding when opponents are close to winning", "Tactical discarding: giving away less while building more", "Responding to claimed tiles and declared sets", "Managing table position and relative score", "Timing attacks and defences based on game state"],
  outcomes: "By the end of this level, you will be playing with full awareness of the table — using information from all four players to make sharper, more informed decisions every round."
}, {
  id: "scoring-analysis",
  num: 5,
  tag: "Master",
  tagBg: "bg-purple-100 text-purple-700",
  dotColor: "bg-purple-500",
  name: "Scoring & Analysis",
  tagline: "Master the scoring system and make every hand count.",
  description: "Understanding the scoring system deeply changes how you play. This level teaches you how Western Mahjong scoring works in full — from base points to bonuses and penalties — and how to use that knowledge to target higher-value hands, calculate risk accurately, and make better decisions in pivotal moments.",
  keyTakeaways: ["The complete Western Mahjong scoring system", "High-value hand categories and how to target them", "Self-draw bonuses and how to pursue them", "Scoring penalties and how to avoid them", "Using score awareness to guide in-game decisions", "Post-game self-analysis and improvement habits"],
  outcomes: "After this level, scoring will no longer be a mystery — you will use it as an active tool to guide your hand selection, raise your average score, and play with greater strategic purpose."
}, {
  id: "advanced-mastery",
  num: 6,
  tag: "Achieve",
  tagBg: "bg-rose-100 text-rose-700",
  dotColor: "bg-rose-500",
  name: "Advanced Mastery",
  tagline: "Complete mastery — confident, strategic, and consistent.",
  description: "The final level of the Western Mahjong journey integrates every skill developed across the previous five levels into polished, full-game play. You will practise complete games at a competitive standard, refine your decision-making in complex situations, and build the consistency and composure that define mastery.",
  keyTakeaways: ["Full competitive game simulation and debrief", "Advanced defensive techniques and table control", "Managing momentum, comebacks, and pressure", "Complex hand strategies and situational decision-making", "Building consistency across multiple games", "Applying all six levels in complete, high-level play"],
  outcomes: "You will complete your Western Mahjong journey with the confidence, knowledge, and strategic depth to play at a high level in any setting — and to keep improving beyond this programme."
}];
const DEFAULT_JOURNEY_ICONS = [BookOpen, Star, Target, Users, Award, TrendingUp];
export default function AtfMahjongPage() {
  const { data: cms } = useCms('atf-mahjong');

  const content = cms?.content || {};
    const LEVELS = content?.LEVELS || DEFAULT_LEVELS;
    const JOURNEY_ICONS = content?.JOURNEY_ICONS || DEFAULT_JOURNEY_ICONS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [openLevel, setOpenLevel] = useState<number | null>(null);
  const toggle = (num: number) => setOpenLevel(prev => prev === num ? null : num);
  return <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden on-dark">
        {/* Watermark pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='10' y='55' font-size='48' fill='white' font-family='serif'%3E中%3C/text%3E%3C/svg%3E")`,
        backgroundSize: "80px 80px"
      }} />
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF6A] text-xs font-semibold tracking-widest uppercase mb-6">{cms['content']?.text_0_western_mahjong || "Western Mahjong"}</div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">{cms['content']?.text_1_master_western_mahjong || "Master Western Mahjong"}</h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-xl">{cms['content']?.text_2_a_structured_six_level_journey || "Develop confidence through structured learning, strategic decision-making, scoring mastery, and progressive skill development."}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => navigate("/book-session?game=Western+Mahjong")} className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full sm:w-auto rounded-2xl px-7 h-11 font-semibold text-sm">{cms['content']?.text_3_book_a_session || "Book a Session"}</Button>
              <Button variant="outline" onClick={() => document.getElementById("levels")?.scrollIntoView({
              behavior: "smooth"
            })} className="border-[#D4AF6A]/60 text-[#E6CFA0] hover:bg-[#D4AF6A]/10 w-full sm:w-auto rounded-2xl px-7 h-11 text-sm">{cms['content']?.text_4_view_all_levels || "View All Levels"}</Button>
            </div>
          </div>

          {/* Learning Journey Visual */}
          <div className="mt-16 hidden md:flex items-center gap-0">
            {(cms['content']?.levels || DEFAULT_LEVELS).map((level: any, i: number) => {
            const Icon = DEFAULT_JOURNEY_ICONS[i];
            return <React.Fragment key={level.id}>
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center cursor-pointer hover:bg-white/25 transition-colors" onClick={() => toggle(level.num)}>
                      <Icon className="w-4 h-4 text-[#D4AF6A]" />
                    </div>
                    <span className="text-[10px] text-stone-400 text-center leading-tight max-w-[70px]">{level.tag}</span>
                  </div>
                  {i < DEFAULT_LEVELS.length - 1 && <div className="h-px bg-white/15 flex-1 max-w-[32px] mb-5" />}
                </React.Fragment>;
          })}
          </div>

          {/* Stats strip */}
          <div className="mt-12 flex flex-wrap gap-8">
            {[{
            label: "Levels",
            value: "6"
          }, {
            label: "Session Types",
            value: "Private & Group"
          }, {
            label: "Skill Range",
            value: "Beginner → Expert"
          }].map(s => <div key={s.label}>
                <p className="text-[#D4AF6A] font-serif font-bold text-2xl">{s.value}</p>
                <p className="text-stone-400 text-xs mt-0.5">{s.label}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* ── LEVELS ── */}
      <section id="levels" className="py-24 px-6" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{cms['content']?.text_5_your_learning_journey || "Your Learning Journey"}</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">{cms['content']?.text_6_six_structured_levels_each_bui || "Six structured levels, each building on the last. Expand any level to explore its content."}</p>
          </div>

          <div className="space-y-4">
            {(cms['content']?.levels || DEFAULT_LEVELS).map((level: any, i: number) => {
            const isOpen = openLevel === level.num;
            return <div key={level.id} className="bg-white border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {/* Card header — always visible */}
                  <button className="w-full text-left px-6 py-5 flex items-center gap-5" onClick={() => toggle(level.num)}>
                    <div className={`w-10 h-10 rounded-full ${level.dotColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                      {level.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${level.tagBg}`}>
                          {level.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-foreground">{cms['content']?.text_7_level || "Level"}{level.num} – {level.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-0.5">{level.tagline}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Expandable content */}
                  <AnimatePresence initial={false}>
                    {isOpen && <motion.div key="content" initial={{
                  height: 0,
                  opacity: 0
                }} animate={{
                  height: "auto",
                  opacity: 1
                }} exit={{
                  height: 0,
                  opacity: 0
                }} transition={{
                  duration: 0.3,
                  ease: "easeInOut"
                }} className="overflow-hidden">
                        <div className="px-6 pb-6 border-t border-border/40">
                          {(level as any).modules ? (/* Level with modules – two independent columns, content stacks naturally */
                    <div className="pt-5">
                              <div className="grid md:grid-cols-2 gap-8 items-start">
                                {/* Left column: Overview → Key Takeaways */}
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_8_overview || "Overview"}</h4>
                                    <p className="text-sm text-foreground/80 leading-relaxed">{level.description}</p>
                                  </div>
                                  <div className="pt-4 border-t border-border/30">
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_9_key_takeaways || "Key Takeaways"}</h4>
                                    <ul className="space-y-2">
                                      {level.keyTakeaways.map((item: string) => <li key={item} className="flex items-start gap-2.5 text-sm">
                                          <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                          <span className="text-foreground/80">{item}</span>
                                        </li>)}
                                    </ul>
                                  </div>
                                </div>
                                {/* Right column: Modules → Learning Outcome */}
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_10_advanced_hand_building_modules || "Advanced Hand Building Modules"}</h4>
                                    <ul className="space-y-3">
                                      {(level as any).modules.map((mod: {
                                name: string;
                                desc: string;
                              }) => <li key={mod.name}>
                                          <p className="text-sm font-semibold text-foreground/90 mb-0.5">{mod.name}</p>
                                          <p className="text-sm text-foreground/65 leading-relaxed">{mod.desc}</p>
                                        </li>)}
                                    </ul>
                                  </div>
                                  <div className="pt-4 border-t border-border/30">
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_11_learning_outcome || "Learning Outcome"}</h4>
                                    <p className="text-sm text-foreground/80 leading-relaxed">{level.outcomes}</p>
                                  </div>
                                </div>
                              </div>
                              {/* CTA – centred */}
                              <div className="text-center pt-6">
                                <Button onClick={() => navigate(`/book-session?game=Western+Mahjong&level=${level.num}`)} className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 h-11 text-sm font-semibold">{cms['content']?.text_12_book_level || "Book Level"}{level.num} — {level.name}
                                </Button>
                              </div>
                            </div>) : (/* All other levels – original 2-col layout */
                    <div className="pt-5 grid md:grid-cols-2 gap-8">
                              {/* Left: description + outcomes */}
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_13_overview || "Overview"}</h4>
                                <p className="text-sm text-foreground/80 leading-relaxed mb-6">{level.description}</p>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_14_learning_outcome || "Learning Outcome"}</h4>
                                <p className="text-sm text-foreground/80 leading-relaxed">{level.outcomes}</p>
                              </div>
                              {/* Right: key takeaways + CTA */}
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_15_key_takeaways || "Key Takeaways"}</h4>
                                <ul className="space-y-2 mb-8">
                                  {level.keyTakeaways.map((item: string) => <li key={item} className="flex items-start gap-2.5 text-sm">
                                      <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                      <span className="text-foreground/80">{item}</span>
                                    </li>)}
                                </ul>
                                <Button onClick={() => navigate(`/book-session?game=Western+Mahjong&level=${level.num}`)} className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl py-3 text-sm font-semibold whitespace-normal leading-snug">{cms['content']?.text_16_book_level || "Book Level"}{level.num}<br />— {level.name}
                                </Button>
                              </div>
                            </div>)}
                        </div>
                      </motion.div>}
                  </AnimatePresence>
                </div>;
          })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-block bg-white border border-border/60 rounded-3xl px-10 py-8 shadow-sm max-w-lg w-full">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{cms['content']?.text_17_not_sure_where_to_start || "Not sure where to start?"}</p>
              <h3 className="font-serif text-2xl font-bold mb-3">{cms['content']?.text_18_start_with_foundation || "Start with Foundation"}</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{cms['content']?.text_19_most_students_begin_at_level_1 || "Most students begin at Level 1 and work through the journey progressively. All levels are available individually or as a package."}</p>
              <Button onClick={() => navigate("/book-session?game=Western+Mahjong&level=1")} className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 text-sm font-semibold">{cms['content']?.text_20_book_foundation || "Book Foundation"}</Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}
