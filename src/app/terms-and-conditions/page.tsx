"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { Plus, X } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
function Accordion({
  title,
  body
}: {
  title: string;
  body: string | React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return <div className="border-b border-[#071F1B]/10 last:border-0">
      <button className="w-full flex items-center justify-between gap-4 py-4 text-left" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="font-semibold text-[#071F1B] text-[15px] leading-snug">{title}</span>
        <span className="shrink-0 w-6 h-6 rounded-full border border-[#071F1B]/25 flex items-center justify-center text-[#071F1B]/50">
          {open ? <X className="w-3 h-3" strokeWidth={2.5} /> : <Plus className="w-3 h-3" strokeWidth={2.5} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div key="body" initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: "auto",
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.22
      }} className="overflow-hidden">
            <div className="text-[#071F1B]/60 text-[14px] leading-relaxed pb-4">
              {typeof body === "string" ? <p>{body}</p> : body}
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}
const BulletList = ({
  items
}: {
  items: string[];
}) => <ul className="space-y-1.5">
    {items.map(i => <li key={i} className="flex items-start gap-2">
        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#D4AF6A] shrink-0" />
        {i}
      </li>)}
  </ul>;
export default function TermsAndConditions() {
  const { data: cms } = useCms('terms-and-conditions');

  const content = cms?.content || {};
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  
const SUMMARY_BULLETS = ["Open to participants aged 10 and above", "Full payment required to confirm booking", "Respectful conduct is expected at all times", "Photography opt-out available on request", "Training materials remain property of Mahjong Success", "Privacy governed by our Privacy Policy"];
const OVERVIEW_GRID = [{
  title: "Services",
  body: "Mahjong Success provides training programmes, guided games, events, community activities, corporate experiences, private coaching, and educational programmes."
}, {
  title: "Payment",
  body: "Bookings are confirmed only after successful payment is received and acknowledged by Mahjong Success."
}, {
  title: "Participant Conduct",
  body: "All participants must treat trainers and fellow participants with respect. Mahjong Success reserves the right to remove participants for disruptive or inappropriate behaviour."
}, {
  title: "Cancellation & Refunds",
  body: "Cancellation and refund rights are governed by the separate Refund & Rescheduling Policy."
}];
const TERMS_ACCORDIONS = [{
  title: "1. Registration & Participation",
  body: "Participation in Mahjong Success programmes is subject to availability and confirmation of registration. Mahjong Success reserves the right to refuse or cancel registrations where necessary for operational, safety, or behavioural reasons."
}, {
  title: "2. Age Requirements",
  body: <BulletList items={["Mahjong Success welcomes participants aged 10 years and above.", "Participants between the ages of 10 and 18 must be accompanied by a participating parent, guardian, or responsible adult. Registrations for this age group are made on a minimum two-person basis.", "Participants aged 18 and above may attend independently."]} />
}, {
  title: "3. Programme Structure",
  body: <div>
        <p className="mb-2">{cms['content']?.text_0_mahjong_success_offers_a_varie || "Mahjong Success offers a variety of programmes, including:"}</p>
        <BulletList items={["Training Levels", "Guided Games", "Mahjong Success Circle", "Mahjong Mania Events", "The Thinking Table Corporate Programmes", "Private Coaching", "Community Activities", "Tournaments and Special Events"]} />
        <p className="mt-3">{cms['content']?.text_1_programme_content_may_be_updat || "Programme content may be updated from time to time to improve learning outcomes and participant experience."}</p>
      </div>
}, {
  title: "4. Bookings & Payments",
  body: <BulletList items={["Full payment is required to confirm a booking.", "Bookings are only considered confirmed upon receipt of payment and confirmation from Mahjong Success.", "Programme fees are subject to change without prior notice."]} />
}, {
  title: "5. Cancellation & Rescheduling",
  body: <BulletList items={["Participants who are unable to attend should provide as much notice as possible.", "Requests for rescheduling will be considered on a case-by-case basis and subject to availability.", "Mahjong Success reserves the right to reschedule, postpone, or cancel any programme due to insufficient participation, trainer availability, venue issues, or circumstances beyond our control.", "Where Mahjong Success cancels a programme, participants may be offered an alternative session or credit at our discretion."]} />
}, {
  title: "6. Participant Conduct",
  body: <div>
        <p className="mb-2">{cms['content']?.text_2_all_participants_are_expected || "All participants are expected to conduct themselves respectfully and professionally. Participants must:"}</p>
        <BulletList items={["Treat trainers and fellow participants with respect.", "Follow Mahjong etiquette and table manners.", "Create a positive and inclusive learning environment.", "Avoid disruptive, offensive, or inappropriate behaviour."]} />
        <p className="mt-3">{cms['content']?.text_3_mahjong_success_reserves_the_r || "Mahjong Success reserves the right to remove participants whose behaviour negatively affects the learning experience of others."}</p>
      </div>
}, {
  title: "7. Learning Outcomes",
  body: "Mahjong Success provides training, guidance, coaching, and learning opportunities. Individual learning outcomes, skill levels, and playing ability may vary depending on participation, effort, practise, and experience. Mahjong Success does not guarantee specific playing results, tournament outcomes, or levels of proficiency."
}, {
  title: "8. Photography & Media",
  body: "From time to time, photographs, videos, testimonials, and event recordings may be taken during programmes and events. These materials may be used for educational, marketing, promotional, or community purposes. Participants who do not wish to appear in photographs or videos should notify Mahjong Success prior to the commencement of the programme."
}, {
  title: "9. Intellectual Property",
  body: "All Mahjong Success training materials, presentations, handouts, programme content, methodologies, branding, logos, graphics, and educational resources remain the intellectual property of Mahjong Success. Materials may not be copied, reproduced, distributed, recorded, shared, or used commercially without prior written permission."
}, {
  title: "10. Health & Wellbeing",
  body: "Participants are responsible for their own health and wellbeing while attending Mahjong Success activities. Mahjong Success is not liable for personal injury, loss, damage, theft, or other incidents occurring during participation except where required by law."
}, {
  title: "11. Community Participation",
  body: "Participation in the Mahjong Success Circle, Mahjong Mania events, Future Minds programmes, or other community activities is voluntary. Mahjong Success reserves the right to manage community membership and participation in the interests of maintaining a safe, respectful, and enjoyable environment."
}, {
  title: "12. Privacy",
  body: "Personal information collected during registration will be used for programme administration, communication, customer service, and operational purposes. Mahjong Success will not sell or share personal information with third parties except where required by law or necessary for programme delivery."
}, {
  title: "13. Changes to Terms & Conditions",
  body: "Mahjong Success reserves the right to update or amend these Terms & Conditions at any time. The latest version will always be available on our website."
}, {
  title: "14. Contact Us",
  body: "For questions relating to these Terms & Conditions, please contact us at info@mahjongsuccess.com."
}];
return <div className="min-h-screen flex flex-col bg-[#F8F5EF]">
      <SiteHeader />

      {/* Page title */}
      <section className="pt-32 pb-10 px-6 text-center" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-4xl">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
            <p className="text-[#071F1B]/40 text-xs font-semibold uppercase tracking-[0.25em] mb-3">{cms['content']?.text_4_mahjong_success || "Mahjong Success"}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#071F1B] mb-4 leading-tight">{cms['content']?.text_5_terms_conditions || "Terms & Conditions"}</h1>
            <p className="text-[#071F1B]/55 text-base max-w-xl mx-auto mb-7">{cms['content']?.text_6_the_terms_governing_participat || "The terms governing participation, bookings, payments, conduct, and use of Mahjong Success programmes and services."}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {["Clear Booking Terms", "Participant Safety", "Transparent Policy"].map(badge => <span key={badge} className="text-xs font-medium tracking-wide px-4 py-1.5 rounded-full border" style={{
              borderColor: "rgba(7,31,27,0.18)",
              color: "#071F1B",
              background: "rgba(7,31,27,0.05)"
            }}>
                  {badge}
                </span>)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Two-column body */}
      <section className="flex-1 pb-16 px-6" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col lg:flex-row gap-7 items-start">

            {/* ── LEFT SIDEBAR ─────────────────────────────── */}
            <div className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 space-y-5">
              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_7_terms_summary || "Terms Summary"}</h3>
                <ul className="space-y-2.5">
                  {SUMMARY_BULLETS.map(b => <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#071F1B]/30 shrink-0" />
                      <span className="text-[13px] text-[#071F1B]/60 leading-snug">{b}</span>
                    </li>)}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_8_legal_pages || "Legal Pages"}</h3>
                <ul className="space-y-1">
                  {[{
                  label: "Refund Policy",
                  path: "/refund-policy"
                }, {
                  label: "Privacy Policy",
                  path: "/privacy-policy"
                }, {
                  label: content.text_5_terms_conditions || "Terms & Conditions",
                  path: "/terms-and-conditions"
                }].map(({
                  label,
                  path
                }) => <li key={label}>
                      <button onClick={() => navigate(path)} className={`w-full text-left text-[14px] py-2.5 border-b border-[#071F1B]/8 last:border-0 transition-colors ${label === "Terms & Conditions" ? "font-semibold text-[#071F1B]" : "text-[#071F1B]/55 hover:text-[#071F1B]"}`}>
                        {label}
                      </button>
                    </li>)}
                </ul>
              </div>
            </div>

            {/* ── RIGHT CONTENT ─────────────────────────────── */}
            <div className="flex-1 space-y-5">

              {/* Overview card */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.45
            }} className="rounded-2xl bg-white border border-[#071F1B]/8 p-8 shadow-sm">
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_9_terms || "Terms"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-3">{cms['content']?.text_10_using_mahjong_success_services || "Using Mahjong Success Services"}</h2>
                <p className="text-[#071F1B]/55 text-[14px] leading-relaxed mb-7">{cms['content']?.text_11_by_registering_for_or_particip || "By registering for or participating in any Mahjong Success activity, you agree to these Terms & Conditions."}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(cms['content']?.overviewGrid || OVERVIEW_GRID).map(({
                  title,
                  body
                }) => <div key={title} className="rounded-xl p-5" style={{
                  backgroundColor: "#F8F5EF",
                  border: "1px solid rgba(7,31,27,0.07)"
                }}>
                      <p className="font-semibold text-[#071F1B] text-[13px] mb-1.5">{title}</p>
                      <p className="text-[#071F1B]/55 text-[13px] leading-relaxed">{body}</p>
                    </div>)}
                </div>
              </motion.div>

              {/* Full terms accordion */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.45
            }} className="rounded-2xl bg-white border border-[#071F1B]/8 p-8 shadow-sm">
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_12_full_terms || "Full Terms"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-1">{cms['content']?.text_13_terms_in_detail || "Terms in Detail"}</h2>
                <p className="text-[#071F1B]/45 text-[13px] mb-5">{cms['content']?.text_14_these_terms_conditions_govern || "These Terms & Conditions govern participation in all Mahjong Success programmes, training sessions, guided games, events, community activities, educational programmes, and corporate experiences."}</p>
                {(cms['content']?.termsAccordions || TERMS_ACCORDIONS).map(a => <Accordion key={a.title} title={a.title} body={a.body} />)}
              </motion.div>

              {/* Contact info card */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.45
            }} className="rounded-2xl bg-white border border-[#071F1B]/8 p-8 shadow-sm">
                <div className="space-y-2 text-[14px]">
                  {[{
                  label: "Business Name:",
                  value: content.text_4_mahjong_success || "Mahjong Success"
                }, {
                  label: "Contact Email:",
                  value: "info@mahjongsuccess.com"
                }, {
                  label: "Website:",
                  value: "www.mahjongsuccess.com"
                }, {
                  label: "Effective Date:",
                  value: "2026"
                }].map(({
                  label,
                  value
                }) => <p key={label} className="text-[#071F1B]/70">
                      <span className="font-semibold text-[#071F1B]">{label}</span> {value}
                    </p>)}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom legal bar */}
      <div style={{
      background: "linear-gradient(90deg, #071F1B 0%, #0E3128 100%)"
    }} className="py-4 px-6">
        <div className="container mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-white text-sm">{cms['content']?.text_15_need_the_full_legal_overview || "Need the full legal overview?"}</p>
            <p className="text-white/50 text-xs">{cms['content']?.text_16_review_our_refund_policy_priva || "Review our Refund Policy, Privacy Policy, and Terms & Conditions before booking."}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {[{
            label: "Refund Policy",
            path: "/refund-policy"
          }, {
            label: "Privacy Policy",
            path: "/privacy-policy"
          }, {
            label: content.text_5_terms_conditions || "Terms & Conditions",
            path: "/terms-and-conditions"
          }].map(({
            label,
            path
          }) => <button key={label} onClick={() => navigate(path)} className={`text-xs font-semibold px-4 py-2 rounded-lg transition-colors ${label === "Terms & Conditions" ? "bg-white text-[#071F1B]" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {label}
              </button>)}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>;
}