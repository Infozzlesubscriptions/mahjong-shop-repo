"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle, BookOpen, Star, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const DEFAULT_LEVELS = [
  {
    id: "foundation",
    num: 1,
    tag: "Learn",
    tagBg: "bg-secondary/10 text-secondary",
    dotColor: "bg-secondary",
    name: "Foundation Course",
    tagline: "Develop a strong foundation in American Mahjong by learning the essential rules, gameplay, strategies, and etiquette needed to play with confidence.",
    description: "Foundation is designed to give new players a strong understanding of Mahjong in a friendly, supportive, and easy-to-follow environment. Whether you're completely new to the game or have watched others play and never felt confident enough to join in, this course provides the essential knowledge and skills needed to get started.",
    takeawaysLabel: "Topics Covered",
    keyTakeaways: [
      "1. Understanding the Mahjong Tiles\n  • Suits, honours, flowers and jokers\n  • Tile recognition and terminology",
      "2. Learning the Rules of American Mahjong\n  • Objective of the game\n  • Game setup\n  • Turns and gameplay",
      "3. Understanding the American Charleston\n  • Charleston sequence\n  • Passing strategies\n  • Reading the Charleston\n  • Defensive passing",
      "4. Understanding Blocks & Chunks\n  • Understanding Blocks\n  • Understanding Chunks\n  • Recognising reusable tile combinations.\n  • Building hands using blocks and chunks.\n  • Developing flexibility to change hands during play.",
      "5. Drawing, Discarding & Calling Tiles\n  • Drawing from the wall\n  • Proper discarding\n  • Calling a discarded tile\n  • Making exposures\n  • Order of priority when calling",
      "6. Making a Range of Melds\n  • Pairs\n  • Pungs\n  • Kongs\n  • Quints\n  • Sextets\n  • Concealed and exposed combinations",
      "7. Building & Playing Basic Hands\n  • Reading the NMJL card\n  • Choosing a hand\n  • Hand flexibility\n  • Changing strategies during play",
      "8. Scoring & Scorekeeping\n  • Winning hands\n  • Scorekeeping\n  • Table procedures\n  • End-of-game scoring",
      "9. Mahjong Etiquette\n  • Table etiquette\n  • Calling etiquette\n  • Pace of play\n  • Good sportsmanship"
    ],
    outcomeLabel: "Course Outcome",
    outcomes: "Upon successful completion of the Foundation Course, you will have the knowledge, confidence, and practical skills to play American Mahjong independently. You and be fully prepared to join regular games. You will also have the foundation needed to progress to the Mahjong Success Advanced Hand Mastery Programme, where you'll develop advanced hand-building techniques, pattern recognition, and higher-level strategic play."
  },
  {
    id: "joker-strategy",
    num: 2,
    tag: "Enhance",
    tagBg: "bg-primary/10 text-primary",
    dotColor: "bg-primary",
    name: "Joker Strategy",
    tagline: "Use Jokers to accelerate, adapt, and win.",
    description: "Jokers are one of the most powerful tiles in American Mahjong, but they are also one of the most commonly misunderstood. Used correctly, they can strengthen your hand, open up new possibilities, and help you move closer to Mahjong. Used incorrectly, they can cost you the game or even make your hand dead.\n\nThe Joker Strategy Course teaches players how to use jokers with confidence, clarity, and strategy. Through practical examples and real table situations, players will learn the correct rules for joker use, joker exchange, exposed jokers, and the mistakes to avoid during play.",
    takeawaysLabel: "Topics Covered",
    keyTakeaways: [
      "Joker rules in American Mahjong",
      "When jokers can and cannot be used",
      "Using jokers in pungs, kongs, quints, and larger groups",
      "Joker exchange & swapping rules",
      "Common joker mistakes that can make a hand dead",
      "Strategic use of jokers while building hands",
      "Recognising joker opportunities during live play"
    ],
    outcomeLabel: "Learning Outcomes",
    outcomes: "By the end of this course, players will be able to understand the correct use of jokers in American Mahjong, identify when a joker is legal or not legal, and complete joker exchanges in the correct order.\n\nPlayers will also learn how to avoid common joker mistakes, protect their hand from becoming dead, and make smarter decisions when using or exchanging jokers. This course helps players build confidence, improve accuracy, and use jokers as a strategic advantage during the game."
  },
  {
    id: "advanced-hands",
    num: 3,
    tag: "Master",
    tagBg: "bg-purple-100 text-purple-700",
    dotColor: "bg-purple-500",
    name: "Advanced Hands Mastery Programme",
    tagline: "After completing the Foundation Course, players progress to specialised hand-building modules based on the National Mah Jongg League (NMJL) card.",
    description: "After completing the Foundation Course, players progress to specialised hand-building modules based on the National Mah Jongg League (NMJL) card. Each module focuses on recognising patterns, selecting stronger hands, improving strategic thinking, and increasing winning opportunities.",
    modules: [
      {
        name: "Module 1 – Even Hands",
        overview: "Master the logic behind Even Hands by recognising number patterns, understanding block structures, and developing the flexibility to move between hands as your tiles develop.",
        topics: [
          "Understanding the Even Hands section of the card",
          "Understanding hand blocks and their structure",
          "Identifying the numbers required for each hand",
          "Recognising reusable tile groups (chunks)",
          "Selecting the most suitable line to play",
          "Pivoting between lines within the Even Hands section",
          "Charleston strategy for Even Hands",
          "Tile collection priorities",
          "Joker strategy for Even Hands",
          "Offensive and defensive decision-making",
          "Guided practice and hand analysis"
        ],
        outcomes: "By the end of this module, you will confidently interpret the Even Hands section of the card, recognise common block structures and reusable chunks, select the most suitable hand, pivot between lines as the game develops, and build Even Hands with greater confidence and efficiency."
      },
      {
        name: "Module 2 – Odd Hands",
        overview: "",
        topics: [
          "Understanding Odd Hand structures",
          "Number selection strategies",
          "Identifying reusable chunks",
          "Understanding block patterns",
          "Selecting the strongest line",
          "Pivoting between Odd Hands",
          "Charleston strategy for Odd Hands",
          "Joker strategy for Odd Hands",
          "Defensive play",
          "Guided games"
        ],
        outcomes: "By the end of this module, you will confidently identify and build Odd Hands, recognise reusable patterns and chunks, make informed hand selections, adapt your strategy during play, and improve your speed and decision-making."
      },
      {
        name: "Module 3 – Consecutive Runs",
        overview: "",
        topics: [
          "Understanding sequential hand structures",
          "Reading consecutive number patterns",
          "Building connected runs",
          "Block recognition",
          "Chunk identification",
          "Choosing the strongest run",
          "Pivoting between run-based hands",
          "Charleston strategy for Consecutive Runs",
          "Joker strategy for Consecutive Runs",
          "Guided Games"
        ],
        outcomes: "By the end of this module, you will confidently recognise run-based hand opportunities, build consecutive hands efficiently, understand the relationship between sequential patterns, and adapt your hand as the game progresses."
      },
      {
        name: "Module 4 – Singles & Pairs",
        overview: "",
        topics: [
          "Understanding pair-based structures",
          "Singleton management",
          "Pair development",
          "Block recognition",
          "Chunk recognition",
          "Line selection",
          "Pivoting strategies",
          "Charleston strategy",
          "Joker limitations",
          "Guided Games"
        ],
        outcomes: "By the end of this module, you will confidently construct Singles & Pairs hands, manage pair-based strategies effectively, recognise flexible hand options, and improve your planning, tile management, and strategic play."
      },
      {
        name: "Module 5 – Quints",
        overview: "",
        topics: [
          "Understanding Quint structures",
          "Tile collection priorities",
          "Managing joker requirements",
          "Chunk recognition",
          "Block analysis",
          "Selecting playable lines",
          "Pivoting between Quint hands",
          "Charleston strategy",
          "Guided games"
        ],
        outcomes: "By the end of this module, you will confidently build Quint Hands, understand when to commit to a hand, maximise joker usage, and make stronger strategic decisions throughout the game."
      },
      {
        name: "Module 6 – Any Like Numbers",
        overview: "",
        topics: [
          "Understanding Like Number hands",
          "Number flexibility",
          "Chunk recognition",
          "Block structures",
          "Choosing the strongest number",
          "Pivoting strategies",
          "Charleston decisions",
          "Joker strategy",
          "Guided play"
        ],
        outcomes: "By the end of this module, you will confidently identify Like Number opportunities, select the most suitable hand, adapt your strategy as the game evolves, and build flexible, high-potential hands."
      },
      {
        name: "Module 7 – 3-6-9 Hands",
        overview: "",
        topics: [
          "Understanding 3-6-9 structures",
          "Number relationships",
          "Chunk identification",
          "Block recognition",
          "Line selection",
          "Pivoting strategies",
          "Charleston strategy",
          "Joker strategy",
          "Guided games"
        ],
        outcomes: "By the end of this module, you will confidently recognise 3–6–9 hand structures, understand the strategic relationships between the numbers, build these hands efficiently, and make more effective gameplay decisions."
      },
      {
        name: "Module 8 – Winds & Dragons",
        overview: "",
        topics: [
          "Understanding Wind and Dragon hands",
          "Honour tile strategy",
          "Wind relationships",
          "Dragon combinations",
          "Block recognition",
          "Chunk recognition",
          "Line selection",
          "Pivoting strategies",
          "Charleston decisions",
          "Joker strategy",
          "Defensive play",
          "Guided games"
        ],
        outcomes: "By the end of this module, you will confidently recognise opportunities to build Wind and Dragon hands, improve offensive and defensive play, and play with speed & confidence.and strategic thinking"
      }
    ]
  }
];

