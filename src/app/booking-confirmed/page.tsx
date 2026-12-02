"use client";
import React, { Suspense } from "react";
import { MotionDiv, MotionP } from "@/components/ui/motion-primitives";
import { CheckCircle2, CalendarDays, Clock, User, Sparkles, ArrowLeft, MapPin, Gamepad2, Trophy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { useSearchParams } from "next/navigation";
import { formatTimeAMPM } from "@/lib/utils";
import Link from "next/link";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.1 } }),
};

function BookingConfirmedContent() {
  const searchParams = useSearchParams();
  const orderId  = searchParams.get("orderId")  ?? "MS-000000";
  const session  = searchParams.get("session")  ?? "Session";
  const game     = searchParams.get("game")     ?? "";
  const level    = searchParams.get("level")    ?? "";
  const date     = searchParams.get("date")     ?? "";
  const slot     = searchParams.get("slot")     ?? "";
  const exp      = searchParams.get("exp")      ?? "";
  const venue    = searchParams.get("venue")    ?? "";

  const expLabel =
    exp === "travelling-tutor" ? "Travelling Tutor · +AED 100/person" :
    exp === "venue"            ? "Venue Session · +AED 100/person"    : null;

  const formatSlot = (slotStr: string) => {
    if (!slotStr) return "";
    const parts = slotStr.split(" - ");
    if (parts.length === 2) {
      return `${formatTimeAMPM(parts[0])} - ${formatTimeAMPM(parts[1])}`;
    }
    return formatTimeAMPM(slotStr);
  };

  return (
    <section className="py-12 px-6">
      <div className="container mx-auto max-w-lg">

        {/* Order ID banner */}
        <MotionDiv
          custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}
          className="bg-[#071F1B] rounded-2xl px-6 py-5 flex items-center justify-between mb-5"
        >
          <div>
            <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A]/60 mb-0.5">Order Reference</p>
            <p className="font-mono text-xl font-bold text-[#D4AF6A] tracking-wider">{orderId}</p>
          </div>
          <Sparkles className="w-6 h-6 text-[#D4AF6A]/40 shrink-0" strokeWidth={1.5} />
        </MotionDiv>

        {/* Booking details */}
        <MotionDiv
          custom={2} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}
          className="bg-white rounded-2xl border border-[#D4AF6A]/20 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-border/40 bg-muted/20">
            <p className="text-[11px] font-bold tracking-widest uppercase text-foreground/40">Booking Summary</p>
          </div>

          <div className="divide-y divide-border/40">

            {game && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <Gamepad2 className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Game</p>
                  <p className="font-semibold text-[#071F1B]">{game}</p>
                </div>
              </div>
            )}

            {level && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Level</p>
                  <p className="font-semibold text-[#071F1B]">{level}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4 px-6 py-4">
              <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Session</p>
                <p className="font-serif font-bold text-[#071F1B]">{session}</p>
              </div>
            </div>

            {venue && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Venue</p>
                  <p className="font-semibold text-[#071F1B]">{venue}</p>
                </div>
              </div>
            )}

            {date && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <CalendarDays className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Date</p>
                  <p className="font-semibold text-[#071F1B]">{date}</p>
                </div>
              </div>
            )}

            {slot && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Time Slot</p>
                  <p className="font-semibold text-[#071F1B]">{formatSlot(slot)}</p>
                </div>
              </div>
            )}

            {expLabel && (
              <div className="flex items-start gap-4 px-6 py-4">
                <div className="w-9 h-9 rounded-lg bg-[#071F1B] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 mb-0.5">Experience</p>
                  <p className="font-semibold text-[#071F1B]">{expLabel}</p>
                </div>
              </div>
            )}

          </div>
        </MotionDiv>

        {/* Note */}
        <MotionP
          custom={3} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}
          className="text-xs text-center text-muted-foreground mt-5 leading-relaxed"
        >
          Please save your order reference <strong className="text-foreground">{orderId}</strong> for your records.<br />
          We will contact you at the details provided to confirm your booking.
        </MotionP>

        {/* Actions */}
        <MotionDiv
          custom={4} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}
          className="flex flex-col sm:flex-row gap-3 mt-7"
        >
          <Link href="/book-session" className="flex-1">
            <Button
              className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-12 font-semibold text-sm tracking-wide"
            >
              Book Another Session
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button
              variant="outline"
              className="w-full rounded-2xl h-12 font-semibold text-sm border-foreground/20 hover:bg-foreground/5"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </MotionDiv>

      </div>
    </section>
  );
}

export default function BookingConfirmedPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
      <SiteHeader />
      <main className="flex-1 pt-20">

        {/* ── HERO BAND ── */}
        <section className="on-dark py-16 px-6 overflow-x-clip">
          <div className="container mx-auto max-w-xl text-center">
            <MotionDiv custom={0} initial="hidden" animate="show" variants={fade}>
              <div className="w-20 h-20 rounded-full bg-[#D4AF6A]/10 border border-[#D4AF6A]/30 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-10 h-10 text-[#D4AF6A]" strokeWidth={1.5} />
              </div>
              <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-2">
                Booking Received
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] mb-4">
                Thank You!
              </h1>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed max-w-sm mx-auto">
                Your booking request has been received. We will be in touch shortly to confirm your session.
              </p>
            </MotionDiv>
          </div>
        </section>

        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#071F1B]" />
          </div>
        }>
          <BookingConfirmedContent />
        </Suspense>

      </main>
      <SiteFooter />
    </div>
  );
}
