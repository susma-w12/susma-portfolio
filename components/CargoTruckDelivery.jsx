"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  Terminal, 
  Cpu, 
  BookOpen, 
  Send, 
  RotateCcw, 
  FastForward, 
  Sparkles,
  ArrowRight
} from "lucide-react";

const CARGO_CRATES = [
  {
    id: "about",
    code: "EXP-01",
    title: "About Me",
    subtitle: "Dossier · Profile",
    icon: Package,
    color: "#FAF3DE",
    border: "#C69234",
    tag: "STAMPED #01",
    stamp: "KATHMANDU · BIO",
    accent: "#8F1D1D",
  },
  {
    id: "projects",
    code: "EXP-02",
    title: "Projects",
    subtitle: "Full-Stack Manifest",
    icon: Terminal,
    color: "#8F1D1D",
    border: "#E0B55E",
    tag: "CRT TERMINAL",
    stamp: "FASTAPI · REACT",
    accent: "#FAF6EE",
    isCrimson: true,
  },
  {
    id: "skills",
    code: "EXP-03",
    title: "Skills",
    subtitle: "Toolbox & Apparatus",
    icon: Cpu,
    color: "#FAF3DE",
    border: "#C69234",
    tag: "DIAGNOSTICS",
    stamp: "PYTHON · SQL",
    accent: "#8F1D1D",
  },
  {
    id: "blogs",
    code: "EXP-04",
    title: "Dev Logbook",
    subtitle: "Handwritten Journey",
    icon: BookOpen,
    color: "#8F1D1D",
    border: "#E0B55E",
    tag: "PEN INK REFLECTIONS",
    stamp: "CAVEAT · INK",
    accent: "#FAF6EE",
    isCrimson: true,
  },
  {
    id: "contact",
    code: "EXP-05",
    title: "Contact",
    subtitle: "Telegraph Wire",
    icon: Send,
    color: "#FAF3DE",
    border: "#C69234",
    tag: "DISPATCH FREQUENCY",
    stamp: "CONNECT & BUILD",
    accent: "#8F1D1D",
  },
];

