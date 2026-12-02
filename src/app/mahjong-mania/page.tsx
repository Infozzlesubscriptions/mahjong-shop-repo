"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import React, { useState, useEffect } from "react";
import { Users, PartyPopper, Building2, Plane, Heart, Trophy, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight, Calendar, MapPin, Clock, Sparkles } from "lucide-react";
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
function Divider() {
  return <div className="flex items-center justify-center gap-3 text-[#D4AF6A] py-4">
      <span className="block h-px w-16 bg-[#D4AF6A]/30" />
      <span className="text-sm leading-none">◆</span>
      <span className="block h-px w-16 bg-[#D4AF6A]/30" />
    </div>;
}
function SectionLabel({
  children
}: {
  children: React.ReactNode;
}) {
  return <div className="flex items-center gap-2 mb-3">
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>;
}




const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 60 : -60
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as number[]
    }
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -60 : 60,
    transition: {
      duration: 0.35
    }
  })
};
const DEFAULT_CHARS = ["萬", "筒", "條", "中", "發", "白", "東", "西", "南", "北"];
export default function MahjongMania() {
  const { data: cms } = useCms('mahjong-mania');

  const content = cms?.content || {};
    const CHARS = content?.CHARS || DEFAULT_CHARS;

  const OFFERINGS = [{
  icon: Users,
  title: "Mahjong Socials",
  desc: "Regular social gatherings where players of all skill levels can meet, play, and connect with fellow Mahjong enthusiasts."
}, {
  icon: PartyPopper,
  title: "Private Mahjong Parties",
  desc: "Celebrate birthdays, anniversaries, family gatherings, and special occasions with a unique Mahjong-themed experience tailored to your guests."
}, {
  icon: Plane,
  title: content.text_16_mahjong_offsites || "Mahjong Offsites",
  desc: "Organised Mahjong retreats, outings, and special events designed to create memorable experiences beyond the traditional game table."
}, {
  icon: Heart,
  title: "Community Get-Togethers",
  desc: "Casual and themed Mahjong events that foster friendships, learning, and community engagement."
}, {
  icon: Trophy,
  title: "Tournaments & Competitions",
  desc: "Structured events for players looking to challenge themselves and test their skills in a fun and supportive atmosphere."
}];
  const MANIA_FOR = ["Complete beginners", "Casual players", "Experienced Mahjong enthusiasts", "Corporate teams", "Community groups", "Families and friends", "Event organisers", "Anyone looking for a unique social experience"];
  const MANIA_SERVICES = ["Organise and manage Mahjong-themed events", "Provide Mahjong tables, mats, and equipment", "Facilitate games and activities", "Host social and corporate gatherings", "Design customised Mahjong experiences", "Coordinate tournaments and competitions", "Create memorable celebrations centred around Mahjong", "Contact Us Today to Discuss and Book Your Customized Mahjong Success Event"];
  const HERO_SLIDES = [{
  type: "brand" as const
}, {
  type: "event" as const,
  tag: "UPCOMING EVENT",
  title: "Mahjong Social Night",
  subtitle: "An Evening of Tiles, Laughter & Good Company",
  desc: "Join a relaxed Mahjong session for all skill levels. Play, socialize, meet new friends, and be part of our growing community.",
  date: "Saturday, 18 July 2026",
  time: "6:30 PM – 9:30 PM",
  location: "The Social Club, Singapore",
  cta: "Attend Our Events",
  bg: "/event-social-night.png"
}, {
  type: "event" as const,
  tag: "UPCOMING EVENT",
  title: "Summer Mahjong Tournament",
  subtitle: "Compete, Connect & Celebrate",
  desc: "Compete in our signature summer tournament featuring exciting matches, friendly rivalry, and prizes to be won.",
  date: "Sunday, 10 August 2026",
  time: "10:00 AM – 5:00 PM",
  location: "Grand Ballroom, Marina Bay",
  cta: "Attend Our Events",
  bg: "/event-tournament.png"
}];
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setSlide(s => (s + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);
  function goTo(idx: number) {
    setDir(idx > slide ? 1 : -1);
    setSlide(idx);
  }
  function prev() {
    goTo((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }
  function next() {
    goTo((slide + 1) % HERO_SLIDES.length);
  }
  return <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 pt-16">
        {/* HERO SLIDESHOW */}
        <section className="relative overflow-hidden on-dark" style={{
        height: "560px"
      }}>
          {/* Decorative characters — always visible behind slides */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-5 z-0">
            {DEFAULT_CHARS.map((ch, i) => <span key={i} className="absolute font-serif text-7xl font-bold text-primary" style={{
            top: `${10 + i * 9 % 80}%`,
            left: `${i * 11 % 95}%`
          }}>
                {ch}
              </span>)}
          </div>

          {/* Slides */}
          <div className="relative z-10 h-full">
            <AnimatePresence custom={dir} mode="wait">
              {(() => {
              const s = HERO_SLIDES[slide];
              if (s.type === "brand") {
                return <motion.div key="brand" custom={dir} variants={slideVariants as any} initial="enter" animate="center" exit="exit" className="h-full flex items-center justify-center px-6 text-center">
                    <div className="container mx-auto max-w-3xl">
                      <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                        <span className="block h-px w-10 bg-[#D4AF6A]" />
                        <span className="text-sm leading-none">◆</span>
                        <span className="block h-px w-10 bg-[#D4AF6A]" />
                      </div>
                      <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 leading-tight">{cms['content']?.text_0_mahjong_mania || "Mahjong Mania"}</h1>
                      <button onClick={() => navigate("/events")} className="inline-block bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl px-10 py-3.5 text-xs font-bold tracking-widest uppercase transition-all mb-6">{cms['content']?.text_1_play_connect_celebrate || "Play. Connect. Celebrate."}</button>
                      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">{cms['content']?.text_2_a_social_events_and_experience || "A social events and experiences platform dedicated to bringing people together through the joy of Mahjong."}</p>
                    </div>
                    </motion.div>;
              }
              return <motion.div key={s.title} custom={dir} variants={slideVariants as any} initial="enter" animate="center" exit="exit" className="relative h-full flex items-center justify-center">
                    {/* Background image */}
                    <div className="absolute inset-0 bg-cover bg-center" style={{
                  backgroundImage: `url(${s.bg})`
                }} />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0" style={{
                  background: "linear-gradient(to bottom, rgba(7,31,27,0.72) 0%, rgba(7,31,27,0.82) 60%, rgba(7,31,27,0.92) 100%)"
                }} />
                    {/* Content */}
                    <div className="relative px-6 text-center container mx-auto max-w-3xl py-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF6A] bg-[#D4AF6A]/25 mb-5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A] animate-pulse" />
                      <span className="text-xs font-bold text-[#D4AF6A] tracking-widest">{s.tag}</span>
                    </div>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2.5 leading-tight">
                      {s.title}
                    </h1>
                    <p className="text-base font-semibold text-[#D4AF6A] mb-4 tracking-wide">{s.subtitle}</p>
                    <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-6 text-sm text-[#E6CFA0]/75">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#D4AF6A]" />
                        {s.date}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#D4AF6A]/40" />
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#D4AF6A]" />
                        {s.time}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#D4AF6A]/40" />
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#D4AF6A]" />
                        {s.location}
                      </span>
                    </div>
                    <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 h-14 text-base font-semibold inline-flex items-center justify-center gap-2" onClick={() => navigate("/contact")}>
                      {s.cta}
                    </Button>
                    </div>
                  </motion.div>;
            })()}
            </AnimatePresence>
          </div>

          {/* Prev / Next arrows */}
          <button onClick={prev} aria-label="Previous slide" className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors">
            <ChevronLeft className="w-5 h-5 text-[#E6CFA0]" />
          </button>
          <button onClick={next} aria-label="Next slide" className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors">
            <ChevronRight className="w-5 h-5 text-[#E6CFA0]" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-2">
            {(cms['content']?.heroSlides || HERO_SLIDES).map((_, i) => <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} className="transition-all duration-300" style={{
            width: i === slide ? "24px" : "8px",
            height: "8px",
            borderRadius: "9999px",
            background: i === slide ? "#D4AF6A" : "rgba(212,175,106,0.35)",
            border: "none",
            cursor: "pointer",
            padding: 0
          }} />)}
          </div>
        </section>

        {/* INTRO + PHOTO GALLERY */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/why-guided-instruction.jpg" alt="Learn through guided instruction" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/why-community.jpg" alt="Join the Mahjong Success Community" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-[#071F1B]/65 text-lg leading-relaxed mb-10">{cms['content']?.text_3_whether_you_re_looking_to_meet || "Whether you're looking to meet new players, host a memorable celebration, organise a corporate gathering, or simply enjoy a fun afternoon around the table, Mahjong Mania creates engaging and unforgettable Mahjong experiences for all occasions."}</p>
                <div className="flex justify-center">
                  <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" onClick={() => navigate("/contact")}>{cms['content']?.text_4_contact_us || "Contact us"}</Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHAT WE OFFER */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_5_what_we_offer || "WHAT WE OFFER"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">{cms['content']?.text_6_experiences_for_every_occasion || "Experiences for Every Occasion"}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(cms['content']?.offerings || OFFERINGS).map(({
                icon: Icon,
                title,
                desc
              }) => <div key={title} className="bg-white/5 border border-[#D4AF6A]/20 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF6A]/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#D4AF6A]" />
                    </div>
                    <h3 className="font-semibold text-[#E6CFA0] text-base mb-2">{title}</h3>
                    <p className="text-sm text-[#E6CFA0]/65 leading-relaxed">{desc}</p>
                  </div>)}

                {/* 6th card — CTA */}
                <div className="bg-white/5 border border-[#D4AF6A]/20 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF6A]/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5 text-[#D4AF6A]" />
                  </div>
                  <h3 className="font-semibold text-[#E6CFA0] text-base mb-2">{cms['content']?.text_7_ready_to_join_us || "Ready to Join Us?"}</h3>
                  <p className="text-sm text-[#E6CFA0]/65 leading-relaxed">{cms['content']?.text_8_register_your_interest_for_an || "Register your interest for an upcoming event or get in touch to plan something special. We'd love to have you at the table."}</p>
                </div>
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" onClick={() => navigate("/contact")}>{cms['content']?.text_9_contact_us || "Contact us"}</Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EVENT SERVICES */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_10_event_services || "EVENT SERVICES"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">{cms['content']?.text_11_we_can_help_you || "We Can Help You"}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {MANIA_SERVICES.map(item => <div key={item} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-[18px] h-[18px] text-primary" />
                    </div>
                    <span className="text-sm text-foreground leading-relaxed pt-1">{item}</span>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" onClick={() => navigate("/contact")}>{cms['content']?.text_12_contact_us || "Contact us"}</Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="py-20 px-6" style={{
        background: "linear-gradient(135deg, #071F1B 0%, #0E3128 60%, #071F1B 100%)"
      }}>
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-8">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <blockquote className="font-serif text-2xl md:text-3xl font-bold text-[#F8F5EF] leading-snug mb-6">{cms['content']?.text_13__every_mahjong_tile_tells_a_st || "\"Every Mahjong tile tells a story, and every game creates an opportunity to connect.\""}</blockquote>
              <p className="text-[#E6CFA0]/75 text-lg leading-relaxed mb-8">{cms['content']?.text_14_whether_you_re_celebrating_a_b || "Whether you're celebrating a birthday, hosting a company event, gathering with friends, or joining one of our social sessions, Mahjong Mania brings people together through shared experiences, meaningful conversations, and the timeless enjoyment of Mahjong."}</p>
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-5 md:h-14 md:py-0 text-base font-semibold font-serif whitespace-normal leading-snug" onClick={() => navigate("/contact")}>{cms['content']?.text_15_come_for_the_mahjong_stay_for || "Come for the Mahjong. Stay for the memories."}</Button>
            </motion.div>
          </div>
        </section>

        {/* MAHJONG OFFSITES */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="bg-white border border-[#D4AF6A]/20 rounded-3xl shadow-sm overflow-hidden">
              {/* Hero image */}
              <div className="aspect-[16/7] w-full overflow-hidden">
                <img src="/mahjong-offsite.png" alt="Corporate team playing Mahjong at an offsite event" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              {/* Content */}
              <div className="p-10 md:p-16 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <Plane className="w-7 h-7 text-primary" strokeWidth={1.75} />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-6">{cms['content']?.text_16_mahjong_offsites || "Mahjong Offsites"}</h2>
              <p className="text-foreground text-lg font-semibold mb-5 leading-relaxed max-w-3xl mx-auto">{cms['content']?.text_17_looking_for_a_unique_and_engag || "Looking for a unique and engaging offsite experience for your team, organisation, community, or private group?"}</p>
              <p className="text-foreground/70 text-lg leading-relaxed mb-4 max-w-3xl mx-auto">{cms['content']?.text_18_our_mahjong_offsites_combine_s || "Our Mahjong Offsites combine strategic thinking, teamwork, social interaction, and friendly competition in a relaxed and enjoyable environment. Whether you're planning a corporate retreat, team-building session, client appreciation event, community gathering, or private group experience, we'll create a customised Mahjong event tailored to your objectives."}</p>
              <p className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">{cms['content']?.text_19_from_venue_setup_and_facilitat || "From venue setup and facilitation to gameplay guidance and event management, we take care of every detail so you can focus on connecting, learning, and having fun."}</p>
              <div className="flex justify-center w-full">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-8 py-5 md:h-14 md:py-0 text-base font-semibold inline-flex items-center justify-center gap-2 text-center leading-snug whitespace-normal" onClick={() => navigate("/contact")} data-testid="button-offsites-contact">
                  <span>{cms['content']?.text_20_contact_us_today_to_book_your || "Contact Us Today to Book Your Premium Mahjong Off-Site Event and Create a Truly Memorable Experience"}</span>
                </Button>
              </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 relative overflow-hidden" style={{
        background: "linear-gradient(135deg, #071F1B 0%, #0E3128 60%, #071F1B 100%)"
      }}>
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none">
            {["萬", "筒", "中", "發"].map((ch, i) => <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{
            top: `${i * 25}%`,
            left: `${i * 27 % 90}%`
          }}>
                {ch}
              </span>)}
          </div>
          <motion.div initial="hidden" whileInView="show" viewport={{
          once: true,
          margin: "-80px"
        }} variants={fade} className="relative container mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#F8F5EF] mb-5 leading-tight">{cms['content']?.text_21_join_a_mahjong_mania_event || "Join a Mahjong Mania Event"}</h2>
            <p className="text-[#E6CFA0]/75 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{cms['content']?.text_22_whether_you_re_a_beginner_casu || "Whether you're a beginner, casual player, or experienced enthusiast, our socials, meetups, and celebrations are a great way to meet new people, enjoy the game, and build lasting friendships."}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold flex items-center gap-2" onClick={() => navigate("/contact")} data-testid="button-mania-enquire">{cms['content']?.text_23_contact_us || "Contact us"}</Button>
            </div>
          </motion.div>
        </section>
      </main>
      <SiteFooter />
    </div>;
}