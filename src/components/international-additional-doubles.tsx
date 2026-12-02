"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface Props {
  state: Record<string, boolean>;
  onChange: (id: string, value: boolean) => void;
}

const ITEMS = [
  { id: "own-flower", label: "Own Flower / Season" },
  { id: "flower-round", label: "Flower of Round" },
  { id: "personal-wind", label: "Personal Wind Pung/Kong" },
  { id: "wind-round", label: "Wind of Round Pung/Kong" },
  { id: "dragon-pung", label: "Dragon Pung/Kong" },
  { id: "three-concealed", label: "Three Concealed Pungs/Kongs" },
];

export default function InternationalAdditionalDoubles({ state, onChange }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="font-serif text-lg font-bold text-[#071F1B]">Additional Doubles</h3>
        <p className="text-sm text-[#071F1B]/50 mt-0.5">Each selected item gives +1 Double</p>
      </div>

      <div className="p-5 space-y-1">
        {ITEMS.map((item) => {
          const isActive = state[item.id] || false;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id, !isActive)}
              className="w-full flex items-center justify-between py-3 px-3 rounded-xl hover:bg-gray-50/70 transition-colors"
            >
              <span className="text-sm font-medium text-[#071F1B]">{item.label}</span>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold text-[#0E5B43] bg-[#E7F3EE] px-2.5 py-1 rounded-full">
                  +1 Double
                </span>
                <div className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${isActive ? "bg-[#0E5B43]" : "bg-gray-200"}`}>
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${isActive ? "translate-x-4" : "translate-x-0"}`} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}