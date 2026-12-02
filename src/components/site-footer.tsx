"use client";

import { Mail, Calculator } from "lucide-react";
import { useRouter } from "next/navigation";
const logo = "/mahjong-success-logo.png";

export default function SiteFooter() {
  const router = useRouter();

  const handleBundleClick = (anchor: string) => {
    router.push(`/fast-track-bundles#${anchor}`);
    // Scroll to the anchor after the route change renders
    setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <footer
      className="text-white py-16 px-6 border-t border-[#D4AF6A]/20"
      style={{ background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)" }}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10 mb-12">

          {/* Sessions */}
          <div className="min-w-0">
            <h4 className="font-serif text-base font-bold mb-5 text-[#E6CFA0]">Sessions</h4>
            <ul className="space-y-3 text-sm text-white/60">
              {[
                { label: "Foundation",    path: "/sessions?level=foundation" },
                { label: "Strategy",      path: "/sessions?level=joker-strategy" },
                { label: "Guided Games",  path: "/guided-games" },
              ].map(({ label, path }) => (
                <li key={label}>
                  <button onClick={() => router.push(path)} className="hover:text-white transition-colors text-left">{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Offers & Packages */}
          <div className="min-w-0">
            <h4 className="font-serif text-base font-bold mb-5 text-[#E6CFA0]">Offers & Packages</h4>
            <ul className="space-y-3 text-sm text-white/60">
              {[
                { label: "Launchpad Bundle",       anchor: "launchpad" },
                { label: "Masterclass Bundle",     anchor: "masterclass" },
                { label: "Partnership Bundle",     anchor: "partnership" },
                { label: "Concealed Hands Bundle", anchor: "concealed" },
                { label: "Guided Games Bundle",    anchor: "guided-bundle" },
              ].map(({ label, anchor }) => (
                <li key={anchor}>
                  <button
                    onClick={() => handleBundleClick(anchor)}
                    className="hover:text-white transition-colors text-left"
                  >{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h4 className="font-serif text-base font-bold mb-5 text-[#E6CFA0]">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <button onClick={() => router.push("/shop")} className="hover:text-white transition-colors text-left">Shop</button>
              </li>
              <li>
                <button onClick={() => router.push("/faq")} className="hover:text-white transition-colors text-left">FAQ</button>
              </li>
              <li>
                <button onClick={() => router.push("/privacy-policy")} className="hover:text-white transition-colors text-left">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => router.push("/refund-policy")} className="hover:text-white transition-colors text-left">Refund Policy</button>
              </li>
              <li>
                <button onClick={() => router.push("/terms-and-conditions")} className="hover:text-white transition-colors text-left">Terms & Conditions</button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="min-w-0">
            <h4 className="font-serif text-base font-bold mb-5 text-[#E6CFA0]">Connect</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2 min-w-0">
                <Mail className="w-3 h-3 shrink-0 text-[#D4AF6A]" />
                <a href="mailto:info@mahjongsuccess.com" className="hover:text-white transition-colors whitespace-nowrap min-w-0 text-[13px]">info@mahjongsuccess.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Points Calculator CTA */}
        <div className="mb-8 p-6 rounded-2xl border border-[#D4AF6A]/30" style={{ background: "rgba(212,175,106,0.1)" }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(14,91,67,0.2)", border: "1px solid rgba(14,91,67,0.3)" }}>
                <Calculator className="w-6 h-6 text-[#D4AF6A]" />
              </div>
              <div>
                <p className="font-semibold text-white">Need help calculating your Mahjong score?</p>
                <p className="text-white/60 text-sm">Try the Mahjong Points Calculator</p>
              </div>
            </div>
            <button
              onClick={() => router.push("/points-calculator")}
              className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-8 py-3 font-semibold text-sm transition-colors"
            >
              Open Calculator
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img src={logo} alt="Mahjong Success" className="w-16 h-16 rounded object-cover" />
            <span className="font-serif font-bold text-base tracking-tight">Mahjong Success</span>
          </button>
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Mahjong Success. All rights reserved.</p>
          <a href="mailto:info@mahjongsuccess.com" className="flex items-center gap-2 text-white/50 hover:text-[#D4AF6A] transition-colors text-xs">
            <Mail className="w-3.5 h-3.5" />
            info@mahjongsuccess.com
          </a>
        </div>
      </div>
    </footer>
  );
}
