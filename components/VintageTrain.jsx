"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Code2, Cpu, Send, ArrowUpRight } from "lucide-react";

/**
 * VintageTrain Component
 * A bespoke SVG/HTML vintage steam train in authentic Cream & Crimson livery
 * with interactive taped parchment posters on each carriage window.
 * Clicking any window poster triggers onSelectWindow(tabKey).
 */
export default function VintageTrain({
  className = "",
  wheelRotation = 0,
  onSelectWindow,
}) {
  const [hoveredWindow, setHoveredWindow] = useState(null);

  const windowsData = [
    {
      id: "about",
      title: "About Me",
      subtitle: "The Engineer",
      posClass: "left-[27%] bottom-[52px]",
      icon: <User size={13} className="text-[#8F1D1D]" />,
      tapeRotate: "-rotate-2",
      badge: "P-01",
    },
    {
      id: "projects",
      title: "Projects",
      subtitle: "Full-Stack Cargo",
      posClass: "left-[45%] bottom-[52px]",
      icon: <Code2 size={13} className="text-[#8F1D1D]" />,
      tapeRotate: "rotate-1",
      badge: "P-02",
    },
    {
      id: "skills",
      title: "Tech Stack",
      subtitle: "Engine Diagnostics",
      posClass: "left-[63%] bottom-[52px]",
      icon: <Cpu size={13} className="text-[#8F1D1D]" />,
      tapeRotate: "-rotate-1",
      badge: "P-03",
    },
    {
      id: "contact",
      title: "Contact",
      subtitle: "Telegraph Wire",
      posClass: "left-[81%] bottom-[52px]",
      icon: <Send size={13} className="text-[#8F1D1D]" />,
      tapeRotate: "rotate-2",
      badge: "P-04",
    },
  ];

  return (
    <div className={`relative flex items-end select-none ${className}`}>
      {/* --- STEAM SMOKESTACK PARTICLES --- */}
      <div className="absolute -top-12 left-[12%] z-20 pointer-events-none">
        <span className="absolute w-5 h-5 rounded-full bg-stone-300/60 blur-[1px] animate-steam-1" />
        <span className="absolute w-7 h-7 rounded-full bg-stone-200/50 blur-[2px] animate-steam-2" />
        <span className="absolute w-9 h-9 rounded-full bg-amber-100/40 blur-[3px] animate-steam-3" />
      </div>

      {/* --- INTERACTIVE TAPED PARCHMENT WINDOW POSTERS --- */}
      <div className="absolute inset-0 z-30 pointer-events-auto">
        {windowsData.map((win) => {
          const isHovered = hoveredWindow === win.id;
          return (
            <motion.button
              key={win.id}
              onClick={() => onSelectWindow && onSelectWindow(win.id)}
              onMouseEnter={() => setHoveredWindow(win.id)}
              onMouseLeave={() => setHoveredWindow(null)}
              whileHover={{ y: -8, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute ${win.posClass} -translate-x-1/2 p-2 sm:p-2.5 rounded-lg bg-[#FAF3DE] border-2 border-[#8F1D1D] shadow-lg cursor-pointer transition-all duration-200 text-left group`}
              style={{
                boxShadow: isHovered
                  ? "0 14px 28px rgba(143, 29, 29, 0.25), 0 0 16px rgba(224, 181, 94, 0.4)"
                  : "0 4px 10px rgba(0, 0, 0, 0.15)",
              }}
            >
              {/* Masking tape on top of poster */}
              <div
                className={`absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 masking-tape rounded-xs ${win.tapeRotate} pointer-events-none z-10`}
              />

              <div className="flex items-center gap-1.5 pb-1 border-b border-[#D6CCB8]">
                {win.icon}
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8F1D1D]">
                  {win.badge}
                </span>
                <ArrowUpRight
                  size={12}
                  className="text-[#C69234] ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>

              <div className="pt-1">
                <span className="text-xs sm:text-sm font-serif-vintage font-bold text-[#1C1917] block leading-tight group-hover:text-[#8F1D1D]">
                  {win.title}
                </span>
                <span className="text-[9px] font-mono text-[#4A4641] block">
                  {win.subtitle}
                </span>
              </div>

              {/* Click prompt */}
              <div className="mt-1 pt-1 border-t border-dashed border-[#D6CCB8] text-[8px] font-mono text-[#C69234] font-bold uppercase">
                {isHovered ? "CLICK TO OPEN ➔" : "OPEN POSTER"}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* --- TRAIN SVG VECTOR GRAPHICS --- */}
      <svg
        viewBox="0 0 740 160"
        className="w-full h-auto drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Headlamp Warm Light Cone */}
          <radialGradient id="lampGlow" cx="0%" cy="50%" r="90%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#FDE68A" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FAF6EE" stopOpacity="0" />
          </radialGradient>

          {/* Brass metallic gradient */}
          <linearGradient id="brassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5D076" />
            <stop offset="50%" stopColor="#C69234" />
            <stop offset="100%" stopColor="#8A6014" />
          </linearGradient>

          {/* Crimson boiler gradient */}
          <linearGradient id="crimsonBoiler" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A82424" />
            <stop offset="60%" stopColor="#8F1D1D" />
            <stop offset="100%" stopColor="#5E1212" />
          </linearGradient>

          {/* Cream coach paint */}
          <linearGradient id="creamPaint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#EDE3CE" />
          </linearGradient>

          {/* Iron chassis */}
          <linearGradient id="ironChassis" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#383431" />
            <stop offset="100%" stopColor="#1C1917" />
          </linearGradient>
        </defs>

        {/* Headlamp Light Beam */}
        <polygon points="12,88 -120,40 -120,136 12,104" fill="url(#lampGlow)" opacity="0.75" />

        {/* ========================================================
            FRONT LOCOMOTIVE ENGINE
            ======================================================== */}
        {/* Cowcatcher grill */}
        <polygon points="10,134 24,134 32,106 18,106" fill="url(#ironChassis)" stroke="#C69234" strokeWidth="1.5" />
        <line x1="14" y1="134" x2="24" y2="108" stroke="#C69234" strokeWidth="1.5" />
        <line x1="20" y1="134" x2="28" y2="108" stroke="#C69234" strokeWidth="1.5" />

        {/* Headlamp fixture */}
        <rect x="8" y="86" width="14" height="20" rx="3" fill="#1C1917" stroke="#C69234" strokeWidth="1.5" />
        <circle cx="15" cy="96" r="6" fill="#FDE68A" />

        {/* Smokestack & Whistle */}
        <path d="M80 62 L94 62 L91 86 L83 86 Z" fill="url(#ironChassis)" stroke="#C69234" strokeWidth="1" />
        <rect x="78" y="58" width="18" height="5" rx="2" fill="url(#brassGrad)" />
        <path d="M124 74 Q132 60 140 74 Z" fill="url(#brassGrad)" />
        <rect x="122" y="74" width="20" height="4" fill="url(#ironChassis)" />

        {/* Boiler */}
        <rect x="28" y="80" width="130" height="46" rx="6" fill="url(#crimsonBoiler)" />
        <rect x="54" y="79" width="3" height="48" fill="url(#brassGrad)" />
        <rect x="88" y="79" width="3" height="48" fill="url(#brassGrad)" />
        <rect x="122" y="79" width="3" height="48" fill="url(#brassGrad)" />

        {/* Engineer Cabin */}
        <rect x="156" y="54" width="62" height="72" rx="4" fill="url(#crimsonBoiler)" stroke="#C69234" strokeWidth="1.5" />
        <path d="M152 54 Q187 46 222 54 Z" fill="#1C1917" />
        <rect x="170" y="66" width="22" height="26" rx="10" fill="#FEF3C7" stroke="#8A6014" strokeWidth="1.5" />
        <line x1="181" y1="66" x2="181" y2="92" stroke="#8A6014" strokeWidth="1" />
        <rect x="168" y="102" width="26" height="12" rx="2" fill="url(#brassGrad)" />
        <text x="181" y="111" fontSize="7" fontWeight="bold" fill="#1C1917" textAnchor="middle" fontFamily="monospace">
          N° 1
        </text>

        {/* Chassis */}
        <rect x="24" y="124" width="198" height="10" fill="url(#ironChassis)" />

        {/* Locomotive Wheels */}
        <g transform={`rotate(${wheelRotation} 60 138)`}>
          <circle cx="60" cy="138" r="14" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2.5" />
          <circle cx="60" cy="138" r="4" fill="url(#brassGrad)" />
          <line x1="60" y1="124" x2="60" y2="152" stroke="#8A6014" strokeWidth="1.5" />
          <line x1="46" y1="138" x2="74" y2="138" stroke="#8A6014" strokeWidth="1.5" />
        </g>
        <g transform={`rotate(${wheelRotation} 104 138)`}>
          <circle cx="104" cy="138" r="14" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2.5" />
          <circle cx="104" cy="138" r="4" fill="url(#brassGrad)" />
          <line x1="104" y1="124" x2="104" y2="152" stroke="#8A6014" strokeWidth="1.5" />
          <line x1="90" y1="138" x2="118" y2="138" stroke="#8A6014" strokeWidth="1.5" />
        </g>
        <g transform={`rotate(${wheelRotation} 148 138)`}>
          <circle cx="148" cy="138" r="14" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2.5" />
          <circle cx="148" cy="138" r="4" fill="url(#brassGrad)" />
          <line x1="148" y1="124" x2="148" y2="152" stroke="#8A6014" strokeWidth="1.5" />
          <line x1="134" y1="138" x2="162" y2="138" stroke="#8A6014" strokeWidth="1.5" />
        </g>
        <rect x="58" y="135" width="94" height="4" rx="2" fill="url(#brassGrad)" opacity="0.9" />

        {/* Coupler 1-2 */}
        <rect x="220" y="122" width="14" height="6" fill="#1C1917" />
        <circle cx="227" cy="125" r="2" fill="url(#brassGrad)" />

        {/* ========================================================
            CARRIAGE 1: SALOON COACH (ABOUT & PROJECTS)
            ======================================================== */}
        <rect x="234" y="62" width="220" height="64" rx="5" fill="url(#creamPaint)" stroke="#8F1D1D" strokeWidth="2" />
        <rect x="234" y="104" width="220" height="22" fill="url(#crimsonBoiler)" />
        <line x1="234" y1="62" x2="454" y2="62" stroke="url(#brassGrad)" strokeWidth="2" />
        <line x1="234" y1="104" x2="454" y2="104" stroke="url(#brassGrad)" strokeWidth="1.5" />

        {/* Saloon Windows with warm ambient glow */}
        {[252, 302, 352, 402].map((xPos, idx) => (
          <g key={idx}>
            <rect x={xPos} y="72" width="34" height="26" rx="5" fill="#FEF3C7" stroke="#8F1D1D" strokeWidth="1.5" />
            <line x1={xPos + 17} y1="72" x2={xPos + 17} y2="98" stroke="#8F1D1D" strokeWidth="0.8" />
          </g>
        ))}

        <text x="344" y="118" fontSize="7.5" fontWeight="bold" fill="#FAF6EE" textAnchor="middle" letterSpacing="1.8" fontFamily="serif">
          SUSMA SYANGDAN · SALOON CAR
        </text>

        <circle cx="260" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="286" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="402" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="428" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />

        {/* Coupler 2-3 */}
        <rect x="454" y="122" width="14" height="6" fill="#1C1917" />
        <circle cx="461" cy="125" r="2" fill="url(#brassGrad)" />

        {/* ========================================================
            CARRIAGE 2: FREIGHT & TELEGRAPH COACH (SKILLS & CONTACT)
            ======================================================== */}
        <rect x="468" y="64" width="240" height="62" rx="4" fill="url(#crimsonBoiler)" stroke="#C69234" strokeWidth="1.5" />
        
        {/* Freight Windows */}
        {[486, 546, 606, 666].map((xPos, idx) => (
          <g key={idx}>
            <rect x={xPos} y="74" width="32" height="24" rx="4" fill="#FEF3C7" stroke="#C69234" strokeWidth="1.5" />
            <line x1={xPos + 16} y1="74" x2={xPos + 16} y2="98" stroke="#C69234" strokeWidth="0.8" />
          </g>
        ))}

        <text x="588" y="118" fontSize="7" fontWeight="bold" fill="#FAF6EE" textAnchor="middle" letterSpacing="1.5" fontFamily="monospace">
          KTM-RAIL FREIGHT · DEPT. 02
        </text>

        <circle cx="496" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="522" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="654" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />
        <circle cx="680" cy="136" r="11" fill="#1C1917" stroke="url(#brassGrad)" strokeWidth="2" />

        {/* Rear Lantern */}
        <rect x="708" y="100" width="8" height="12" rx="2" fill="#1C1917" stroke="#C69234" strokeWidth="1" />
        <circle cx="712" cy="106" r="3" fill="#EF4444" />

        {/* ========================================================
            RAILWAY TRACK & TIES
            ======================================================== */}
        <line x1="0" y1="148" x2="740" y2="148" stroke="#1C1917" strokeWidth="3" />
        <line x1="0" y1="144" x2="740" y2="144" stroke="url(#brassGrad)" strokeWidth="2.5" />
        {Array.from({ length: 37 }).map((_, i) => (
          <rect key={i} x={i * 20 + 2} y="147" width="12" height="5" rx="1" fill="#44403C" />
        ))}
      </svg>
    </div>
  );
}
