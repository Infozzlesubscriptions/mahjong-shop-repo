"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { Plus, X } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

// ── Accordion ─────────────────────────────────────────────────────────────────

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

// ── Data ──────────────────────────────────────────────────────────────────────

const DEFAULT_SUMMARY_BULLETS = ["We collect only what we need", "We do not sell personal data", "Marketing opt-out is available", "You may request access or correction", "Photos/videos may be taken during sessions (opt-out available)"];
const DEFAULT_OVERVIEW_GRID = [{
  title: "What We May Collect",
  body: "Name, email, phone number, booking details, payment references, programme registrations, and website usage data such as analytics or cookies."
}, {
  title: "Why We Collect It",
  body: "To manage bookings, communicate with you, provide support, improve our services, deliver training and events, and share updates where permitted."
}, {
  title: "Who We May Share It With",
  body: "Payment providers, booking systems, instructors, or trusted service partners only where reasonably necessary for operations."
}, {
  title: "What We Don't Do",
  body: "We do not sell your personal data to third parties under any circumstances."
}];
const DEFAULT_ACCORDION_DETAILS = [{
  title: "Cookies & Analytics",
  body: "We may use cookies and analytics tools to understand website usage, improve performance, and enhance your browsing experience. Users may choose to disable cookies through their browser settings, although some website features may be affected."
}, {
  title: "Your Rights",
  body: "You may request access to, correction of, or updates to your personal information by contacting Mahjong Success at any time. We will make reasonable efforts to ensure that personal information remains accurate and up to date."
}, {
  title: "Marketing Opt-Out",
  body: "From time to time, Mahjong Success may send programme updates, event invitations, community announcements, and promotional offers. You may opt out at any time by contacting us or following the unsubscribe instructions provided."
}, {
  title: "Data Sharing",
  body: "We may share information only when necessary to deliver programmes and events, process payments, manage registrations, comply with legal obligations, or protect the safety and rights of participants. Any third-party providers are expected to maintain appropriate privacy and security standards."
}];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PrivacyPolicy() {
  const { data: cms } = useCms('privacy-policy');

  const content = cms?.content || {};
    const SUMMARY_BULLETS = content?.SUMMARY_BULLETS || DEFAULT_SUMMARY_BULLETS;
    const OVERVIEW_GRID = content?.OVERVIEW_GRID || DEFAULT_OVERVIEW_GRID;
    const ACCORDION_DETAILS = content?.ACCORDION_DETAILS || DEFAULT_ACCORDION_DETAILS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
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
            <p className="text-[#071F1B]/40 text-xs font-semibold uppercase tracking-[0.25em] mb-3">{cms['content']?.text_0_mahjong_success || "Mahjong Success"}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#071F1B] mb-4 leading-tight">{cms['content']?.text_1_privacy_policy || "Privacy Policy"}</h1>
            <p className="text-[#071F1B]/55 text-base max-w-xl mx-auto mb-7">{cms['content']?.text_2_how_mahjong_success_collects_u || "How Mahjong Success collects, uses, and protects your personal data when you browse our site, contact us, or make a booking."}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {["Privacy Respected", "Data Protected", "Clear & Transparent"].map(badge => <span key={badge} className="text-xs font-medium tracking-wide px-4 py-1.5 rounded-full border" style={{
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

              {/* Privacy Summary */}
              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_3_privacy_summary || "Privacy Summary"}</h3>
                <ul className="space-y-2.5">
                  {DEFAULT_SUMMARY_BULLETS.map(b => <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#071F1B]/30 shrink-0" />
                      <span className="text-[13px] text-[#071F1B]/60 leading-snug">{b}</span>
                    </li>)}
                </ul>
              </div>

              {/* Legal Pages */}
              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_4_legal_pages || "Legal Pages"}</h3>
                <ul className="space-y-1">
                  {[{
                  label: "Refund Policy",
                  path: "/refund-policy"
                }, {
                  label: content.text_1_privacy_policy || "Privacy Policy",
                  path: "/privacy-policy"
                }, {
                  label: "Terms & Conditions",
                  path: "/terms-and-conditions"
                }].map(({
                  label,
                  path
                }) => <li key={label}>
                      <button onClick={() => navigate(path)} className={`w-full text-left text-[14px] py-2.5 border-b border-[#071F1B]/8 last:border-0 transition-colors ${label === "Privacy Policy" ? "font-semibold text-[#071F1B]" : "text-[#071F1B]/55 hover:text-[#071F1B]"}`}>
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_5_overview || "Overview"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-3">{cms['content']?.text_6_your_privacy_matters || "Your Privacy Matters"}</h2>
                <p className="text-[#071F1B]/55 text-[14px] leading-relaxed mb-7">{cms['content']?.text_7_mahjong_success_respects_your || "Mahjong Success respects your privacy and is committed to handling your information responsibly and transparently, and in accordance with applicable data protection requirements."}</p>

                {/* 2×2 grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(cms['content']?.overviewGrid || DEFAULT_OVERVIEW_GRID).map(({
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

              {/* Photography & Media card */}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_8_photography_media || "Photography & Media"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-3">{cms['content']?.text_9_photography_media || "Photography & Media"}</h2>
                <p className="text-[#071F1B]/55 text-[14px] leading-relaxed mb-3">{cms['content']?.text_10_from_time_to_time_photos_or_sh || "From time to time, photos or short videos may be taken during classes, events, or programmes for use on Mahjong Success's website, social media, or promotional materials. These are used thoughtfully to reflect the experience and community."}</p>
                <p className="text-[#071F1B]/55 text-[14px] leading-relaxed">{cms['content']?.text_11_if_you_prefer_not_to_be_photog || "If you prefer not to be photographed or recorded, simply let us know before the start of the programme or event \u2014 we will fully respect your preference."}</p>
              </motion.div>

              {/* Privacy Details accordion card */}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_12_details || "Details"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-5">{cms['content']?.text_13_privacy_details || "Privacy Details"}</h2>
                {(cms['content']?.accordionDetails || DEFAULT_ACCORDION_DETAILS).map(d => <Accordion key={d.title} {...d} />)}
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
                <div className="space-y-3 text-[14px]">
                  {[{
                  label: "Privacy Contact:",
                  value: "info@mahjongsuccess.com"
                }, {
                  label: "Business Name:",
                  value: content.text_0_mahjong_success || "Mahjong Success"
                }, {
                  label: "Website:",
                  value: "https://www.mahjongsuccess.com/"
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
      <div className="py-4 px-6" style={{
      background: "linear-gradient(90deg, #071F1B 0%, #0E3128 100%)"
    }}>
        <div className="container mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-white text-sm">{cms['content']?.text_14_need_the_full_legal_overview || "Need the full legal overview?"}</p>
            <p className="text-white/50 text-xs">{cms['content']?.text_15_review_our_refund_policy_priva || "Review our Refund Policy, Privacy Policy, and Terms & Conditions before booking."}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {[{
            label: "Refund Policy",
            path: "/refund-policy"
          }, {
            label: content.text_1_privacy_policy || "Privacy Policy",
            path: "/privacy-policy"
          }, {
            label: "Terms & Conditions",
            path: "/terms-and-conditions"
          }].map(({
            label,
            path
          }) => <button key={label} onClick={() => navigate(path)} className={`text-xs font-semibold px-4 py-2 rounded-lg transition-colors ${label === "Privacy Policy" ? "bg-white text-[#071F1B]" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {label}
              </button>)}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>;
}