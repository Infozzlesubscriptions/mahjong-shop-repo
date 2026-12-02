"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  Save,
  Share2,
  ChevronDown,
  ChevronUp,
  History,
  Trash2,
  Calculator,
  X,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CalculatorCategoryCard from "@/components/calculator-category-card";
import staticScoringData from "@/data/mahjong-scoring.json";
import { useCms } from "@/hooks/use-cms";
const heroBg = "/assets/playing-mahjong-table_1781599451923.jpg";

interface ItemState {
  [key: string]: boolean | number;
}

interface HistoryEntry {
  id: string;
  date: string;
  score: number;
  breakdown: { category: string; points: number }[];
}

const STORAGE_KEY = "mahjong-calculator-history";

function getInitialState(scoringData: any): ItemState {
  const state: ItemState = {};
  scoringData.categories?.forEach((cat: any) => {
    cat.items?.forEach((item: any) => {
      state[item.id] = item.default;
    });
  });
  return state;
}

function calculateScore(state: ItemState, scoringData: any) {
  let total = scoringData.basePoints || 0;
  const breakdown: { category: string; points: number }[] = [];
  let instantWin = false;

  scoringData.categories?.forEach((cat: any) => {
    let categoryPoints = 0;
    cat.items?.forEach((item: any) => {
      const value = state[item.id];
      let points = 0;

      switch (item.type) {
        case "stepper":
          points = (value as number) * (item.pointsPerUnit || 0);
          break;
        case "toggle":
        case "chip":
        case "card":
        case "large-card":
          if (value === true) {
            points = item.points || 0;
            if (item.instantWin) instantWin = true;
          }
          break;
      }

      if (points > 0) categoryPoints += points;
    });

    if (categoryPoints > 0) {
      breakdown.push({ category: cat.name, points: categoryPoints });
    }
    total += categoryPoints;
  });

  return { total, breakdown, instantWin };
}

// Generate stable particle data so it doesn't flicker on re-renders
function useParticles() {
  return useMemo(() => {
    const layer1 = Array.from({ length: 30 }).map((_, i) => ({
      key: `l1-${i}`,
      width: 2 + Math.random() * 4,
      height: 2 + Math.random() * 4,
      top: Math.random() * 100,
      left: Math.random() * 100,
      opacity: 0.3 + Math.random() * 0.5,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 5,
    }));

    const layer2 = Array.from({ length: 40 }).map((_, i) => ({
      key: `l2-${i}`,
      width: 1 + Math.random() * 2,
      height: 1 + Math.random() * 2,
      top: Math.random() * 100,
      left: Math.random() * 100,
      opacity: 0.2 + Math.random() * 0.4,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 4,
    }));

    const layer3 = Array.from({ length: 6 }).map((_, i) => ({
      key: `l3-${i}`,
      width: 100 + Math.random() * 200,
      height: 100 + Math.random() * 200,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
    }));

    return { layer1, layer2, layer3 };
  }, []);
}

