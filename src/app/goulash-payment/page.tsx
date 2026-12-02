"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Lock, CreditCard, Calendar, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

function getParam(key: string): string {
  if (typeof window === "undefined") return "";
  return (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()).get(key) ?? "";
}

export default function GoulashPayment() {
  const router = useRouter();
  const navigate = (path: string) => router.push(path);

  const levelNum   = getParam("level");
  const levelName  = getParam("levelName");
  const session    = getParam("session");
  const date       = getParam("date");
  const time       = getParam("time");
  const price      = getParam("price") || "AED 108";
  const firstName  = getParam("firstName");
  const lastName   = getParam("lastName");
  const email      = getParam("email");

  const [cardName,    setCardName]    = useState(`${firstName} ${lastName}`.trim());
  const [cardNumber,  setCardNumber]  = useState("");
  const [expiry,      setExpiry]      = useState("");
  const [cvv,         setCvv]         = useState("");
  const [errors,      setErrors]      = useState<Record<string, string>>({});
  const [processing,  setProcessing]  = useState(false);

  function formatCardNumber(val: string) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!cardName.trim()) e.cardName = "Required";
    const raw = cardNumber.replace(/\s/g, "");
    if (raw.length < 16)  e.cardNumber = "Enter a valid 16-digit card number";
    if (expiry.length < 5) e.expiry = "Enter a valid expiry date (MM/YY)";
    if (cvv.length < 3)   e.cvv = "Enter a valid CVV";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePay() {
    if (!validate()) return;
    setProcessing(true);
    setTimeout(() => {
      navigate(`/games/goulash/success?level=${levelNum}&levelName=${encodeURIComponent(levelName)}&session=${session}&date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}&price=${encodeURIComponent(price)}&firstName=${encodeURIComponent(firstName)}&email=${encodeURIComponent(email)}`);
    }, 1800);
  }

  const inputBase = "w-full border border-border bg-muted/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF]">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20">

        {/* Page header — dark */}
        <div className="on-dark px-6 py-12">
          <div className="container mx-auto max-w-4xl">
            <button
              onClick={() => navigate(-1 as any)}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Booking
            </button>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">Complete Payment</h1>
            <p className="text-muted-foreground">International Goulash · Secure checkout</p>
          </div>
        </div>

        {/* Checkout content — light */}
        <div className="px-6 pt-10">
          <div className="container mx-auto max-w-4xl">
            <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">

            {/* Payment form */}
            <div className="space-y-6">

              {/* Security notice */}
              <div className="flex items-center gap-2.5 bg-secondary/5 border border-secondary/20 rounded-xl px-4 py-3 text-secondary text-xs">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Your payment is secured with 256-bit SSL encryption.</span>
              </div>

              {/* Card details */}
              <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8 space-y-5">
                <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Payment Details</h2>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Name on Card</label>
                  <input
                    value={cardName}
                    onChange={e => setCardName(e.target.value)}
                    placeholder="Jane Smith"
                    className={`${inputBase} ${errors.cardName ? "border-red-400 bg-red-50" : ""}`}
                  />
                  {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={cardNumber}
                      onChange={e => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="0000 0000 0000 0000"
                      className={`${inputBase} pl-10 tracking-wider ${errors.cardNumber ? "border-red-400 bg-red-50" : ""}`}
                    />
                  </div>
                  {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">Expiry Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        value={expiry}
                        onChange={e => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        className={`${inputBase} pl-10 ${errors.expiry ? "border-red-400 bg-red-50" : ""}`}
                      />
                    </div>
                    {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">CVV</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        value={cvv}
                        onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="123"
                        className={`${inputBase} pl-10 ${errors.cvv ? "border-red-400 bg-red-50" : ""}`}
                      />
                    </div>
                    {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                  </div>
                </div>

                {/* Card brand icons */}
                <div className="flex items-center gap-2 pt-2">
                  {["VISA", "MC", "AMEX"].map(b => (
                    <span key={b} className="text-[10px] font-bold border border-border/60 rounded px-2 py-1 text-muted-foreground">{b}</span>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">accepted</span>
                </div>
              </div>

              {/* Customer confirmation */}
              <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8 space-y-3">
                <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Customer Details</h2>
                {[
                  { label: "Name",  value: `${firstName} ${lastName}`.trim() || "—" },
                  { label: "Email", value: email || "—" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={handlePay}
                disabled={processing}
                className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-12 font-semibold text-base"
              >
                {processing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing…
                  </span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Complete Payment · {price}
                  </>
                )}
              </Button>
            </div>

            {/* Booking summary */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 space-y-5 sticky top-24">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4">Booking Summary</h2>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="font-serif text-primary font-bold">中</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">International Goulash</p>
                  <p className="text-xs text-muted-foreground">
                    Level {levelNum}{levelName ? ` – ${levelName}` : ""}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-border/40">
                {[
                  { label: "Session",  value: session ? session.charAt(0).toUpperCase() + session.slice(1) : "—" },
                  { label: "Date",     value: date  || "—" },
                  { label: "Time",     value: time  || "—" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between text-sm gap-4">
                    <span className="text-muted-foreground shrink-0">{label}</span>
                    <span className="font-medium text-right">{value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="font-serif font-bold text-xl text-primary">{price}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">Inclusive of all fees</p>
              </div>

              <div className="bg-muted/30 rounded-xl px-4 py-3 text-xs text-muted-foreground leading-relaxed">
                Your booking is confirmed immediately on payment. Login credentials will be emailed within 24 hours.
              </div>
            </div>

            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
