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
export default function RefundPolicy() {
  const { data: cms } = useCms('refund-policy');

  const content = cms?.content || {};
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  
const SUMMARY_BULLETS = ["Full payment required to confirm booking", "Credit card / debit card accepted", "14+ days: full credit or reschedule", "7–14 days: reschedule subject to availability", "Under 7 days: no refund", "No-shows are non-refundable", "Approved refunds via original payment method"];
const CANCELLATION_WINDOWS = [{
  label: "14+ Days Notice",
  tag: "Full Flexibility",
  tagColor: "#0E7B5A",
  tagBg: "rgba(14,123,90,0.10)",
  body: "Full credit or rescheduling may be offered for training programmes and private coaching sessions."
}, {
  label: "7–14 Days Notice",
  tag: "Still Flexible",
  tagColor: "#8B6914",
  tagBg: "rgba(212,175,106,0.15)",
  body: "A rescheduling request may be accommodated subject to availability. Participants may nominate a replacement, subject to Mahjong Success approval."
}, {
  label: "Under 7 Days",
  tag: "No Refund",
  tagColor: "#891A1A",
  tagBg: "rgba(137,26,26,0.10)",
  body: "No refund will be provided. No-shows are non-refundable and non-transferable."
}];
const PAYMENT_ACCORDIONS = [{
  title: "1. Payment Requirements",
  body: "All registrations and bookings must be paid in full before participation is confirmed. Bookings are only considered confirmed once payment has been successfully received and acknowledged by Mahjong Success."
}, {
  title: "2. Accepted Payment Methods",
  body: <div>
        <p className="mb-2">{cms['content']?.text_0_mahjong_success_currently_acce || "Mahjong Success currently accepts payment exclusively via:"}</p>
        <BulletList items={["Credit Cards", "Debit Cards (where processed through the credit card payment gateway)"]} />
        <p className="mt-2">{cms['content']?.text_1_cash_payments_bank_transfers_c || "Cash payments, bank transfers, cheques, and other payment methods are not accepted unless otherwise approved by Mahjong Success."}</p>
      </div>
}, {
  title: "3. Payment Timing",
  body: <div>
        <p className="mb-2">{cms['content']?.text_2_payment_must_be_completed_at_t || "Payment must be completed at the time of booking unless alternative arrangements have been agreed in writing. Failure to complete payment may result in:"}</p>
        <BulletList items={["Loss of booking reservation", "Cancellation of registration", "Release of the reserved seat to another participant"]} />
      </div>
}, {
  title: "4. Programme Fees",
  body: "All programme fees are displayed in the applicable currency and are subject to change without prior notice. The fee applicable at the time of booking will apply to the participant's registration."
}, {
  title: "5. Group & Corporate Bookings",
  body: <div>
        <p className="mb-2">{cms['content']?.text_3_special_arrangements_may_be_av || "Special arrangements may be available for:"}</p>
        <BulletList items={["Corporate programmes", "Schools and educational institutions", "Community groups", "Private events"]} />
        <p className="mt-2">{cms['content']?.text_4_additional_terms_may_apply_and || "Additional terms may apply and will be communicated during the booking process."}</p>
      </div>
}, {
  title: "6. Payment Security",
  body: "All card payments are processed through secure third-party payment providers. Mahjong Success does not store or retain credit card information on its systems."
}, {
  title: "7. Failed or Declined Payments",
  body: <div>
        <p className="mb-2">{cms['content']?.text_5_if_a_payment_is_declined_rejec || "If a payment is declined, rejected, or otherwise unsuccessful:"}</p>
        <BulletList items={["The booking will not be confirmed.", "The participant may be required to submit a new payment.", "Mahjong Success reserves the right to cancel any unpaid reservation."]} />
      </div>
}, {
  title: "8. Refunds & Credits",
  body: "Any approved refunds, credits, or rescheduled bookings will be administered in accordance with the Mahjong Success Refund & Rescheduling Policy."
}, {
  title: "9. Pricing Errors",
  body: "In the event of an incorrect price being displayed due to a technical or administrative error, Mahjong Success reserves the right to cancel or amend the booking and provide the participant with the correct pricing information before proceeding."
}, {
  title: "10. Contact Us",
  body: "For questions regarding payments, bookings, or billing matters, please contact us at info@mahjongsuccess.com."
}];
const REFUND_ACCORDIONS = [{
  title: "1. General Policy",
  body: "Mahjong Success invests significant time and resources in planning programmes, reserving venues, preparing materials, and allocating trainers. As a result, all registrations are subject to this Refund & Rescheduling Policy."
}, {
  title: "2. Training Programmes — Participant Cancellation",
  body: <div className="space-y-2">
        <BulletList items={["More than 14 days before the programme: Full credit or rescheduling may be offered.", "7 to 14 days before the programme: A rescheduling request may be accommodated subject to availability. Participants may nominate a replacement participant, subject to Mahjong Success approval.", "Less than 7 days before the programme: No refund will be provided.", "No-shows are non-refundable and non-transferable."]} />
      </div>
}, {
  title: "3. Guided Games (2-Game & 4-Game Sessions)",
  body: <div>
        <p className="mb-2">{cms['content']?.text_6_as_trainer_and_venue_resources || "As trainer and venue resources are allocated in advance:"}</p>
        <BulletList items={["More than 7 days' notice: Rescheduling may be requested. Participants may nominate a replacement participant, subject to Mahjong Success approval.", "Less than 7 days' notice: No refund will be provided.", "No-shows are non-refundable and non-transferable."]} />
      </div>
}, {
  title: "4. Mahjong Mania Events & Socials",
  body: <div>
        <p className="mb-2">{cms['content']?.text_7_due_to_venue_commitments_event || "Due to venue commitments, event preparation, and operational costs:"}</p>
        <BulletList items={["Event registrations are non-refundable.", "More than 7 days' notice: Transfers to another participant may be permitted with prior approval."]} />
      </div>
}, {
  title: "5. The Thinking Table — Corporate Programmes",
  body: <div>
        <p className="mb-2">{cms['content']?.text_8_corporate_workshops_team_build || "Corporate workshops, team-building activities, and customised programmes are planned specifically for each organisation:"}</p>
        <BulletList items={["Corporate bookings are non-refundable.", "Rescheduling requests will be considered subject to trainer and venue availability.", "Any venue or third-party costs already incurred may remain payable."]} />
      </div>
}, {
  title: "6. Private Coaching & Private Group Sessions",
  body: <BulletList items={["More than 14 days before the programme: Full credit or rescheduling may be offered.", "7 to 14 days before the programme: A rescheduling request may be accommodated subject to availability. Participants may nominate a replacement participant, subject to Mahjong Success approval.", "Less than 7 days before the programme: No refund will be provided.", "No-shows are non-refundable and non-transferable."]} />
}, {
  title: "7. Programme Cancellation by Mahjong Success",
  body: <div>
        <p className="mb-2">{cms['content']?.text_9_if_mahjong_success_cancels_pos || "If Mahjong Success cancels, postpones, or reschedules a programme due to insufficient registrations, trainer availability, venue issues, or circumstances beyond our control, participants may be offered one of the following:"}</p>
        <BulletList items={["A replacement session", "A programme credit", "A rescheduled date"]} />
      </div>
}, {
  title: "8. Medical or Exceptional Circumstances",
  body: "Requests arising from medical emergencies or exceptional circumstances will be reviewed on a case-by-case basis. Supporting documentation may be requested."
}, {
  title: "9. No-Shows",
  body: "Participants who fail to attend a scheduled programme, training session, guided game, or event without prior notice will not be eligible for any refund, credit, transfer, or replacement session."
}, {
  title: "10. Refund Processing",
  body: <div>
        <p className="mb-2">{cms['content']?.text_10_where_a_refund_is_approved || "Where a refund is approved:"}</p>
        <BulletList items={["Refunds will be processed using the original payment method where possible.", "Processing times may vary depending on the payment provider.", "Any applicable administrative, banking, or transaction fees may be deducted."]} />
      </div>
}, {
  title: "11. Contact Us",
  body: "For questions regarding cancellations, refunds, or rescheduling, please contact us at info@mahjongsuccess.com."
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
            <p className="text-[#071F1B]/40 text-xs font-semibold uppercase tracking-[0.25em] mb-3">{cms['content']?.text_11_mahjong_success || "Mahjong Success"}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#071F1B] mb-4 leading-tight">{cms['content']?.text_12_refund_policy || "Refund Policy"}</h1>
            <p className="text-[#071F1B]/55 text-base max-w-xl mx-auto mb-7">{cms['content']?.text_13_booking_with_mahjong_success_s || "Booking with Mahjong Success should feel seamless and low-risk. Our policy is structured to offer flexibility while respecting the commitment of every session."}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {["Flexible Reschedule", "Fair Cancellation Terms", "Book With Confidence"].map(badge => <span key={badge} className="text-xs font-medium tracking-wide px-4 py-1.5 rounded-full border" style={{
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
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_14_policy_summary || "Policy Summary"}</h3>
                <ul className="space-y-2.5">
                  {SUMMARY_BULLETS.map(b => <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#071F1B]/30 shrink-0" />
                      <span className="text-[13px] text-[#071F1B]/60 leading-snug">{b}</span>
                    </li>)}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-[#071F1B]/8 p-6 shadow-sm">
                <h3 className="font-semibold text-[#071F1B] text-sm mb-4">{cms['content']?.text_15_legal_pages || "Legal Pages"}</h3>
                <ul className="space-y-1">
                  {[{
                  label: content.text_12_refund_policy || "Refund Policy",
                  path: "/refund-policy"
                }, {
                  label: "Privacy Policy",
                  path: "/privacy-policy"
                }, {
                  label: "Terms & Conditions",
                  path: "#"
                }].map(({
                  label,
                  path
                }) => <li key={label}>
                      <button onClick={() => path !== "#" && navigate(path)} className={`w-full text-left text-[14px] py-2.5 border-b border-[#071F1B]/8 last:border-0 transition-colors ${label === "Refund Policy" ? "font-semibold text-[#071F1B]" : "text-[#071F1B]/55 hover:text-[#071F1B]"}`}>
                        {label}
                      </button>
                    </li>)}
                </ul>
              </div>
            </div>

            {/* ── RIGHT CONTENT ─────────────────────────────── */}
            <div className="flex-1 space-y-5">

              {/* Cancellation windows */}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_16_policy_overview || "Policy Overview"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-3">{cms['content']?.text_17_refunds_cancellations_reschedu || "Refunds, Cancellations & Rescheduling"}</h2>
                <p className="text-[#071F1B]/55 text-[14px] leading-relaxed mb-7">{cms['content']?.text_18_our_policy_is_structured_to_of || "Our policy is structured to offer flexibility while respecting the time and resources invested in planning every session, event, and programme."}</p>

                {/* Notice window cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(cms['content']?.cancellationWindows || CANCELLATION_WINDOWS).map(({
                  label,
                  tag,
                  tagColor,
                  tagBg,
                  body
                }) => <div key={label} className="rounded-xl p-5" style={{
                  backgroundColor: "#F8F5EF",
                  border: "1px solid rgba(7,31,27,0.07)"
                }}>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3" style={{
                    color: tagColor,
                    background: tagBg
                  }}>
                        {tag}
                      </span>
                      <p className="font-semibold text-[#071F1B] text-[13px] mb-1.5">{label}</p>
                      <p className="text-[#071F1B]/55 text-[13px] leading-relaxed">{body}</p>
                    </div>)}
                </div>

                <div className="mt-6 rounded-xl p-4 flex items-start gap-3" style={{
                background: "rgba(212,175,106,0.10)",
                border: "1px solid rgba(212,175,106,0.25)"
              }}>
                  <span className="text-[#D4AF6A] text-lg leading-none mt-0.5">✦</span>
                  <p className="text-[13px] text-[#071F1B]/65 leading-relaxed">
                    <strong className="text-[#071F1B]">{cms['content']?.text_19_please_note || "Please note:"}</strong>{cms['content']?.text_20_as_our_sessions_are_intentiona || "As our sessions are intentionally kept small, last-minute cancellations impact the experience for all participants. We appreciate your understanding in honouring your booking."}</p>
                </div>
              </motion.div>

              {/* Payment Policy accordion */}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_21_payment_policy || "Payment Policy"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-1">{cms['content']?.text_22_payment_terms || "Payment Terms"}</h2>
                <p className="text-[#071F1B]/45 text-[13px] mb-5">{cms['content']?.text_23_applies_to_all_mahjong_success || "Applies to all Mahjong Success programmes, training sessions, guided games, events, and corporate experiences."}</p>
                {(cms['content']?.paymentAccordions || PAYMENT_ACCORDIONS).map(a => <Accordion key={a.title} title={a.title} body={a.body} />)}
              </motion.div>

              {/* Refund & Rescheduling accordion */}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{cms['content']?.text_24_refund_rescheduling_policy || "Refund & Rescheduling Policy"}</p>
                <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-1">{cms['content']?.text_25_refund_details || "Refund Details"}</h2>
                <p className="text-[#071F1B]/45 text-[13px] mb-5">{cms['content']?.text_26_applies_to_all_mahjong_success || "Applies to all Mahjong Success programmes, training sessions, guided games, events, educational programmes, community activities, and corporate experiences."}</p>
                {(cms['content']?.refundAccordions || REFUND_ACCORDIONS).map(a => <Accordion key={a.title} title={a.title} body={a.body} />)}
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
                <p className="text-[#D4AF6A] text-[10px] font-bold uppercase tracking-[0.3em] mb-4">{cms['content']?.text_27_need_assistance || "Need Assistance?"}</p>
                <h2 className="font-serif text-xl font-bold text-[#071F1B] mb-2">{cms['content']?.text_28_we_re_here_to_make_this_easy || "We're here to make this easy."}</h2>
                <p className="text-[#071F1B]/55 text-[14px] mb-5">{cms['content']?.text_29_for_refunds_rescheduling_or_an || "For refunds, rescheduling, or any booking queries, please get in touch."}</p>
                <div className="space-y-2 text-[14px]">
                  {[{
                  label: "Email:",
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
            <p className="font-semibold text-white text-sm">{cms['content']?.text_30_need_the_full_legal_overview || "Need the full legal overview?"}</p>
            <p className="text-white/50 text-xs">{cms['content']?.text_31_review_our_refund_policy_priva || "Review our Refund Policy, Privacy Policy, and Terms & Conditions before booking."}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {[{
            label: content.text_12_refund_policy || "Refund Policy",
            path: "/refund-policy"
          }, {
            label: "Privacy Policy",
            path: "/privacy-policy"
          }, {
            label: "Terms & Conditions",
            path: "#"
          }].map(({
            label,
            path
          }) => <button key={label} onClick={() => path !== "#" && navigate(path)} className={`text-xs font-semibold px-4 py-2 rounded-lg transition-colors ${label === "Refund Policy" ? "bg-white text-[#071F1B]" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {label}
              </button>)}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>;
}