export default function PointsCalculator() {
  const { data: cmsData } = useCms("points-calculator");
  const dynamicScoringData = cmsData?.content?.SCORING_DATA || cmsData?.content?.DEFAULT_SCORING_DATA || cmsData["scoring-data"] || staticScoringData;
  const heroData = cmsData.hero || {
    title: cmsData?.content?.text_1_points_calculator || "Points Calculator",
    subtitle: cmsData?.content?.text_0_score_with_confidence_pl || "Score with Confidence. Play with Precision."
  };

  const getImageUrl = (url?: string) => {
    if (!url) return heroBg;
    if (url.startsWith("http")) return url;
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}${url}`;
  };

  const [state, setState] = useState<ItemState>(() => getInitialState(dynamicScoringData));
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    dynamicScoringData.categories?.map((c: any) => c.id) || []
  );

  const particles = useParticles();

  const { total, breakdown, instantWin } = useMemo(() => calculateScore(state, dynamicScoringData), [state, dynamicScoringData]);

  useEffect(() => {
    setState(getInitialState(dynamicScoringData));
  }, [dynamicScoringData]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = () => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      score: total,
      breakdown,
    };
    const newHistory = [entry, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const resetCalculator = () => {
    setState(getInitialState(dynamicScoringData));
    setExpandedCategories(dynamicScoringData.categories?.map((c: any) => c.id) || []);
  };

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedCategories(dynamicScoringData.categories?.map((c: any) => c.id) || []);
  };

  const collapseAll = () => {
    setExpandedCategories([]);
  };

  const handleChange = (id: string, value: boolean | number) => {
    setState(prev => ({ ...prev, [id]: value }));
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
          {/* Dark emerald overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, rgba(7,31,27,0.90) 0%, rgba(14,49,40,0.85) 50%, rgba(7,31,27,0.90) 100%)",
            }}
          />

          {/* Gold dust video-like overlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Layer 1: Slow drifting large glow particles */}
            {particles.layer1.map((p) => (
              <span
                key={p.key}
                className="absolute rounded-full"
                style={{
                  width: `${p.width}px`,
                  height: `${p.height}px`,
                  background: "radial-gradient(circle, rgba(212,175,106,0.9) 0%, rgba(212,175,106,0) 70%)",
                  filter: "blur(1px)",
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  opacity: p.opacity,
                  animation: `float ${p.duration}s ease-in-out infinite alternate`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
            {/* Layer 2: Medium shimmer particles */}
            {particles.layer2.map((p) => (
              <span
                key={p.key}
                className="absolute rounded-full bg-[#D4AF6A]"
                style={{
                  width: `${p.width}px`,
                  height: `${p.height}px`,
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  opacity: p.opacity,
                  filter: "blur(0.5px)",
                  animation: `shimmer ${p.duration}s ease-in-out infinite`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
            {/* Layer 3: Subtle gold haze clouds */}
            {particles.layer3.map((p) => (
              <span
                key={p.key}
                className="absolute rounded-full"
                style={{
                  width: `${p.width}px`,
                  height: `${p.height}px`,
                  background: "radial-gradient(circle, rgba(212,175,106,0.14) 0%, rgba(212,175,106,0) 70%)",
                  filter: "blur(40px)",
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  animation: `drift ${p.duration}s ease-in-out infinite alternate`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>

          <style>{`
            @keyframes float {
              0% { transform: translateY(0px) translateX(0px); }
              100% { transform: translateY(-30px) translateX(15px); }
            }
            @keyframes shimmer {
              0%, 100% { opacity: 0.2; transform: scale(1); }
              50% { opacity: 0.7; transform: scale(1.5); }
            }
            @keyframes drift {
              0% { transform: translate(0, 0); }
              100% { transform: translate(50px, -30px); }
            }
          `}</style>

          <div className="relative z-10 container mx-auto max-w-3xl px-6 py-24 md:py-32">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-[#D4AF6A] text-[11px] font-bold uppercase tracking-[0.3em] mb-5">
                {cmsData.content?.text_0_taiwanese_mahjong || "Taiwanese Mahjong"}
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
                {cmsData.content?.text_3_calculate_your_taiwanese_mahjo || "Calculate your Taiwanese Mahjong score instantly. Select your combinations and let the calculator do the math for you."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl px-8 py-3 text-sm font-semibold"
                  onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Start Scoring
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Calculator Grid */}
        <div id="calculator" className="container mx-auto max-w-7xl px-6 py-8">
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            {/* Left Column - Categories */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-wrap gap-3"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50 hover:text-[#071F1B]"
                  onClick={expandAll}
                >
                  <ChevronDown className="w-4 h-4" />
                  Expand All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50 hover:text-[#071F1B]"
                  onClick={collapseAll}
                >
                  <ChevronUp className="w-4 h-4" />
                  Collapse All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50 hover:text-[#071F1B]"
                  onClick={resetCalculator}
                >
                  <RotateCcw className="w-4 h-4" />
                  New Game
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 px-4 py-2 bg-white border-gray-200 rounded-full text-sm font-medium text-[#071F1B] hover:bg-gray-50 hover:text-[#071F1B]"
                  onClick={() => setShowHistory(!showHistory)}
                >
                  <History className="w-4 h-4" />
                  History ({history.length})
                </Button>
              </motion.div>

              {/* Categories */}
              <div className="space-y-4">
                {dynamicScoringData.categories?.map((category: any, index: number) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                  >
                    <CalculatorCategoryCard
                      category={category}
                      state={state}
                      isOpen={expandedCategories.includes(category.id)}
                      onToggle={() => toggleCategory(category.id)}
                      onItemChange={handleChange}
                    />
                  </motion.div>
                ))}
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
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4A24C] to-[#0E5B43] flex items-center justify-center">
                        <Calculator className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#071F1B]">Score Summary</h3>
                        <p className="text-sm text-[#071F1B]/50">Real-time calculation</p>
                      </div>
                    </div>
                    {instantWin && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Instant Win!
                      </motion.span>
                    )}
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-3 border-t border-gray-100 pt-4">
                    {breakdown.length === 0 ? (
                      <p className="text-center text-[#071F1B]/40 py-8 text-sm">
                        Select scoring items to see breakdown
                      </p>
                    ) : (
                      breakdown.map((item, i) => (
                        <motion.div
                          key={item.category}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F2]"
                        >
                          <span className="font-medium text-[#071F1B] text-sm">{item.category}</span>
                          <span className="font-bold text-[#0E5B43] text-base">+{item.points}</span>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {/* Base Points */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#E7F3EE]">
                    <span className="font-medium text-[#071F1B] text-sm">Base Score</span>
                    <span className="font-bold text-[#0E5B43] text-base">+{dynamicScoringData.basePoints || 0}</span>
                  </div>

                  {/* Total */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-lg font-bold text-[#071F1B]">TOTAL SCORE</span>
                      <motion.span
                        key={total}
                        className="font-serif text-2xl font-bold text-[#0E5B43]"
                      >
                        {total} Points
                      </motion.span>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button
                        className="w-full bg-[#0E5B43] hover:bg-[#0E5B43]/90 text-white rounded-2xl py-3 text-base font-semibold flex items-center justify-center gap-2"
                        onClick={saveToHistory}
                      >
                        <Save className="w-5 h-5" />
                        Save Result
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-[#D4A24C] text-[#0E5B43] hover:bg-[#E7F3EE] rounded-2xl py-3 text-base font-semibold flex items-center justify-center gap-2"
                        onClick={() => navigator.share?.({ title: "My Mahjong Score", text: `I scored ${total} points in Taiwanese Mahjong!` })}
                      >
                        <Share2 className="w-5 h-5" />
                        Share Score
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-gray-200 text-[#071F1B]/60 hover:bg-[#FAF8F2] rounded-2xl py-3 text-base font-semibold flex items-center justify-center gap-2"
                        onClick={resetCalculator}
                      >
                        <RotateCcw className="w-5 h-5" />
                        Reset Calculator
                      </Button>
                    </div>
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
                <p className="text-xs text-[#071F1B]/50">Current Score</p>
                <p className="font-serif text-2xl font-bold text-[#0E5B43]">{total} Points</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl py-2 text-sm bg-white border-gray-200"
                  onClick={resetCalculator}
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
                <Button
                  className="flex-1 bg-[#0E5B43] hover:bg-[#0E5B43]/90 text-white rounded-xl py-2 text-sm"
                  onClick={saveToHistory}
                >
                  <Save className="w-4 h-4 mr-1" />
                  Calculate
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* History Modal */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowHistory(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] flex flex-col"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                  <h3 className="font-serif text-xl font-bold text-[#071F1B]">Score History</h3>
                  <div className="flex items-center gap-2">
                    {history.length > 0 && (
                      <button
                        onClick={clearHistory}
                        className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Clear All
                      </button>
                    )}
                    <button
                      onClick={() => setShowHistory(false)}
                      className="p-2 rounded-full text-[#071F1B]/50 hover:bg-[#FAF8F2] transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="overflow-y-auto flex-1 p-4">
                  {history.length === 0 ? (
                    <div className="text-center py-12 text-[#071F1B]/50">
                      <Calculator className="w-12 h-12 mx-auto mb-4 text-[#D4AF6A]/30" />
                      <p>No saved games yet</p>
                      <p className="text-sm mt-2">Complete a calculation and save to see history</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {history.map((entry, i) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          className="p-4 rounded-2xl bg-[#FAF8F2] border border-gray-100"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-[#0E5B43] text-lg">{entry.score} Points</span>
                            <span className="text-xs text-[#071F1B]/40">{entry.date}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {entry.breakdown.map(b => (
                              <span
                                key={b.category}
                                className="px-2 py-1 rounded-full text-xs bg-white border border-gray-100 text-[#071F1B]/70"
                              >
                                {b.category}: +{b.points}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}