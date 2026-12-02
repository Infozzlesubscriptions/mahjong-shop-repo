import Link from "next/link";
import { Calculator, Mail } from "lucide-react";

const SESSIONS = ["Foundation", "Strategy", "Guided Games", "Open Play Dubai"];
const OFFERS = ["Launchpad Bundle", "Masterclass Bundle", "Partnership Bundle", "Concealed Hands Bundle", "Guided Games Bundle"];
const POLICIES = ["FAQ", "Privacy Policy", "Refund Policy", "Terms & Conditions"];

export default function PreviewFooter({ showNewsLink = true }: { showNewsLink?: boolean }) {
  return (
    <footer className="on-dark border-t border-[#D4AF6A]/20 px-6 py-16 text-white">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-10">
          <div className="min-w-0">
            <h2 className="mb-5 font-serif text-base font-bold text-[#E6CFA0]">Sessions</h2>
            <ul className="space-y-3 text-sm text-white/60">{SESSIONS.map(label => <li key={label}><button type="button" className="text-left transition-colors hover:text-white">{label}</button></li>)}</ul>
          </div>
          <div className="min-w-0">
            <h2 className="mb-5 font-serif text-base font-bold text-[#E6CFA0]">Offers &amp; Packages</h2>
            <ul className="space-y-3 text-sm text-white/60">{OFFERS.map(label => <li key={label}><button type="button" className="text-left transition-colors hover:text-white">{label}</button></li>)}</ul>
          </div>
          <div className="min-w-0">
            <h2 className="mb-5 font-serif text-base font-bold text-[#E6CFA0]">Quick Links</h2>
            <ul className="space-y-3 text-sm text-white/60">
              {showNewsLink && <li><Link href="/news" className="transition-colors hover:text-white">News &amp; Articles</Link></li>}
              <li><Link href="/blog" className="transition-colors hover:text-white">Blog</Link></li>
              {POLICIES.map(label => <li key={label}><button type="button" className="text-left transition-colors hover:text-white">{label}</button></li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <h2 className="mb-5 font-serif text-base font-bold text-[#E6CFA0]">Connect</h2>
            <p className="flex min-w-0 items-start gap-2 text-[13px] text-white/60"><Mail className="mt-0.5 h-3 w-3 shrink-0 text-[#D4AF6A]" /><span className="min-w-0 break-all">info@mahjongsuccess.com</span></p>
          </div>
        </div>
        <div className="mb-8 rounded-2xl border border-[#D4AF6A]/30 p-6" style={{ background: "rgba(212,175,106,0.1)" }}>
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0E5B43]/30 bg-[#0E5B43]/20"><Calculator className="h-6 w-6 text-[#D4AF6A]" /></div>
              <div><p className="font-semibold text-white">Need help calculating your Mahjong score?</p><p className="text-sm text-white/60">Try the Mahjong Points Calculator</p></div>
            </div>
            <button type="button" className="w-full rounded-2xl bg-[#891A1A] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E1515] md:w-auto">Open Calculator</button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
          <button type="button" className="flex items-center gap-2"><img src="/mahjong-success-logo.png" alt="" className="h-16 w-16 rounded object-cover" /><span className="font-serif text-base font-bold tracking-tight">Mahjong Success</span></button>
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Mahjong Success. All rights reserved.</p>
          <span className="flex items-center gap-2 text-xs text-white/50"><Mail className="h-3.5 w-3.5" />info@mahjongsuccess.com</span>
        </div>
      </div>
    </footer>
  );
}
