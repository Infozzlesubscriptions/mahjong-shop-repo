"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Quote, Award, Users, Briefcase, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCms } from "@/hooks/use-cms";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const MOMENTS = [
  { src: "/moments/moment-1.png", alt: "Hashmat Pereira arranging Mahjong tiles" },
  { src: "/moments/moment-2.png", alt: "Hashmat Pereira playing Mahjong at the table" },
  { src: "/moments/moment-3.png", alt: "Hashmat Pereira seated at a Mahjong table" },
  { src: "/moments/moment-4.png", alt: "Hashmat Pereira holding a Mahjong tile" },
  { src: "/moments/moment-5.png", alt: "Hashmat Pereira showing a Mahjong tile" },
  { src: "/moments/moment-6.png", alt: "Hashmat Pereira portrait" },
];

export default function Founder() {
  const { data: cms } = useCms('founder');
  const router = useRouter();
  const navigate = (path: string) => router.push(path);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.action === 'scrollTo' && event.data?.id) {
        const el = document.getElementById(event.data.id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">
        {/* HERO */}
        <section className="on-dark py-24 md:py-32 px-6 overflow-x-clip">
          <div className="container mx-auto max-w-3xl text-center">
            <MotionDiv custom={0} initial="hidden" animate="show" variants={fade}>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">
                {cms['content']?.text_0_meet_the_founder || "Meet the Founder"}
              </p>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#E6CFA0] mb-5 leading-tight">
                {cms['content']?.text_1_hashmat_pereira || "Hashmat Pereira"}
              </h1>
              <p className="text-[#E6CFA0]/75 text-base font-semibold uppercase tracking-widest mb-6">
                {cms['content']?.text_2_founder_mahjong_success || "Founder, Mahjong Success"}
              </p>
              <p className="text-[#E6CFA0]/70 text-lg leading-relaxed max-w-2xl mx-auto">
                {cms['content']?.text_3_a_passionate_advocate_of_lifel || "A passionate advocate of lifelong learning, strategic thinking, and community building through Mahjong."}
              </p>
            </MotionDiv>
          </div>
        </section>

        {/* PHOTO + BIO */}
        <section className="py-20 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <MotionDiv initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade} className="rounded-3xl overflow-hidden aspect-[4/5] w-full border border-[#D4AF6A]/20 shadow-xl bg-white">
                <img src="/hashmat-pereira.jpg" alt="Hashmat Pereira" className="w-full h-full object-contain" />
              </MotionDiv>
              <MotionDiv initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade}>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-4 h-4 text-[#D4AF6A]" />
                  <span className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A]">
                    {cms['content']?.text_4_25_years_of_leadership_experie || "25+ Years of Leadership Experience"}
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-4 leading-tight">
                  {cms['content']?.text_5_hashmat_pereira || "Hashmat Pereira"}
                </h2>
                <p className="text-[#D4AF6A] text-sm font-semibold uppercase tracking-widest mb-5">
                  {cms['content']?.text_6_founder_mahjong_success || "Founder, Mahjong Success"}
                </p>
                <p className="text-[#071F1B]/70 text-base leading-relaxed mb-4">
                  {cms['content']?.text_7_hashmat_pereira_is_the_founder || "Hashmat Pereira is the Founder of Mahjong Success and a passionate advocate of lifelong learning, strategic thinking, and community building through Mahjong."}
                </p>
                <p className="text-[#071F1B]/70 text-base leading-relaxed mb-4">
                  {cms['content']?.text_8_with_more_than_25_years_of_lea || "With more than 25 years of leadership experience, Hashmat has built, launched, and managed successful businesses, led large teams, developed products, training programmes, and delivered coaching and mentorship across multiple industries. Her career includes senior leadership roles with leading global and regional organisations including Mastercard, Citibank, Mashreq Bank, and Samba Financial Group."}
                </p>
                <p className="text-[#071F1B]/70 text-base leading-relaxed">
                  {cms['content']?.text_9_drawing_on_this_extensive_expe || "Drawing on this extensive experience in strategy, training, customer engagement, and business development, Hashmat created Mahjong Success to provide a structured and enjoyable pathway for players to learn, play, and master the board game Mahjong."}
                </p>
              </MotionDiv>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-3xl text-center">
            <MotionDiv initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fade}>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-3">
                {cms['content']?.text_10_the_story || "The Story"}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-6 leading-tight">
                {cms['content']?.text_11_from_corporate_leadership_to_s || "From Corporate Leadership to Social Community Building"}
              </h2>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-5">
                {cms['content']?.text_13_hashmat_s_vision_is_to_make_th || "Hashmat's vision is to make the board game Mahjong accessible to people of all ages and backgrounds while building a vibrant community that brings together families, friends, students, professionals, and lifelong learners."}
              </p>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-5">
                {cms['content']?.text_14_through_mahjong_success_she_co || "Through Mahjong Success, she combines her expertise in training, events, strategy, and community building to create a unique learning and social experience that helps players connect, grow, and succeed."}
              </p>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-12">
                {cms['content']?.text_15_her_belief_is_simple_mahjong_i || "Her belief is simple: Mahjong is more than a game. It is a way to connect, learn, think strategically, and build relationships that last a lifetime."}
              </p>
              <Quote className="w-8 h-8 text-[#D4AF6A]/40 mx-auto mb-4" />
              <blockquote className="font-serif text-2xl md:text-3xl font-bold text-[#E6CFA0] leading-snug mb-5">
                {cms['content']?.text_16__through_mahjong_success_we_br || "\"Through Mahjong Success, we bring together families, friends, students, professionals, and lifelong learners through the timeless game of Mahjong.\""}
              </blockquote>
              <p className="font-serif text-xl font-bold text-[#D4AF6A] mb-10">
                {cms['content']?.text_17_learn_play_strategise_speed_su || "Learn. Play. Strategise. Speed. Succeed."}
              </p>
              <p className="text-[#E6CFA0]/80 font-serif text-base mb-2">
                {cms['content']?.text_18_hashmat_pereira || "Hashmat Pereira"}
              </p>
              <p className="text-[#E6CFA0]/50 text-sm mb-0">
                {cms['content']?.text_19__founder_mahjong_success || "— Founder, Mahjong Success"}
              </p>
            </MotionDiv>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-20 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-3">
                Moments Behind Mahjong Success
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] leading-tight">
                A Glimpse Into the Journey
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 items-start">
              {MOMENTS.map((moment, i) => (
                <MotionDiv
                  key={moment.src}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.06 } },
                  }}
                  className="group relative rounded-2xl overflow-hidden shadow-md bg-white"
                >
                  <img
                                      src={moment.src}
                                      alt={moment.alt}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                    />
                                  </MotionDiv>
              ))}
            </div>

            {/* CTA */}
            <MotionDiv
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fade}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <Sparkles className="w-7 h-7 text-primary" strokeWidth={1.75} />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-4 leading-tight">
                {cms['content']?.text_20_learn_with_hashmat || "Learn with Hashmat"}
              </h2>
              <p className="text-[#071F1B]/65 text-base leading-relaxed mb-8">
                {cms['content']?.text_21_book_your_first_session_and_ex || "Book your first session and experience the Mahjong Success approach — structured, enjoyable, and designed to give you confidence at the table."}
              </p>
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2"
                onClick={() => navigate("/book-session")}
              >
                {cms['content']?.text_22_book_a_session || "Book a Session"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </MotionDiv>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}