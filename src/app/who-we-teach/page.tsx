export const dynamic = "force-dynamic";
import React from "react";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { Sparkles, ThumbsUp, TrendingUp, Users, GraduationCap, Briefcase, HeartHandshake, Home, Globe, Share2, BookOpen, Building2, CalendarDays, Star } from "lucide-react";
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
const cardVariant = (i: number) => ({
  hidden: {
    opacity: 0,
    y: 20
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.06
    }
  }
});
const DEFAULT_INDIVIDUALS = [{
  icon: Sparkles,
  title: "Complete Beginners",
  eyebrow: "Start from Zero",
  body: "You've always been curious about Mahjong but never known where to start. Our Foundation Level was built for exactly that moment, helping you learn the game step by step with confidence."
}, {
  icon: ThumbsUp,
  title: "Casual Players",
  eyebrow: "Build Confidence",
  body: "You've played occasionally with friends or family and want to improve your understanding, strategy, and enjoyment of the game."
}, {
  icon: TrendingUp,
  title: "Experienced Mahjong Enthusiasts",
  eyebrow: "Take Your Game Further",
  body: "Expand your skills, explore new variants, master advanced hands, and challenge yourself through higher-level gameplay and strategy."
}, {
  icon: Users,
  title: "Social Players",
  eyebrow: "Play, Connect, Belong",
  body: "Meet like-minded players, make new friends, and enjoy Mahjong in a welcoming and engaging social environment."
}, {
  icon: GraduationCap,
  title: "Students (10+) & Teens",
  eyebrow: "Learn Through Play",
  body: "Develop concentration, memory, critical thinking, observation, and problem-solving skills through a fun and interactive game."
}, {
  icon: Briefcase,
  title: "Young Adults & Working Professionals",
  eyebrow: "Think Smarter. Play Better",
  body: "Strengthen decision-making, strategic thinking, adaptability, and communication skills while enjoying a meaningful social activity."
}, {
  icon: HeartHandshake,
  title: "Seniors & Lifelong Learners",
  eyebrow: "Keep the Mind Active",
  body: "Enjoy lifelong learning, mental stimulation, social interaction, and a rewarding hobby that can be enjoyed for years to come."
}, {
  icon: Home,
  title: "Families & Friends",
  eyebrow: "Create Meaningful Moments Together",
  body: "Learn, play, and connect across generations while sharing quality time around the Mahjong table."
}];
const DEFAULT_GROUPS = [{
  icon: Globe,
  title: "Community Groups",
  eyebrow: "Bring People Together",
  body: "Foster friendship, engagement, and social interaction through regular Mahjong activities and gatherings."
}, {
  icon: Share2,
  title: "Social Clubs & Associations",
  eyebrow: "Connect Through Shared Interests",
  body: "Offer members a unique activity that encourages learning, networking, and community participation."
}, {
  icon: BookOpen,
  title: "Schools & Educational Institutions",
  eyebrow: "Learning Beyond the Classroom",
  body: "Introduce students to a game that develops focus, patience, strategic thinking, and cognitive skills in an engaging environment."
}, {
  icon: GraduationCap,
  title: "Universities & Colleges",
  eyebrow: "Learn, Network, Compete",
  body: "Build analytical thinking and social connections while participating in a game that combines strategy, learning, and fun."
}, {
  icon: Building2,
  title: "Corporate Teams",
  eyebrow: "Think Together. Succeed Together",
  body: "Develop teamwork, communication, leadership, and problem-solving skills through Mahjong-based learning experiences."
}, {
  icon: CalendarDays,
  title: "Event Organisers",
  eyebrow: "Create Memorable Experiences",
  body: "Add a unique, interactive, and engaging activity to celebrations, festivals, corporate events, and private gatherings."
}];
function AudienceCard({
  icon: Icon,
  title,
  eyebrow,
  body,
  index
}: {
  icon: React.ElementType;
  title: string;
  eyebrow: string;
  body: string;
  index: number;
}) {
  return <MotionDiv initial="hidden" whileInView="show" viewport={{
    once: true,
    margin: "-60px"
  }} variants={cardVariant(index)} className="bg-white rounded-2xl border border-[#D4AF6A]/20 shadow-sm overflow-hidden flex transition-all duration-200 hover:shadow-md hover:border-[#D4AF6A]/60 hover:-translate-y-0.5">
      <div className="w-1.5 shrink-0" style={{
      backgroundColor: "#D4AF6A"
    }} />
      <div className="flex items-start gap-5 px-6 py-6 flex-1">
        <div className="w-11 h-11 rounded-xl bg-[#071F1B] flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="w-5 h-5 text-[#D4AF6A]" strokeWidth={1.75} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-1">
            {eyebrow}
          </p>
          <h3 className="font-serif text-lg font-bold text-[#071F1B] leading-snug mb-2">
            {title}
          </h3>
          <p className="text-[#071F1B]/65 text-sm leading-relaxed">{body}</p>
        </div>
      </div>
    </MotionDiv>;
}
export default async function WhoWeTeach() {
  const cms = await fetchCmsPageBySlug('who-we-teach');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
    const INDIVIDUALS = content?.INDIVIDUALS || DEFAULT_INDIVIDUALS;
    const GROUPS = content?.GROUPS || DEFAULT_GROUPS;

  
  
  return <div className="min-h-screen flex flex-col" style={{
    backgroundColor: "#F8F5EF"
  }}>
      <SiteHeader />
      <main className="flex-1 pt-20">

        {/* ── HERO ── */}
        <section className="on-dark py-20 px-6 overflow-x-clip">
          <div className="container mx-auto max-w-3xl text-center">
            <MotionDiv initial="hidden" animate="show" variants={fade}>
              <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-4">{content?.text_0_who_is_it_for || "Who is it for?"}</p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] leading-tight mb-5">{content?.text_1_a_seat_for_everyone || "A Seat for Everyone."}</h1>
              <p className="text-[#E6CFA0]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{content?.text_2_whether_you_re_discovering_mah || "Whether you're discovering Mahjong for the first time or looking to deepen your skills, Mahjong Success welcomes players from all backgrounds, age groups, and experience levels."}</p>
            </MotionDiv>
          </div>
        </section>

        {/* ── IMAGE 1 — formal players ── */}
        <section className="pt-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="rounded-3xl overflow-hidden aspect-[16/7] w-full border border-[#D4AF6A]/20 shadow-xl">
              <img src="/who-casual-mahjong.png" alt="Elegantly dressed ladies playing Mahjong together" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </MotionDiv>
          </div>
        </section>

        {/* ── INDIVIDUAL PLAYERS ── */}
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="mb-10">
              <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-2">{content?.text_3_individual_players || "Individual Players"}</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#071F1B]">{content?.text_4_for_every_player_at_every_stag || "For Every Player, at Every Stage"}</h2>
            </MotionDiv>
            <div className="grid md:grid-cols-2 gap-5">
              {(content?.individuals || DEFAULT_INDIVIDUALS).map((item, i) => <AudienceCard key={item.title} {...item} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── DIVIDER ── */}
        <div className="px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="border-t border-[#D4AF6A]/20" />
          </div>
        </div>

        {/* ── IMAGE 2 — casual players ── */}
        <section className="pt-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="rounded-3xl overflow-hidden aspect-[16/7] w-full border border-[#D4AF6A]/20 shadow-xl">
              <img src="/who-formal-mahjong.png" alt="Friends casually playing Mahjong together" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </MotionDiv>
          </div>
        </section>

        {/* ── GROUPS & ORGANISATIONS ── */}
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="mb-10">
              <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-2">{content?.text_5_groups_organisations || "Groups & Organisations"}</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#071F1B]">{content?.text_6_we_also_work_with || "We Also Work With"}</h2>
            </MotionDiv>
            <div className="grid md:grid-cols-2 gap-5">
              {(content?.groups || DEFAULT_GROUPS).map((item, i) => <AudienceCard key={item.title} {...item} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── ANYONE CARD ── */}
        <section className="px-6 pb-16">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="bg-[#071F1B] rounded-2xl overflow-hidden flex">
              <div className="w-1.5 shrink-0" style={{
              backgroundColor: "#D4AF6A"
            }} />
              <div className="flex items-start gap-5 px-8 py-8 flex-1">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF6A]/15 border border-[#D4AF6A]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="w-5 h-5 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-1">{content?.text_7_a_place_for_everyone || "A Place for Everyone"}</p>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-[#E6CFA0] leading-snug mb-3">{content?.text_8_anyone_looking_for_a_unique_so || "Anyone Looking for a Unique Social, Learning, or Team-Building Experience"}</h3>
                  <p className="text-[#E6CFA0]/65 text-sm leading-relaxed">{content?.text_9_whether_your_goal_is_learning || "Whether your goal is learning, networking, family bonding, mental stimulation, or simply having fun, Mahjong Success offers a welcoming pathway to learn, play, connect, and succeed."}</p>
                </div>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="on-dark py-20 px-6">
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true,
          margin: "-60px"
        }} variants={fade} className="container mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-3">{content?.text_10_ready_to_begin || "Ready to Begin?"}</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#E6CFA0] mb-4 leading-snug">{content?.text_11_learn_together_play_together_s || "Learn Together. Play Together. Succeed Together."}</h2>
            <p className="text-[#E6CFA0]/65 text-sm leading-relaxed mb-8 max-w-md mx-auto">{content?.text_12_whatever_your_background_goal || "Whatever your background, goal, or experience level \u2014 there is a place for you at Mahjong Success."}</p>
            <Button className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 h-12 font-semibold text-sm tracking-wide" href={"/book-session"} data-testid="who-we-teach-book-cta">{content?.text_13_book_a_session || "Book a Session"}</Button>
          </MotionDiv>
        </section>

      </main>
      <SiteFooter />
    </div>;
}