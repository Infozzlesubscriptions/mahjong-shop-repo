"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, CheckCircle2, Mail } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
;

const SUBJECTS = [
  "General Enquiry",
  "Mahjong Training Programmes",
  "Guided Games",
  "Fast Track Packages",
  "Mahjong Mania (Social Events)",
  "The Thinking Table (Corporate Events)",
  "Premium Mahjong Experiences",
  "Partnerships & Collaborations",
  "Other",
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: Props) {
  const router = useRouter();
  const navigate = (path) => router.push(path);
  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSent(false);
      setSubject("");
      setName("");
      setEmail("");
      setMessage("");
    }, 300);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject || !name || !email || !message) return;
    const body = encodeURIComponent(
      `Subject: ${subject}\nName: ${name}\n\n${message}`
    );
    window.open(
      `mailto:info@mahjongsuccess.com?subject=${encodeURIComponent(subject + " — Mahjong Success Enquiry")}&body=${body}`,
      "_blank"
    );
    setSent(true);
  }

  const canSubmit = subject && name && email && message;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "min(92vh, 760px)" }}
          >
            {/* Header */}
            <div className="shrink-0 px-7 pt-7 pb-5" style={{ background: "linear-gradient(135deg, #071F1B 0%, #0E3128 100%)" }}>
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-1">Get in Touch</p>
              <h2 className="font-serif text-2xl font-bold text-[#E6CFA0] mb-1">Contact Us</h2>
              <p className="text-[#E6CFA0]/65 text-sm">We're here to help with any enquiry.</p>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1">
              {sent ? (
                /* ── SUCCESS STATE ── */
                <div className="px-7 py-10 text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#071F1B] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-[#D4AF6A]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#071F1B] mb-2">Message Sent!</h3>
                    <p className="text-sm text-[#071F1B]/65 leading-relaxed max-w-xs mx-auto">
                      Your email client has been opened with your message pre-filled. A member of the Mahjong Success team will be in touch shortly.
                    </p>
                  </div>
                  <p className="font-serif italic text-[#D4AF6A] text-sm mt-2">Learn. Play. Succeed.</p>
                  <button
                    onClick={handleClose}
                    className="mt-2 bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl px-8 h-11 text-sm font-bold tracking-wide transition-all"
                  >
                    Close
                  </button>
                </div>
              ) : (
                /* ── FORM ── */
                <form onSubmit={handleSubmit} className="px-7 py-6 space-y-5">

                  {/* Intro */}
                  <div className="text-sm text-[#071F1B]/70 leading-relaxed space-y-2">
                    <p>
                      Whether you're looking to learn Mahjong, join a social event, organise a corporate session, explore our programmes, or simply learn more about Mahjong Success, we're happy to assist.
                    </p>
                    <p>
                      Before contacting us, we recommend visiting our{" "}
                      <button
                        type="button"
                        onClick={() => { handleClose(); navigate("/faq"); }}
                        className="text-[#891A1A] font-semibold underline underline-offset-2 hover:text-[#6E1515]"
                      >
                        Frequently Asked Questions (FAQs) page
                      </button>
                      . Many questions are already answered there.
                    </p>
                  </div>

                  <div className="border-t border-[#D4AF6A]/20" />

                  {/* Subject */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-[#071F1B]/50 mb-1.5 block">
                      Subject <span className="text-[#891A1A]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                        required
                        className="w-full border border-border rounded-xl h-11 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white appearance-none pr-10 cursor-pointer text-[#071F1B]"
                      >
                        <option value="">Select a subject…</option>
                        {SUBJECTS.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#071F1B]/40 pointer-events-none" />
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-[#071F1B]/50 mb-1.5 block">
                      Your Name <span className="text-[#891A1A]">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      className="w-full border border-border rounded-xl h-11 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-[#071F1B]/50 mb-1.5 block">
                      Email Address <span className="text-[#891A1A]">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full border border-border rounded-xl h-11 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-[11px] font-bold tracking-widest uppercase text-[#071F1B]/50 mb-1.5 block">
                      Message <span className="text-[#891A1A]">*</span>
                    </label>
                    <textarea
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Tell us how we can help…"
                      required
                      rows={4}
                      className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#071F1B]/20 bg-white placeholder:text-[#071F1B]/30 resize-none"
                    />
                  </div>

                  {/* Direct email note */}
                  <div className="flex items-center gap-2 text-xs text-[#071F1B]/45">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>Or email us directly at <span className="font-semibold text-[#071F1B]/60">info@mahjongsuccess.com</span></span>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full bg-[#891A1A] hover:bg-[#6E1515] disabled:bg-[#891A1A]/40 text-white rounded-xl py-3 text-xs font-bold tracking-widest uppercase transition-all"
                  >
                    Send Message
                  </button>

                  <p className="text-center font-serif italic text-[#D4AF6A] text-xs pb-1">
                    Learn. Play. Succeed.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