const DEFAULT_JOURNEY_ICONS = [BookOpen, Star, Target];

export default function AmericanMahjongPage() {
  const { data: cms } = useCms('american-mahjong');
  const content = cms?.content || {};
  const LEVELS = content?.LEVELS || DEFAULT_LEVELS;
  const JOURNEY_ICONS = content?.JOURNEY_ICONS || DEFAULT_JOURNEY_ICONS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [openLevel, setOpenLevel] = useState<number | null>(null);
  const toggle = (num: number) => setOpenLevel(prev => prev === num ? null : num);

  return (
    <div className="min-h-screen bg-background text-foreground">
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF6A] text-xs font-semibold tracking-widest uppercase mb-6">
              {content?.text_0_american_mahjong || "American Mahjong"}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              {content?.text_1_master_american_mahjong || "American Mahjong Training Programme"}
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-xl">
              {content?.text_2_a_structured_six_level_journey || "Master Charleston passing, Joker strategy, card-based gameplay, defensive play, and winning hand development through a structured learning journey."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => navigate("/book-session?game=American+Mahjong")} className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full sm:w-auto rounded-2xl px-7 h-11 font-semibold text-sm">
                {content?.text_3_book_a_session || "Book a Session"}
              </Button>
              <Button variant="outline" onClick={() => document.getElementById("levels")?.scrollIntoView({ behavior: "smooth" })} className="border-[#D4AF6A]/60 text-[#E6CFA0] hover:bg-[#D4AF6A]/10 w-full sm:w-auto rounded-2xl px-7 h-11 text-sm">
                {content?.text_4_view_all_levels || "View All Levels"}
              </Button>
            </div>
          </div>

          {/* Learning Journey Visual */}
          <div className="mt-16 hidden md:flex items-center gap-0 justify-start">
            {(content?.levels || DEFAULT_LEVELS).map((level: any, i: number) => {
              const Icon = DEFAULT_JOURNEY_ICONS[i];
              return (
                <React.Fragment key={level.id}>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center cursor-pointer hover:bg-white/25 transition-colors" onClick={() => toggle(level.num)}>
                      <Icon className="w-4 h-4 text-[#D4AF6A]" />
                    </div>
                    <span className="text-[10px] text-stone-400 text-center leading-tight max-w-[70px]">{level.tag}</span>
                  </div>
                  {i < DEFAULT_LEVELS.length - 1 && <div className="h-px bg-white/15 w-16 mb-5" />}
                </React.Fragment>
              );
            })}
          </div>

          {/* Stats strip */}
          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { label: "Levels", value: "3" },
              { label: "Session Types", value: "Private & Group" },
              { label: "Skill Range", value: "Beginner → Expert" }
            ].map(s => (
              <div key={s.label}>
                <p className="text-[#D4AF6A] font-serif font-bold text-2xl">{s.value}</p>
                <p className="text-stone-400 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEVELS ── */}
      <section id="levels" className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              {content?.text_5_your_learning_journey || "Your Learning Journey"}
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              {content?.text_6_six_structured_levels_each_bui || "3 structured levels, each building on the last. Expand any level to explore its content."}
            </p>
          </div>

          <div className="space-y-4">
            {(content?.levels || DEFAULT_LEVELS).map((level: any, i: number) => {
              const isOpen = openLevel === level.num;
              return (
                <div key={level.id} className="bg-white border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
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
                      <h3 className="font-serif text-lg font-bold text-foreground">
                        {content?.text_7_level || "Level "}{level.num} – {level.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-0.5">{level.tagline}</p>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Expandable content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-border/40">
                          {level.modules ? (
                            /* Level with modules – two independent columns, content stacks naturally */
                            <div className="pt-5">
                              <div className="grid md:grid-cols-2 gap-8 items-start">
                                {/* Left column: Overview */}
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                      {content?.text_8_overview || "Overview"}
                                    </h4>
                                    <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                                      {level.description}
                                    </p>
                                  </div>
                                </div>
                                {/* Right column: Modules */}
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                      Modules
                                    </h4>
                                    <div className="space-y-6">
                                      {level.modules.map((mod: any) => (
                                        <div key={mod.name} className="border-t border-border/30 pt-4 first:border-0 first:pt-0">
                                          <p className="text-sm font-bold text-foreground/90 mb-2">{mod.name}</p>
                                          {mod.overview && (
                                            <p className="text-sm text-foreground/65 leading-relaxed mb-3 whitespace-pre-line">
                                              {mod.overview}
                                            </p>
                                          )}
                                          {mod.topics && mod.topics.length > 0 && (
                                            <div className="mb-3">
                                              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                                                Topics Covered
                                              </p>
                                              <ul className="text-sm text-foreground/65 space-y-1 list-disc pl-5">
                                                {mod.topics.map((t: string) => (
                                                  <li key={t}>{t}</li>
                                                ))}
                                              </ul>
                                            </div>
                                          )}
                                          {mod.outcomes && (
                                            <div>
                                              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                                                Learning Outcomes
                                              </p>
                                              <p className="text-sm text-foreground/65 leading-relaxed whitespace-pre-line">
                                                {mod.outcomes}
                                              </p>
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* CTA – centred */}
                              <div className="text-center pt-6">
                                <Button
                                  onClick={() => navigate(`/book-session?game=American+Mahjong&level=${level.num}`)}
                                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 h-11 text-sm font-semibold"
                                >
                                  {content?.text_12_book_level || "Book Level "}{level.num} — {level.name}
                                </Button>
                              </div>
                            </div>
                          ) : (
                            /* All other levels – original 2-col layout */
                            <div className="pt-5 grid md:grid-cols-2 gap-8">
                              {/* Left: description + outcomes */}
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                  {content?.text_13_overview || "Overview"}
                                </h4>
                                <p className="text-sm text-foreground/80 leading-relaxed mb-6 whitespace-pre-line">
                                  {level.description}
                                </p>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                  {level.outcomeLabel || "Learning Outcome"}
                                </h4>
                                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                                  {level.outcomes}
                                </p>
                              </div>
                              {/* Right: key takeaways + CTA */}
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                  {level.takeawaysLabel || "Key Takeaways"}
                                </h4>
                                <ul className="space-y-2 mb-8">
                                  {level.keyTakeaways.map((item: string) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm">
                                      <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                      <span className="text-foreground/80 whitespace-pre-line">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                                <Button
                                  onClick={() => navigate(`/book-session?game=American+Mahjong&level=${level.num}`)}
                                  className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl py-3 text-sm font-semibold whitespace-normal leading-snug"
                                >
                                  {content?.text_16_book_level || "Book Level "}{level.num}<br />— {level.name}
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-block bg-white border border-border/60 rounded-3xl px-10 py-8 shadow-sm max-w-lg w-full">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                {content?.text_17_not_sure_where_to_start || "Not sure where to start?"}
              </p>
              <h3 className="font-serif text-2xl font-bold mb-3">
                {content?.text_18_start_with_foundation || "Start with Foundation"}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {content?.text_19_most_students_begin_at_level_1 || "Most students begin at Level 1 and work through the journey progressively. All levels are available individually or as a package."}
              </p>
              <Button
                onClick={() => navigate("/book-session?game=American+Mahjong&level=1")}
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 text-sm font-semibold"
              >
                {content?.text_20_book_foundation || "Book Foundation"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}