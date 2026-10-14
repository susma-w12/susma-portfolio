"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Unlock, Lock, Layers, Database, CheckCircle2 } from "lucide-react";

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function CargoCrate({ project, index = 0 }) {
  const [isOpen, setIsOpen] = useState(index === 0); // open the first by default

  return (
    <div className="w-full max-w-xl mx-auto my-6 select-none">
      {/* Outer Wooden / Brass Freight Crate Container */}
      <div className="rounded-xl border-3 border-[#661010] bg-[#FAF6EE] shadow-md overflow-hidden relative transition-all duration-300 hover:shadow-lg">
        {/* Brass Corner Reinforcements */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-3 border-l-3 border-[#C69234] z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-3 border-r-3 border-[#C69234] z-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-3 border-l-3 border-[#C69234] z-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-3 border-r-3 border-[#C69234] z-20 pointer-events-none" />

        {/* --- CRATE LID / HEADER HEADER BAR --- */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer bg-[#8F1D1D] text-[#FAF6EE] p-4 flex items-center justify-between border-b-2 border-[#661010] hover:bg-[#A82424] transition-colors"
        >
          <div className="flex items-center gap-3">
            {/* Crate Stamp Number */}
            <span className="px-2 py-1 bg-[#661010] rounded text-[11px] font-mono text-[#E0B55E] tracking-wider border border-[#C69234]/40 font-bold">
              LOT-{String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-[#FAF6EE]/80 block">
                {project.type}
              </span>
              <h3 className="text-base sm:text-lg font-serif-vintage font-bold tracking-wide text-[#FAF6EE]">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Latch Toggle Indicator */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-mono text-[#E0B55E] uppercase tracking-wider">
              {isOpen ? "LATCH OPEN" : "LATCH CLOSED"}
            </span>
            <div className="w-8 h-8 rounded-full bg-[#661010] flex items-center justify-center border border-[#C69234] text-[#E0B55E]">
              {isOpen ? <Unlock size={14} /> : <Lock size={14} />}
            </div>
          </div>
        </div>

        {/* --- SLIDING CRATE INTERIOR --- */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden bg-[#FFFDF8]"
            >
              <div className="p-5 sm:p-6 space-y-5">
                {/* Vintage Shipping Manifest Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D6CCB8] text-xs font-mono text-[#4A4641]">
                  <div className="flex items-center gap-1.5">
                    <Layers size={14} className="text-[#8F1D1D]" />
                    <span>STATUS: <strong>INSPECTION PASSED</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Database size={14} className="text-[#C69234]" />
                    <span>ORIGIN: <strong>KATHMANDU, NEPAL</strong></span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm font-sans text-[#1C1917]/90 leading-relaxed font-normal">
                  {project.description}
                </p>

                {/* Key Technical Blueprint / Features */}
                {project.features && project.features.length > 0 && (
                  <div className="bg-[#FAF6EE] p-3.5 rounded-lg border border-[#D6CCB8]">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8F1D1D] mb-2 flex items-center gap-1.5">
                      <span>Mechanical Architecture & Highlights</span>
                    </div>
                    <ul className="space-y-2">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="text-xs text-[#1C1917]/80 flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-[#C69234] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Badges (Stamped Style) */}
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A4641] block mb-2">
                    Manifest Cargo Tags:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-[#EFE8D6] text-[#8F1D1D] text-xs font-mono font-bold border border-[#C69234]/40 hover:bg-[#8F1D1D] hover:text-[#FAF6EE] transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-[#D6CCB8] flex flex-wrap gap-3">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#8F1D1D] text-[#FAF6EE] text-xs font-mono font-bold hover:bg-[#661010] shadow-xs transition-colors flex items-center gap-2"
                    >
                      <GithubIcon size={14} />
                      <span>Inspect Code (GitHub)</span>
                    </a>
                  ) : (
                    <span className="px-4 py-2 rounded-lg bg-[#EFE8D6] text-[#4A4641] text-xs font-mono">
                      Internal Repository
                    </span>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg bg-[#FAF6EE] border-2 border-[#8F1D1D] text-[#8F1D1D] text-xs font-mono font-bold hover:bg-[#8F1D1D] hover:text-[#FAF6EE] transition-colors flex items-center gap-2"
                    >
                      <ExternalLink size={14} />
                      <span>Live Terminal Dispatch</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
