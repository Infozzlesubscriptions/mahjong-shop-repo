"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  HelpCircle,
  Layers,
  Lightbulb,
  GraduationCap,
  Users,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { useCms } from "@/hooks/use-cms";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhatYouReceivePage() {
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const { data: cms } = useCms('what-you-receive');

  useEffect(() => {
    // Handle postMessage from CMS Admin
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.action === 'scrollTo' && event.data?.id) {
        const el = document.getElementById(event.data.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
      <SiteHeader />
      <main className="flex-1">

        {/* ── HERO ── */}
        <section
          id="hero"
          className="pt-36 pb-20 px-6 text-center on-dark relative overflow-hidden"
          style={{ background: "linear-gradient(155deg, #071F1B 0%, #0E3128 55%, #071F1B 100%)" }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(212,175,106,0.08) 0%, transparent 70%)" }} />
          <div className="container mx-auto max-w-3xl relative z-10">
            <motion.div initial="hidden" animate="show" variants={fade}>
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">
                {cms['hero']?.subtitle || 'The Mahjong Success Experience'}
              </p>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-5">
                <span className="block h-px w-8 bg-[#D4AF6A]" />
                <span className="text-base leading-none">◆</span>
                <span className="block h-px w-8 bg-[#D4AF6A]" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] leading-tight mb-5">{cms['hero']?.title || 'What You Receive at Each Training Level?'}</h1>
              <p className="text-[#E6CFA0]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                {cms['hero']?.desc || 'Every Mahjong Success training level is designed to provide a structured, engaging, and practical learning experience that combines instruction, strategy, and gameplay.'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── CONTENT ── */}
        <section id="content" className="py-20 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-4xl">

            {/* Banner image 1 */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade}
              className="rounded-2xl overflow-hidden mb-10 shadow-md"
              style={{ height: "260px" }}
            >
              <img
                src={cms['content']?.banner1 || "/receive-banner-1.jpg"}
                alt="Mahjong learning materials"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Cards row 1 — items 1–3 */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: BookOpen,    title: cms["content"]?.items?.[0]?.title || "Comprehensive Training & Instruction",        desc: cms["content"]?.items?.[0]?.desc || "Learn through a detailed trainer-led presentation that covers the concepts, rules, strategies, techniques, and gameplay principles relevant to that level." },
                { icon: HelpCircle, title: cms["content"]?.items?.[1]?.title || "Frequently Asked Questions & Expert Guidance", desc: cms["content"]?.items?.[1]?.desc || "Gain clarity through detailed explanations and answers to commonly asked questions, helping you better understand the game and avoid common mistakes." },
                { icon: Layers,     title: cms["content"]?.items?.[2]?.title || "Understand the Tiles & Their Uses",            desc: cms["content"]?.items?.[2]?.desc || "Learn about the tiles used at each level, their significance, how they interact within different hands, and how to maximise their value during gameplay." },
              ].map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.08 } } }}
                  className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 shrink-0" style={{ background: "rgba(212,175,106,0.12)", border: "1.5px solid rgba(212,175,106,0.35)" }}>
                    <Icon className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.5} />
                  </div>
                  <span className="block w-8 h-px bg-[#D4AF6A] mb-4" />
                  <h3 className="font-serif text-base font-bold text-[#071F1B] mb-3 leading-snug">{title}</h3>
                  <p className="text-[#071F1B]/60 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Banner image 2 */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade}
              className="rounded-2xl overflow-hidden mb-10 shadow-md"
              style={{ height: "260px" }}
            >
              <img
                src={cms['content']?.banner2 || "/receive-banner-2.jpg"}
                alt="Mahjong gameplay in session"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Cards row 2 — items 4–6 */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: Lightbulb,     title: cms["content"]?.items?.[3]?.title || "Learn New Concepts & Strategies",       desc: cms["content"]?.items?.[3]?.desc || "Master the key concepts, hand-building techniques, strategic approaches, and decision-making skills introduced at that level." },
                { icon: GraduationCap, title: cms["content"]?.items?.[4]?.title || "Guided Learning Games",                 desc: cms["content"]?.items?.[4]?.desc || "Play carefully selected Mahjong games designed to reinforce the concepts taught during training. Each game includes detailed explanations, practical examples, and strategic insights to accelerate learning." },
                { icon: Users,         title: cms["content"]?.items?.[5]?.title || "Apply Learning Through Practical Play", desc: cms["content"]?.items?.[5]?.desc || "Put theory into practice by applying newly learned concepts, tile knowledge, and strategies during gameplay, helping you build experience and confidence." },
              ].map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.08 } } }}
                  className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 shrink-0" style={{ background: "rgba(212,175,106,0.12)", border: "1.5px solid rgba(212,175,106,0.35)" }}>
                    <Icon className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.5} />
                  </div>
                  <span className="block w-8 h-px bg-[#D4AF6A] mb-4" />
                  <h3 className="font-serif text-base font-bold text-[#071F1B] mb-3 leading-snug">{title}</h3>
                  <p className="text-[#071F1B]/60 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-4">
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold"
                onClick={() => navigate("/book-session")}
                data-testid="what-you-receive-book-cta"
              >
                Learn. Play. Apply. Succeed.
              </Button>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section
          className="py-24 px-6 relative overflow-hidden on-dark"
          style={{ background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)" }}
        >
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade}
            className="relative container mx-auto max-w-2xl text-center"
          >
            <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-3">Ready to Begin?</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-5 leading-snug">
              Reserve your seat at the next session
            </h2>
            <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-10 max-w-md mx-auto">
              Choose your level, pick a date, and experience Mahjong Success — structured learning built around you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold"
                onClick={() => navigate("/book-session")}
              >
                Book a Session
              </Button>
            </div>
          </motion.div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
