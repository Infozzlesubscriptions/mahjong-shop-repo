"use client";

import { useRouter } from "next/navigation";

interface Bundle {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  tagline: string;
  body: string;
  modules?: string[];
  modulesTitle?: string;
  includes: string[];
  regularPrice: string;
  bundlePrice: string;
  saving: string;
  pricingNote: string | null;
  perfectFor?: string[];
  individualPricing?: string[];
  courseDuration?: string[];
  savingsDetails?: string[];
  outcome: string;
  cta: string;
}

interface BundleSectionProps {
  sectionId: string;
  bundles: Bundle[];
  startIndex?: number;
  label?: string;
}

export default function BundleSection({ sectionId, bundles, startIndex = 0, label }: BundleSectionProps) {
  const router = useRouter();

  return (
    <div id={sectionId}>
      {bundles.map((bundle, idx) => {
        const isDark = (startIndex + idx) % 2 === 1;
        const hasModules = bundle.modules && bundle.modules.length > 0;
        const hasPerfectFor = bundle.perfectFor && bundle.perfectFor.length > 0;
        const hasIndividualPricing = bundle.individualPricing && bundle.individualPricing.length > 0;
        const hasCourseDuration = bundle.courseDuration && bundle.courseDuration.length > 0;
        const hasSavingsDetails = bundle.savingsDetails && bundle.savingsDetails.length > 0;

        return (
          <section
            key={bundle.id}
            id={bundle.id}
            className="py-20 px-6 scroll-mt-24"
            style={{ backgroundColor: isDark ? "#071F1B" : "#F8F5EF" }}
          >
            <div className="container mx-auto max-w-5xl">
              {/* Game-type label */}
              {label && (
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold tracking-[0.2em] uppercase border"
                    style={{
                      color: isDark ? "#D4AF6A" : "#071F1B",
                      borderColor: isDark ? "rgba(212,175,106,0.35)" : "rgba(7,31,27,0.2)",
                      backgroundColor: isDark ? "rgba(212,175,106,0.08)" : "rgba(7,31,27,0.04)",
                    }}
                  >
                    {label}
                  </span>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Left — content */}
                <div>
                  <span className="text-3xl mb-4 block">{bundle.emoji}</span>
                  <p className={`text-[13px] font-extrabold tracking-[0.2em] uppercase mb-2 ${isDark ? "text-[#D4AF6A]" : "text-[#D4AF6A]"}`}>
                    {bundle.subtitle}
                  </p>
                  <h2 className={`font-serif text-3xl font-bold leading-tight mb-3 ${isDark ? "text-[#F8F5EF]" : "text-[#071F1B]"}`}>
                    {bundle.title}
                  </h2>
                  <p className={`text-base font-medium italic mb-5 ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/60"}`}>
                    {bundle.tagline}
                  </p>
                  {bundle.body.split("\n\n").map((para, i) => (
                    <p key={i} className={`text-sm leading-relaxed mb-4 ${isDark ? "text-[#E6CFA0]/70" : "text-[#071F1B]/70"}`}>
                      {para}
                    </p>
                  ))}

                  {/* Modules list */}
                  {hasModules && (
                    <div className="mt-6">
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-3 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        {bundle.modulesTitle || "Choose Any Two Modules"}
                      </p>
                      <ul className="space-y-2">
                        {bundle.modules!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">•</span>
                            <span className={`text-sm ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* What's included (left side - only for bundles without modules) */}
                  {!hasModules && (
                    <div className="mt-6">
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-3 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        What's Included
                      </p>
                      <ul className="space-y-2">
                        {bundle.includes.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">✓</span>
                            <span className={`text-sm ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Outcome */}
                  <div className={`mt-8 p-5 rounded-2xl border ${isDark ? "border-[#D4AF6A]/20 bg-[#D4AF6A]/5" : "border-[#071F1B]/10 bg-[#071F1B]/[0.03]"}`}>
                    <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-2 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>Learning Outcome</p>
                    <p className={`text-sm leading-relaxed ${isDark ? "text-[#E6CFA0]/75" : "text-[#071F1B]/65"}`}>{bundle.outcome}</p>
                  </div>
                </div>

                {/* Right — pricing + savings + individual pricing + course duration + perfect for + what's included (modules) */}
                <div className="space-y-6">
                  {/* Pricing card */}
                  <div
                    className="rounded-2xl overflow-hidden shadow-lg"
                    style={{ background: isDark ? "linear-gradient(135deg, #0E3128 0%, #142F27 100%)" : "white", border: isDark ? "1px solid rgba(212,175,106,0.2)" : "1px solid rgba(7,31,27,0.1)" }}
                  >
                    <div className="px-6 pt-6 pb-4 border-b" style={{ borderColor: isDark ? "rgba(212,175,106,0.15)" : "rgba(7,31,27,0.08)" }}>
                      <p className="text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#D4AF6A] mb-1">Fast-Track Bundle Price</p>
                      {bundle.pricingNote && (
                        <p className={`text-xs mt-1 mb-3 ${isDark ? "text-[#E6CFA0]/60" : "text-[#071F1B]/50"}`}>{bundle.pricingNote}</p>
                      )}
                      <div className="flex items-end gap-3 mt-3">
                        <span className={`text-3xl font-bold font-serif ${isDark ? "text-[#E6CFA0]" : "text-[#071F1B]"}`}>{bundle.bundlePrice}</span>
                        <span className={`text-sm line-through pb-1 ${isDark ? "text-[#E6CFA0]/40" : "text-[#071F1B]/30"}`}>{bundle.regularPrice}</span>
                      </div>
                      <div className="mt-3 inline-flex items-center gap-2 bg-[#D4AF6A]/15 rounded-full px-3 py-1.5">
                        <span className="text-[#D4AF6A] text-xs font-bold">🏷 {bundle.saving}</span>
                      </div>
                    </div>
                    <div className="px-6 py-5">
                      <button
                        onClick={() => router.push("/book-session")}
                        className="block w-full bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-xl py-3 text-xs font-bold tracking-widest uppercase transition-all text-center"
                      >
                        {bundle.title === "Taiwanese Mahjong Advanced Hands Bundle"
                          ? "Learn. Compete. Conquer."
                          : "Book This Bundle"}
                      </button>
                      <p className={`text-[11px] text-center mt-3 ${isDark ? "text-[#E6CFA0]/40" : "text-[#071F1B]/35"}`}>
                        Contact us at info@mahjongsuccess.com to enquire
                      </p>
                    </div>
                  </div>

                  {/* Savings Details */}
                  {hasSavingsDetails && (
                    <div
                      className="rounded-2xl p-6"
                      style={{ background: isDark ? "rgba(212,175,106,0.05)" : "rgba(7,31,27,0.03)", border: isDark ? "1px solid rgba(212,175,106,0.15)" : "1px solid rgba(7,31,27,0.08)" }}
                    >
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-3 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        Savings
                      </p>
                      <ul className="space-y-2">
                        {bundle.savingsDetails!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">•</span>
                            <span className={`text-sm ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Individual Level Price */}
                  {hasIndividualPricing && (
                    <div
                      className="rounded-2xl p-6"
                      style={{ background: isDark ? "rgba(212,175,106,0.05)" : "rgba(7,31,27,0.03)", border: isDark ? "1px solid rgba(212,175,106,0.15)" : "1px solid rgba(7,31,27,0.08)" }}
                    >
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-3 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        Individual Level Price
                      </p>
                      <ul className="space-y-2">
                        {bundle.individualPricing!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">•</span>
                            <span className={`text-sm ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Course Duration */}
                  {hasCourseDuration && (
                    <div
                      className="rounded-2xl p-6"
                      style={{ background: isDark ? "rgba(212,175,106,0.05)" : "rgba(7,31,27,0.03)", border: isDark ? "1px solid rgba(212,175,106,0.15)" : "1px solid rgba(7,31,27,0.08)" }}
                    >
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-3 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        Course Duration
                      </p>
                      <ul className="space-y-2">
                        {bundle.courseDuration!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">•</span>
                            <span className={`text-sm ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Perfect for */}
                  {hasPerfectFor && (
                    <div
                      className="rounded-2xl p-6"
                      style={{ background: isDark ? "rgba(212,175,106,0.05)" : "rgba(7,31,27,0.03)", border: isDark ? "1px solid rgba(212,175,106,0.15)" : "1px solid rgba(7,31,27,0.08)" }}
                    >
                      <p className={`text-[13px] font-extrabold tracking-[0.2em] uppercase mb-4 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        Perfect For
                      </p>
                      <ul className="space-y-2.5">
                        {bundle.perfectFor!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className={`text-xs mt-0.5 shrink-0 ${isDark ? "text-[#D4AF6A]" : "text-[#D4AF6A]"}`}>▸</span>
                            <span className={`text-sm leading-snug ${isDark ? "text-[#E6CFA0]/70" : "text-[#071F1B]/65"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* What's included (right side - only for bundles with modules) */}
                  {hasModules && (
                    <div
                      className="rounded-2xl p-6"
                      style={{ background: isDark ? "rgba(212,175,106,0.05)" : "rgba(7,31,27,0.03)", border: isDark ? "1px solid rgba(212,175,106,0.15)" : "1px solid rgba(7,31,27,0.08)" }}
                    >
                      <p className={`text-[13px] font-extrabold tracking-[0.15em] uppercase mb-4 ${isDark ? "text-[#D4AF6A]/70" : "text-[#071F1B]/40"}`}>
                        What's Included
                      </p>
                      <ul className="space-y-2.5">
                        {bundle.includes.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#D4AF6A] mt-0.5 shrink-0">✓</span>
                            <span className={`text-sm leading-snug ${isDark ? "text-[#E6CFA0]/80" : "text-[#071F1B]/75"}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* CTA centred below the full-width grid */}
              {bundle.title === "Taiwanese Mahjong Masterclass Bundle" && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => router.push("/book-session")}
                    className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-3.5 text-xs font-bold tracking-widest uppercase transition-all"
                  >
                    Learn. Compete. Conquer.
                  </button>
                </div>
              )}

              {bundle.title === "Taiwanese Mahjong Advanced Hands Bundle" && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => router.push("/book-session")}
                    className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-3.5 text-xs font-bold tracking-widest uppercase transition-all"
                  >
                    Think. Learn. Apply
                  </button>
                </div>
              )}

              {bundle.title !== "Taiwanese Mahjong Advanced Hands Bundle" && bundle.title !== "Taiwanese Mahjong Masterclass Bundle" && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => router.push("/book-session")}
                    className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-3.5 text-xs font-bold tracking-widest uppercase transition-all"
                  >
                    {bundle.cta}
                  </button>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
