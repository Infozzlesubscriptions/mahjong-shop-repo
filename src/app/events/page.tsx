"use client";
import { useCms } from '@/hooks/use-cms';
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Users,
  PartyPopper,
  Building2,
  Plane,
  Heart,
  Trophy,
  CheckCircle2,
  MessageCircle,
  Lightbulb,
  Target,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-[#D4AF6A] py-4">
      <span className="block h-px w-16 bg-[#D4AF6A]/30" />
      <span className="text-sm leading-none">◆</span>
      <span className="block h-px w-16 bg-[#D4AF6A]/30" />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>
  );
}

function OffsitesSection({ navigate }: { navigate: (path: string) => void }) {
  return (
    <section className="py-20 px-6 on-dark">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fade}
          className="bg-white border border-border/60 rounded-3xl shadow-sm p-8 md:p-12"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
            <Plane className="w-7 h-7 text-primary" strokeWidth={1.75} />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Mahjong Offsites</h2>
          <p className="text-foreground text-lg font-semibold mb-5 leading-relaxed">
            Looking for a unique and engaging offsite experience for your team, organisation, community, or private group?
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            Our Mahjong Offsites combine strategic thinking, teamwork, social interaction, and friendly competition in a relaxed and enjoyable environment. Whether you're planning a corporate retreat, team-building session, client appreciation event, community gathering, or private group experience, we'll create a customised Mahjong event tailored to your objectives.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            From venue setup and facilitation to gameplay guidance and event management, we take care of every detail so you can focus on connecting, learning, and having fun.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Contact us today to discuss a customised Mahjong Offsite experience for your team or group.
          </p>
          <Button
            size="lg"
            className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2"
            onClick={() => navigate("/contact")}
            data-testid="button-offsites-contact"
          >
            Contact Us Today
          </Button>
          <p className="font-serif text-xl font-bold text-primary mt-8">
            Think Together. Play Together. Grow Together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

type Tab = "mania" | "thinking";

const DEFAULT_DEFAULT_OFFERINGS = [
  { icon: Users, title: "Mahjong Socials", desc: "Regular social gatherings where players of all skill levels can meet, play, and connect with fellow Mahjong enthusiasts." },
  { icon: PartyPopper, title: "Private Mahjong Parties", desc: "Celebrate birthdays, anniversaries, family gatherings, and special occasions with a unique Mahjong-themed experience tailored to your guests." },
  { icon: Building2, title: "Corporate & Team-Building", desc: "Bring colleagues together through interactive Mahjong sessions that encourage communication, teamwork, strategic thinking, and fun." },
  { icon: Plane, title: "Mahjong Offsites", desc: "Organised Mahjong retreats, outings, and special events designed to create memorable experiences beyond the traditional game table." },
  { icon: Heart, title: "Community Get-Togethers", desc: "Casual and themed Mahjong events that foster friendships, learning, and community engagement." },
  { icon: Trophy, title: "Tournaments & Competitions", desc: "Structured events for players looking to challenge themselves and test their skills in a fun and supportive atmosphere." },
];

const DEFAULT_DEFAULT_MANIA_FOR = [
  "Complete beginners",
  "Casual players",
  "Experienced Mahjong enthusiasts",
  "Corporate teams",
  "Community groups",
  "Families and friends",
  "Event organisers",
  "Anyone looking for a unique social experience",
];

const DEFAULT_DEFAULT_MANIA_SERVICES = [
  "Organise and manage Mahjong-themed events",
  "Provide Mahjong tables, mats, and equipment",
  "Facilitate games and activities",
  "Host social and corporate gatherings",
  "Design customised Mahjong experiences",
  "Coordinate tournaments and competitions",
  "Create memorable celebrations centred around Mahjong",
];

const DEFAULT_DEFAULT_THINKING_BENEFITS = [
  "Strengthen analytical and critical thinking skills",
  "Improve strategic decision-making",
  "Enhance problem-solving abilities",
  "Encourage teamwork and collaboration",
  "Build communication and interpersonal skills",
  "Increase employee engagement and participation",
  "Support workplace wellbeing and mental agility",
  "Create memorable team-building experiences",
  "Foster cross-functional relationships and networking",
  "Promote a culture of continuous learning",
];

const DEFAULT_DEFAULT_THINKING_IDEAL = [
  "HR and People Development teams",
  "Learning & Development programmes",
  "Team-building initiatives",
  "Leadership development workshops",
  "Employee engagement events",
  "Corporate retreats and offsites",
  "Wellness and mental fitness programmes",
  "Client and stakeholder engagement activities",
];

const DEFAULT_DEFAULT_THINKING_PROGRAMMES = [
  "Customised corporate training programmes",
  "Team-building workshops",
  "Leadership and management development sessions",
  "Employee engagement activities",
  "Corporate offsites and retreats",
  "Learning & Development initiatives",
  "Networking and client engagement events",
  "Bespoke Mahjong-based learning experiences",
];

export default function Events() {
  const { data: cms } = useCms('events');

  const cmsData = { content: cms?.content || {} };
    const DEFAULT_OFFERINGS = cmsData?.content?.DEFAULT_OFFERINGS || DEFAULT_DEFAULT_OFFERINGS;
    const DEFAULT_MANIA_FOR = cmsData?.content?.DEFAULT_MANIA_FOR || DEFAULT_DEFAULT_MANIA_FOR;
    const DEFAULT_MANIA_SERVICES = cmsData?.content?.DEFAULT_MANIA_SERVICES || DEFAULT_DEFAULT_MANIA_SERVICES;
    const DEFAULT_THINKING_BENEFITS = cmsData?.content?.DEFAULT_THINKING_BENEFITS || DEFAULT_DEFAULT_THINKING_BENEFITS;
    const DEFAULT_THINKING_IDEAL = cmsData?.content?.DEFAULT_THINKING_IDEAL || DEFAULT_DEFAULT_THINKING_IDEAL;
    const DEFAULT_THINKING_PROGRAMMES = cmsData?.content?.DEFAULT_THINKING_PROGRAMMES || DEFAULT_DEFAULT_THINKING_PROGRAMMES;

  const OFFERINGS = cms['content']?.OFFERINGS || DEFAULT_DEFAULT_OFFERINGS;
  const MANIA_FOR = cms['content']?.MANIA_FOR || DEFAULT_DEFAULT_MANIA_FOR;
  const MANIA_SERVICES = cms['content']?.MANIA_SERVICES || DEFAULT_DEFAULT_MANIA_SERVICES;
  const THINKING_BENEFITS = cms['content']?.THINKING_BENEFITS || DEFAULT_DEFAULT_THINKING_BENEFITS;
  const THINKING_IDEAL = cms['content']?.THINKING_IDEAL || DEFAULT_DEFAULT_THINKING_IDEAL;
  const THINKING_PROGRAMMES = cms['content']?.THINKING_PROGRAMMES || DEFAULT_DEFAULT_THINKING_PROGRAMMES;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [tab, setTab] = useState<Tab>("mania");

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">
        {/* ── HERO ── */}
        <section className="py-20 md:py-28 px-6 text-center relative overflow-hidden on-dark">
          <div className="absolute inset-0 pointer-events-none select-none opacity-5">
            {["萬","筒","條","中","發","白","東","西","南","北"].map((ch, i) => (
              <span
                key={i}
                className="absolute font-serif text-7xl font-bold text-primary"
                style={{ top: `${10 + (i * 9) % 80}%`, left: `${(i * 11) % 95}%` }}
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="relative container mx-auto max-w-3xl">
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Events &amp; Social Gatherings
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From lively socials and celebrations to strategic team-building, we craft memorable Mahjong experiences for every occasion.
            </p>
          </div>
        </section>

        {/* ── TABS ── */}
        <div className="bg-background border-b border-border/60">
          <div className="container mx-auto max-w-3xl px-6">
            <div className="flex items-center justify-center gap-2 py-4">
              <button
                onClick={() => setTab("mania")}
                data-testid="tab-mania"
                className={`flex-1 sm:flex-none sm:px-8 px-4 h-12 rounded-full text-sm font-semibold transition-all ${
                  tab === "mania"
                    ? "bg-[#D4AF6A] text-[#071F1B] shadow-sm"
                    : "text-foreground/70 hover:text-[#D4AF6A] hover:bg-[#D4AF6A]/10"
                }`}
              >
                Mahjong Mania
              </button>
              <button
                onClick={() => setTab("thinking")}
                data-testid="tab-thinking"
                className={`flex-1 sm:flex-none sm:px-8 px-4 h-12 rounded-full text-sm font-semibold transition-all ${
                  tab === "thinking"
                    ? "bg-[#D4AF6A] text-[#071F1B] shadow-sm"
                    : "text-foreground/70 hover:text-[#D4AF6A] hover:bg-[#D4AF6A]/10"
                }`}
              >
                The Thinking Table
              </button>
            </div>
          </div>
        </div>

        {tab === "mania" ? <ManiaTab navigate={navigate} /> : <ThinkingTab navigate={navigate} />}
      </main>

      <SiteFooter />
    </div>
  );
}

function ManiaTab({ navigate }: { navigate: (path: string) => void }) {
  const { data: cms } = useCms('events');
  const cmsData = { content: cms?.content || {} };
  const OFFERINGS = cmsData?.content?.OFFERINGS || DEFAULT_DEFAULT_OFFERINGS;
  const MANIA_FOR = cmsData?.content?.MANIA_FOR || DEFAULT_DEFAULT_MANIA_FOR;
  const MANIA_SERVICES = cmsData?.content?.MANIA_SERVICES || DEFAULT_DEFAULT_MANIA_SERVICES;

  return (
    <motion.div key="mania" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/10 mb-6">
            <PartyPopper className="w-8 h-8 text-secondary" strokeWidth={1.75} />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-3">Mahjong Mania</h2>
          <p className="text-base font-semibold text-[#D4AF6A] mb-8 tracking-wide">Play. Connect. Celebrate.</p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-5">
            Mahjong Mania is a social events and experiences platform dedicated to bringing people together through the joy of Mahjong. Whether you're looking to meet new players, host a memorable celebration, organise a corporate gathering, or simply enjoy a fun afternoon around the table, Mahjong Mania creates engaging and unforgettable Mahjong experiences for all occasions.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We believe Mahjong is more than just a game. It is a way to connect, celebrate, learn, and build meaningful relationships. Our events combine friendly competition, social interaction, and shared experiences in a welcoming and inclusive environment.
          </p>
        </div>
      </section>

      <Divider />

      {/* WHAT WE OFFER */}
      <section className="py-20 px-6 on-dark">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>WHAT WE OFFER</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">Experiences for Every Occasion</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {OFFERINGS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* WHO IS IT FOR */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>WHO IS IT FOR?</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">A Seat for Everyone</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {MANIA_FOR.map((item) => (
                <div key={item} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-secondary w-[18px] h-[18px]" />
                  </div>
                  <span className="text-sm text-foreground/80 leading-relaxed pt-1">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* EVENT SERVICES */}
      <section className="py-20 px-6 on-dark">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>EVENT SERVICES</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">We Can Help You</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {MANIA_SERVICES.map((item) => (
                <div key={item} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-primary w-[18px] h-[18px]" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed pt-1">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-8">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <blockquote className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-snug mb-6">
              "Every Mahjong tile tells a story, and every game creates an opportunity to connect."
            </blockquote>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Whether you're celebrating a birthday, hosting a company event, gathering with friends, or joining one of our social sessions, Mahjong Mania brings people together through shared experiences, meaningful conversations, and the timeless enjoyment of Mahjong.
            </p>
            <p className="font-serif text-xl font-bold text-primary">
              Come for the Mahjong. Stay for the memories. 🀄
            </p>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* MAHJONG OFFSITES */}
      <OffsitesSection navigate={navigate} />

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ backgroundColor: "#F8F5EF" }}>
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none select-none">
          {["萬","筒","中","發"].map((ch, i) => (
            <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{ top: `${i * 25}%`, left: `${(i * 27) % 90}%` }}>
              {ch}
            </span>
          ))}
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade} className="relative container mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">
            Join a Mahjong Mania Event
          </h2>
          <p className="text-foreground/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Whether you're a beginner, casual player, or experienced enthusiast, our socials, meetups, and celebrations are a great way to meet new people, enjoy the game, and build lasting friendships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold flex items-center gap-2"
              onClick={() => navigate("/contact")}
              data-testid="button-mania-enquire"
            >
              Plan an Event
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#D4AF6A] text-[#071F1B] hover:bg-[#D4AF6A]/10 w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base bg-transparent"
              onClick={() => navigate("/community")}
              data-testid="button-mania-community"
            >
              Explore the Community
            </Button>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}

function ThinkingTab({ navigate }: { navigate: (path: string) => void }) {
  const { data: cms } = useCms('events');
  const cmsData = { content: cms?.content || {} };
  const THINKING_BENEFITS = cmsData?.content?.THINKING_BENEFITS || DEFAULT_DEFAULT_THINKING_BENEFITS;
  const THINKING_IDEAL = cmsData?.content?.THINKING_IDEAL || DEFAULT_DEFAULT_THINKING_IDEAL;
  const THINKING_PROGRAMMES = cmsData?.content?.THINKING_PROGRAMMES || DEFAULT_DEFAULT_THINKING_PROGRAMMES;

  return (
    <motion.div key="thinking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <Lightbulb className="w-8 h-8 text-primary" strokeWidth={1.75} />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-3">The Thinking Table</h2>
          <p className="text-base font-semibold text-[#D4AF6A] mb-8 tracking-wide">Building Stronger Teams Through Strategic Play</p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Empowering organisations to develop sharper thinkers, stronger communicators, and more connected teams through the timeless strategy of Mahjong.
          </p>
        </div>
      </section>

      <Divider />

      {/* WHY CHOOSE US */}
      <section className="py-20 px-6 on-dark">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>WHY HR &amp; L&amp;D PROFESSIONALS CHOOSE US</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">A Smarter Way to Develop People</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              In today's workplace, organisations are looking for innovative ways to develop people, strengthen teams, and improve employee engagement. Our strategic Mahjong-based learning experiences provide a unique alternative to traditional training programmes by combining learning, collaboration, and fun in a highly interactive environment.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Designed for Human Resources, Learning &amp; Development, Employee Engagement, and Corporate Wellness teams, these programmes help participants develop valuable workplace skills while fostering stronger relationships across teams.
            </p>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* KEY BENEFITS */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>KEY BENEFITS</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">What Your Organisation Gains</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {THINKING_BENEFITS.map((item) => (
                <div key={item} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-primary w-[18px] h-[18px]" />
                  </div>
                  <span className="text-sm text-foreground/80 leading-relaxed pt-1">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* IDEAL FOR */}
      <section className="py-20 px-6 on-dark">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
            <SectionLabel>IDEAL FOR</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">Built for Modern Workplaces</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {THINKING_IDEAL.map((item) => (
                <div key={item} className="bg-white border border-border/50 rounded-2xl p-5 shadow-sm">
                  <Target className="w-5 h-5 text-secondary mb-3" />
                  <p className="text-sm font-medium text-foreground leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* A DIFFERENT APPROACH */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade} className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel>A DIFFERENT APPROACH TO LEARNING</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">Experiential, Not Classroom-Based</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Unlike traditional classroom-based training, our programmes use experiential learning to engage participants through strategic play, real-time decision-making, observation, communication, and collaboration.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The result is a highly engaging experience that participants remember long after the event is over.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, title: "Strategic Play" },
                { icon: Lightbulb, title: "Real-Time Decisions" },
                { icon: MessageCircle, title: "Communication" },
                { icon: Users, title: "Collaboration" },
              ].map(({ icon: Icon, title }) => (
                <div key={title} className="bg-white border border-border/60 rounded-2xl p-6 shadow-sm text-center">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">{title}</h3>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* MAHJONG OFFSITES */}
      <OffsitesSection navigate={navigate} />

      {/* CTA + PROGRAMMES */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ backgroundColor: "#F8F5EF" }}>
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none select-none">
          {["萬","筒","中","發"].map((ch, i) => (
            <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{ top: `${i * 25}%`, left: `${(i * 27) % 90}%` }}>
              {ch}
            </span>
          ))}
        </div>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade} className="relative container mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">
            Ready to Transform Your Team?
          </h2>
          <p className="text-foreground/70 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            We design customised experiences tailored to your organisation's goals — adaptable to different team sizes, learning objectives, and event formats.
          </p>
          <div className="bg-[#FFFDF9] border border-[#D9C3A0] rounded-2xl p-6 mb-10 text-left max-w-2xl mx-auto">
            <p className="text-[#071F1B] font-semibold text-sm mb-4 text-center">Let's build a programme that works for your team</p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {THINKING_PROGRAMMES.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <Button
            size="lg"
            className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2"
            onClick={() => navigate("/contact")}
            data-testid="button-thinking-contact"
          >
            Contact Us Today
          </Button>
        </motion.div>
      </section>
    </motion.div>
  );
}
