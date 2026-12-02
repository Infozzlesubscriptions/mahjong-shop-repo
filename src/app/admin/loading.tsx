import React from "react";
import { Loader2 } from "lucide-react";

export default function AdminLoading() {
  return (
    <div className="flex h-[calc(100vh-200px)] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-[#D4AF6A]" />
        <p className="text-sm font-serif font-bold text-stone-700 tracking-wide">Loading Admin Panel...</p>
      </div>
    </div>
  );
}
