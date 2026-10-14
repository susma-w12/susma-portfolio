"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Terminal, Sparkles, ChevronRight, ChevronLeft, Tv } from "lucide-react";

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CHANNELS = [
  {
    channel: "CH 01",
    freq: "FASTAPI · MYSQL",
    title: "Authentic Nepali Recipe Generator",
    type: "Full-Stack Web Application",
    badge: "RECOMMENDED DISH",
    description: "An interactive culinary platform that generates authentic Nepali recipes based on available household ingredients. Features intelligent ingredient validation, traditional spice matching logic, and structured cooking workflows.",
    apiEndpoint: "GET /api/v1/recipes/recommend?spice=timur&base=dal",
    statusResponse: '{"status": 200, "dish": "Thakali Dal Bhat", "prep_time": "35m"}',
    tags: ["Python", "FastAPI", "React", "MySQL", "REST API"],
    github: "https://github.com/susma-w12",
    features: [
      "Smart ingredient validation & traditional Nepali recipe search engine.",
      "RESTful FastAPI backend handling recommendation logic & structured meal data.",
      "Responsive React frontend for seamless step-by-step cooking instructions."
    ],
  },
  {
    channel: "CH 02",
    freq: "REACT · STATE",
    title: "Modern E-Commerce Platform",
    type: "Frontend Architecture",
    badge: "CART WORKFLOW",
    description: "A fully interactive online shopping experience designed with modular React components, dynamic product filtering, real-time cart state management, and a clean, responsive user interface.",
    apiEndpoint: "POST /cart/items { id: 104, qty: 1 }",
    statusResponse: '{"cart_total": "$149.00", "items_count": 3, "state": "synced"}',
    tags: ["React", "JavaScript (ES6+)", "Tailwind CSS", "State Management"],
    github: "https://github.com/susma-w12",
    features: [
      "Interactive product catalog with real-time category filtering.",
      "Client-side state management for persistent shopping cart workflows.",
      "Fully responsive layout optimized across mobile and desktop viewports."
    ],
  },
  {
    channel: "CH 03",
    freq: "NEXT.JS 16 · TURBOPACK",
    title: "The Syangdan Express",
    type: "Retro-Editorial Web Experience",
    badge: "60 FPS ENGINE",
    description: "A bespoke retro-editorial portfolio built around a vintage steam train journey metaphor. Engineered for high performance on low-spec hardware without heavy WebGL memory leaks.",
    apiEndpoint: "GET /transit/train?station=cargo&spec=4gb_ram",
    statusResponse: '{"fps": 60, "ram_usage": "38MB", "status": "on_schedule"}',
    tags: ["Next.js App Router", "Tailwind CSS v4", "Framer Motion", "SVG Engine"],
    github: "https://github.com/susma-w12",
    features: [
      "Panoramic train diorama with interactive window posters.",
      "Open ring-binder notebook transition inspired by tactile editorial print.",
      "Interactive CRT monitor with analog channel switching dials."
    ],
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
    <div className="w-full max-w-2xl mx-auto my-4 select-none">
      {/* Hand-drawn marker callout pointing to the TV (matching user screenshot) */}
      <div className="flex items-center gap-2 mb-2 text-xs font-mono font-bold text-[#8F1D1D]">
        <Tv size={16} />
        <span>INTERACTIVE FULL-STACK TERMINAL MONITOR</span>
        <span className="text-[#C69234]">· CLICK DIAL TO FLIP CHANNELS</span>
      </div>

      {/* Retro Red CRT Television Frame */}
      <div className="relative rounded-[28px] bg-gradient-to-b from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] p-4 sm:p-6 shadow-2xl border-4 border-[#661010] text-stone-100">
        {/* Antenna */}
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center gap-6 pointer-events-none z-0">
          <div className="w-0.5 h-8 bg-stone-400 rotate-[-22deg] origin-bottom shadow-sm" />
          <div className="w-0.5 h-10 bg-stone-400 rotate-[22deg] origin-bottom shadow-sm" />
        </div>

        {/* TV Highlights & Corner Screws */}
        <div className="absolute top-2 left-3 w-2 h-2 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute top-2 right-3 w-2 h-2 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute bottom-2 left-3 w-2 h-2 rounded-full bg-[#E0B55E]/40" />
        <div className="absolute bottom-2 right-3 w-2 h-2 rounded-full bg-[#E0B55E]/40" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* --- CRT SCREEN (9 COLS) --- */}
          <div className="md:col-span-9 relative">
            {/* Curved CRT Bezel */}
            <div className="rounded-[20px] bg-[#1E1B18] p-3 shadow-inner border-2 border-stone-800">
              <div className={`crt-screen rounded-[14px] p-4 min-h-[300px] flex flex-col justify-between transition-opacity duration-100 ${flicker ? "opacity-20" : "opacity-100"}`}>
                
                {/* Taped Notepad on TV (direct nod to reference image) */}
                <div className="relative z-10">
                  <div className="inline-block bg-[#FAF3DE] text-[#1C1917] px-3 py-1 rounded shadow-md border border-[#D6CCB8] text-[10px] font-mono tracking-tight -rotate-1 mb-3">
                    <span className="font-bold text-[#8F1D1D]">Try changing the channel ➔</span> (Click knobs on right)
                  </div>

                  {/* Channel Frequency Header */}
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-400 border-b border-emerald-900/50 pb-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-800">
                        {currentProject.channel}
                      </span>
                      <span className="tracking-widest text-[11px] text-stone-300">
                        {currentProject.freq}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-400/80">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>ONLINE</span>
                    </div>
                  </div>

                  {/* Project Title */}
                  <h4 className="font-serif-vintage text-xl sm:text-2xl font-black text-amber-100 mb-1 leading-tight">
                    {currentProject.title}
                  </h4>
                  <span className="text-[11px] font-mono text-amber-300/80 uppercase tracking-widest block mb-2">
                    {currentProject.type}
                  </span>

                  {/* Description */}
                  <p className="text-xs font-sans text-stone-300 leading-relaxed mb-3">
                    {currentProject.description}
                  </p>

                  {/* Live Mock API Terminal Readout */}
                  <div className="bg-[#0A0D12] p-2.5 rounded border border-emerald-900/60 font-mono text-[10px] text-emerald-300 space-y-1 mb-3 shadow-inner">
                    <div className="flex items-center gap-1.5 text-stone-400">
                      <Terminal size={12} className="text-emerald-400" />
                      <span>{currentProject.apiEndpoint}</span>
                    </div>
                    <div className="text-emerald-400/90 pl-3">
                      ↳ {currentProject.statusResponse}
                    </div>
                  </div>
                </div>

                {/* Stamped Tag Badges & Links */}
                <div className="relative z-10 pt-2 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {currentProject.tags.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-stone-900/80 text-[10px] font-mono text-[#E0B55E] border border-stone-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1 rounded bg-[#B91C1C] hover:bg-[#DC2626] text-white text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
                  >
                    <GithubIcon size={13} />
                    <span>View Repo</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* --- TV CONTROL PANEL (3 COLS) --- */}
          <div className="md:col-span-3 flex flex-row md:flex-col items-center justify-between gap-4 p-2 bg-[#EFE8D6] rounded-xl border-2 border-[#661010] text-[#1C1917] shadow-inner">
            {/* Speaker Grille Slits */}
            <div className="w-full hidden md:flex flex-col gap-1 py-1">
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
              <div className="w-full h-1 bg-stone-700/30 rounded-full" />
            </div>

            {/* Rotary Channel Knob 1 */}
            <div className="flex flex-col items-center">
              <span className="text-[9px] font-mono uppercase tracking-wider text-stone-700 font-bold mb-1">
                CHANNEL DIAL
              </span>
              <button
                onClick={() => changeChannel(1)}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-stone-200 via-stone-400 to-stone-600 border-2 border-stone-800 shadow-md flex items-center justify-center relative cursor-pointer active:scale-95 transition-transform"
                title="Click to change project channel"
              >
                {/* Pointer Notch */}
                <motion.div
                  animate={{ rotate: knobRotation }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-full h-full flex items-start justify-center pt-1"
                >
                  <div className="w-1.5 h-3.5 bg-[#8F1D1D] rounded-full shadow-xs" />
                </motion.div>
                <div className="absolute w-6 h-6 rounded-full bg-stone-300 border border-stone-500" />
              </button>
            </div>

            {/* Quick Next / Prev Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeChannel(-1)}
                className="p-1.5 rounded-lg bg-stone-200 hover:bg-[#8F1D1D] hover:text-white text-stone-800 transition-colors cursor-pointer border border-stone-400 shadow-2xs"
                title="Previous Channel"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => changeChannel(1)}
                className="p-1.5 rounded-lg bg-stone-200 hover:bg-[#8F1D1D] hover:text-white text-stone-800 transition-colors cursor-pointer border border-stone-400 shadow-2xs"
                title="Next Channel"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Channel Display Indicator */}
            <div className="bg-[#1C1917] text-[#E0B55E] px-2.5 py-1 rounded border border-stone-600 font-mono text-[11px] font-bold">
              {currentProject.channel} / 03
            </div>
          </div>
        </div>

        {/* Vintage TV Legs */}
        <div className="flex justify-between px-10 -mb-7 pt-2 pointer-events-none">
          <div className="w-3.5 h-8 bg-stone-800 rotate-[18deg] rounded-b shadow-md border-t border-stone-900" />
          <div className="w-3.5 h-8 bg-stone-800 rotate-[-18deg] rounded-b shadow-md border-t border-stone-900" />
        </div>
      </div>
    </div>
  );
}
