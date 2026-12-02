"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Flower2, Wind, Flame, Crown, CircleDot, Layers } from "lucide-react";

interface ScoringItem {
  id: string;
  name: string;
  description?: string;
  type: string;
  points?: number;
  pointsPerUnit?: number;
  min?: number;
  max?: number;
  instantWin?: boolean;
  default: boolean | number;
}

interface ScoringCategory {
  id: string;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  items: ScoringItem[];
}

interface Props {
  category: ScoringCategory;
  state: Record<string, boolean | number>;
  isOpen: boolean;
  onToggle: () => void;
  onItemChange: (id: string, value: boolean | number) => void;
}

const categoryStyles: Record<string, { border: string; iconBg: string }> = {
  flowers: { border: "#F4A8A8", iconBg: "#FDF2F2" },
  winds: { border: "#D4AF6A", iconBg: "#FDF8F0" },
  dragons: { border: "#D4AF6A", iconBg: "#FDF8F0" },
  "winds-dragons": { border: "#D4AF6A", iconBg: "#FDF8F0" },
  gongs: { border: "#6BBAA7", iconBg: "#F0F9F6" },
  suites: { border: "#8B9DC3", iconBg: "#F0F4FA" },
};

const categoryIcons: Record<string, React.ElementType> = {
  flowers: Flower2,
  winds: Wind,
  dragons: Flame,
  "winds-dragons": Crown,
  gongs: CircleDot,
  suites: Layers,
};

function getPotentialPoints(items: ScoringItem[]) {
  return items.reduce((sum, item) => {
    if (item.type === "stepper") {
      return sum + (item.max || 0) * (item.pointsPerUnit || 0);
    }
    return sum + (item.points || 0);
  }, 0);
}

function InlineStepper({ value, min, max, onChange }: {
  value: number; min: number; max: number; onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onChange(Math.max(min, value - 1)); }}
        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 active:bg-gray-100 transition-colors text-lg leading-none"
      >
        &minus;
      </button>
      <span className="w-8 text-center text-sm font-semibold text-[#071F1B] tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onChange(Math.min(max, value + 1)); }}
        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 active:bg-gray-100 transition-colors text-lg leading-none"
      >
        +
      </button>
    </div>
  );
}

function InlineToggle({ checked, onChange }: {
  checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onChange(!checked); }}
      className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${checked ? "bg-[#0E5B43]" : "bg-gray-200"}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? "translate-x-4" : "translate-x-0"}`} />
    </button>
  );
}

export default function CalculatorCategoryCard({ category, state, isOpen, onToggle, onItemChange }: Props) {
  const style = categoryStyles[category.id] || { border: category.color || "#D4AF6A", iconBg: "#FDF8F0" };
  const potentialPoints = getPotentialPoints(category.items);
  const IconComponent = categoryIcons[category.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
      style={{ borderLeftWidth: "4px", borderLeftColor: style.border }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-5 text-left hover:bg-gray-50/50 transition-colors"
      >
        {IconComponent && (
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: style.iconBg }}
          >
            <IconComponent className="w-6 h-6 object-contain" style={{ color: style.border }} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif text-lg font-bold text-[#071F1B]">{category.name}</h3>
            <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-gray-500 tracking-wide">
              {category.items.length} items
            </span>
          </div>
          {category.description && (
            <p className="text-sm text-[#071F1B]/50 mt-1">{category.description}</p>
          )}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="px-3 py-1 rounded-full bg-[#E7F3EE] text-xs font-bold text-[#0E5B43]">
            +{potentialPoints} pts
          </span>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-[#071F1B]/30" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#071F1B]/30" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-0.5">
              {category.items.map((item) => {
                const value = state[item.id];

                if (item.type === "stepper") {
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50/70 transition-colors"
                    >
                      <span className="text-sm font-medium text-[#071F1B]">{item.name}</span>
                      <InlineStepper
                        value={value as number}
                        min={item.min || 0}
                        max={item.max || 10}
                        onChange={(v) => onItemChange(item.id, v)}
                      />
                    </div>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50/70 transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-medium text-[#071F1B] truncate">{item.name}</span>
                      {item.instantWin && (
                        <span className="shrink-0 px-2 py-0.5 rounded bg-amber-100 text-[10px] font-bold text-amber-700">
                          Instant Win
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs font-bold text-[#0E5B43] bg-[#E7F3EE] px-2.5 py-1 rounded-full">
                        +{item.points || 0}
                      </span>
                      <InlineToggle
                        checked={!!value}
                        onChange={(v) => onItemChange(item.id, v)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
