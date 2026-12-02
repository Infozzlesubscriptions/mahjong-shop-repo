"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, CircleUser, Menu, X } from "lucide-react";

const ABOUT = [
  "About Mahjong",
  "Why Mahjong Success?",
  "Who We Teach?",
  "What You Receive in the Training?",
  "What Makes a Mahjong Success Player Different?",
];
const GAMES = ["International Goulash", "American Mahjong", "Western Mahjong", "Taiwanese Mahjong"];
const CALCULATORS = ["International Goulash Points Calculator", "Taiwanese Points Calculator"];
const PAGES = [
  "Playdays", "Open Play Dubai", "Guided Games", "Mahjong Success Circle",
  "Mahjong Mania", "The Thinking Table", "Fastrack Bundles",
  "Premium Experiences",
];

export default function PreviewHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const itemClass = "block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-[#071F1B] transition-colors hover:bg-[#071F1B]/5 hover:text-[#891A1A]";
  const subitemClass = "block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#071F1B]/80 transition-colors hover:bg-[#071F1B]/5 hover:text-[#891A1A]";

  return (
    <>
      <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-[#D4AF6A]/15 px-6 py-4 text-[#F8F5EF] shadow-lg shadow-[#071F1B]/20">
        <div className="container mx-auto flex max-w-7xl items-center justify-between">
          <button type="button" className="flex items-center gap-2 text-left">
            <img src="/mahjong-success-logo.png" alt="Mahjong Success" className="h-16 w-16 rounded object-cover" />
            <span className="font-serif text-xl font-bold tracking-tight">Mahjong Success</span>
          </button>
          <div className="flex items-center gap-2">
            <button type="button" className="hidden rounded-2xl bg-[#891A1A] px-6 py-2 text-sm font-semibold text-white hover:bg-[#6E1515] sm:inline-flex">Book a Session</button>
            <button type="button" className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#F8F5EF]/85 hover:bg-white/10 hover:text-[#E6CFA0]"><CircleUser className="h-5 w-5" />Login</button>
            <button type="button" className="rounded-lg p-2 text-[#F8F5EF] hover:bg-white/10" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="preview-menu">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-40" id="preview-menu">
          <button type="button" className="absolute inset-0 w-full bg-[#071F1B]/40 backdrop-blur-sm" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-72 flex-col overflow-y-auto bg-white px-6 pb-8 pt-[100px] shadow-2xl">
            <nav className="flex flex-1 flex-col gap-1" aria-label="Main menu">
              <button type="button" className={itemClass} onClick={() => setMenuOpen(false)}>Home</button>
              {([ ["About Mahjong", ABOUT], ["Learning Journey", GAMES], ["Points Calculator", CALCULATORS] ] as const).map(([heading, entries]) => (
                <div key={heading}>
                  <button type="button" className={`${itemClass} flex items-center justify-between`} aria-expanded={openSection === heading} onClick={() => setOpenSection(openSection === heading ? null : heading)}>{heading}<ChevronDown className={`h-4 w-4 transition-transform ${openSection === heading ? "rotate-180" : ""}`} /></button>
                  {openSection === heading && <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#D4AF6A]/40 pl-4">{entries.map(label => <button type="button" key={label} className={subitemClass} onClick={() => setMenuOpen(false)}>{label}</button>)}</div>}
                </div>
              ))}
              {PAGES.map(label => <button type="button" key={label} className={itemClass} onClick={() => setMenuOpen(false)}>{label}</button>)}
              <Link href="/news" className={itemClass} onClick={() => setMenuOpen(false)}>News</Link>
              <Link href="/blog" className={itemClass} onClick={() => setMenuOpen(false)}>Blog</Link>
              <button type="button" className={itemClass} onClick={() => setMenuOpen(false)}>Founder</button>
              <div className="my-2 border-t border-[#D4AF6A]/20" />
              <button type="button" className={`${itemClass} flex items-center gap-2.5`} onClick={() => setMenuOpen(false)}><CircleUser className="h-5 w-5 shrink-0" />Login</button>
            </nav>
            <button type="button" className="mt-6 h-12 rounded-2xl bg-[#891A1A] text-base font-semibold text-white hover:bg-[#6E1515]" onClick={() => setMenuOpen(false)}>Book a Session</button>
          </div>
        </div>
      )}
    </>
  );
}
