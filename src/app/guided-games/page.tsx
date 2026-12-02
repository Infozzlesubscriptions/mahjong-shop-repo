export const dynamic = "force-dynamic";
import React from "react";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { CheckCircle2, ArrowRight, Clock, Target, Zap, BookOpen, ChevronRight } from "lucide-react";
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
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest uppercase">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>;
}
export default async function GuidedGames() {
  const cms = await fetchCmsPageBySlug('guided-games');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
  
  
  
const WHAT_YOULL_LEARN = ["Game rules and mechanics", "Winning strategies and techniques", "Hand-building approaches", "Tile selection and discard strategy", "Risk assessment and decision-making", "Reading the table and anticipating opponents", "Scoring opportunities", "Common mistakes and how to avoid them", "Variant-specific rules and gameplay", "Strategic thinking and game awareness"];
const TWO_GAME_INCLUDES = ["Guided play through 2 Mahjong games", "Reinforcement of concepts learned during training", "Practical application of rules and strategies", "Real-time coaching and support", "Strategy discussions and gameplay insights", "Question-and-answer opportunities", "Personalised feedback and game analysis", "Opportunities to practise games taught at the current level", "Introduction to new games"];
const TWO_GAME_WHY = ["Strengthen their understanding of the current level", "Practise games introduced during training", "Build confidence at the table", "Improve strategic thinking and decision-making", "Gain practical gameplay experience", "Become more comfortable with rules and game flow", "Learn through expert guidance and feedback"];
const FOUR_GAME_INCLUDES = ["Guided play through 4 Mahjong games", "Advanced application of concepts learned at the current level", "Exposure to additional game variations and formats", "Strategy coaching throughout the session", "Real-time guidance and feedback", "Practical decision-making and gameplay analysis", "Increased opportunities to build speed and confidence", "Greater exposure to different game situations and challenges"];
const FOUR_GAME_WHY = ["Consolidate learning from their current level", "Gain a deeper understanding of concepts and strategies", "Build gameplay speed and efficiency", "Strengthen strategic thinking and decision-making", "Develop consistency and game awareness", "Practise games introduced during training", "Experience a wider variety of gameplay situations", "Build confidence before progressing to the next level", "Become more adaptable and versatile players"];
const SESSIONS = [{
  id: "2game",
  label: "2-Game Session",
  accent: "from-[#071F1B] to-[#0E3128]",
  tagColor: "text-[#D4AF6A]",
  titleColor: "text-[#E6CFA0]",
  duration: "Approximately 1 Hour",
  tagline: "Learn It. Play It. Understand It.",
  icon: Clock,
  iconBg: "bg-[#D4AF6A]/20",
  iconColor: "text-[#D4AF6A]",
  intro: "Designed for players who have recently completed a Mahjong Success training level and want to strengthen their understanding through practical gameplay.",
  body: "Each Mahjong Success level introduces new games, new concepts, strategies, techniques, and formats. This session provides an opportunity to apply these lessons in a real-game environment while receiving guidance and support from an experienced Mahjong trainer. Rather than simply learning the theory, players get to play the games taught at their level, ask questions, explore strategies, and gain a deeper understanding of how the game works in practice.",
  includes: TWO_GAME_INCLUDES,
  helps: TWO_GAME_WHY,
  btnLabel: "Book a 2-Game Session",
  btnTestId: "button-book-2game"
}, {
  id: "4game",
  label: "4-Game Session",
  accent: "from-[#891A1A] to-[#6E1515]",
  tagColor: "text-white/70",
  titleColor: "text-white",
  duration: "Extended Session",
  tagline: "Practice → Play → Strategy → Speed → Succeed",
  icon: Zap,
  iconBg: "bg-white/20",
  iconColor: "text-white",
  intro: "Designed for players who are already familiar with Mahjong concepts, rules, and gameplay and are looking to deepen their understanding through extended guided play.",
  body: "Led by an experienced Mahjong trainer, the session provides opportunities to play multiple games while receiving real-time coaching, strategic guidance, and personalised feedback. Players are exposed to a wider range of game situations, decision-making opportunities, and Mahjong formats, helping them strengthen their overall gameplay and strategic thinking. The focus is on developing confidence, consistency, speed, and proficiency through practical experience.",
  includes: FOUR_GAME_INCLUDES,
  helps: FOUR_GAME_WHY,
  btnLabel: "Book a 4-Game Session",
  btnTestId: "button-book-4game"
}] as const;
const SESSION_HIGHLIGHTS: Record<string, {
  includes: string[];
  helps: string[];
}> = {
  "2game": {
    includes: ["Guided play through 2 Mahjong games", "Real-time coaching and support", "Strategy discussions and gameplay insights", "Personalised feedback and game analysis"],
    helps: ["Strengthen understanding of the current level", "Build confidence and improve decision-making", "Become more comfortable with rules and game flow"]
  },
  "4game": {
    includes: ["Guided play through 4 Mahjong games", "Advanced strategy coaching throughout", "Real-time guidance and gameplay analysis", "Increased exposure to game situations and formats"],
    helps: ["Build gameplay speed, consistency, and efficiency", "Deepen strategic thinking and game awareness", "Prepare confidently for the next training level"]
  }
};
function SessionOptions() {
  return <section className="py-16 px-6" style={{
    backgroundColor: "#F8F5EF"
  }}>
      <div className="container mx-auto max-w-5xl">
        <MotionDiv initial="hidden" whileInView="show" viewport={{
        once: true,
        margin: "-80px"
      }} variants={fade} className="text-center mb-10">
          <div className="flex items-center gap-2 mb-3 justify-center">
            <span className="text-xs font-bold text-[#D4AF6A] tracking-widest uppercase">{content?.text_0_session_options || "Session Options"}</span>
            <span className="block h-px w-10 bg-[#D4AF6A]/40" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{content?.text_1_choose_your_guided_session || "Choose Your Guided Session"}</h2>
          <p className="text-muted-foreground text-base mt-3 max-w-xl mx-auto">{content?.text_2_two_formats_designed_for_diffe || "Two formats designed for different stages of your journey \u2014 pick the one that fits where you are now."}</p>
        </MotionDiv>

        <div className="grid md:grid-cols-2 gap-6">
          {(content?.sessions || SESSIONS).map((session, i) => {
          const Icon = session.icon;
          const highlights = SESSION_HIGHLIGHTS[session.id];
          return <MotionDiv key={session.id} initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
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
                delay: i * 0.1
              }
            }
          }} className="bg-white rounded-3xl border border-[#D4AF6A]/30 shadow-sm overflow-hidden flex flex-col">
                {/* Header */}
                <div className={`bg-gradient-to-br ${session.accent} px-6 py-5`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-2xl ${session.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-5 h-5 ${session.iconColor}`} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className={`${session.tagColor} text-[10px] font-semibold uppercase tracking-widest`}>{content?.text_3_guided_session || "Guided Session"}</p>
                      <h3 className={`font-serif text-lg font-bold ${session.titleColor}`}>{session.label}</h3>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 ${session.tagColor} text-xs font-medium mb-2`}>
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{session.duration}</span>
                  </div>
                  <p className={`font-serif italic ${session.titleColor} text-xs opacity-80`}>{session.tagline}</p>
                </div>

                {/* Body */}
                <div className="px-6 py-5 flex flex-col flex-1 gap-5">
                  <p className="text-muted-foreground text-sm leading-relaxed">{session.intro}</p>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 mb-2">{content?.text_4_what_s_included || "What's included"}</p>
                      <ul className="space-y-1.5">
                        {highlights.includes.map(item => <li key={item} className="flex items-start gap-2 text-sm text-foreground/70">
                            <ChevronRight className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0 mt-0.5" />
                            {item}
                          </li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 mb-2">{content?.text_5_this_session_helps_you || "This session helps you"}</p>
                      <ul className="space-y-1.5">
                        {highlights.helps.map(item => <li key={item} className="flex items-start gap-2 text-sm text-foreground/70">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#891A1A] shrink-0 mt-0.5" />
                            {item}
                          </li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-auto pt-2">
                    <Button className="bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl w-full h-11 font-semibold text-sm" href={"/book-session"} data-testid={session.btnTestId}>
                      {session.btnLabel}
                    </Button>
                  </div>
                </div>
              </MotionDiv>;
        })}
        </div>
      </div>
    </section>;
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
            <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.25em] mb-4">{content?.text_6_guided_games || "Guided Games"}</p>
            <h1 className="font-serif md:text-6xl font-bold mb-6 text-[40px]">{content?.text_7_practice_builds_confidence || "Practice Builds Confidence."}<br className="hidden sm:block" />{content?.text_8_confidence_builds_success || "Confidence Builds Success."}</h1>
            <p className="md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-[18px]">{content?.text_9_at_mahjong_success_understandi || "At Mahjong Success, understanding the rules is only the beginning. True learning happens when knowledge is applied through practice, experience, and guided play."}</p>
            <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2" href={"/book-session"} data-testid="button-hero-book">{content?.text_10_join_the_circle || "Join the circle"}</Button>
          </div>
        </section>

        {/* ── TEACHING IMAGE ── */}
        <section className="px-6 py-10" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-60px"
          }} variants={fade} className="rounded-3xl overflow-hidden aspect-[16/7] w-full border border-[#D4AF6A]/20 shadow-xl">
              <img src="/guided-games-teaching.png" alt="Mahjong instructor teaching students at the table" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </MotionDiv>
          </div>
        </section>

        {/* ── ABOUT GUIDED GAMES ── */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-4xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="text-center mb-12">
              <SectionLabel>{content?.text_11_what_are_guided_games || "What are Guided Games?"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">{content?.text_12_bridging_learning_and_doing || "Bridging Learning and Doing"}</h2>
            </MotionDiv>
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="space-y-5 text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
              <p>{content?.text_13_our_guided_games_sessions_are || "Our Guided Games sessions are designed to bridge the gap between learning and doing. By combining real-game experience with expert coaching, players have the opportunity to strengthen their understanding, refine their strategies, and build confidence at the Mahjong table."}</p>
              <p>{content?.text_14_unlike_traditional_lessons_tha || "Unlike traditional lessons that focus primarily on instruction, Guided Games place you directly into gameplay situations where an experienced Mahjong trainer provides real-time guidance, coaching, feedback, and strategic insights. Players learn not only what to do, but"}<em>{content?.text_15_why || "why"}</em>{content?.text_16_they_should_do_it || "they should do it."}</p>
              <p>{content?.text_17_whether_you_have_just_complete || "Whether you have just completed a training level, want to reinforce your learning, improve your decision-making, increase your gameplay speed, or prepare for the next stage of your Mahjong journey, Guided Games provide the perfect environment to develop your skills through practical experience."}</p>
            </MotionDiv>
            <div className="mt-10 flex justify-center">
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_18_join_the_circle || "Join the circle"}</Button>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── WHAT YOU'LL LEARN ── */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{content?.text_19_what_you_ll_learn || "What You'll Learn"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">{content?.text_20_skills_developed_through_guide || "Skills Developed Through Guided Play"}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {WHAT_YOULL_LEARN.map(item => <div key={item} className="bg-[#0E3128] border border-[#D4AF6A]/25 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#D4AF6A]/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-[18px] h-[18px] text-[#D4AF6A]" />
                    </div>
                    <span className="text-sm text-[#E6CFA0]/85 leading-relaxed pt-1">{item}</span>
                  </div>)}
              </div>
            </MotionDiv>

            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="mt-16 text-center max-w-2xl mx-auto">
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">{content?.text_21_because_at_mahjong_success_we || "Because at Mahjong Success, we know that:"}</p>
              <p className="font-serif text-xl font-bold text-[#E6CFA0] mb-2">{content?.text_22_knowledge_becomes_skill_throug || "Knowledge Becomes Skill Through Practice."}</p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">{content?.text_23_and_with_practice_comes_confid || "And with practice comes confidence. With confidence comes success."}</p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_24_join_the_circle || "Join the circle"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        <Divider />

        {/* ── SESSION OPTIONS ── */}
        <SessionOptions />

        <Divider />

        {/* ── LEARNING PATH ── */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-4xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade} className="text-center mb-12">
              <SectionLabel>{content?.text_25_our_recommended_learning_path || "Our Recommended Learning Path"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">{content?.text_26_a_progressive_journey_to_maste || "A Progressive Journey to Mastery"}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">{content?.text_27_mahjong_success_is_designed_as || "Mahjong Success is designed as a progressive learning journey. This pathway allows players to learn new concepts, practise them with support, build confidence through repetition, develop speed and consistency, and ultimately become fully prepared for the next stage of their journey."}</p>
            </MotionDiv>

            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              {/* Path steps */}
              <div className="flex flex-col sm:flex-row items-start justify-center flex-wrap gap-y-6">
                {[{
                icon: BookOpen,
                label: "Training Level",
                sub: "Learn new concepts"
              }, {
                icon: Clock,
                label: "2-Game Session",
                sub: "Apply and reinforce"
              }, {
                icon: Zap,
                label: "4-Game Session",
                sub: "Build speed & confidence"
              }, {
                icon: Target,
                label: "Next Training Level",
                sub: "Progress with confidence"
              }].map(({
                icon: Icon,
                label,
                sub
              }, i, arr) => <React.Fragment key={label}>
                    <div className="flex flex-col items-center text-center w-36">
                      <div className="w-14 h-14 rounded-2xl bg-[#D4AF6A]/20 border border-[#D4AF6A]/30 flex items-center justify-center mb-3">
                        <Icon className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.75} />
                      </div>
                      <p className="font-semibold text-[#E6CFA0] text-sm leading-tight mb-1">{label}</p>
                      <p className="text-muted-foreground text-xs leading-tight">{sub}</p>
                    </div>
                    {i < arr.length - 1 && <div className="hidden sm:flex items-center self-start mt-[19px] mx-1">
                        <ChevronRight className="w-5 h-5 text-[#D4AF6A]/50 shrink-0" />
                      </div>}
                  </React.Fragment>)}
              </div>

              <div className="mt-14 text-center space-y-2">
                <p className="font-serif text-lg font-bold text-[#E6CFA0]">{content?.text_28_learn_through_instruction || "Learn Through Instruction."}</p>
                <p className="font-serif text-lg font-bold text-[#E6CFA0]">{content?.text_29_build_through_practice || "Build Through Practice."}</p>
                <p className="font-serif text-lg font-bold text-[#E6CFA0]">{content?.text_30_succeed_through_experience || "Succeed Through Experience."}</p>
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_31_join_the_circle || "Join the circle"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 px-6 relative overflow-hidden" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none select-none">
            {["萬", "筒", "中", "發"].map((ch, i) => <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{
            top: `${i * 25}%`,
            left: `${i * 27 % 90}%`
          }}>
                {ch}
              </span>)}
          </div>
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true,
          margin: "-80px"
        }} variants={fade} className="relative container mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">{content?.text_32_ready_to_play_smarter || "Ready to Play Smarter?"}</h2>
            <p className="text-foreground/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{content?.text_33_contact_us_today_to_book_a_gui || "Contact us today to book a Guided Games session and discover how expert coaching can help you build confidence, strengthen strategy, and accelerate your journey to Mahjong Success."}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold flex items-center gap-2" href={"/book-session"} data-testid="button-cta-book">{content?.text_34_join_the_circle || "Join the circle"}</Button>
              <Button size="lg" variant="outline" className="border-[#D4AF6A] text-[#071F1B] hover:bg-[#D4AF6A]/10 w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base bg-transparent" href={"/book-session"} data-testid="button-cta-book-now">{content?.text_35_book_now || "Book Now"}</Button>
            </div>
            <p className="font-serif italic text-[#D4AF6A] text-lg mt-10">{content?.text_36_master_mahjong_one_tile_at_a_t || "Master Mahjong One Tile at a Time."}</p>
          </MotionDiv>
        </section>

      </main>
      <SiteFooter />
    </div>;
}