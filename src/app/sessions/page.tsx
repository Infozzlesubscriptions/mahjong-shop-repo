"use client";
import { useCms } from '@/hooks/use-cms';
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle, BookOpen, Star, Target, Users, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const DEFAULT_DEFAULT_LEVELS = [
  {
    id: "foundation",
    num: 1,
    tag: "Learn",
    tagBg: "bg-secondary/10 text-secondary",
    dotColor: "bg-secondary",
    name: "Foundation",
    tagline: "Start your Mahjong journey with confidence.",
    description:
      "Foundation is designed to give new players a strong understanding of Mahjong in a friendly, supportive, and easy-to-follow environment. Whether you're completely new to the game or have watched others play and never felt confident enough to join in, this course provides the essential knowledge and skills needed to get started.",
    keyTakeaways: [
      "Introduction to the Mahjong tiles",
      "Understanding the three suits: Characters, Bamboo, and Circles",
      "Honour tiles: Winds and Dragons",
      "Basic Mahjong terminology",
      "How a Mahjong game is played from start to finish",
      "Forming pungs, pairs, and simple winning hands",
      "Drawing, discarding, and calling tiles",
      "Mahjong etiquette and table manners",
    ],
    outcomes:
      "By the end of this level, you'll understand the fundamentals of Mahjong, feel comfortable at the table, and be ready to progress to more strategic levels of play.",
  },
  {
    id: "joker-strategy",
    num: 2,
    tag: "Enhance",
    tagBg: "bg-primary/10 text-primary",
    dotColor: "bg-primary",
    name: "Joker Strategy",
    tagline: "Turn Jokers into winning opportunities.",
    description:
      "Learn how to use Jokers effectively to strengthen your hand, increase your flexibility, and improve your chances of winning. This intermediate-level course focuses on the strategy behind Joker play, helping you move beyond the basics and make smarter decisions at the table.",
    keyTakeaways: [
      "How Jokers can help complete winning hands",
      "Effective Joker management and timing",
      "Joker exchange and retrieval strategies",
      "Reading the table and identifying Joker opportunities",
      "Understanding different Joker rules and variations",
      "Building stronger hands through strategic Joker play",
    ],
    outcomes:
      "Ideal for players who understand the fundamentals and want to take their Mahjong skills to the next level through smart, strategic Joker play.",
  },
  {
    id: "advanced-hand-building",
    num: 3,
    tag: "Build",
    tagBg: "bg-amber-100 text-amber-700",
    dotColor: "bg-amber-500",
    name: "Advanced Hand Building",
    tagline: "Choose your hand. Build your strategy. Construct your success.",
    description:
      "Move beyond basic hand combinations and develop the skills needed to build more sophisticated, strategic, and rewarding Mahjong hands. Level 3 is a flexible learning pathway — players choose which hand types they wish to learn, strengthen, or master.",
    keyTakeaways: [
      "Each module is conducted as a separate training session",
      "Select the hand types you wish to learn or improve",
      "Focus on areas where you want greater confidence or expertise",
      "Build specialised knowledge across multiple advanced hand categories",
      "Progress at your own pace based on your learning goals",
      "Modules: Crochet Hands, Chows & Mixed Chows, Dragons & Winds, Advanced Kong Play",
    ],
    outcomes:
      "Players will develop stronger hand-building skills, deeper strategic thinking, and greater confidence in pursuing advanced Mahjong hands during live gameplay.",
  },
  {
    id: "partnership-play",
    num: 4,
    tag: "Collaborate",
    tagBg: "bg-blue-100 text-blue-700",
    dotColor: "bg-blue-500",
    name: "Partnership Play",
    tagline: "Learn to win together.",
    description:
      "Partnership Mahjong introduces a completely new dimension to the game, where success depends not only on your own strategy but also on your ability to work effectively with a teammate. You'll learn to communicate through your play, support your partner, and make decisions that benefit the team.",
    keyTakeaways: [
      "The rules and dynamics of partnership Mahjong",
      "Team-based strategy and decision-making",
      "Supporting your partner through smart tile play",
      "Reading the table from a partnership perspective",
      "Coordinating offensive and defensive play",
      "Maximising your team's chances of success",
    ],
    outcomes:
      "Ideal for players who want to experience a more social, strategic, and collaborative side of Mahjong.",
  },
  {
    id: "concealed-hand-mastery",
    num: 5,
    tag: "Master",
    tagBg: "bg-purple-100 text-purple-700",
    dotColor: "bg-purple-500",
    name: "Concealed Hand Mastery",
    tagline: "Master the art of winning without revealing your strategy.",
    description:
      "Concealed hands represent one of the most challenging and rewarding aspects of Mahjong. Success requires patience, planning, observation, and the ability to adapt as the game unfolds — all while keeping your intentions completely hidden.",
    keyTakeaways: [
      "How to build and complete concealed hands",
      "Advanced planning and hand development",
      "Tile efficiency and strategic decision-making",
      "Reading the table while protecting your intentions",
      "Risk management and timing",
      "Maximising the rewards of concealed hand play",
    ],
    outcomes:
      "Designed for players who want to challenge themselves with higher-level strategy and a more sophisticated approach to the game.",
  },
  {
    id: "scoring-game-management",
    num: 6,
    tag: "Achieve",
    tagBg: "bg-rose-100 text-rose-700",
    dotColor: "bg-rose-500",
    name: "Scoring & Game Management",
    tagline: "Complete mastery — from scoring to game control.",
    description:
      "Master the complete scoring system, advanced game management techniques, and the holistic strategic thinking that separates good players from great ones. This level ties everything together into full competitive gameplay.",
    keyTakeaways: [
      "The complete Mahjong scoring system",
      "Managing game flow and table dynamics",
      "Advanced defensive and offensive strategies",
      "Reading all four players simultaneously",
      "Competitive game strategies and preparation",
      "Applying all six levels in complete, full games",
    ],
    outcomes:
      "The culmination of your Mahjong journey. You will leave with the knowledge, confidence, and skills to play at a high level in any social or competitive setting.",
  },
];