// Detailed Vintage SVG Delivery Truck
const VintageTruck = ({ isMoving }) => (
  <div className="relative w-72 sm:w-96 h-36 sm:h-44 select-none drop-shadow-xl">
    <svg viewBox="0 0 380 180" fill="none" className="w-full h-full">
      {/* Exhaust Smoke Puffs */}
      {isMoving && (
        <g className="animate-pulse">
          <circle cx="35" cy="115" r="7" fill="#E5E7EB" opacity="0.6" />
          <circle cx="20" cy="108" r="10" fill="#E5E7EB" opacity="0.4" />
          <circle cx="5" cy="100" r="14" fill="#E5E7EB" opacity="0.25" />
        </g>
      )}

      {/* Exhaust Pipe */}
      <rect x="42" y="112" width="22" height="6" rx="2" fill="#4B5563" />
      <path d="M42 112 L36 116" stroke="#374151" strokeWidth="4" />

      {/* Truck Chassis Frame (Iron) */}
      <rect x="50" y="116" width="310" height="12" rx="3" fill="#1F2937" stroke="#111827" strokeWidth="2" />

      {/* Wooden Cargo Bed (Rear) */}
      <g>
        {/* Cargo Bed Slats */}
        <rect x="55" y="55" width="205" height="62" rx="4" fill="#854D0E" stroke="#583101" strokeWidth="2.5" />
        {/* Horizontal Wooden Planks */}
        <line x1="55" y1="75" x2="260" y2="75" stroke="#713F12" strokeWidth="2" />
        <line x1="55" y1="95" x2="260" y2="95" stroke="#713F12" strokeWidth="2" />
        {/* Vertical Reinforcing Iron Stakes */}
        <rect x="62" y="50" width="8" height="68" rx="1.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="110" y="50" width="8" height="68" rx="1.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="160" y="50" width="8" height="68" rx="1.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="210" y="50" width="8" height="68" rx="1.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="252" y="50" width="8" height="68" rx="1.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        {/* Brass Corner Fasteners */}
        <circle cx="66" cy="54" r="2" fill="#FBBF24" />
        <circle cx="114" cy="54" r="2" fill="#FBBF24" />
        <circle cx="164" cy="54" r="2" fill="#FBBF24" />
        <circle cx="214" cy="54" r="2" fill="#FBBF24" />
        <circle cx="256" cy="54" r="2" fill="#FBBF24" />
        {/* Tailgate Stencil Stamp */}
        <rect x="90" y="70" width="125" height="18" rx="2" fill="#FEF3C7" opacity="0.9" stroke="#B45309" strokeWidth="1" />
        <text x="152" y="83" fill="#8F1D1D" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          KATHMANDU FREIGHT
        </text>
      </g>

      {/* Truck Cabin (Vintage Crimson & Cream) */}
      <g>
        {/* Main Cab Body */}
        <path
          d="M260 55 L285 30 L335 30 L355 60 L365 78 L365 116 L260 116 Z"
          fill="#8F1D1D"
          stroke="#5E1212"
          strokeWidth="3"
        />
        {/* Cream Rounded Cab Roof Visor */}
        <path d="M280 28 L340 28 L345 34 L275 34 Z" fill="#FAF3DE" stroke="#D6CCB8" strokeWidth="1.5" />

        {/* Vintage Windshield (Split-Screen Glass) */}
        <path
          d="M288 38 L330 38 L346 64 L295 64 Z"
          fill="#E0F2FE"
          stroke="#374151"
          strokeWidth="2"
          opacity="0.85"
        />
        {/* Split screen mullion */}
        <line x1="312" y1="38" x2="318" y2="64" stroke="#8F1D1D" strokeWidth="2.5" />

        {/* Side Door Window */}
        <rect x="272" y="42" width="18" height="22" rx="2" fill="#BAE6FD" stroke="#5E1212" strokeWidth="1.5" opacity="0.75" />

        {/* Chrome Door Handle */}
        <rect x="270" y="72" width="10" height="3" rx="1" fill="#E5E7EB" stroke="#4B5563" strokeWidth="0.8" />

        {/* Hood & Front Grille (Polished Brass / Iron) */}
        <path d="M355 60 L368 75 L368 116 L355 116 Z" fill="#781717" />
        <rect x="360" y="80" width="8" height="34" rx="2" fill="#C69234" stroke="#92400E" strokeWidth="1.5" />
        <line x1="364" y1="84" x2="364" y2="110" stroke="#78350F" strokeWidth="1.5" />

        {/* Large Round Brass Headlight */}
        <circle cx="366" cy="88" r="7" fill="#FEF08A" stroke="#C69234" strokeWidth="2" />
        <circle cx="366" cy="88" r="4.5" fill="#FFFBEB" />
        {/* Headlight Light Cone (Soft Glow) */}
        <path d="M373 88 L380 84 L380 92 Z" fill="#FEF08A" opacity="0.7" />

        {/* Heavy Front Chrome Bumper */}
        <rect x="358" y="112" width="16" height="8" rx="3" fill="#D1D5DB" stroke="#4B5563" strokeWidth="1.5" />
      </g>

      {/* Front & Rear Heavy Mudguards (Fenders) */}
      <path d="M80 118 A 28 28 0 0 1 140 118" stroke="#5E1212" strokeWidth="6" fill="none" />
      <path d="M295 118 A 28 28 0 0 1 355 118" stroke="#5E1212" strokeWidth="6" fill="none" />

      {/* Rotating Wheels */}
      {/* Rear Wheel */}
      <g className={isMoving ? "animate-spin origin-[110px_128px]" : ""}>
        <circle cx="110" cy="128" r="22" fill="#1C1917" stroke="#0C0A09" strokeWidth="3" />
        <circle cx="110" cy="128" r="14" fill="#78716C" stroke="#44403C" strokeWidth="1.5" />
        <circle cx="110" cy="128" r="6" fill="#C69234" stroke="#92400E" strokeWidth="1" />
        <line x1="96" y1="128" x2="124" y2="128" stroke="#E5E7EB" strokeWidth="1.5" />
        <line x1="110" y1="114" x2="110" y2="142" stroke="#E5E7EB" strokeWidth="1.5" />
      </g>

      {/* Front Wheel */}
      <g className={isMoving ? "animate-spin origin-[325px_128px]" : ""}>
        <circle cx="325" cy="128" r="22" fill="#1C1917" stroke="#0C0A09" strokeWidth="3" />
        <circle cx="325" cy="128" r="14" fill="#78716C" stroke="#44403C" strokeWidth="1.5" />
        <circle cx="325" cy="128" r="6" fill="#C69234" stroke="#92400E" strokeWidth="1" />
        <line x1="311" y1="128" x2="339" y2="128" stroke="#E5E7EB" strokeWidth="1.5" />
        <line x1="325" y1="114" x2="325" y2="142" stroke="#E5E7EB" strokeWidth="1.5" />
      </g>
    </svg>
  </div>
);

