"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { BookOpen, GraduationCap, MapPin, Layers, Users, Trophy, Lightbulb, CheckCircle2, ArrowRight, ChevronRight } from "lucide-react";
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
const DEFAULT_DEFAULT_CARDS = [{
  image: "/why-structured-path.jpg",
  title: "A Structured Path to Success",
  desc: "Follow a progressive learning journey designed to help you build confidence, skills, and understanding one level at a time.",
  anchor: "structured-path"
}, {
  image: "/why-guided-instruction.jpg",
  title: "Learn Through Guided Instruction",
  desc: "Learn from experienced trainers through structured lessons covering multiple Mahjong variants, strategies, and gameplay techniques.",
  anchor: "guided-instruction"
}, {
  image: "/why-guided-play.jpg",
  title: "Guided Play & Guided Games",
  desc: "Reinforce your learning through coached gameplay sessions where trainers help you apply concepts, improve strategy, and build confidence at the table.",
  anchor: "guided-play"
}, {
  image: "/why-convenience.jpg",
  title: "Learn at Your Convenience",
  desc: "Enjoy flexible learning with travelling instructors who can conduct lessons at your home, office, community space, or preferred venue.",
  anchor: "convenience"
}, {
  image: "/why-variety.jpg",
  title: "Experience a Variety of Mahjong Games",
  desc: "Explore multiple Mahjong formats and game variations that develop adaptability, strategic thinking, and a deeper understanding of the game.",
  anchor: "variety"
}, {
  image: "/why-community.jpg",
  title: "Join the Mahjong Success Community",
  desc: "Become part of a friendly and supportive community that meets regularly to learn, play, network, and grow together.",
  anchor: "community"
}, {
  image: "/why-events.jpg",
  title: "Exclusive Events, Socials & Tournaments",
  desc: "Participate in Mahjong socials, tournaments, meetups, matches, and community events designed to enhance your playing experience.",
  anchor: "events"
}, {
  image: "/why-mind.jpg",
  title: "Strengthen Your Mind & Enrich Your Life",
  desc: "Mahjong helps improve memory, concentration, strategic thinking, decision-making, and social connection while supporting lifelong mental engagement.",
  anchor: "mind"
}];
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
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest uppercase">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>;
}
function BulletList({
  items,
  accent = "gold"
}: {
  items: string[];
  accent?: "gold" | "red";
}) {
  return <ul className="space-y-2">
      {items.map(item => <li key={item} className="flex items-start gap-2 text-sm text-foreground/75 leading-relaxed">
          {accent === "gold" ? <ChevronRight className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0 mt-0.5" /> : <CheckCircle2 className="w-3.5 h-3.5 text-[#891A1A] shrink-0 mt-0.5" />}
          {item}
        </li>)}
    </ul>;
}
const DEFAULT_MAHJONG_VARIANTS = ["Western Mahjong", "International Goulash", "Taiwanese Mahjong", "Partnership Mahjong", "Speciality and Custom Mahjong Formats"];
const DEFAULT_GUIDED_PLAY_BENEFITS = ["Apply what you've learned in a real-game environment", "Learn new games and Mahjong variants through play", "Improve strategic decision-making", "Receive guidance from experienced instructors", "Learn from other players at the table", "Build confidence and game awareness", "Develop stronger gameplay habits", "Gain practical experience in a supportive setting"];
const DEFAULT_MOBILE_IDEAL = ["Busy professionals", "Families and friends learning together", "Private groups", "Community groups", "Corporate teams", "Students seeking personalised coaching"];
const DEFAULT_VARIETY_BENEFITS = ["Explore different styles of play", "Develop new strategic approaches", "Strengthen analytical thinking", "Improve problem-solving skills", "Adapt to changing game situations", "Discover the Mahjong formats they enjoy most"];
const DEFAULT_COMMUNITY_BENEFITS = ["Weekly Mahjong gatherings and social play sessions", "Opportunities to practise and improve your skills", "A supportive and welcoming learning environment", "Meet fellow Mahjong enthusiasts and build lasting friendships", "Learn from players with different experiences and playing styles", "Access to community events and special gatherings"];
const DEFAULT_EVENTS_ACCESS = ["Mahjong social and networking opportunities", "Friendly matches and practice games", "Organised tournaments and competitions", "Mahjong meetups and community gatherings", "Mahjong-themed events", "Mahjong offsites and retreats"];
const DEFAULT_SKILLS_BENEFITS = ["Improve concentration and focus", "Strengthen memory and recall", "Enhance analytical and strategic thinking", "Develop problem-solving abilities", "Improve decision-making skills", "Promote adaptability and mental agility", "Encourage patience and discipline", "Support lifelong learning and cognitive wellbeing", "Foster meaningful social connections", "Build confidence and resilience"];
function RedCTA({
  label,
  onClick
}: {
  label: string;
  onClick: () => void;
}) {
  return <div className="mt-6 flex justify-center">
      <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:py-3 text-base font-semibold whitespace-normal leading-snug" onClick={onClick}>
        {label}
      </Button>
    </div>;
}
export default function WhyMahjongSuccess() {
  const { data: cms } = useCms('why-mahjong-success');

  const DEFAULT_CARDS = cms?.content?.DEFAULT_CARDS || DEFAULT_DEFAULT_CARDS;
    const MAHJONG_VARIANTS = cms?.content?.MAHJONG_VARIANTS || DEFAULT_MAHJONG_VARIANTS;
    const GUIDED_PLAY_BENEFITS = cms?.content?.GUIDED_PLAY_BENEFITS || DEFAULT_GUIDED_PLAY_BENEFITS;
    const MOBILE_IDEAL = cms?.content?.MOBILE_IDEAL || DEFAULT_MOBILE_IDEAL;
    const VARIETY_BENEFITS = cms?.content?.VARIETY_BENEFITS || DEFAULT_VARIETY_BENEFITS;
    const COMMUNITY_BENEFITS = cms?.content?.COMMUNITY_BENEFITS || DEFAULT_COMMUNITY_BENEFITS;
    const EVENTS_ACCESS = cms?.content?.EVENTS_ACCESS || DEFAULT_EVENTS_ACCESS;
    const SKILLS_BENEFITS = cms?.content?.SKILLS_BENEFITS || DEFAULT_SKILLS_BENEFITS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({
          behavior: "smooth",
          block: "start"
        }), 150);
      }
    }
  }, []);
  function scrollTo(anchor: string) {
    const el = document.getElementById(anchor);
    if (el) el.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
  return <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">

        {/* ── HERO ── */}
        <section className="py-20 md:py-28 px-6 text-center relative overflow-hidden on-dark">
          <div className="absolute inset-0 pointer-events-none select-none opacity-5">
            {["萬", "筒", "條", "中", "發", "白", "東", "西", "南", "北"].map((ch, i) => <span key={i} className="absolute font-serif text-7xl font-bold text-primary" style={{
            top: `${10 + i * 9 % 80}%`,
            left: `${i * 11 % 95}%`
          }}>
                {ch}
              </span>)}
          </div>
          <div className="relative container mx-auto max-w-3xl">
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.25em] mb-4">{cms['hero']?.subtitle || 'Why Mahjong Success?'}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">{cms['content']?.text_0_building_better_players || "Building Better Players,"}<br className="hidden sm:block" />{cms['content']?.text_1_one_tile_at_a_time || "One Tile at a Time"}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">{cms['content']?.text_2_at_mahjong_success_we_believe || "At Mahjong Success, we believe that learning Mahjong should be structured, enjoyable, and rewarding. Whether you're a complete beginner or an experienced player looking to refine your skills, we provide the guidance, community, and opportunities needed to help you succeed."}</p>
            <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2" onClick={() => navigate("/book-session")}>{cms['content']?.text_3_start_your_journey || "Start Your Journey"}</Button>
          </div>
        </section>

        {/* ── CARD GRID ── */}
        <section className="py-16 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-6xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(cms['content']?.cards || DEFAULT_DEFAULT_CARDS).map(({
              image,
              title,
              desc,
              anchor
            }) => <div key={title} onClick={() => scrollTo(anchor)} className="group relative aspect-[4/5] rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#D4AF6A]/30 cursor-pointer">
                  <img src={image} alt={title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0" style={{
                background: "linear-gradient(to top, rgba(1,53,46,0.92) 0%, rgba(2,68,58,0.70) 45%, rgba(2,68,58,0.30) 100%)"
              }} />
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
                background: "linear-gradient(to top, rgba(1,53,46,0.97) 0%, rgba(1,53,46,0.85) 55%, rgba(2,68,58,0.55) 100%)"
              }} />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col">
                    <p className="text-sm text-white/90 leading-relaxed max-h-0 opacity-0 translate-y-3 overflow-hidden transition-all duration-300 ease-out group-hover:max-h-44 group-hover:opacity-100 group-hover:translate-y-0 group-hover:mb-3">
                      {desc}
                    </p>
                    <span className="block h-px w-8 bg-[#D4A95A] mb-3" />
                    <h3 className="font-serif text-base font-bold text-white leading-snug">{title}</h3>
                  </div>
                </div>)}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── 01: STRUCTURED PATH ── */}
        <section id="structured-path" className="py-20 px-6 on-dark scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_4_01_a_structured_path_to_succes || "01 \u2014 A Structured Path to Success"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 max-w-2xl leading-tight">{cms['content']?.text_5_every_level_builds_on_the_last || "Every Level Builds on the Last"}</h2>
              <div className="grid md:grid-cols-2 gap-10 items-start">
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{cms['content']?.text_6_our_progressive_learning_pathw || "Our progressive learning pathway takes you step by step from the fundamentals to advanced gameplay, ensuring that every new skill builds naturally on the one before it."}</p>
                  <p>{cms['content']?.text_7_rather_than_overwhelming_playe || "Rather than overwhelming players with complex rules and strategies from the start, we focus on helping you develop confidence, understanding, and practical experience at every stage of your Mahjong journey. Each level introduces new concepts, techniques, and challenges designed to strengthen your skills and deepen your appreciation of the game."}</p>
                  <p>{cms['content']?.text_8_as_you_progress_through_the_pr || "As you progress through the programme, you'll learn to think more strategically, adapt to different game situations, build stronger hands, understand scoring, and become a more confident and versatile player."}</p>
                  <p>{cms['content']?.text_9_each_level_at_mahjong_success || "Each level at Mahjong Success is carefully designed to help you grow, improve, and achieve success one step at a time."}</p>
                </div>
                <div className="bg-[#0E3128] border border-[#D4AF6A]/25 rounded-2xl p-6 space-y-4">
                  {[{
                  step: "Foundation",
                  desc: "Tiles, rules, and the basics of hand-building."
                }, {
                  step: "Intermediate",
                  desc: "Strategy, scoring, and reading the table."
                }, {
                  step: "Advanced",
                  desc: "Concealed hands, partnerships, and deeper tactics."
                }, {
                  step: "Mastery",
                  desc: "Speed, consistency, and variant expertise."
                }].map(({
                  step,
                  desc
                }) => <div key={step} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF6A] shrink-0 mt-1.5" />
                      <div>
                        <p className="font-semibold text-[#E6CFA0] text-sm">{step}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                      </div>
                    </div>)}
                </div>
              </div>
              <RedCTA label="Master Mahjong One Tile at a Time." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 02: GUIDED INSTRUCTION ── */}
        <section id="guided-instruction" className="py-20 px-6 scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_10_02_learn_through_guided_instru || "02 \u2014 Learn Through Guided Instruction"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_11_learn_it_play_it_master_it || "Learn It. Play It. Master It."}</h2>
              <p className="text-muted-foreground text-lg mb-4 max-w-2xl leading-relaxed">{cms['content']?.text_12_at_mahjong_success_learning_do || "At Mahjong Success, learning doesn't stop with understanding the rules. We believe the best way to improve is through a combination of structured instruction and guided gameplay."}</p>
              <p className="text-muted-foreground mb-10 max-w-2xl leading-relaxed">{cms['content']?.text_13_benefit_from_expert_led_classe || "Benefit from expert-led classes, personalised guidance, and practical learning experiences designed to accelerate your progress. Whether through group sessions or one-to-one coaching, you'll receive the support needed to understand the game, improve your strategy, and play with confidence."}</p>

              <div className="bg-white border border-border/60 rounded-2xl p-6 shadow-sm mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-base mb-2">{cms['content']?.text_14_guided_instruction || "Guided Instruction"}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{cms['content']?.text_15_learn_the_fundamentals_strateg || "Learn the fundamentals, strategies, techniques, scoring systems, and Mahjong variants through structured lessons designed to build knowledge progressively."}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-3">{cms['content']?.text_16_mahjong_variants_we_teach || "Mahjong Variants We Teach"}</p>
                <BulletList items={DEFAULT_MAHJONG_VARIANTS} accent="gold" />
                <p className="text-xs text-muted-foreground leading-relaxed mt-4 pt-4 border-t border-border/40">{cms['content']?.text_17_by_learning_different_mahjong || "By learning different Mahjong variants, you'll gain a deeper understanding of the game, discover new strategic approaches, and develop the confidence to play in a wide range of Mahjong environments."}</p>
              </div>
              <RedCTA label="Learn. Play. Improve. Succeed." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 03: GUIDED PLAY ── */}
        <section id="guided-play" className="py-20 px-6 on-dark scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_18_03_guided_play_sessions || "03 \u2014 Guided Play Sessions"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_19_knowledge_becomes_skill_throug || "Knowledge Becomes Skill Through Practice"}</h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-2xl leading-relaxed">{cms['content']?.text_20_our_expert_led_guided_play_ses || "Our expert-led guided play sessions allow players to participate in real games while receiving coaching, feedback, and strategic insights throughout the session."}</p>

              <div className="bg-white border border-border/60 rounded-2xl p-6 shadow-sm mb-8">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold text-base mb-2">{cms['content']?.text_21_guided_play_sessions || "Guided Play Sessions"}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{cms['content']?.text_22_knowledge_becomes_skill_throug || "Knowledge becomes skill through practice. These small-group sessions provide opportunities to apply what you've learned in a real-game environment with tutor support throughout."}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-3">{cms['content']?.text_23_these_sessions_provide_opportu || "These sessions provide opportunities to"}</p>
                <BulletList items={DEFAULT_GUIDED_PLAY_BENEFITS} accent="gold" />
              </div>

              <div className="mt-4 bg-[#0E3128] border border-[#D4AF6A]/25 rounded-2xl px-8 py-5 text-center">
                <p className="font-serif text-[#E6CFA0] font-semibold">{cms['content']?.text_24_guided_play_bridges_the_gap_be || "Guided play bridges the gap between learning and mastery, helping players become more confident, capable, and successful at the table."}</p>
              </div>

              <RedCTA label="Learn Different Variants. Develop Different Strategies. Achieve Greater Success." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 04: CONVENIENCE ── */}
        <section id="convenience" className="py-20 px-6 scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-2 gap-12 items-start mb-8">
              <div>
                <SectionLabel>{cms['content']?.text_25_04_we_bring_mahjong_to_you || "04 \u2014 We Bring Mahjong to You"}</SectionLabel>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5 leading-tight">{cms['content']?.text_26_learning_on_your_terms || "Learning on Your Terms"}</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{cms['content']?.text_27_our_travelling_instructors_can || "Our travelling instructors can conduct lessons at your home, office, community space, or preferred venue, allowing you to learn in a comfortable and familiar environment."}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{cms['content']?.text_28_whether_you_re_looking_for_one || "Whether you're looking for one-to-one coaching, private group lessons, family learning sessions, or customised training for friends and colleagues, we can tailor the experience to suit your schedule, location, and learning goals."}</p>
                <p className="text-muted-foreground leading-relaxed">{cms['content']?.text_29_enjoy_the_flexibility_of_learn || "Enjoy the flexibility of learning Mahjong where and when it works best for you."}</p>
              </div>

              <div>
                <p className="text-sm font-extrabold uppercase tracking-widest text-[#D4AF6A] mb-4">{cms['content']?.text_30_ideal_for || "Ideal For"}</p>
                <div className="grid grid-cols-2 gap-3">
                  {DEFAULT_MOBILE_IDEAL.map(item => <div key={item} className="bg-white border border-border/60 rounded-xl p-4 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A] shrink-0 mt-1.5" />
                      <span className="text-sm text-foreground/75 leading-snug">{item}</span>
                    </div>)}
                </div>
              </div>
              </div>
              <RedCTA label="Your Convenience. Your Schedule. Your Location. Your Journey to Mahjong Success." onClick={() => navigate("/contact")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 05: VARIETY ── */}
        <section id="variety" className="py-20 px-6 on-dark scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_31_05_experience_a_variety_of_mah || "05 \u2014 Experience a Variety of Mahjong Games"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_32_more_games_more_strategies_mor || "More Games. More Strategies. More Growth."}</h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-3xl leading-relaxed">{cms['content']?.text_33_at_each_level_students_are_int || "At each level, students are introduced to a carefully selected range of Mahjong games and formats designed to expand their thinking, challenge their decision-making, and develop new strategic skills. Rather than repeatedly playing the same game, you'll experience a variety of Mahjong styles \u2014 each with its own unique rules, objectives, and strategic considerations. Each level typically includes five or more game variations."}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {DEFAULT_VARIETY_BENEFITS.map(item => <div key={item} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground/75 leading-relaxed pt-0.5">{item}</span>
                  </div>)}
              </div>
              <p className="text-muted-foreground text-center mb-6">{cms['content']?.text_34_by_learning_through_a_variety || "By learning through a variety of games, players remain engaged, challenged, and continuously growing throughout their Mahjong journey."}</p>
              <div className="text-center">
                <RedCTA label="More Games. More Strategies. More Opportunities for Success." onClick={() => navigate("/book-session")} />
              </div>
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 06: COMMUNITY ── */}
        <section id="community" className="py-20 px-6 scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_35_06_join_the_mahjong_success_co || "06 \u2014 Join the Mahjong Success Community"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_36_learning_is_better_together || "Learning is Better Together"}</h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-3xl leading-relaxed">{cms['content']?.text_37_when_you_join_mahjong_success || "When you join Mahjong Success, you become part of a welcoming community of like-minded players who share a passion for learning, playing, networking, and growing together. Whether you're a beginner or an experienced player, you'll always find a friendly table waiting for you."}</p>

              {/* Three pillars */}
              <div className="grid sm:grid-cols-3 gap-5 mb-10">
                {[{
                icon: <Users className="w-5 h-5 text-[#D4AF6A]" />,
                title: "Weekly Socials",
                body: "Regular social games and practice sessions where you can apply what you've learned in a relaxed, friendly environment."
              }, {
                icon: <BookOpen className="w-5 h-5 text-[#D4AF6A]" />,
                title: "Ongoing Learning",
                body: "Continue growing through shared games, new challenges, and learning from fellow players at every session."
              }, {
                icon: <Trophy className="w-5 h-5 text-[#D4AF6A]" />,
                title: "Grow Together",
                body: "Build friendships, expand your network, and celebrate every milestone alongside a supportive community."
              }].map(({
                icon,
                title,
                body
              }) => <div key={title} className="bg-white border border-border/60 rounded-2xl p-6 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF6A]/10 flex items-center justify-center mb-4">
                      {icon}
                    </div>
                    <h3 className="font-semibold text-sm text-foreground mb-2">{title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
                  </div>)}
              </div>

              {/* Benefits */}
              <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-4">{cms['content']?.text_38_community_benefits || "Community Benefits"}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-10">
                {DEFAULT_COMMUNITY_BENEFITS.map(item => <div key={item} className="flex items-start gap-2.5 bg-[#F8F5EF] border border-border/40 rounded-xl px-4 py-3">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/75 leading-snug">{item}</span>
                  </div>)}
              </div>

              <RedCTA label="Learn Together. Play Together. Succeed Together." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 07: EVENTS & TOURNAMENTS ── */}
        <section id="events" className="py-20 px-6 on-dark scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_39_07_access_exclusive_mahjong_ev || "07 \u2014 Access Exclusive Mahjong Events, Socials & Tournaments"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_40_continue_the_journey_beyond_th || "Continue the Journey Beyond the Classroom"}</h2>
              <p className="text-muted-foreground text-lg mb-4 max-w-3xl leading-relaxed">{cms['content']?.text_41_continue_your_mahjong_journey || "Continue your Mahjong journey beyond the classroom through our Mahjong Mania events, socials, tournaments, matches, meetups, offsites, and community gatherings. These experiences provide opportunities to practise your skills, meet new players, gain real-game experience, and enjoy Mahjong in a fun, engaging, and supportive environment."}</p>
              <p className="text-muted-foreground mb-10 max-w-3xl leading-relaxed">{cms['content']?.text_42_whether_you_prefer_casual_soci || "Whether you prefer casual social games, friendly matches, organised tournaments, or special Mahjong events, there is always an opportunity to learn, play, and connect with fellow enthusiasts."}</p>
              <p className="text-sm font-extrabold uppercase tracking-widest text-[#D4AF6A] mb-4">{cms['content']?.text_43_what_you_ll_have_access_to || "What You'll Have Access To"}</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {DEFAULT_EVENTS_ACCESS.map(item => <div key={item} className="bg-white border border-border/60 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                    <Trophy className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                    <span className="text-sm text-foreground/75">{item}</span>
                  </div>)}
              </div>
              <p className="text-muted-foreground text-center mb-6">{cms['content']?.text_44_from_your_first_social_game_to || "From your first social game to your first tournament victory, Mahjong Success provides opportunities to continue learning, building confidence, and enjoying the game."}</p>
              <div className="text-center">
                <RedCTA label="Play. Connect. Succeed." onClick={() => navigate("/mahjong-mania")} />
              </div>
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 08: SKILLS FOR LIFE ── */}
        <section id="mind" className="py-20 px-6 scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{cms['content']?.text_45_08_develop_skills_for_life_bui || "08 \u2014 Develop Skills for Life, Build a Stronger Mind for Success"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 max-w-2xl leading-tight">{cms['content']?.text_46_build_a_stronger_mind_for_succ || "Build a Stronger Mind for Success"}</h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-3xl leading-relaxed">{cms['content']?.text_47_mahjong_is_much_more_than_a_ga || "Mahjong is much more than a game. It is a powerful exercise in strategic thinking, memory, concentration, observation, planning, and decision-making. Through every lesson and every game, players develop the ability to think ahead, recognise patterns, assess risks, solve problems, and adapt to changing situations. These skills not only improve Mahjong performance but also contribute to personal growth, lifelong learning, and success beyond the table."}</p>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {DEFAULT_SKILLS_BENEFITS.map(item => <div key={item} className="bg-white border border-border/60 rounded-xl p-4 flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-[14px] h-[14px] text-primary" />
                    </div>
                    <span className="text-sm text-foreground/75 leading-relaxed pt-0.5">{item}</span>
                  </div>)}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">{cms['content']?.text_48_at_mahjong_success_we_believe || "At Mahjong Success, we believe that every game is an opportunity to sharpen your mind, challenge yourself, and continue growing."}</p>
              <RedCTA label="A Stronger Mind. Better Decisions. Greater Success." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        <Divider />

        {/* ── 09: BEYOND THE GAME ── */}
        <section id="beyond" className="py-20 px-6 on-dark scroll-mt-16">
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="space-y-4 text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center mb-8">
                <p>{cms['content']?.text_49_at_mahjong_success_we_believe || "At Mahjong Success, we believe that learning Mahjong is not only about becoming a better player \u2014 it is also about keeping your mind active, building meaningful relationships, and investing in your personal growth."}</p>
                <p>{cms['content']?.text_50_whether_you_re_learning_for_re || "Whether you're learning for recreation, mental stimulation, social connection, or lifelong learning, Mahjong offers benefits that extend far beyond the game itself."}</p>
              </div>
              <RedCTA label="Invest in Your Mind. Invest in Your Success." onClick={() => navigate("/book-session")} />
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 px-6 relative overflow-hidden" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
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
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-8">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">{cms['content']?.text_51_start_your_journey_to_mahjong || "Start Your Journey to Mahjong Success"}</h2>
            <p className="text-[#071F1B]/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{cms['content']?.text_52_contact_us_today_and_discover || "Contact us today and discover how you can Master Mahjong One Tile at a Time."}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold flex items-center gap-2" onClick={() => navigate("/book-session")}>{cms['content']?.text_53_book_a_session || "Book a Session"}</Button>
            </div>
          </motion.div>
        </section>
      </main>

      <SiteFooter />
    </div>;
}