"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ChevronRight, ChevronLeft } from "lucide-react";

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CHANNELS = [
  {
    channel: "CH 01",
    freq: "FASTAPI · REACT",
    title: "Nepali Recipe Generator",
    type: "Full-Stack Web Application",
    description: "An interactive culinary platform that generates authentic Nepali recipes based on available household ingredients. Features intelligent ingredient matching logic, traditional spice combinations, and structured step-by-step cooking workflows.",
    tags: ["Python", "FastAPI", "React", "SQL", "REST API"],
    github: "https://github.com/salinanepal/recipe-generator",
  },
  {
    channel: "CH 02",
    freq: "REACT · TYPESCRIPT",
    title: "Expense Tracker",
    type: "Personal Finance & Analytics",
    description: "A comprehensive personal finance application for tracking daily income, expenses, and monthly budget categories with real-time analytics, persistent transaction history, and intuitive financial summaries.",
    tags: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/susma-w12/expense-tracker",
  },
  {
    channel: "CH 03",
    freq: "REACT · REST API",
    title: "Weather App",
    type: "Real-Time Forecasting App",
    description: "A responsive weather forecasting application that delivers accurate real-time atmospheric data, multi-day forecasts, temperature metrics, and location-based weather tracking through a clean, modern interface.",
    tags: ["React", "JavaScript", "REST APIs", "Tailwind CSS"],
    github: "https://github.com/susma-w12/weather-app",
  },
];

export default function RetroCrtTerminal() {
  const [currentChannelIdx, setCurrentChannelIdx] = useState(0);
  const [knobRotation, setKnobRotation] = useState(0);
  const [flicker, setFlicker] = useState(false);

  const currentProject = CHANNELS[currentChannelIdx];

  const changeChannel = (dir = 1) => {
    setFlicker(true);
    setKnobRotation((prev) => prev + (dir * 45));
    setTimeout(() => {
      setCurrentChannelIdx((prev) => {
        if (dir > 0) {
          return (prev + 1) % CHANNELS.length;
        } else {
          return (prev - 1 + CHANNELS.length) % CHANNELS.length;
        }
      });
      setFlicker(false);
    }, 120);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-1 select-none">
      {/* Retro Red CRT Television Frame (Clean & Compact) */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] p-2 sm:p-3.5 shadow-xl border-2 sm:border-3 border-[#661010] text-stone-100">
        
        {/* TV Highlights & Corner Accents */}
        <div className="absolute top-1.5 left-2 w-1.5 h-1.5 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute bottom-1.5 left-2 w-1.5 h-1.5 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute bottom-1.5 right-2 w-1.5 h-1.5 rounded-full bg-[#E0B55E]/40" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3 items-center">
          {/* --- CRT SCREEN (9 COLS) --- */}
          <div className="md:col-span-9 relative min-w-0">
            {/* Curved CRT Bezel */}
            <div className="rounded-xl bg-[#1E1B18] p-1.5 sm:p-2.5 shadow-inner border border-stone-800">
              <div className={`crt-screen rounded-lg p-2.5 sm:p-3.5 min-h-[190px] sm:min-h-[210px] flex flex-col justify-between transition-opacity duration-100 ${flicker ? "opacity-20" : "opacity-100"}`}>
                
                <div className="relative z-10">
                  {/* Channel Frequency Header */}
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-emerald-400 border-b border-emerald-900/50 pb-1 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-800 text-[9px] sm:text-[10px]">
                        {currentProject.channel}
                      </span>
                      <span className="tracking-wider text-[9px] sm:text-[10px] text-stone-300">
                        {currentProject.freq}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[9px] text-emerald-400/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>ONLINE</span>
                    </div>
                  </div>

                  {/* Project Title */}
                  <h4 className="font-serif-vintage text-base sm:text-xl font-black text-amber-100 mb-0.5 leading-tight">
                    {currentProject.title}
                  </h4>
                  <span className="text-[9px] sm:text-[10px] font-mono text-amber-300/80 uppercase tracking-widest block mb-1">
                    {currentProject.type}
                  </span>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs font-sans text-stone-300 leading-relaxed mb-2 line-clamp-3 sm:line-clamp-none">
                    {currentProject.description}
                  </p>
                </div>

                {/* Stamped Tag Badges & View Repo Button */}
                <div className="relative z-10 pt-1.5 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1">
                    {currentProject.tags.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-1.5 py-0.5 rounded bg-stone-900/80 text-[8px] sm:text-[9px] font-mono text-[#E0B55E] border border-stone-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 rounded bg-[#B91C1C] hover:bg-[#DC2626] text-white text-[10px] sm:text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
                  >
                    <GithubIcon size={12} />
                    <span>View Repo</span>
                    <ExternalLink size={9} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* --- TV CONTROL PANEL (3 COLS) --- */}
          <div className="md:col-span-3 flex flex-row md:flex-col items-center justify-between sm:justify-around gap-2 p-2 bg-[#EFE8D6] rounded-xl border border-[#661010] text-[#1C1917] shadow-inner">
            {/* Speaker Grille Slits */}
            <div className="w-full hidden md:flex flex-col gap-1 py-0.5">
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
            </div>

            {/* Rotary Channel Knob */}
            <div className="flex flex-col items-center">
              <span className="text-[7px] sm:text-[8px] font-mono uppercase tracking-wider text-stone-700 font-bold mb-0.5">
                CHANNEL DIAL
              </span>
              <button
                onClick={() => changeChannel(1)}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-stone-200 via-stone-400 to-stone-600 border border-stone-800 shadow-md flex items-center justify-center relative cursor-pointer active:scale-95 transition-transform"
                title="Click to change project channel"
              >
                {/* Pointer Notch */}
                <motion.div
                  animate={{ rotate: knobRotation }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-full h-full flex items-start justify-center pt-0.5"
                >
                  <div className="w-1 h-2 sm:h-2.5 bg-[#8F1D1D] rounded-full shadow-xs" />
                </motion.div>
                <div className="absolute w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full bg-stone-300 border border-stone-500" />
              </button>
            </div>

            {/* Quick Next / Prev Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => changeChannel(-1)}
                className="p-1 rounded bg-stone-200 hover:bg-[#8F1D1D] hover:text-white text-stone-800 transition-colors cursor-pointer border border-stone-400 shadow-2xs"
                title="Previous Channel"
              >
                <ChevronLeft size={13} />
              </button>
              <button
                onClick={() => changeChannel(1)}
                className="p-1 rounded bg-stone-200 hover:bg-[#8F1D1D] hover:text-white text-stone-800 transition-colors cursor-pointer border border-stone-400 shadow-2xs"
                title="Next Channel"
              >
                <ChevronRight size={13} />
              </button>
            </div>

            {/* Channel Display Indicator */}
            <div className="bg-[#1C1917] text-[#E0B55E] px-2 py-0.5 rounded border border-stone-600 font-mono text-[9px] sm:text-[10px] font-bold">
              {currentProject.channel} / 03
            </div>
          </div>
        </div>

        {/* Vintage TV Legs */}
        <div className="flex justify-between px-6 sm:px-10 -mb-4 pt-1 pointer-events-none">
          <div className="w-2.5 sm:w-3 h-4 sm:h-5 bg-stone-800 rotate-[18deg] rounded-b shadow-md border-t border-stone-900" />
          <div className="w-2.5 sm:w-3 h-4 sm:h-5 bg-stone-800 rotate-[-18deg] rounded-b shadow-md border-t border-stone-900" />
        </div>
      </div>
    </div>
  );
}
