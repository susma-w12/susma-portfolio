"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RotateCcw, FastForward } from "lucide-react";

const JOURNEY_SECTIONS = [
  {
    heading: "Hands-on with Backend & APIs",
    text: "Working with Python and FastAPI gave me practical, hands-on experience structuring REST APIs and handling database queries with SQL. I focus on writing straightforward, dependable endpoints that get the job done reliably.",
  },
  {
    heading: "Frontend & Core Foundations",
    text: "Alongside backend development, I build web interfaces with JavaScript, TypeScript, React, and Next.js. Learning C and C++ gave me a strong appreciation for core programming fundamentals and how systems work under the hood.",
  },
];

// Combine all text into a single continuous stream with markers
const FULL_TEXT = JOURNEY_SECTIONS.map((s) => `${s.heading}\n${s.text}`).join("\n\n");

// Detailed Vintage Fountain Pen SVG
const FountainPen = () => (
  <motion.span
    animate={{
      rotate: [-8, 4, -4, 0],
      y: [0, -3, 1, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 0.38,
      ease: "easeInOut",
    }}
    className="inline-block relative -top-1 ml-1.5 align-middle select-none pointer-events-none drop-shadow-sm"
    style={{ transformOrigin: "bottom left" }}
  >
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="inline-block">
      {/* Pen Nib (Gold) */}
      <polygon points="4,28 10,24 8,18 2,22" fill="#D4AF37" stroke="#997A15" strokeWidth="1" />
      {/* Nib Breather Hole & Slit */}
      <line x1="4" y1="28" x2="7" y2="21" stroke="#332A08" strokeWidth="0.8" />
      <circle cx="7" cy="21" r="0.9" fill="#332A08" />
      {/* Nib Tip Ink */}
      <circle cx="3.8" cy="28.2" r="1.1" fill="#8F1D1D" />
      {/* Pen Grip / Section (Silver) */}
      <polygon points="10,24 14,20 12,14 8,18" fill="#A8A29E" stroke="#57534E" strokeWidth="1" />
      {/* Pen Barrel (Vintage Crimson) */}
      <polygon points="14,20 28,6 26,4 12,14" fill="#8F1D1D" stroke="#5E1212" strokeWidth="1" />
      {/* Gold Trim Ring */}
      <line x1="13.5" y1="19.5" x2="11.5" y2="14.5" stroke="#E0B55E" strokeWidth="1.5" />
      {/* Cap Clip Highlight */}
      <line x1="25" y1="5" x2="27" y2="7" stroke="#E0B55E" strokeWidth="1.2" />
    </svg>
  </motion.span>
);

export default function HandwrittenJourney() {
  const [charIndex, setCharIndex] = useState(0);
  const [isWriting, setIsWriting] = useState(true);
  const scrollRef = useRef(null);

  // Speed of handwriting: natural stroke pacing (~20ms per char)
  useEffect(() => {
    if (!isWriting) return;

    if (charIndex >= FULL_TEXT.length) {
      setIsWriting(false);
      return;
    }

    const nextChar = FULL_TEXT[charIndex];
    // Slightly longer pause on punctuation for human writing feel
    let delay = 20;
    if (nextChar === "." || nextChar === "!") delay = 120;
    else if (nextChar === "," || nextChar === "—") delay = 60;
    else if (nextChar === "\n") delay = 80;

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isWriting]);

  const handleSkip = () => {
    setCharIndex(FULL_TEXT.length);
    setIsWriting(false);
  };

  const handleReplay = () => {
    setCharIndex(0);
    setIsWriting(true);
  };

  // Render paragraphs up to charIndex
  const currentText = FULL_TEXT.slice(0, charIndex);
  const paragraphs = currentText.split("\n\n");

  return (
    <div className="space-y-4">
      {/* Top Controls Bar: Clean Skip / Replay Action */}
      <div className="flex items-center justify-end pb-2.5 border-b border-[#D6CCB8]">
        {isWriting ? (
          <button
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] text-xs font-mono font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-95"
            title="Skip writing animation and view entire journey immediately"
          >
            <span>Skip to Read All ➔</span>
          </button>
        ) : (
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] text-xs font-mono font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer hover:-translate-y-0.5 active:scale-95"
            title="Watch pen write from the beginning"
          >
            <span>Replay Writing ↺</span>
          </button>
        )}
      </div>

      {/* Lined Notebook Page with Handwritten Ink */}
      <article
        ref={scrollRef}
        className="px-1 py-2 sm:px-2 space-y-4 relative overflow-hidden"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 33px, rgba(198, 146, 52, 0.12) 34px)",
          lineHeight: "34px",
        }}
      >
        {/* Marginalia Stamp */}
        <div className="flex items-center justify-between pb-2 border-b border-[#D6CCB8]/60 text-xs font-mono">
          <span className="bg-[#8F1D1D] text-[#FAF6EE] px-2.5 py-0.5 rounded font-bold text-[10px] tracking-wider">
            LOGBOOK · ENTRY #01
          </span>
          <span className="text-[#C69234] font-bold text-[11px] tracking-wider">
            KATHMANDU · NEPAL
          </span>
        </div>

        {/* Handwritten Text Flow */}
        <div className="space-y-4 font-handwriting text-lg sm:text-xl text-[#1F1D1A] tracking-wide">
          {paragraphs.map((pText, pIdx) => {
            const isLastParagraph = pIdx === paragraphs.length - 1;
            const lines = pText.split("\n");
            const heading = lines.length > 1 ? lines[0] : null;
            const body = lines.length > 1 ? lines.slice(1).join("\n") : lines[0];

            return (
              <div key={pIdx} className="space-y-1">
                {heading && (
                  <h4 className="font-serif-vintage text-base sm:text-lg font-black text-[#8F1D1D] tracking-normal mb-1">
                    {heading}
                  </h4>
                )}
                <p className="leading-relaxed">
                  {body}
                  {/* Fountain pen attached to the active character tip */}
                  {isWriting && isLastParagraph && <FountainPen />}
                </p>
              </div>
            );
          })}
        </div>

        {/* Handwritten Signature Flourish at the end */}
        {(!isWriting || charIndex >= FULL_TEXT.length) && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="pt-4 border-t border-[#D6CCB8]/70 flex items-center justify-end"
          >
            <span className="font-handwriting text-2xl sm:text-3xl font-bold text-[#8F1D1D]">
              Susma Syangdan
            </span>
          </motion.div>
        )}
      </article>
    </div>
  );
}
