export const dynamic = "force-dynamic";
import React from "react";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { Users, Calendar, Star, Heart, MessageCircle, Sparkles, Trophy, Clock, MapPin, Instagram, Facebook, Mail, Phone, CheckCircle2, ArrowRight } from "lucide-react";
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
export default async function Community() {
  const cms = await fetchCmsPageBySlug('community');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
  
  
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
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">{content?.text_0_mahjong_success_circle || "Mahjong Success Circle"}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">{content?.text_1_mahjong_is_a_game_built_for_fo || "Mahjong is a game built for four. Our Circles bring players together beyond the classroom \u2014 for regular games, shared rituals, and lasting friendships."}</p>
          </div>
        </section>

        {/* ── PHOTO GALLERY ── */}
        <section className="py-16 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-6xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/community-social-1.png" alt="Women of diverse backgrounds smiling and playing mahjong together at a cafe" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/community-social-2.png" alt="Mixed group enjoying mahjong in an upscale lounge setting" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/community-social-3.png" alt="Women laughing and celebrating together over a mahjong game" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* ── 1. WHAT IS A CIRCLE ── */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-10">
                <div>
                  <SectionLabel>01</SectionLabel>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">{content?.text_2_what_is_a_circle || "What is a Circle?"}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">{content?.text_3_a_circle_is_a_small_regular_gr || "A Circle is a small, regular group of Mahjong players who meet to play, learn, and connect. Unlike a casual game night, a Circle has continuity \u2014 the same people, the same table, building something together over time."}</p>
                  <p className="text-muted-foreground leading-relaxed mb-4">{content?.text_4_each_circle_is_formed_from_pla || "Each Circle is formed from players at a similar level, so the game stays balanced and the conversation stays meaningful. Whether you join an existing Circle or help form a new one, you're stepping into a ready-made community."}</p>
                  <p className="text-muted-foreground leading-relaxed">{content?.text_5_circles_meet_regularly_fortnig || "Circles meet regularly \u2014 fortnightly or monthly \u2014 in a relaxed, social setting. There's no pressure to perform. The goal is simple: show up, play well, and enjoy the company."}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[{
                  icon: Users,
                  title: "4 Players",
                  desc: "Every Circle is built around a core group of four — the perfect number for a full, balanced table."
                }, {
                  icon: Calendar,
                  title: "Regular Sessions",
                  desc: "Circles meet on a consistent schedule, giving you a rhythm and something to look forward to each week."
                }, {
                  icon: Star,
                  title: "Matched Levels",
                  desc: "Players are grouped by experience so the game stays engaging and the learning stays relevant."
                }, {
                  icon: Heart,
                  title: "Built to Last",
                  desc: "Circles aren't one-off events. They're ongoing — designed to grow into friendships that extend beyond the table."
                }].map(({
                  icon: Icon,
                  title,
                  desc
                }) => <div key={title} className="bg-white border border-border/60 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                        <Icon className="w-4.5 h-4.5 text-primary w-[18px] h-[18px]" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                    </div>)}
                </div>
              </div>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_6_join_the_circle || "Join the circle"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        <Divider />

        {/* ── 2. BENEFITS OF JOINING ── */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>02</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{content?.text_7_benefits_of_joining_a_circle || "Benefits of Joining a Circle"}</h2>
              <p className="text-muted-foreground text-lg mb-12 max-w-2xl leading-relaxed">{content?.text_8_the_classroom_teaches_you_how || "The classroom teaches you how to play. The Circle is where you truly learn \u2014 through repetition, conversation, and the particular magic of a game played with people you know."}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[{
                icon: Trophy,
                title: "Accelerated Progress",
                desc: "Nothing improves your game faster than regular play. Circle members develop intuition, speed, and strategy that classroom sessions alone can't replicate."
              }, {
                icon: MessageCircle,
                title: "Real Table Conversation",
                desc: "You'll start to read players, spot patterns, and discuss decisions after hands. The table becomes a place of genuine strategic exchange."
              }, {
                icon: Users,
                title: "Consistent Company",
                desc: "You know who you're playing with. That consistency creates comfort, trust, and eventually — friendship."
              }, {
                icon: Sparkles,
                title: "A Ritual to Return To",
                desc: "In a busy life, a regular Circle gives you something to anchor to — a dedicated time, a familiar place, and people who are genuinely glad you're there."
              }, {
                icon: Heart,
                title: "Belonging",
                desc: "Mahjong has always been a social act. Joining a Circle means becoming part of something with history, inside jokes, and a shared language."
              }, {
                icon: Star,
                title: "Cultural Connection",
                desc: "Regular play deepens your appreciation of the game's heritage — the etiquette, the rhythms, and the rituals that make Mahjong unlike any other game."
              }].map(({
                icon: Icon,
                title,
                desc
              }) => <div key={title} className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <h3 className="font-semibold text-base mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_9_join_the_circle || "Join the circle"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        <Divider />

        {/* ── 3. PARTICIPATION DETAILS ── */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>03</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{content?.text_10_how_it_works || "How It Works"}</h2>
              <p className="text-muted-foreground text-lg mb-12 max-w-2xl leading-relaxed">{content?.text_11_joining_a_circle_is_simple_we || "Joining a Circle is simple. We match you with players at your level, set a schedule that works for the group, and handle the rest."}</p>
              <div className="grid sm:grid-cols-2 gap-5">
                {[{
                label: "Who Can Join",
                desc: "Circles are open to students who have completed at least Level 1 (Foundation). You need to know the tiles, the rules, and the basics of hand-building — the Circle takes it from there.",
                color: "border-l-secondary",
                icon: CheckCircle2
              }, {
                label: "Session Format",
                desc: "Each session runs for approximately 2 to 3 hours. You'll play multiple rounds, discuss strategy between hands, and close with a brief recap of the key moments.",
                color: "border-l-primary",
                icon: Clock
              }, {
                label: "Meeting Frequency",
                desc: "Most Circles meet fortnightly or monthly, on a day and time agreed by the group. You can join an existing Circle with a matching schedule or help form a new one.",
                color: "border-l-amber-500",
                icon: Calendar
              }, {
                label: "Location",
                desc: "Sessions are hosted at coffee shops in an informal setting — tiles provided, tea on the table, relaxed comfortable environment.",
                color: "border-l-purple-500",
                icon: MapPin
              }, {
                label: "Group Size",
                desc: "A full Circle is four players. We sometimes run sessions with a rotating fifth member to allow flexibility and keep the group active when someone can't make it.",
                color: "border-l-secondary",
                icon: Users
              }, {
                label: "Commitment",
                desc: "There's no lock-in. Circles work best when members attend consistently, but life happens — just let the group know in advance and we'll manage around you.",
                color: "border-l-primary",
                icon: Heart
              }].map(({
                label,
                desc,
                color,
                icon: Icon
              }) => <div key={label} className={`bg-white border border-border/60 border-l-4 ${color} rounded-2xl p-6 shadow-sm`}>
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-base mb-1">{label}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_12_join_the_circle || "Join the circle"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* ── 4. END SECTION ── */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-4xl text-center">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-8">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <blockquote className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">{content?.text_13__the_best_games_are_played_wit || "\"The best games are played with people who keep coming back.\""}</blockquote>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed mb-10">{content?.text_14_a_circle_isn_t_just_about_mahj || "A Circle isn't just about Mahjong \u2014 it's about the rhythm of showing up, the pleasure of familiar company, and the quiet satisfaction of a game played well together. Once you find your table, everything else follows."}</p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/join-circle"}>{content?.text_15_join_the_circle || "Join the circle"}</Button>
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
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">{content?.text_16_ready_to_find_your_circle || "Ready to Find Your Circle?"}</h2>
            <p className="text-foreground/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{content?.text_17_tell_us_a_little_about_your_le || "Tell us a little about your level and availability. We'll match you with the right group and get you to the table."}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold flex items-center gap-2" href={"/join-circle"}>{content?.text_18_join_the_circle || "Join the circle"}</Button>
              <Button size="lg" variant="outline" className="border-[#D4AF6A] text-[#071F1B] hover:bg-[#D4AF6A]/10 w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base bg-transparent" href={"/book-session"}>{content?.text_19_book_a_session_first || "Book a Session First"}</Button>
            </div>
          </MotionDiv>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <SiteFooter />
    </div>;
}