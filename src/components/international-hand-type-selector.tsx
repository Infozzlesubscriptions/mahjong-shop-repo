"use client";

import React from "react";
import { motion } from "framer-motion";

interface Props {
  playerType: "mahjong" | "fishing";
  handType: "pure" | "royal" | "all-honour" | "clean";
  onPlayerTypeChange: (type: "mahjong" | "fishing") => void;
  onHandTypeChange: (type: "pure" | "royal" | "all-honour" | "clean") => void;
}

const HAND_OPTIONS = [
  { id: "pure", label: "Pure Hand" },
  { id: "royal", label: "Royal Honour Hand" },
  { id: "all-honour", label: "All Honour Hand" },
  { id: "clean", label: "Clean Hand" },
] as const;

const DOUBLES_MATRIX = {
  mahjong: { pure: 3, royal: 3, "all-honour": 3, clean: 2 },
  fishing: { pure: 2, royal: 2, "all-honour": 2, clean: 1 },
};

export default function InternationalHandTypeSelector({
  playerType,
  handType,
  onPlayerTypeChange,
  onHandTypeChange,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="font-serif text-lg font-bold text-[#071F1B]">Hand Type (Base Doubles)</h3>
        <p className="text-sm text-[#071F1B]/50 mt-0.5">Select player type and hand type</p>
      </div>

      <div className="p-5 space-y-6">
        {/* Player Type */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-[#071F1B]/40 mb-3 block">Player Type</label>
          <div className="grid grid-cols-2 gap-3">
            {(["mahjong", "fishing"] as const).map((type) => (
              <button
                key={type}
                onClick={() => onPlayerTypeChange(type)}
                className={`px-4 py-3 rounded-xl text-sm font-bold border-2 transition-all duration-150 ${
                  playerType === type
                    ? "border-[#0E5B43] bg-[#0E5B43]/5 text-[#0E5B43]"
                    : "border-gray-200 text-[#071F1B]/60 hover:border-gray-300"
                }`}
              >
                {type === "mahjong" ? "Mahjong Player" : "Fishing Player"}
              </button>
            ))}
          </div>
        </div>

        {/* Hand Type */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-[#071F1B]/40 mb-3 block">Hand Type</label>
          <div className="grid grid-cols-2 gap-3">
            {HAND_OPTIONS.map((option) => {
              const isActive = handType === option.id;
              const doubles = DOUBLES_MATRIX[playerType][option.id];
              return (
                <button
                  key={option.id}
                  onClick={() => onHandTypeChange(option.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-bold border-2 transition-all duration-150 flex items-center justify-between ${
                    isActive
                      ? "border-[#0E5B43] bg-[#0E5B43]/5 text-[#0E5B43]"
                      : "border-gray-200 text-[#071F1B]/60 hover:border-gray-300"
                  }`}
                >
                  <span>{option.label}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isActive ? "bg-[#0E5B43] text-white" : "bg-gray-100 text-gray-500"}`}>
                    {doubles}x
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}