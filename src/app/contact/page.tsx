"use client";
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import { ChevronDown, Mail, CheckCircle2 } from "lucide-react";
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
const DEFAULT_SUBJECTS = ["General Enquiry", "Mahjong Training Programmes", "Guided Games", "Fast Track Packages", "Mahjong Mania (Social Events)", "The Thinking Table (Corporate Events)", "Premium Mahjong Experiences", "Partnerships & Collaborations", "Other"];
function Field({
  label,
  required,
  children
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return <div>
      <label className="block text-[11px] font-bold tracking-widest uppercase text-[#071F1B]/50 mb-1.5">
        {label}
        {required && <span className="text-[#891A1A] ml-0.5">*</span>}
      </label>
      {children}
    </div>;
}
export default function ContactPage() {
  const { data: cms } = useCms('contact');

  const SUBJECTS = cms?.content?.SUBJECTS || DEFAULT_SUBJECTS;

  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const canSubmit = subject && name && email && message;
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const body = encodeURIComponent(`Subject: ${subject}\nName: ${name}\n\n${message}`);
    window.open(`mailto:info@mahjongsuccess.com?subject=${encodeURIComponent(subject + " — Mahjong Success Enquiry")}&body=${body}`, "_blank");
    setSent(true);
  }
  return <div className="min-h-screen flex flex-col" style={{
    backgroundColor: "#F8F5EF"
  }}>
      <SiteHeader />
      <main className="flex-1 pt-20">

        {/* ── HERO ── */}
        <section className="pt-36 pb-20 px-6 text-center on-dark relative overflow-hidden" style={{
        background: "linear-gradient(155deg, #071F1B 0%, #0E3128 55%, #071F1B 100%)"
      }}>
          <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(14,107,82,0.18) 0%, transparent 70%)"
        }} />
          <div className="container mx-auto max-w-3xl relative z-10">
            <motion.div initial="hidden" animate="show" variants={fade}>
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">{cms['content']?.text_0_get_in_touch || "Get in Touch"}</p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] leading-tight mb-5">{cms['content']?.text_1_contact_us || "Contact Us"}</h1>
              <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-6">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#E6CFA0]/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{cms['content']?.text_2_we_re_here_to_help_with_any_en || "We're here to help with any enquiry."}</p>
            </motion.div>
          </div>
        </section>

        {/* ── CONTENT ── */}
        <section className="py-16 px-6" style={{
        backgroundColor: "#F8F5EF"
      }}>
          <div className="container mx-auto max-w-5xl">

            {sent ? (/* ── SUCCESS ── */
          <motion.div initial="hidden" animate="show" variants={fade} className="text-center py-20 flex flex-col items-center gap-5">
                <div className="w-20 h-20 rounded-full bg-[#071F1B] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9 text-[#D4AF6A]" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#071F1B] mb-3">{cms['content']?.text_3_message_sent || "Message Sent!"}</h2>
                  <p className="text-[#071F1B]/65 text-base leading-relaxed max-w-sm mx-auto">{cms['content']?.text_4_your_email_client_has_been_ope || "Your email client has been opened with your message pre-filled. A member of the Mahjong Success team will be in touch shortly."}</p>
                </div>
                <p className="font-serif italic text-[#D4AF6A] text-base">{cms['content']?.text_5_learn_play_succeed || "Learn. Play. Succeed."}</p>
                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <Button className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-11 font-semibold text-sm" onClick={() => navigate("/")}>{cms['content']?.text_6_back_to_home || "Back to Home"}</Button>
                  <Button variant="outline" className="w-full sm:w-auto rounded-2xl px-8 h-11 text-sm border-[#D4AF6A]/60 text-[#071F1B]" onClick={() => {
                setSent(false);
                setSubject("");
                setName("");
                setEmail("");
                setMessage("");
              }}>{cms['content']?.text_7_send_another || "Send Another"}</Button>
                </div>
              </motion.div>) : <motion.div initial="hidden" animate="show" variants={fade}>
                {/* ── TWO-COLUMN LAYOUT ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg border border-[#D4AF6A]/20">

                  {/* LEFT — Intro panel */}
                  <div className="p-10 md:p-12 flex flex-col justify-between" style={{
                background: "linear-gradient(155deg, #071F1B 0%, #0E3128 60%, #071F1B 100%)"
              }}>
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] leading-tight mb-4">{cms['content']?.text_8_how_can_we_assist_you || "How Can We Assist You?"}</h2>
                        <p className="text-[#E6CFA0]/70 text-sm leading-relaxed">{cms['content']?.text_9_whether_you_re_looking_to_lear || "Whether you're looking to learn Mahjong, join a social event, organise a corporate session, explore our programmes, or simply learn more about Mahjong Success, we're happy to assist."}</p>
                      </div>

                      <div className="space-y-4">
                        <p className="text-[#E6CFA0]/70 text-sm leading-relaxed">{cms['content']?.text_10_before_contacting_us_we_recomm || "Before contacting us, we recommend visiting our"}{" "}
                          <button onClick={() => navigate("/faq")} className="text-[#D4AF6A] font-semibold underline underline-offset-2 hover:text-[#E6CFA0] transition-colors">{cms['content']?.text_11_frequently_asked_questions_faq || "Frequently Asked Questions (FAQs) page"}</button>{cms['content']?.text_12__many_of_the_questions_we_rece || ". Many of the questions we receive are already answered there."}</p>
                        <p className="text-[#E6CFA0]/70 text-sm leading-relaxed">{cms['content']?.text_13_if_your_question_isn_t_covered || "If your question isn't covered, please feel free to get in touch. Simply select the subject that best matches your enquiry and send us your message."}</p>
                        <p className="text-[#E6CFA0]/70 text-sm leading-relaxed">{cms['content']?.text_14_we_look_forward_to_hearing_fro || "We look forward to hearing from you and helping you on your Mahjong journey."}</p>
                      </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-[#D4AF6A]/20 space-y-3">
                      <div className="flex items-center gap-3 text-sm text-[#E6CFA0]/60">
                        <Mail className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                        <span>{cms['content']?.text_15_info_mahjongsuccess_com || "info@mahjongsuccess.com"}</span>
                      </div>
                      <p className="font-serif italic text-[#D4AF6A] text-sm font-semibold">{cms['content']?.text_16_learn_play_succeed || "Learn. Play. Succeed."}</p>
                    </div>
                  </div>

                  {/* RIGHT — Form panel */}
                  <form onSubmit={handleSubmit} className="bg-white p-10 md:p-12 space-y-5">
                    <div className="mb-2">
                      <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-1">{cms['content']?.text_17_send_us_a_message || "Send Us a Message"}</p>
                      <h3 className="font-serif text-xl font-bold text-[#071F1B]">{cms['content']?.text_18_your_enquiry || "Your Enquiry"}</h3>
                    </div>

                    {/* Subject */}
                    <Field label="Subject" required>
                      <div className="relative">
                        <select value={subject} onChange={e => setSubject(e.target.value)} required className="w-full border border-[#D4AF6A]/30 rounded-lg h-11 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white appearance-none pr-10 cursor-pointer text-[#071F1B]">
                          <option value="">{cms['content']?.text_19_select_a_subject || "Select a subject\u2026"}</option>
                          {DEFAULT_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#071F1B]/40 pointer-events-none" />
                      </div>
                    </Field>

                    {/* Name */}
                    <Field label="Your Name" required>
                      <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required className="w-full border border-[#D4AF6A]/30 rounded-lg h-11 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30" />
                    </Field>

                    {/* Email */}
                    <Field label="Email Address" required>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full border border-[#D4AF6A]/30 rounded-lg h-11 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30" />
                    </Field>

                    {/* Message */}
                    <Field label="Message" required>
                      <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us how we can help…" required rows={5} className="w-full border border-[#D4AF6A]/30 rounded-lg px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30 resize-none" />
                    </Field>

                    <button type="submit" className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-lg py-3.5 text-xs font-bold tracking-widest uppercase transition-all">{cms['content']?.text_20_send_message || "Send Message"}</button>
                  </form>

                </div>
              </motion.div>}
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>;
}