export default function CargoTruckDelivery({ onSelectCargo }) {
  // Phase sequence: "entering" -> "unloading" -> "departing" -> "unloaded"
  const [phase, setPhase] = useState("entering");
  const [unloadedCount, setUnloadedCount] = useState(0);

  const startSequence = () => {
    setPhase("entering");
    setUnloadedCount(0);
  };

  const skipToEnd = () => {
    setPhase("unloaded");
    setUnloadedCount(CARGO_CRATES.length);
  };

  useEffect(() => {
    if (phase === "entering") {
      // Truck drives in from left and parks at center
      const t1 = setTimeout(() => {
        setPhase("unloading");
      }, 1400);
      return () => clearTimeout(t1);
    }

    if (phase === "unloading") {
      // Crates drop sequentially onto the platform
      const intervals = [];
      CARGO_CRATES.forEach((_, idx) => {
        const t = setTimeout(() => {
          setUnloadedCount((prev) => Math.max(prev, idx + 1));
        }, (idx + 1) * 280);
        intervals.push(t);
      });

      // After all crates are dropped, truck departs
      const tDepart = setTimeout(() => {
        setPhase("departing");
      }, CARGO_CRATES.length * 280 + 700);

      return () => {
        intervals.forEach(clearTimeout);
        clearTimeout(tDepart);
      };
    }

    if (phase === "departing") {
      // Truck accelerates away and disappears to right
      const tDone = setTimeout(() => {
        setPhase("unloaded");
      }, 1200);
      return () => clearTimeout(tDone);
    }
  }, [phase]);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center select-none py-2 px-2 sm:px-4">
      {/* Top Controls Bar */}
      <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-[#8F1D1D]/15 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8F1D1D] animate-ping" />
          <span className="font-bold text-[#8F1D1D] uppercase tracking-wider text-[11px] sm:text-xs">
            {phase === "entering" && "FREIGHT TRUCK EN ROUTE TO PLATFORM..."}
            {phase === "unloading" && "UNLOADING 5 CARGO CRATES ONTO DOCK..."}
            {phase === "departing" && "DELIVERY COMPLETE · TRUCK DISPATCHING..."}
            {phase === "unloaded" && "FREIGHT MANIFEST UNLOADED · CLICK CRATE TO BOARD"}
          </span>
        </div>

        {/* Skip / Replay Controls */}
        <div className="flex items-center gap-2">
          {phase !== "unloaded" ? (
            <button
              onClick={skipToEnd}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 text-[11px]"
              title="Skip delivery animation"
            >
              <FastForward size={12} />
              <span>Skip Delivery ➔</span>
            </button>
          ) : (
            <button
              onClick={startSequence}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 text-[11px]"
              title="Watch truck deliver crates again"
            >
              <RotateCcw size={12} />
              <span>Replay Delivery ↺</span>
            </button>
          )}
        </div>
      </div>

      {/* Delivery Bay / Road Track Section */}
      <div className="relative w-full h-40 sm:h-48 overflow-hidden rounded-2xl bg-gradient-to-b from-[#EFE8D6] via-[#FAF3DE] to-[#E5DCC5] border-2 border-[#C69234]/40 shadow-inner flex items-center justify-center">
        {/* Cobblestone / Asphalt Road Texture */}
        <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-12 bg-[#292524] border-t-2 border-[#1C1917]">
          {/* Dashed Road Markings */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 border-t-2 border-dashed border-[#FBBF24]/60" />
        </div>

        {/* Wooden Loading Dock Edge (Foreground) */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#78350F] border-t border-[#B45309] shadow-sm z-10" />

        {/* Moving Vintage Delivery Truck */}
        <AnimatePresence>
          {(phase === "entering" || phase === "unloading" || phase === "departing") && (
            <motion.div
              key="cargo-truck"
              initial={{ x: "-130%" }}
              animate={
                phase === "entering"
                  ? { x: "0%", transition: { duration: 1.35, ease: [0.25, 1, 0.5, 1] } }
                  : phase === "unloading"
                  ? { x: "0%" }
                  : { x: "140%", transition: { duration: 1.15, ease: [0.45, 0, 0.75, 1] } }
              }
              exit={{ x: "140%" }}
              className="absolute z-20"
            >
              <VintageTruck isMoving={phase === "entering" || phase === "departing"} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* When truck is gone, show Warehouse Delivery Dock Signboard */}
        {phase === "unloaded" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="text-center z-10 space-y-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C1917] text-[#FAF6EE] font-mono text-xs font-bold border border-[#C69234] shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>CARGO MANIFEST DELIVERED TO PLATFORM · ALL 5 CRATES READY</span>
            </div>
            <p className="text-[11px] sm:text-xs font-mono text-[#78350F] font-semibold">
              Select any wooden shipping crate below to unseal and board the dossier ➔
            </p>
          </motion.div>
        )}
      </div>

      {/* ========================================================
          5 UNLOADED CARGO CRATES (TACTILE INTERACTIVE GRID)
          ======================================================== */}
      <div className="w-full mt-4 sm:mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {CARGO_CRATES.map((crate, idx) => {
            const isUnloaded = unloadedCount > idx || phase === "unloaded";
            const Icon = crate.icon;

            return (
              <AnimatePresence key={crate.id}>
                {isUnloaded ? (
                  <motion.div
                    initial={{ opacity: 0, y: -30, scale: 0.85 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 18,
                        bounce: 0.35,
                      },
                    }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectCargo && onSelectCargo(crate.id)}
                    className={`relative rounded-xl p-4 sm:p-5 shadow-lg border-2 transition-all cursor-pointer flex flex-col justify-between min-h-[140px] sm:min-h-[170px] overflow-hidden group ${
                      crate.isCrimson
                        ? "bg-[#8F1D1D] text-[#FAF6EE] border-[#E0B55E] hover:border-amber-300"
                        : "bg-[#FFFDF8] text-[#1C1917] border-[#C69234] hover:border-[#8F1D1D]"
                    }`}
                    style={{
                      backgroundImage: crate.isCrimson
                        ? "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(0,0,0,0.06) 16px)"
                        : "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(198,146,52,0.08) 16px)",
                    }}
                  >
                    {/* Brass Metal Reinforcement Corner Brackets */}
                    <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#C69234]" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#C69234]" />
                    <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[#C69234]" />
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#C69234]" />

                    {/* Stamped Postal Tape on Top */}
                    <div className="flex items-center justify-between pb-2 border-b border-stone-400/30 text-[9px] font-mono font-bold tracking-wider">
                      <span className="px-1.5 py-0.5 rounded bg-black/15 uppercase">
                        {crate.code}
                      </span>
                      <span className={crate.isCrimson ? "text-[#E0B55E]" : "text-[#8F1D1D]"}>
                        {crate.tag}
                      </span>
                    </div>

                    {/* Crate Main Title & Icon */}
                    <div className="py-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <div
                          className={`p-2 rounded-lg border shadow-xs ${
                            crate.isCrimson
                              ? "bg-[#661010] text-[#E0B55E] border-[#E0B55E]/50"
                              : "bg-[#FAF3DE] text-[#8F1D1D] border-[#C69234]"
                          }`}
                        >
                          <Icon size={16} />
                        </div>
                        <div>
                          <h3 className="font-serif-vintage text-lg sm:text-xl font-black leading-tight tracking-tight">
                            {crate.title}
                          </h3>
                        </div>
                      </div>

                      <p
                        className={`text-xs font-mono mt-1 ${
                          crate.isCrimson ? "text-stone-200" : "text-[#4A4641]"
                        }`}
                      >
                        {crate.subtitle}
                      </p>
                    </div>

                    {/* Bottom Crate Stencil & Click Prompt */}
                    <div className="pt-2 border-t border-stone-400/30 flex items-center justify-between text-[10px] font-mono">
                      <span className="opacity-75 uppercase text-[9px] tracking-wider">
                        {crate.stamp}
                      </span>
                      <span className="font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>OPEN</span>
                        <ArrowRight size={11} />
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  // Ghost Empty Dock Slot while waiting for unload
                  <div
                    key={`slot-${crate.id}`}
                    className="rounded-xl p-4 sm:p-5 border-2 border-dashed border-[#C69234]/30 min-h-[140px] sm:min-h-[170px] flex flex-col items-center justify-center text-center text-[#78350F]/40 font-mono text-[10px] space-y-1"
                  >
                    <Package size={18} className="opacity-40 animate-pulse" />
                    <span>DOCK SLOT {crate.code}</span>
                    <span className="text-[9px]">AWAITING CARGO</span>
                  </div>
                )}
              </AnimatePresence>
            );
          })}
        </div>
      </div>
    </div>
  );
}
