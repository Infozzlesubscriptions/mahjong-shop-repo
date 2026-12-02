export const dynamic = "force-dynamic";
import React from "react";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { BookOpen, HandMetal, ShieldCheck, Layers, Crown, Brain, Shuffle, MessageCircleOff, Gauge, Flame, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fade = {
  hidden: {
    opacity: 0,
    y: 24
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};
function SectionLabel({
  children
}: {
  children: React.ReactNode;
}) {
  return <div className="flex items-center gap-2 mb-3">
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest uppercase">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>;
}
function Divider() {
  return <div className="w-full flex items-center justify-center py-2">
      <span className="block h-px w-full max-w-4xl bg-[#D4AF6A]/15" />
    </div>;
}
const DEFAULT_DIFFERENTIATORS = [{
  num: 1,
  icon: BookOpen,
  title: "Well-Trained & Well-Prepared",
  desc: "Mahjong Success players have a clear understanding of the games they have learned, including the rules, concepts, strategies, and gameplay instructions.",
  img: "/pd-1-prepared.png"
}, {
  num: 2,
  icon: HandMetal,
  title: "Strong Mahjong Etiquette & Table Manners",
  desc: "They understand proper Mahjong etiquette, table conduct, sportsmanship, and respectful gameplay, contributing to a positive experience for everyone at the table.",
  img: "/pd-2-etiquette.png"
}, {
  num: 3,
  icon: ShieldCheck,
  title: "Strong Knowledge of the Rules",
  desc: "They understand the game mechanics and play confidently without uncertainty or confusion.",
  img: "/pd-3-rules.png"
}, {
  num: 4,
  icon: Layers,
  title: "Deep Understanding of Tiles",
  desc: "They know the value, purpose, and strategic use of different tiles and how they contribute to winning hands.",
  img: "/pd-4-tiles.png"
}, {
  num: 5,
  icon: Crown,
  title: "Joker Strategy Experts",
  desc: "They understand joker rules, joker exchanges, joker optimisation, and how to maximise the value of jokers across different games.",
  img: "/pd-5-joker.png"
}, {
  num: 6,
  icon: Brain,
  title: "Strategic Thinkers",
  desc: "They think ahead, evaluate options, manage risks, and make informed decisions during gameplay.",
  img: "/pd-6-strategic.png"
}, {
  num: 7,
  icon: Shuffle,
  title: "Familiar with Multiple Mahjong Variants",
  desc: "They are exposed to different Mahjong games and formats, making them adaptable and versatile players.",
  img: "/pd-7-variants.png"
}, {
  num: 8,
  icon: MessageCircleOff,
  title: "Answers, Not Questions",
  desc: "Having completed structured training and FAQs, they spend less time asking basic questions and more time focusing on gameplay and strategy.",
  img: "/pd-8-answers.png"
}, {
  num: 9,
  icon: Gauge,
  title: "Smooth & Efficient Gameplay",
  desc: "They understand game flow, avoid unnecessary delays, and help maintain an enjoyable pace of play.",
  img: "/pd-9-smooth.png"
}, {
  num: 10,
  icon: Flame,
  title: "Confidence Through Practice",
  desc: "Through guided games and practical play, they build confidence, speed, consistency, and real-game experience.",
  img: "/pd-10-confidence.png"
}];
export default async function PlayersDifferent() {
  const cms = await fetchCmsPageBySlug('players-different');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
    const DIFFERENTIATORS = content?.DIFFERENTIATORS || DEFAULT_DIFFERENTIATORS;

  
  
  return <div className="min-h-screen flex flex-col" style={{
    overflowX: "clip"
  }}>
      <SiteHeader />

      <main className="flex-1 pt-[88px]">

        {/* HERO */}
        <section className="relative py-24 px-6 on-dark" style={{
        background: "linear-gradient(135deg, #071F1B 0%, #0E3128 60%, #071F1B 100%)"
      }}>
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            {["萬", "筒", "中", "發"].map((ch, i) => <span key={i} className="absolute font-serif font-bold text-[#D4AF6A]" style={{
            fontSize: "120px",
            opacity: 0.04,
            top: `${i * 25}%`,
            left: `${i * 29 % 85}%`
          }}>
                {ch}
              </span>)}
          </div>
          <MotionDiv initial="hidden" animate="show" variants={fade} className="relative container mx-auto max-w-3xl text-center">
            <SectionLabel>{content?.text_0_the_mahjong_success_difference || "THE MAHJONG SUCCESS DIFFERENCE"}</SectionLabel>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight text-[#F8F5EF]">{content?.text_1_what_makes_a_mahjong_success_p || "What Makes a Mahjong Success Player Different?"}</h1>
            <p className="text-[#E6CFA0]/80 text-lg leading-relaxed max-w-2xl mx-auto">{content?.text_2_our_players_stand_out_at_every || "Our players stand out at every table \u2014 not just for how they play, but for how they carry themselves. Here is what sets a Mahjong Success player apart."}</p>
          </MotionDiv>
        </section>

        <Divider />

        {/* DIFFERENTIATORS GRID */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="mb-12 text-center">
              <SectionLabel>{content?.text_3_10_defining_qualities || "10 DEFINING QUALITIES"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{content?.text_4_the_traits_that_define_our_pla || "The Traits That Define Our Players"}</h2>
            </MotionDiv>

            <div className="grid sm:grid-cols-2 gap-5">
              {(content?.differentiators || DEFAULT_DIFFERENTIATORS).map(({
              num,
              title,
              desc,
              img
            }, idx) => <MotionDiv key={num} initial="hidden" whileInView="show" viewport={{
              once: true,
              margin: "-40px"
            }} variants={{
              hidden: {
                opacity: 0,
                y: 20
              },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.45,
                  delay: idx % 2 * 0.08
                }
              }
            }} whileHover={{
              y: -4,
              boxShadow: "0 12px 32px rgba(7,31,27,0.13)"
            }} transition={{
              type: "spring",
              stiffness: 300,
              damping: 24
            }} className="bg-white border border-border/50 rounded-2xl shadow-sm overflow-hidden flex flex-row h-36 cursor-pointer group">
                  {/* Image — left side */}
                  <div className="relative w-40 shrink-0 overflow-hidden">
                    <img src={img} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    {/* Number badge */}
                    <div className="absolute bottom-2 left-2 w-7 h-7 rounded-full bg-[#071F1B]/80 backdrop-blur-sm flex items-center justify-center">
                      <span className="font-serif font-bold text-xs text-[#D4AF6A] leading-none">{num}</span>
                    </div>
                  </div>
                  {/* Text — right side */}
                  <div className="flex flex-col justify-center px-5 py-4 flex-1 min-w-0">
                    <h3 className="font-semibold text-[#071F1B] text-sm mb-1.5 leading-snug">{title}</h3>
                    <p className="text-xs text-foreground/65 leading-relaxed line-clamp-3">{desc}</p>
                  </div>
                </MotionDiv>)}
            </div>
          </div>
        </section>

        <Divider />

        {/* CLOSING STATEMENT */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-4xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="bg-white border border-border/60 rounded-3xl shadow-sm p-8 md:p-14 text-center">
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-8">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-6 leading-snug">{content?.text_5_the_mahjong_success_difference || "The Mahjong Success Difference"}</h2>
              <p className="text-[#E6CFA0]/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">{content?.text_6_a_mahjong_success_player_is_re || "A Mahjong Success player is recognised by their preparation, respected for their etiquette, admired for their knowledge and strategy, and valued for the positive experience they bring to every table."}</p>
              <p className="font-serif text-2xl font-bold text-primary mb-10">{content?.text_7_learn_play_succeed || "Learn. Play. Succeed."}</p>
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2" href={"/book-session"}>{content?.text_8_begin_your_journey || "Begin Your Journey"}</Button>
            </MotionDiv>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>;
}