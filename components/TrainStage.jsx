"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrainTrack, Sparkles, BookOpen, Compass, ArrowRight } from "lucide-react";
import VintageTrain from "./VintageTrain";

export default function TrainStage({ onOpenNotebook }) {
  const [wheelRotation, setWheelRotation] = useState(0);

  useEffect(() => {
    // Gentle ambient wheel turn animation
    const interval = setInterval(() => {
      setWheelRotation((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto min-h-[90vh] flex flex-col justify-between py-8 px-4 sm:px-6 select-none">
      {/* Top Station Header */}
      <div className="text-center pt-6 pb-4">
        {/* Railway Line Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE8D6] border border-[#C69234]/40 text-[#8F1D1D] text-xs font-mono font-bold mb-4 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#8F1D1D] animate-ping" />
          <span>KATHMANDU CENTRAL TERMINAL · PLATFORM 01</span>
        </div>

        {/* Main Title */}
        <h1 className="font-serif-vintage text-4xl sm:text-6xl lg:text-7xl font-black text-[#1C1917] tracking-tight leading-none mb-2">
          The Syangdan <span className="text-[#8F1D1D] italic font-normal">Express</span>
        </h1>

        <p className="font-mono text-xs sm:text-sm text-[#4A4641] tracking-wider uppercase font-semibold">
          Full-Stack Web Engineering &bull; FastAPI &bull; Python &bull; Next.js &bull; React
        </p>
      </div>

      {/* Centerpiece: The Vintage Train Diorama with Interactive Posters */}
      <div className="my-auto py-8">
        {/* Playful Marker Arrow Instruction (matching the red arrow from reference image) */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-xs sm:text-sm font-mono font-bold text-[#8F1D1D] bg-[#FAF3DE] px-3.5 py-1.5 rounded-lg border border-[#C69234] shadow-sm flex items-center gap-2">
            <span>Select any carriage window below to open the engineer&apos;s logbook</span>
            <span className="text-[#8F1D1D] text-base font-bold">➔</span>
          </span>
        </div>

        {/* The Train with 4 Taped Window Posters */}
        <div className="w-full overflow-x-auto pb-4 pt-8">
          <div className="min-w-[680px] max-w-4xl mx-auto">
            <VintageTrain
              wheelRotation={wheelRotation}
              onSelectWindow={onOpenNotebook}
            />
          </div>
        </div>
      </div>

      {/* Bottom Quick Jump Station Bar */}
      <div className="pt-6 border-t-2 border-[#8F1D1D]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#4A4641]">
        <div className="flex items-center gap-2">
          <TrainTrack size={16} className="text-[#8F1D1D]" />
          <span>ENGINEER: <strong>SUSMA SYANGDAN</strong> (B.Sc. CSIT)</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => onOpenNotebook("about")}
            className="px-3 py-1.5 rounded bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#1C1917] font-bold transition-colors cursor-pointer shadow-2xs"
          >
            [1] About Log
          </button>
          <button
            onClick={() => onOpenNotebook("projects")}
            className="px-3 py-1.5 rounded bg-[#8F1D1D] text-[#FAF6EE] hover:bg-[#661010] font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1"
          >
            <Sparkles size={12} className="text-[#E0B55E]" />
            <span>[2] Projects CRT</span>
          </button>
          <button
            onClick={() => onOpenNotebook("skills")}
            className="px-3 py-1.5 rounded bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#1C1917] font-bold transition-colors cursor-pointer shadow-2xs"
          >
            [3] Tech Stack
          </button>
          <button
            onClick={() => onOpenNotebook("contact")}
            className="px-3 py-1.5 rounded bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#1C1917] font-bold transition-colors cursor-pointer shadow-2xs"
          >
            [4] Telegraph
          </button>
        </div>
      </div>
    </div>
  );
}
