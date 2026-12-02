import React from "react";
import { MotionDiv, MotionP, MotionSpan, MotionAside, MotionForm, AnimatePresence } from "@/components/ui/motion-primitives";

import { ChevronLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

interface GameComingSoonProps {
  name: string;
  tagline: string;
  description: string;
  tiles: string[];
}

export default function GameComingSoon({ 
  name = "Game Coming Soon", 
  tagline = "We are working on bringing this variant to Mahjong Success.", 
  description = "Stay tuned for more updates.", 
  tiles = ["🀄", "🀀", "🀁", "🀂", "🀃", "🀆", "🀅"] 
}: Partial<GameComingSoonProps>) {
  
  

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="py-24 md:py-36 px-6 text-center relative overflow-hidden on-dark">
          <div className="absolute inset-0 pointer-events-none select-none opacity-5">
            {tiles.map((ch, i) => (
              <span
                key={i}
                className="absolute font-serif text-8xl font-bold text-primary"
                style={{ top: `${8 + (i * 11) % 78}%`, left: `${(i * 17) % 92}%` }}
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="relative container mx-auto max-w-2xl">
            <button
              href={"/"}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Home
            </button>

            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>

            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#D4AF6A]/10 border border-[#D4AF6A]/30 rounded-full px-4 py-1.5 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span className="text-xs font-bold text-[#D4AF6A] tracking-widest uppercase">Coming Soon</span>
              </div>

              <h1 className="font-serif text-4xl md:text-6xl font-bold mb-5 leading-tight">{name}</h1>
              <p className="text-lg md:text-xl text-[#D4AF6A] font-medium mb-5">{tagline}</p>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto mb-10">{description}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0"
                  href={"/contact"}
                >
                  Enquire About This Game
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 border-white/30 text-white/80 hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
                  href={"/"}
                >
                  Back to Home
                </Button>
              </div>
            </MotionDiv>
          </div>
        </section>

        {/* Teaser section */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-4xl text-center">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-bold text-[#D4AF6A] tracking-widest uppercase mb-4">While You Wait</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-5">
                Start with International Goulash
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto mb-8">
                Our flagship programme is available now — six structured levels from complete beginner to confident, strategic player.
              </p>
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0"
                href={"/mahjong/goulash"}
              >
                Explore International Goulash →
              </Button>
            </MotionDiv>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