const DEFAULT_ICONS = [BookOpen, Star, Target, Users, Award, TrendingUp];

export default function SessionsPage() {
  const { data: cms } = useCms('sessions');

  const cmsData = { content: cms?.content || {} };
    const DEFAULT_LEVELS = cmsData?.content?.DEFAULT_LEVELS || DEFAULT_DEFAULT_LEVELS;
    const ICONS = cmsData?.content?.ICONS || DEFAULT_ICONS;

  const LEVELS = cms['content']?.LEVELS || DEFAULT_DEFAULT_LEVELS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [openLevel, setOpenLevel] = useState<number | null>(null);

  useEffect(() => {
    const params = (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams());
    const levelId = params.get("level");
    if (levelId) {
      const match = LEVELS.find(l => l.id === levelId);
      if (match) {
        setOpenLevel(match.num);
        setTimeout(() => {
          document.getElementById(`level-${match.num}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
      }
    }
  }, []);

  const toggle = (num: number) => setOpenLevel(prev => (prev === num ? null : num));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 text-center" style={{ backgroundColor: "#F8F5EF" }}>
        <div className="container mx-auto max-w-3xl">
          <p className="text-[#D4AF6A] text-xs font-bold tracking-[0.25em] uppercase mb-4">Structured Training</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-4">Your Learning Journey</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Six structured levels, each building on the last. Expand any level to explore its content.
          </p>
        </div>
      </section>

      {/* Accordion */}
      <section className="py-16 px-6" style={{ backgroundColor: "#F8F5EF" }}>
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4">
            {LEVELS.map((level, i) => {
              const isOpen = openLevel === level.num;
              const Icon = DEFAULT_ICONS[i];
              return (
                <div
                  key={level.id}
                  id={`level-${level.num}`}
                  className="bg-white border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    className="w-full text-left px-6 py-5 flex items-center gap-5"
                    onClick={() => toggle(level.num)}
                  >
                    <div
                      className={`w-10 h-10 rounded-full ${level.dotColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                    >
                      {level.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${level.tagBg}`}>
                          {level.tag}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-foreground">
                        Level {level.num} — {level.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-0.5">{level.tagline}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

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
                          <div className="pt-5 grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Overview</h4>
                              <p className="text-sm text-foreground/80 leading-relaxed mb-6">{level.description}</p>
                              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Learning Outcome</h4>
                              <p className="text-sm text-foreground/80 leading-relaxed">{level.outcomes}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Key Takeaways</h4>
                              <ul className="space-y-2 mb-8">
                                {level.keyTakeaways.map(item => (
                                  <li key={item} className="flex items-start gap-2.5 text-sm">
                                    <CheckCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                    <span className="text-foreground/80">{item}</span>
                                  </li>
                                ))}
                              </ul>
                              <Button
                                onClick={() => navigate(`/book-session?level=${level.num}`)}
                                className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-11 text-sm font-semibold"
                              >
                                Book Level {level.num} — {level.name}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-white border border-border/60 rounded-3xl px-10 py-8 shadow-sm max-w-lg w-full">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Not sure where to start?</p>
              <h3 className="font-serif text-2xl font-bold mb-3">Start with Foundation</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Most students begin at Level 1 and work through the journey progressively. All levels are available individually or as a package.
              </p>
              <Button
                onClick={() => navigate("/book-session?level=1")}
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 text-sm font-semibold"
              >
                Book Foundation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
