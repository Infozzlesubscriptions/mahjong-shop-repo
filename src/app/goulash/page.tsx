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
  tagline: "Start your Mahjong journey with confidence.",
  description: "Foundation is designed to give new players a strong understanding of Mahjong in a friendly, supportive, and easy-to-follow environment. Whether you're completely new to the game or have watched others play and never felt confident enough to join in, this course provides the essential knowledge and skills needed to get started.",
  keyTakeaways: ["Introduction to the Mahjong tiles", "Understanding the three suits: Characters, Bamboo, and Circles", "Honour tiles: Winds and Dragons", "Basic Mahjong terminology", "How a Mahjong game is played from start to finish", "Forming pungs, pairs, and simple winning hands", "Drawing, discarding, and calling tiles", "Mahjong etiquette and table manners"],
  outcomes: "By the end of this level, you'll understand the fundamentals of Mahjong, feel comfortable at the table, and be ready to progress to more strategic levels of play."
}, {
  id: "joker-strategy",
  num: 2,
  tag: "Enhance",
  tagBg: "bg-primary/10 text-primary",
  dotColor: "bg-primary",
  name: "Joker Strategy",
  tagline: "Turn Jokers into winning opportunities.",
  description: "Learn how to use Jokers effectively to strengthen your hand, increase your flexibility, and improve your chances of winning. This intermediate-level course focuses on the strategy behind Joker play, helping you move beyond the basics and make smarter decisions at the table.",
  keyTakeaways: ["How Jokers can help complete winning hands", "Effective Joker management and timing", "Joker exchange and retrieval strategies", "Reading the table and identifying Joker opportunities", "Understanding different Joker rules and variations", "Building stronger hands through strategic Joker play"],
  outcomes: "Ideal for players who understand the fundamentals and want to take their Mahjong skills to the next level through smart, strategic Joker play."
}, {
  id: "advanced-hand-building",
  num: 3,
  tag: "Build",
  tagBg: "bg-amber-100 text-amber-700",
  dotColor: "bg-amber-500",
  name: "Advanced Hand Building",
  tagline: "Choose Your Hand. Build Your Strategy. Construct Your Success.",
  description: "Move beyond basic hand combinations and develop the skills needed to build more sophisticated, strategic, and rewarding Mahjong hands. Level 3 is designed as a flexible learning pathway — players choose which hand types they wish to learn, strengthen, or master. Each hand category is delivered as a separate training module, allowing you to customise your learning based on your interests, experience, and gameplay goals.",
  modules: [{
    name: "Module 1 – Crochet Hands",
    desc: "Learn how to identify, build, and complete Crochet Hands while understanding the strategic thinking required to pursue these unique combinations."
  }, {
    name: "Module 2 – Chows & Mixed Chows",
    desc: "Master the art of building Chow and Mixed Chow hands, recognising patterns, creating combinations, and adapting your strategy as the game unfolds."
  }, {
    name: "Module 3 – Dragons & Winds Hands",
    desc: "Develop an understanding of Dragon and Wind-based hands, including their strategic value, scoring opportunities, and role in advanced gameplay. Learn Pearl, Ruby & Jade Hands."
  }, {
    name: "Module 4 – Advanced Kongs Play",
    desc: "Learn how to use Kongs strategically, maximise opportunities, manage risks, and incorporate Kong play into stronger hand-building strategies."
  }],
  keyTakeaways: ["Each module is conducted as a separate training session", "Select the hand types you wish to learn or improve", "Focus on areas where you want greater confidence or expertise", "Build specialised knowledge across multiple advanced hand categories", "Progress at your own pace based on your learning goals", "Whether exploring a new hand type or deepening existing expertise — choose the modules that best support your journey"],
  outcomes: "By completing one or more Advanced Hand Building modules, players will develop stronger hand-building skills, deeper strategic thinking, and greater confidence in pursuing advanced Mahjong hands during live gameplay."
}, {
  id: "partnership-play",
  num: 4,
  tag: "Collaborate",
  tagBg: "bg-blue-100 text-blue-700",
  dotColor: "bg-blue-500",
  name: "Partnership Play",
  tagline: "Learn to win together.",
  description: "Partnership Mahjong introduces a completely new dimension to the game, where success depends not only on your own strategy but also on your ability to work effectively with a teammate. You'll learn to communicate through your play, support your partner, and make decisions that benefit the team.",
  keyTakeaways: ["The rules and dynamics of partnership Mahjong", "Team-based strategy and decision-making", "Supporting your partner through smart tile play", "Reading the table from a partnership perspective", "Coordinating offensive and defensive play", "Maximising your team's chances of success"],
  outcomes: "Ideal for players who want to experience a more social, strategic, and collaborative side of Mahjong."
}, {
  id: "concealed-hand-mastery",
  num: 5,
  tag: "Master",
  tagBg: "bg-purple-100 text-purple-700",
  dotColor: "bg-purple-500",
  name: "Concealed Hand Mastery",
  tagline: "Master the art of winning without revealing your strategy.",
  description: "Concealed hands represent one of the most challenging and rewarding aspects of Mahjong. Success requires patience, planning, observation, and the ability to adapt as the game unfolds — all while keeping your intentions completely hidden.",
  keyTakeaways: ["How to build and complete concealed hands", "Advanced planning and hand development", "Tile efficiency and strategic decision-making", "Reading the table while protecting your intentions", "Risk management and timing", "Maximising the rewards of concealed hand play"],
  outcomes: "Designed for players who want to challenge themselves with higher-level strategy and a more sophisticated approach to the game."
}, {
  id: "scoring-game-management",
  num: 6,
  tag: "Achieve",
  tagBg: "bg-rose-100 text-rose-700",
  dotColor: "bg-rose-500",
  name: "Scoring & Game Management",
  tagline: "Complete mastery — from scoring to game control.",
  description: "The final level of the International Goulash journey. Master the complete scoring system, advanced game management techniques, and the holistic strategic thinking that separates good players from great ones. This level ties everything together into full competitive gameplay.",
  keyTakeaways: ["The complete International Goulash scoring system", "Managing game flow and table dynamics", "Advanced defensive and offensive strategies", "Reading all four players simultaneously", "Competitive game strategies and preparation", "Applying all six levels in complete, full games"],
  outcomes: "The culmination of your International Goulash journey. You will leave with the knowledge, confidence, and skills to play at a high level in any social or competitive setting."
}];
const DEFAULT_JOURNEY_ICONS = [BookOpen, Star, Target, Users, Award, TrendingUp];
export default function GoulashPage() {
  const { data: cms } = useCms('goulash');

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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF6A] text-xs font-semibold tracking-widest uppercase mb-6">{cms['content']?.text_0_international_goulash || "International Goulash"}</div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">{cms['content']?.text_1_master_international_goulash || "Master International Goulash"}</h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-xl">{cms['content']?.text_2_a_structured_six_level_journey || "A structured six-level journey covering foundations, Joker strategy, advanced hand building, partnership play, concealed hands, and scoring mastery. Learn at your own pace with expert guidance."}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => navigate("/book-session?game=International+Goulash")} className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full sm:w-auto rounded-2xl px-7 h-11 font-semibold text-sm">{cms['content']?.text_3_book_a_session || "Book a Session"}</Button>
              <Button variant="outline" onClick={() => document.getElementById("levels")?.scrollIntoView({
              behavior: "smooth"
            })} className="border-[#D4AF6A]/60 text-[#E6CFA0] hover:bg-[#D4AF6A]/10 w-full sm:w-auto rounded-2xl px-7 h-11 text-sm">{cms['content']?.text_4_view_all_levels || "View All Levels"}</Button>
            </div>
          </div>

          {/* Learning Journey Visual */}
          <div className="mt-16 hidden md:flex items-center gap-0">
            {(cms['content']?.levels || DEFAULT_LEVELS).map((level, i) => {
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
            {(cms['content']?.levels || DEFAULT_LEVELS).map((level, i) => {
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
                          {(level as any).modules ? (/* Level 3 – two independent columns, content stacks naturally */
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
                                      {level.keyTakeaways.map(item => <li key={item} className="flex items-start gap-2.5 text-sm">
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
                                <Button onClick={() => navigate(`/book-session?game=International+Goulash&level=${level.num}`)} className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 h-11 text-sm font-semibold">{cms['content']?.text_12_book_level || "Book Level"}{level.num} — {level.name}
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
                                  {level.keyTakeaways.map(item => <li key={item} className="flex items-start gap-2.5 text-sm">
                                      <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                      <span className="text-foreground/80">{item}</span>
                                    </li>)}
                                </ul>
                                <Button onClick={() => navigate(`/book-session?game=International+Goulash&level=${level.num}`)} className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl py-3 text-sm font-semibold whitespace-normal leading-snug">{cms['content']?.text_16_book_level || "Book Level"}{level.num}<br />— {level.name}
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
              <Button onClick={() => navigate("/book-session?game=Goulash+Mahjong&level=1")} className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 text-sm font-semibold">{cms['content']?.text_20_book_foundation || "Book Foundation"}</Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}