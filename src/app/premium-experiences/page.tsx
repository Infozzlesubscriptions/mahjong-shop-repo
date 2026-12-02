export const dynamic = "force-dynamic";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { MapPin, Clock, Users, CheckCircle2, ArrowRight } from "lucide-react";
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
      duration: 0.5,
      delay: 0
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
      <span className="block h-px w-10 bg-[#D4AF6A]/40" />
    </div>;
}
const DEFAULT_TRAVELLING_TUTOR_IDEAL = ["Private lessons", "Families learning together", "Small groups of friends", "Community groups", "Corporate sessions", "Students who prefer personalised instruction"];
const DEFAULT_CONVENIENCE_IDEAL = ["Private training sessions", "Guided game sessions", "Family sessions", "Community gatherings", "Private play groups", "Groups with schedules that do not fit the regular timetable"];
const DEFAULT_GOLD_DUST = [{
  left: "4%",
  size: 2,
  delay: 0,
  dur: 9.0,
  drift: 18
}, {
  left: "9%",
  size: 1,
  delay: 2.1,
  dur: 11.5,
  drift: -12
}, {
  left: "15%",
  size: 3,
  delay: 0.7,
  dur: 8.5,
  drift: 22
}, {
  left: "21%",
  size: 1,
  delay: 3.4,
  dur: 13.0,
  drift: -8
}, {
  left: "28%",
  size: 2,
  delay: 1.2,
  dur: 10.0,
  drift: 15
}, {
  left: "33%",
  size: 1,
  delay: 4.8,
  dur: 7.8,
  drift: -20
}, {
  left: "39%",
  size: 3,
  delay: 0.3,
  dur: 12.5,
  drift: 10
}, {
  left: "44%",
  size: 2,
  delay: 2.9,
  dur: 9.5,
  drift: -16
}, {
  left: "50%",
  size: 1,
  delay: 1.6,
  dur: 11.0,
  drift: 24
}, {
  left: "56%",
  size: 2,
  delay: 5.2,
  dur: 8.0,
  drift: -10
}, {
  left: "62%",
  size: 3,
  delay: 0.9,
  dur: 10.5,
  drift: 18
}, {
  left: "67%",
  size: 1,
  delay: 3.1,
  dur: 13.5,
  drift: -22
}, {
  left: "73%",
  size: 2,
  delay: 1.8,
  dur: 9.0,
  drift: 14
}, {
  left: "79%",
  size: 1,
  delay: 4.5,
  dur: 7.5,
  drift: -18
}, {
  left: "84%",
  size: 3,
  delay: 0.5,
  dur: 11.5,
  drift: 20
}, {
  left: "89%",
  size: 2,
  delay: 2.6,
  dur: 10.0,
  drift: -12
}, {
  left: "94%",
  size: 1,
  delay: 6.0,
  dur: 8.5,
  drift: 16
}, {
  left: "11%",
  size: 2,
  delay: 7.2,
  dur: 9.5,
  drift: -14
}, {
  left: "47%",
  size: 1,
  delay: 5.8,
  dur: 12.0,
  drift: 8
}, {
  left: "76%",
  size: 2,
  delay: 8.1,
  dur: 11.0,
  drift: -20
}, {
  left: "25%",
  size: 1,
  delay: 6.5,
  dur: 14.0,
  drift: 12
}, {
  left: "58%",
  size: 3,
  delay: 9.0,
  dur: 8.0,
  drift: -16
}];
export default async function PremiumExperiences() {
  const cms = await fetchCmsPageBySlug('premium-experiences');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
    const TRAVELLING_TUTOR_IDEAL = content?.TRAVELLING_TUTOR_IDEAL || DEFAULT_TRAVELLING_TUTOR_IDEAL;
    const CONVENIENCE_IDEAL = content?.CONVENIENCE_IDEAL || DEFAULT_CONVENIENCE_IDEAL;
    const GOLD_DUST = content?.GOLD_DUST || DEFAULT_GOLD_DUST;

  
  
  return <div className="min-h-screen flex flex-col">
      <SiteHeader />
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden premium-hero" style={{
      backgroundImage: "url('/premium-hero-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center 40%",
      minHeight: "600px"
    }}>
        {/* Heavy dark overlay to suppress baked-in image text and create mood */}
        <div className="absolute inset-0" style={{
        background: "rgba(3, 14, 10, 0.55)"
      }} />
        {/* Emerald tint layer */}
        <div className="absolute inset-0 pointer-events-none" style={{
        background: "rgba(7,31,27,0.30)"
      }} />
        {/* Radial gold glow from centre */}
        <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,106,0.13) 0%, transparent 70%)"
      }} />

        {/* ── RISING GOLD DUST ── */}
        <style>{`
          @keyframes dust-rise {
            0%   { transform: translateY(0) translateX(0);   opacity: 0; }
            8%   { opacity: 0.9; }
            50%  { transform: translateY(-50vh) translateX(var(--drift-mid)); opacity: 0.7; }
            90%  { opacity: 0.3; }
            100% { transform: translateY(-110vh) translateX(var(--drift)); opacity: 0; }
          }
          @media (max-width: 767px) {
            .premium-hero {
              background-image: url('/premium-hero-bg-mobile.png') !important;
              background-position: center top !important;
            }
          }
        `}</style>

        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{
        zIndex: 2
      }}>
          {(content?.goldDust || DEFAULT_GOLD_DUST).map(({
          left,
          size,
          delay,
          dur,
          drift
        }, i) => <div key={i} style={{
          position: "absolute",
          bottom: "-4px",
          left,
          width: `${size}px`,
          height: `${size * 1.6}px`,
          borderRadius: "50%",
          background: `radial-gradient(circle, #FFF3C0 0%, #D4AF6A 55%, rgba(212,175,106,0) 100%)`,
          ["--drift" as string]: `${drift}px`,
          ["--drift-mid" as string]: `${drift * 0.45}px`,
          animation: `dust-rise ${dur}s ease-in ${delay}s infinite`,
          filter: `blur(${size < 2 ? 0.4 : 0.8}px)`,
          boxShadow: `0 0 ${size + 2}px ${size}px rgba(212,175,106,0.45)`
        }} />)}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28 md:py-36">
          <MotionDiv initial="hidden" animate="show" variants={fade} className="max-w-2xl mx-auto">

            {/* Gold eyebrow rule */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="block h-px w-14 bg-[#D4AF6A]/60" />
              <span className="text-[#D4AF6A] text-[9px] leading-none">◆</span>
              <span className="block h-px w-14 bg-[#D4AF6A]/60" />
            </div>
            <p className="text-[#D4AF6A] text-[11px] font-semibold uppercase tracking-[0.32em] mb-4">{content?.text_0_exclusive_to_mahjong_success || "Exclusive to Mahjong Success"}</p>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#E6CFA0] mb-4 leading-tight" style={{
            textShadow: "0 2px 30px rgba(0,0,0,0.6)"
          }}>{content?.text_1_premium_mahjong || "Premium Mahjong"}<br />{content?.text_2_experiences || "Experiences"}</h1>

            {/* Bottom divider under heading */}
            <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-5">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>

            <p className="text-[#D4AF6A] text-lg md:text-xl font-serif italic mb-4">{content?.text_3_your_venue_your_schedule_your || "Your Venue. Your Schedule. Your Mahjong Success."}</p>
            <p className="text-white/70 text-[15px] leading-relaxed max-w-lg mx-auto mb-10">{content?.text_4_we_understand_that_not_everyon || "We understand that not everyone can learn or play according to a fixed schedule or location. That's why we offer flexible premium options that bring Mahjong directly to you."}</p>

            {/* CTA */}
            <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold shadow-xl inline-flex items-center justify-center gap-2" href={"/book-session"}>{content?.text_5_book_a_premium_experience || "Book a Premium Experience"}</Button>
          </MotionDiv>
        </div>
      </section>
      {/* ── INTRO ────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-4xl">

          {/* Text intro */}
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true
        }} variants={fade} className="text-center mb-14">
            <p className="text-[#071F1B]/70 text-lg leading-relaxed max-w-2xl mx-auto mb-5">{content?.text_6_whether_you_prefer_a_tutor_at || "Whether you prefer a tutor at your home or community venue, or would like to arrange a private training or guided play session at a time that suits your group, our Premium Mahjong Experiences are designed around your convenience."}</p>
            <p className="text-[#071F1B]/50 text-base max-w-xl mx-auto leading-relaxed">{content?.text_7_ideal_for_families_friends_com || "Ideal for families, friends, community groups, corporate teams, and private gatherings \u2014 these customised experiences provide the flexibility to learn, practise, and enjoy Mahjong in a setting that works best for you."}</p>
          </MotionDiv>

          {/* Minimum group callout */}
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true
        }} variants={fade} className="flex items-center gap-5 rounded-2xl px-8 py-6 mx-auto max-w-lg mb-14" style={{
          background: "rgba(212,175,106,0.10)",
          border: "1.5px solid rgba(212,175,106,0.35)"
        }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{
            background: "rgba(212,175,106,0.15)",
            border: "1px solid rgba(212,175,106,0.4)"
          }}>
              <Users className="w-5 h-5 text-[#D4AF6A]" strokeWidth={1.7} />
            </div>
            <div>
              <p className="font-serif font-bold text-[#071F1B] text-base mb-0.5">{content?.text_8_minimum_group_size_4_players || "Minimum Group Size: 4 Players"}</p>
              <p className="text-[#071F1B]/55 text-sm leading-relaxed">{content?.text_9_required_for_all_premium_mahjo || "Required for all Premium Mahjong Experience options."}</p>
            </div>
          </MotionDiv>

          {/* Option cards */}
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true
        }} variants={fade} className="grid sm:grid-cols-2 gap-5">
            {[{
            icon: MapPin,
            option: content.text_10_option_01 || "Option 01",
            label: content.text_11_travelling_tutor || "Travelling Tutor",
            desc: "A licensed Mahjong Success tutor comes to your preferred location — home, venue, or community space."
          }, {
            icon: Clock,
            option: content.text_27_option_02 || "Option 02",
            label: content.text_28_play_at_your_convenience || "Play at Your Convenience",
            desc: "Book a private session outside regular schedules — your group, your time, your table."
          }].map(({
            icon: Icon,
            option,
            label,
            desc
          }) => <div key={label} className="bg-white rounded-2xl p-6 flex flex-col gap-4 shadow-sm" style={{
            border: "1px solid rgba(7,31,27,0.10)"
          }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{
                background: "rgba(212,175,106,0.12)",
                border: "1px solid rgba(212,175,106,0.35)"
              }}>
                    <Icon className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.7} />
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF6A]">{option}</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-[#071F1B] text-lg mb-1.5">{label}</p>
                  <p className="text-[#071F1B]/55 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>)}
          </MotionDiv>

        </div>
      </section>
      {/* ── TRAVELLING TUTOR ─────────────────────────────────── */}
      <section id="travelling-tutor" className="py-20 px-6 on-dark" style={{
      background: "linear-gradient(135deg, #071F1B 0%, #0E3128 60%, #071F1B 100%)"
    }}>
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: content */}
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true
          }} variants={fade}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{
              background: "rgba(212,175,106,0.12)",
              border: "1.5px solid rgba(212,175,106,0.4)"
            }}>
                <MapPin className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.7} />
              </div>
              <SectionLabel>{content?.text_10_option_01 || "Option 01"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-4 leading-tight">{content?.text_11_travelling_tutor || "Travelling Tutor"}</h2>
              <p className="text-[#E6CFA0]/55 text-sm font-semibold uppercase tracking-widest mb-4">{content?.text_12_we_bring_mahjong_to_you || "We Bring Mahjong to You"}</p>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-6">{content?.text_13_prefer_to_learn_in_the_comfort || "Prefer to learn in the comfort of your home or community? A trained and licensed Mahjong Success tutor comes to your preferred location, allowing you to learn at a place that is most convenient for you."}</p>
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center justify-center gap-2" href={"/book-session"}>{content?.text_14_book_now || "Book Now"}</Button>
            </MotionDiv>

            {/* Right: ideal for + pricing */}
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true
          }} variants={fade} custom={1} className="space-y-5">
              {/* Ideal for */}
              <div className="rounded-2xl p-6" style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(212,175,106,0.15)"
            }}>
                <p className="text-[#D4AF6A] text-xs font-bold uppercase tracking-widest mb-4">{content?.text_15_ideal_for || "Ideal For"}</p>
                <ul className="space-y-2.5">
                  {DEFAULT_TRAVELLING_TUTOR_IDEAL.map(item => <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" strokeWidth={1.7} />
                      <span className="text-[#E6CFA0]/75 text-[14px]">{item}</span>
                    </li>)}
                </ul>
              </div>

              {/* Pricing */}
              <div className="rounded-2xl p-6" style={{
              background: "rgba(212,175,106,0.10)",
              border: "1.5px solid rgba(212,175,106,0.30)"
            }}>
                <p className="text-[#D4AF6A] text-xs font-bold uppercase tracking-widest mb-3">{content?.text_16_additional_investment || "Additional Investment"}</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-serif text-3xl font-bold text-[#E6CFA0]">{content?.text_17_aed_100 || "AED 100"}</span>
                  <span className="text-[#E6CFA0]/55 text-sm">{content?.text_18_per_person || "per person"}</span>
                </div>
                <p className="text-[#E6CFA0]/60 text-[13px] leading-relaxed">{content?.text_19_added_to_the_standard_programm || "Added to the standard programme fee. Covers tutor travel time, transportation, and the convenience of on-site instruction."}</p>
                <Divider />
                <p className="text-[#E6CFA0]/50 text-xs text-center">{content?.text_20_minimum_4_players_required || "Minimum 4 players required"}</p>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>
      {/* ── PLAY AT YOUR CONVENIENCE ─────────────────────────── */}
      <section id="play-at-your-convenience" className="py-20 px-6" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: ideal for + pricing */}
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true
          }} variants={fade} className="space-y-5 order-2 md:order-1">
              {/* Ideal for */}
              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <p className="text-[#D4AF6A] text-xs font-bold uppercase tracking-widest mb-4">{content?.text_21_ideal_for || "Ideal For"}</p>
                <ul className="space-y-2.5">
                  {DEFAULT_CONVENIENCE_IDEAL.map(item => <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" strokeWidth={1.7} />
                      <span className="text-[#071F1B]/65 text-[14px]">{item}</span>
                    </li>)}
                </ul>
              </div>

              {/* Pricing */}
              <div className="rounded-2xl p-6" style={{
              background: "rgba(212,175,106,0.10)",
              border: "1.5px solid rgba(212,175,106,0.35)"
            }}>
                <p className="text-[#D4AF6A] text-xs font-bold uppercase tracking-widest mb-3">{content?.text_22_additional_investment || "Additional Investment"}</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-serif text-3xl font-bold text-[#071F1B]">{content?.text_23_aed_100 || "AED 100"}</span>
                  <span className="text-[#071F1B]/50 text-sm">{content?.text_24_per_person || "per person"}</span>
                </div>
                <p className="text-[#071F1B]/55 text-[13px] leading-relaxed">{content?.text_25_added_to_the_standard_programm || "Added to the standard programme or guided play fee. Provides greater flexibility, personalised attention, and the convenience of learning or playing at a time that works best for you and your group."}</p>
                <Divider />
                <p className="text-[#071F1B]/40 text-xs text-center">{content?.text_26_minimum_4_players_required || "Minimum 4 players required"}</p>
              </div>
            </MotionDiv>

            {/* Right: content */}
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true
          }} variants={fade} custom={1} className="order-1 md:order-2">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{
              background: "rgba(212,175,106,0.12)",
              border: "1.5px solid rgba(212,175,106,0.4)"
            }}>
                <Clock className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.7} />
              </div>
              <SectionLabel>{content?.text_27_option_02 || "Option 02"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-4 leading-tight">{content?.text_28_play_at_your_convenience || "Play at Your Convenience"}</h2>
              <p className="text-[#071F1B]/45 text-sm font-semibold uppercase tracking-widest mb-4">{content?.text_29_your_group_your_time_your_tabl || "Your Group. Your Time. Your Table."}</p>
              <p className="text-[#071F1B]/65 text-base leading-relaxed mb-6">{content?.text_30_would_you_like_a_private_sessi || "Would you like a private session outside the regular Mahjong Success training and play schedule? Whether it's a private training session, guided game, family session, community gathering, or private play group, we can arrange a dedicated tutor and customised schedule to suit your needs."}</p>
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center justify-center gap-2" href={"/book-session"}>{content?.text_31_book_now || "Book Now"}</Button>
            </MotionDiv>
          </div>
        </div>
      </section>
      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 px-6 on-dark text-center" style={{
      background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)"
    }}>
        <div className="container mx-auto max-w-2xl">
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true
        }} variants={fade}>
            <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">{content?.text_32_get_started || "Get Started"}</p>
            <h2 className="font-serif md:text-4xl font-bold text-[#E6CFA0] mb-4 text-[28px]">{content?.text_33_ready_to_bring_the_mahjong_suc || "Ready to bring the Mahjong Success experience to your preferred venue or time?"}</h2>
            <p className="text-[#E6CFA0]/60 text-base leading-relaxed mb-8">{content?.text_34_reach_out_and_we_ll_design_a_p || "Reach out and we'll design a programme that works perfectly for your group."}</p>
            <div className="flex justify-center">
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-5 md:h-14 md:py-0 text-base font-semibold whitespace-normal md:whitespace-nowrap leading-snug" href={"/contact"}>{content?.text_35_learn_anywhere_play_anywhere || "Learn Anywhere. Play Anywhere."}<br className="md:hidden" />{content?.text_36_succeed_anywhere || "Succeed Anywhere."}</Button>
            </div>
          </MotionDiv>
        </div>
      </section>
      <SiteFooter />
    </div>;
}