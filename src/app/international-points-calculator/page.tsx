"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Calculator,
  Save,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CalculatorCategoryCard from "@/components/calculator-category-card";
import InternationalHandTypeSelector from "@/components/international-hand-type-selector";
import InternationalAdditionalDoubles from "@/components/international-additional-doubles";
import staticScoringData from "@/data/international-mahjong-scoring.json";
import { useCms } from "@/hooks/use-cms";

const heroBg = "/assets/playing-mahjong-table_1781599451923.jpg";

interface ItemState {
  [key: string]: boolean | number;
}

const DOUBLES_MATRIX = {
  mahjong: { pure: 3, royal: 3, "all-honour": 3, clean: 2 },
  fishing: { pure: 2, royal: 2, "all-honour": 2, clean: 1 },
};

function getInitialState(scoringData: any): ItemState {
  const state: ItemState = {};
  scoringData.categories?.forEach((cat: any) => {
    cat.items?.forEach((item: any) => {
      state[item.id] = item.default;
    });
  });
  return state;
}

export default function InternationalPointsCalculator() {
  const { data: cmsData } = useCms("international-points-calculator");
  const dynamicScoringData = cmsData?.content?.SCORING_DATA || staticScoringData;
  const heroData = cmsData.hero || {
    title: cmsData?.content?.text_1_points_calculator || "Points Calculator",
    subtitle: cmsData?.content?.text_0_score_with_confidence_pl || "Score with Confidence. Play with Precision."
  };

  const getImageUrl = (url?: string) => {
    if (!url) return heroBg;
    if (url.startsWith("http")) return url;
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}${url}`;
  };

  const [bonusState, setBonusState] = useState<ItemState>(() => getInitialState(dynamicScoringData));
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    dynamicScoringData.categories?.map((c: any) => c.id) || []
  );
  
  const [playerType, setPlayerType] = useState<"mahjong" | "fishing">("mahjong");
  const [handType, setHandType] = useState<"pure" | "royal" | "all-honour" | "clean">("pure");
  const [additionalDoubles, setAdditionalDoubles] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setBonusState(getInitialState(dynamicScoringData));
    setExpandedCategories(dynamicScoringData.categories?.map((c: any) => c.id) || []);
  }, [dynamicScoringData]);

  // STEP 1 & 2: Base + Bonus Points
  const basePoints = dynamicScoringData.basePoints || 20;
  const bonusPoints = useMemo(() => {
    let total = 0;
    dynamicScoringData.categories?.forEach((cat: any) => {
      cat.items?.forEach((item: any) => {
        const value = bonusState[item.id];
        if (item.type === "stepper") {
          total += (value as number) * (item.pointsPerUnit || 0);
        } else if (value === true) {
          total += item.points || 0;
        }
      });
    });
    return total;
  }, [bonusState, dynamicScoringData]);

  const baseScore = basePoints + bonusPoints;

  // STEP 3: Hand Type Doubles
  const handDoubles = DOUBLES_MATRIX[playerType][handType] || 0;

  // STEP 4: Additional Doubles
  const additionalDoublesCount = useMemo(() => {
    return Object.values(additionalDoubles).filter(Boolean).length;
  }, [additionalDoubles]);

  const totalDoubles = handDoubles + additionalDoublesCount;

  // FINAL CALCULATION
  const calculatedScore = useMemo(() => {
    return baseScore * Math.pow(2, totalDoubles);
  }, [baseScore, totalDoubles]);

  const roundedScore = useMemo(() => {
    return Math.round(calculatedScore / 100) * 100;
  }, [calculatedScore]);

  const resetCalculator = () => {
    setBonusState(getInitialState(dynamicScoringData));
    setPlayerType("mahjong");
    setHandType("pure");
    setAdditionalDoubles({});
  };

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const expandAll = () => setExpandedCategories(dynamicScoringData.categories?.map((c: any) => c.id) || []);
  const collapseAll = () => setExpandedCategories([]);

  const handleBonusChange = (id: string, value: boolean | number) => {
    setBonusState(prev => ({ ...prev, [id]: value }));
  };

  const handleAdditionalDoubleChange = (id: string, value: boolean) => {
    setAdditionalDoubles(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-16">

        {/* ── HERO ── */}
        <section
          className="relative overflow-hidden text-center"
          style={{
            backgroundImage: `url(${getImageUrl(heroData.backgroundImage)})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(7,31,27,0.90) 0%, rgba(14,49,40,0.85) 50%, rgba(7,31,27,0.90) 100%)" }} />
          
          <div className="relative z-10 container mx-auto max-w-3xl px-6 py-24 md:py-32">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-[#D4AF6A] text-[11px] font-bold uppercase tracking-[0.3em] mb-5">
                {cmsData.content?.text_0_international_mahjong || "International Mahjong"}
              </p>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#E6CFA0] mb-4 leading-tight">
                {cmsData.content?.text_1_points_calculator || "Points Calculator"}
              </h1>
              <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-4">
                <span className="block h-px w-8 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-8 bg-[#D4AF6A]" />
              </div>
              <p className="font-serif italic text-[#D4AF6A] text-lg mb-6">
                {cmsData.content?.text_2_score_with_confidence_play_wit || "Score with Confidence. Play with Precision."}
              </p>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed max-w-xl mx-auto mb-8">
                {cmsData.content?.text_3_calculate_your_international || "Calculate your International Mahjong score instantly using the multi-stage doubling system."}
              </p>
              <Button
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl px-8 py-3 text-sm font-semibold"
                onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })}
              >
                Start Scoring
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Calculator Grid */}
        <div id="calculator" className="container mx-auto max-w-7xl px-6 py-8">
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            
            {/* Left Column - Inputs */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-wrap gap-3"
              >
                <Button variant="outline" size="sm" className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50" onClick={expandAll}>
                  <ChevronDown className="w-4 h-4" /> Expand All
                </Button>
                <Button variant="outline" size="sm" className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50" onClick={collapseAll}>
                  <ChevronUp className="w-4 h-4" /> Collapse All
                </Button>
                <Button variant="outline" size="sm" className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50" onClick={resetCalculator}>
                  <RotateCcw className="w-4 h-4" /> New Game
                </Button>
              </motion.div>

              {/* Stage 1: Base & Bonus Points */}
              <div className="space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#071F1B] px-1">Stage 1: Base & Bonus Points</h2>
                {dynamicScoringData.categories?.map((category: any, index: number) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                  >
                    <CalculatorCategoryCard
                      category={category}
                      state={bonusState}
                      isOpen={expandedCategories.includes(category.id)}
                      onToggle={() => toggleCategory(category.id)}
                      onItemChange={handleBonusChange}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Stage 2: Hand Type & Doubles */}
              <div className="space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#071F1B] px-1">Stage 2: Hand Type & Doubles</h2>
                <InternationalHandTypeSelector
                  playerType={playerType}
                  handType={handType}
                  onPlayerTypeChange={setPlayerType}
                  onHandTypeChange={setHandType}
                />
                <InternationalAdditionalDoubles
                  state={additionalDoubles}
                  onChange={handleAdditionalDoubleChange}
                />
              </div>

            </div>

            {/* Right Column - Sticky Score Summary */}
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="sticky top-24"
              >
                <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4A24C] to-[#0E5B43] flex items-center justify-center">
                        <Calculator className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#071F1B]">Score Summary</h3>
                        <p className="text-sm text-[#071F1B]/50">Live calculation</p>
                      </div>
                    </div>
                  </div>

                  {/* Breakdown Rows */}
                  <div className="space-y-3 border-t border-gray-100 pt-4">
                    <SummaryRow label="Base Mahjong Points" value={`${basePoints}`} />
                    <SummaryRow label="Bonus Points" value={`+${bonusPoints}`} />
                    <div className="border-t border-dashed border-gray-200 my-2"></div>
                    <SummaryRow label="Base Score" value={`${baseScore}`} bold />
                    
                    <div className="pt-4">
                      <SummaryRow label="Player" value={playerType === "mahjong" ? "Mahjong Player" : "Fishing Player"} />
                      <SummaryRow label="Hand" value={handType.replace("-", " ")} />
                      <SummaryRow label="Base Doubles" value={`${handDoubles}x`} />
                      <SummaryRow label="Additional Doubles" value={`+${additionalDoublesCount}x`} />
                      <div className="border-t border-dashed border-gray-200 my-2"></div>
                      <SummaryRow label="Total Doubles" value={`${totalDoubles}x`} bold />
                    </div>
                  </div>

                  {/* Final Score */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-serif text-lg font-bold text-[#071F1B]">Calculated Score</span>
                      <motion.span key={calculatedScore} className="font-serif text-xl font-bold text-[#0E5B43]">
                        {calculatedScore}
                      </motion.span>
                    </div>
                    <div className="flex items-center justify-between bg-[#E7F3EE] rounded-xl p-3">
                      <span className="font-serif text-lg font-bold text-[#0E5B43]">Rounded Score</span>
                      <motion.span key={roundedScore} className="font-serif text-2xl font-bold text-[#0E5B43]">
                        {roundedScore}
                      </motion.span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-2">
                    <Button
                      variant="outline"
                      className="w-full border-[#D4A24C] text-[#0E5B43] hover:bg-[#E7F3EE] rounded-2xl py-3 text-base font-semibold flex items-center justify-center gap-2"
                      onClick={() => navigator.share?.({ title: "My Mahjong Score", text: `I scored ${roundedScore} points in International Mahjong!` })}
                    >
                      <Share2 className="w-5 h-5" /> Share Score
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-gray-200 text-[#071F1B]/60 hover:bg-[#FAF8F2] rounded-2xl py-3 text-base font-semibold flex items-center justify-center gap-2"
                      onClick={resetCalculator}
                    >
                      <RotateCcw className="w-5 h-5" /> Reset Calculator
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white/95 backdrop-blur-xl border-t border-[#D4AF6A]/20 shadow-2xl p-4 pb-safe"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs text-[#071F1B]/50">Rounded Score</p>
                <p className="font-serif text-2xl font-bold text-[#0E5B43]">{roundedScore}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl py-2 text-sm bg-white border-gray-200"
                  onClick={resetCalculator}
                >
                  <RotateCcw className="w-4 h-4 mr-1" /> Reset
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

      </main>

      <SiteFooter />
    </div>
  );
}

function SummaryRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F2]">
      <span className={`text-sm ${bold ? 'font-bold text-[#071F1B]' : 'font-medium text-[#071F1B]/80'}`}>{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-[#0E5B43]' : 'font-medium text-[#071F1B]'}`}>{value}</span>
    </div>
  );
}