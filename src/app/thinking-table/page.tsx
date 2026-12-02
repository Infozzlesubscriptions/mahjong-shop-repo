export const dynamic = "force-dynamic";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { fetchCmsPageBySlug } from "@/lib/api";
import { Users, MessageCircle, Lightbulb, Target, CheckCircle2, ArrowRight } from "lucide-react";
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
      <span className="text-sm font-extrabold text-[#D4AF6A] tracking-widest">{children}</span>
      <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
    </div>;
}
const DEFAULT_THINKING_BENEFITS = ["Strengthen analytical and critical thinking skills", "Improve strategic decision-making", "Enhance problem-solving abilities", "Encourage teamwork and collaboration", "Build communication and interpersonal skills", "Increase employee engagement and participation", "Support workplace wellbeing and mental agility", "Create memorable team-building experiences", "Foster cross-functional relationships and networking", "Promote a culture of continuous learning"];
const DEFAULT_THINKING_IDEAL = ["HR and People Development teams", "Learning & Development programmes", "Team-building initiatives", "Leadership development workshops", "Employee engagement events", "Corporate retreats and offsites", "Wellness and mental fitness programmes", "Client and stakeholder engagement activities"];
const DEFAULT_THINKING_PROGRAMMES = ["Customised corporate training programmes", "Team-building workshops", "Leadership and management development sessions", "Employee engagement activities", "Corporate offsites and retreats", "Learning & Development initiatives", "Networking and client engagement events", "Bespoke Mahjong-based learning experiences"];
export default async function ThinkingTable() {
  const cms = await fetchCmsPageBySlug('thinking-table');
  const content = cms?.sections?.find((s: any) => s.key.endsWith('_content'))?.content || {};
    const THINKING_BENEFITS = content?.THINKING_BENEFITS || DEFAULT_THINKING_BENEFITS;
    const THINKING_IDEAL = content?.THINKING_IDEAL || DEFAULT_THINKING_IDEAL;
    const THINKING_PROGRAMMES = content?.THINKING_PROGRAMMES || DEFAULT_THINKING_PROGRAMMES;

  
  
  return <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">

        {/* 1 — HERO — emerald */}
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
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 leading-tight">{content?.text_0_the_thinking_table || "The Thinking Table"}</h1>
            <p className="text-base font-semibold text-[#D4AF6A] mb-6 tracking-wide">{content?.text_1_building_stronger_teams_throug || "Building Stronger Teams Through Strategic Play"}</p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">{content?.text_2_empowering_organisations_to_de || "Empowering organisations to develop sharper thinkers, stronger communicators, and more connected teams through the timeless strategy of Mahjong."}</p>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-6xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/mania-formal-group.png" alt="Business professionals in formal suits playing mahjong together" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/mania-formal-woman.png" alt="Woman in formal evening wear and man in suit enjoying mahjong at an elegant table" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img src="/mania-formal-mixed.png" alt="Mixed group in formal business attire laughing around a mahjong table" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 4 — KEY BENEFITS — ivory */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{content?.text_3_key_benefits || "KEY BENEFITS"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-12">{content?.text_4_what_your_organisation_gains || "What Your Organisation Gains"}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {DEFAULT_THINKING_BENEFITS.map(item => <div key={item} className="bg-white border border-[#D9C3A0]/50 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{
                  background: "rgba(212,175,106,0.12)",
                  border: "1px solid rgba(212,175,106,0.3)"
                }}>
                      <CheckCircle2 className="w-[18px] h-[18px] text-[#D4AF6A]" />
                    </div>
                    <span className="text-sm text-[#071F1B]/70 leading-relaxed pt-1">{item}</span>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/contact"}>{content?.text_5_contact_us || "Contact us"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 5 — IDEAL FOR — emerald */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{content?.text_6_ideal_for || "IDEAL FOR"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">{content?.text_7_built_for_modern_workplaces || "Built for Modern Workplaces"}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DEFAULT_THINKING_IDEAL.map(item => <div key={item} className="bg-white border border-border/50 rounded-2xl p-5 shadow-sm">
                    <Target className="w-5 h-5 text-secondary mb-3" />
                    <p className="text-sm font-medium text-[#E6CFA0] leading-relaxed">{item}</p>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/contact"}>{content?.text_8_contact_us || "Contact us"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 6 — A DIFFERENT APPROACH — ivory */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-5xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-10">
                <div>
                  <SectionLabel>{content?.text_9_a_different_approach_to_learni || "A DIFFERENT APPROACH TO LEARNING"}</SectionLabel>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-5">{content?.text_10_experiential_not_classroom_bas || "Experiential, Not Classroom-Based"}</h2>
                  <p className="text-[#071F1B]/60 text-lg leading-relaxed mb-4">{content?.text_11_unlike_traditional_classroom_b || "Unlike traditional classroom-based training, our programmes use experiential learning to engage participants through strategic play, real-time decision-making, observation, communication, and collaboration."}</p>
                  <p className="text-[#071F1B]/60 text-lg leading-relaxed">{content?.text_12_the_result_is_a_highly_engagin || "The result is a highly engaging experience that participants remember long after the event is over."}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[{
                  icon: Target,
                  title: "Strategic Play"
                }, {
                  icon: Lightbulb,
                  title: "Real-Time Decisions"
                }, {
                  icon: MessageCircle,
                  title: "Communication"
                }, {
                  icon: Users,
                  title: "Collaboration"
                }].map(({
                  icon: Icon,
                  title
                }) => <div key={title} className="bg-white border border-[#D9C3A0]/50 rounded-2xl p-6 shadow-sm text-center">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{
                    background: "rgba(212,175,106,0.12)",
                    border: "1px solid rgba(212,175,106,0.3)"
                  }}>
                        <Icon className="w-5 h-5 text-[#D4AF6A]" />
                      </div>
                      <h3 className="font-semibold text-sm text-[#071F1B]">{title}</h3>
                    </div>)}
                </div>
              </div>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/contact"}>{content?.text_13_contact_us || "Contact us"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 7 — PROGRAMMES — emerald */}
        <section className="py-20 px-6 on-dark">
          <div className="container mx-auto max-w-4xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{content?.text_14_our_programmes || "OUR PROGRAMMES"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-10">{content?.text_15_let_s_build_a_programme_that_w || "Let's Build a Programme That Works for Your Team"}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {DEFAULT_THINKING_PROGRAMMES.map(item => <div key={item} className="bg-white border border-border/50 rounded-2xl p-5 shadow-sm flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{
                  background: "rgba(212,175,106,0.18)",
                  border: "1px solid rgba(212,175,106,0.4)"
                }}>
                      <CheckCircle2 className="w-[18px] h-[18px] text-[#D4AF6A]" />
                    </div>
                    <span className="text-sm text-[#E6CFA0] leading-relaxed pt-1">{item}</span>
                  </div>)}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/contact"}>{content?.text_16_contact_us || "Contact us"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 3 — WHY CHOOSE US — ivory */}
        <section className="py-20 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-4xl">
            <MotionDiv initial="hidden" whileInView="show" viewport={{
            once: true,
            margin: "-80px"
          }} variants={fade}>
              <SectionLabel>{content?.text_17_why_hr_l_d_professionals_choos || "WHY HR & L&D PROFESSIONALS CHOOSE US"}</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-6">{content?.text_18_a_smarter_way_to_develop_peopl || "A Smarter Way to Develop People"}</h2>
              <p className="text-[#071F1B]/60 text-lg leading-relaxed mb-4">{content?.text_19_in_today_s_workplace_organisat || "In today's workplace, organisations are looking for innovative ways to develop people, strengthen teams, and improve employee engagement. Our strategic Mahjong-based learning experiences provide a unique alternative to traditional training programmes by combining learning, collaboration, and fun in a highly interactive environment."}</p>
              <p className="text-[#071F1B]/60 text-lg leading-relaxed mb-10">{content?.text_20_designed_for_human_resources_l || "Designed for Human Resources, Learning & Development, Employee Engagement, and Corporate Wellness teams, these programmes help participants develop valuable workplace skills while fostering stronger relationships across teams."}</p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" href={"/contact"}>{content?.text_21_contact_us || "Contact us"}</Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* 8 — CTA — emerald */}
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
          <MotionDiv initial="hidden" whileInView="show" viewport={{
          once: true,
          margin: "-80px"
        }} variants={fade} className="relative container mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#F8F5EF] mb-5 leading-tight">{content?.text_22_ready_to_transform_your_team || "Ready to Transform Your Team?"}</h2>
            <p className="text-[#E6CFA0]/75 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{content?.text_23_we_design_customised_experienc || "We design customised experiences tailored to your organisation's goals \u2014 adaptable to different team sizes, learning objectives, and event formats."}</p>
            <Button size="lg" className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2" href={"/contact"} data-testid="button-thinking-contact">{content?.text_24_contact_us || "Contact us"}</Button>
          </MotionDiv>
        </section>

      </main>

      <SiteFooter />
    </div>;
}