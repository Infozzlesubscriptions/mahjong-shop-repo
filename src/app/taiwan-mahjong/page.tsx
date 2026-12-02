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
    name: "Foundation",
    tagline: "Start your Mahjong journey with confidence.",
    description: "Foundation is designed to give new players a strong understanding of Taiwanese Mahjong in a friendly, supportive, and easy-to-follow environment. Whether you're completely new to the game or have watched others play and never felt confident enough to join in, this course provides the essential knowledge and skills needed to get started.",
    takeawaysLabel: "Key Takeaways",
    keyTakeaways: [
      "Introduction to the Mahjong tiles",
      "Understanding the three suits: Characters, Bamboo, and Circles",
      "Honour tiles: Winds and Dragons",
      "Understanding the importance of Flowers and Seasons",
      "Basic Mahjong terminology",
      "How a Mahjong game is played from table set up to finish",
      "Forming a range of melds pairs, from pongs to gongs; from sheungs to runs",
      "Drawing, discarding, and calling tiles",
      "Concealed and Exposed melds",
      "A range of Winning hands",
      "Mahjong etiquette and table manners"
    ],
    outcomeLabel: "Learning Outcome",
    outcomes: "By the end of this level, you'll understand the fundamentals of Mahjong, feel comfortable at the table, and be ready to progress to more strategic levels of play."
  },
  {
    id: "advance-hands",
    num: 2,
    tag: "Enhance",
    tagBg: "bg-primary/10 text-primary",
    dotColor: "bg-primary",
    name: "Advance Hands",
    tagline: "Learn to make special high scoring winning combinations",
    description: "Advance Hands is designed for players who have understood the basics of Mahjong and are ready to move into higher-scoring winning combinations. This course focuses on building confidence in recognising, forming, and completing special hands using structured patterns and advanced melds.",
    takeawaysLabel: "Topics Covered",
    keyTakeaways: [
      "Brother and Sister Sheungs",
      "Brother and Sister Sheung Hands",
      "Uncle and Sister Pongs",
      "Uncle and Sister Pong Hands",
      "Step Up Melds",
      "Step Up Hands",
      "Terminal Melds",
      "Terminal Hands",
      "Jewel Hands, including Diamond, Ruby etc.",
      "Hands in pairs and related winning combinations"
    ],
    outcomeLabel: "Learning Outcomes",
    outcomes: "By the end of this course, players will be able to identify and build advanced Mahjong hand patterns with greater confidence.\nPlayers will learn how to create powerful hand combinations, recognise special meld structures, understand how these melds develop into complete winning hands, and apply advanced hand-building strategies during play. This course will help players move beyond basic hands and start aiming for stronger, higher-scoring Mahjong combinations."
  },
  {
    id: "scoring",
    num: 3,
    tag: "Master",
    tagBg: "bg-amber-100 text-amber-700",
    dotColor: "bg-amber-500",
    name: "Scoring",
    tagline: "Scoring Course",
    description: "The Scoring Course is designed to help players understand how points are calculated in Mahjong with confidence and clarity. Players will learn how to score winning hands correctly, including basic hand points, special hand combinations, flowers, winds, dragons, gongs, concealed hands, and bonus points.\n\nThe course also covers important scoring situations such as self-draw wins, dealer bonuses, dice-on-the-wall bonuses, robbing a gong, and special hands. Players will also learn the penalties that apply for false Mahjong, chasing tiles, missed concealed gongs, and other common scoring mistakes.",
    takeawaysLabel: "Topics Covered",
    keyTakeaways: [
      "Scoring of regular winning hands",
      "Scoring of special hands and high-value combinations",
      "Flower, wind, dragon, pong, sheung, gong, and concealed hand points",
      "Winning bonuses, including self-draw, dealer bonus, dice-on-the-wall and more",
      "How to add base points correctly at the end",
      "Draw hand rules and draw pot scoring",
      "Penalties for false Mahjong, chasing tiles, etc."
    ],
    outcomeLabel: "Learning Outcomes",
    outcomes: "By the end of this course, players will be able to calculate Mahjong scores accurately and understand how different hand structures, bonuses, and penalties affect the final score.\nPlayers will learn how to recognise scoring opportunities during play, apply bonus points correctly, avoid common penalty situations, and score both regular and special hands with confidence. This course helps players become more independent, accurate, and confident at the table."
  }
];

const DEFAULT_JOURNEY_ICONS = [BookOpen, Star, Target];

export default function TaiwanMahjongPage() {
  const { data: cms } = useCms('taiwan-mahjong');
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
              {content?.text_0_taiwanese_mahjong || "Taiwanese Mahjong"}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              {content?.text_1_master_taiwanese_mahjong || "Master Taiwanese Mahjong"}
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-xl">
              {content?.text_2_a_structured_six_level_journey || "Learn traditional Taiwanese Mahjong with strategic hand building, scoring systems, table etiquette, and advanced gameplay techniques."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => navigate("/book-session?game=Taiwan+Mahjong")} className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full sm:w-auto rounded-2xl px-7 h-11 font-semibold text-sm">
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
                        Level {level.num} – {level.name}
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
                          <div className="pt-5 grid md:grid-cols-2 gap-8">
                            {/* Left: description + outcomes */}
                            <div>
                              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                                {content?.text_8_overview || "Overview"}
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
                                    <span className="text-foreground/80">{item}</span>
                                  </li>
                                ))}
                              </ul>
                              <Button
                                onClick={() => navigate(`/book-session?game=Taiwan+Mahjong&level=${level.num}`)}
                                className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl py-3 text-sm font-semibold whitespace-normal leading-snug"
                              >
                                {content?.text_16_book_level || "Book Level "}{level.num}<br />— {level.name}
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
                onClick={() => navigate("/book-session?game=Taiwan+Mahjong&level=1")}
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