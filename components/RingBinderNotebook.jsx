"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  MapPin, 
  Check, 
  Copy, 
  ExternalLink 
} from "lucide-react";

import RetroCrtTerminal from "./RetroCrtTerminal";
import HandwrittenJourney from "./HandwrittenJourney";

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TABS = [
  { id: "about", label: "01. About" },
  { id: "projects", label: "02. Projects" },
  { id: "skills", label: "03. Skills" },
  { id: "blogs", label: "04. Blogs" },
  { id: "contact", label: "05. Contact" },
];

export default function RingBinderNotebook({
  initialTab = "about",
  onClose,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [copied, setCopied] = useState(false);
  const email = "susmasyangdan117@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const skillsData = [
    {
      category: "Backend & APIs (Hands-on)",
      tags: ["Python", "FastAPI", "SQL", "REST APIs"],
    },
    {
      category: "Frontend & Web",
      tags: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML & CSS"],
    },
    {
      category: "Core Programming & Foundations",
      tags: ["C", "C++", "SQL", "Git & GitHub"],
    },
  ];

  const currentIdx = TABS.findIndex((t) => t.id === activeTab);
  const prevTab = currentIdx > 0 ? TABS[currentIdx - 1] : null;
  const nextTab = currentIdx < TABS.length - 1 ? TABS[currentIdx + 1] : null;

  return (
    <div className="w-full max-w-4xl mx-auto py-2 sm:py-4 px-2 sm:px-4">
      {/* Top Header & Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 mb-3 sm:mb-5 border-b border-[#8F1D1D]/15 pb-2.5 sm:pb-3">
        {/* Left: Return to Train & Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg bg-[#8F1D1D] hover:bg-[#661010] text-[#FAF6EE] text-[11px] sm:text-xs font-mono font-bold shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
            <span>CARGO DEPOT</span>
          </button>

          <span className="font-serif-vintage text-base sm:text-lg font-black text-[#1C1917] tracking-tight">
            SUSMA SYANGDAN
          </span>
        </div>

        {/* Right: Section Navigation Tabs at the TOP */}
        <nav className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {TABS.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer border shadow-2xs ${
                  isActive
                    ? "bg-[#8F1D1D] text-[#FAF6EE] border-[#8F1D1D] shadow-sm -translate-y-0.5"
                    : "bg-[#FAF3DE] text-[#4A4641] border-[#D6CCB8] hover:bg-[#8F1D1D] hover:text-[#FAF6EE]"
                }`}
              >
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* ========================================================
          OPEN RING-BINDER NOTEBOOK CONTAINER (FRAMED IN LEATHER LIKE TALIAH'S)
          ======================================================== */}
      <div className="relative rounded-2xl sm:rounded-3xl shadow-2xl bg-[#1C1917] p-1.5 sm:p-3 border-2 sm:border-4 border-stone-800 flex items-stretch overflow-hidden">
        
        {/* --- LEFT MARGIN: METAL BINDER RINGS --- */}
        <div className="w-7 sm:w-16 bg-[#D8D2C2] border-r border-[#B8B09E] relative flex flex-col justify-around py-4 sm:py-8 items-center z-20 shadow-inner shrink-0 rounded-l-lg sm:rounded-l-xl">
          {/* Ring holes with 3D Chrome Metal Clips */}
          {Array.from({ length: 6 }).map((_, rIdx) => (
            <div key={rIdx} className="relative flex items-center justify-center">
              {/* Paper punched hole */}
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#1C1917] shadow-inner" />
              {/* Silver Chrome Ring arched over the hole */}
              <div className="absolute w-5 sm:w-9 h-2 sm:h-3 rounded-full chrome-ring -left-1 sm:-left-2 border border-stone-400" />
            </div>
          ))}
        </div>

        {/* --- CENTER / MAIN: CRISP NOTEBOOK PAPER PAGE --- */}
        {/* --- CENTER / MAIN: CRISP NOTEBOOK PAPER PAGE --- */}
        <div className="flex-1 min-w-0 bg-[#FFFDF9] rounded-r-lg sm:rounded-r-xl p-3 sm:p-6 md:p-8 relative overflow-hidden text-[#1C1917] flex flex-col justify-between min-h-[460px] sm:min-h-[500px]">
          {/* Paper faint margin line & texture */}
          <div className="absolute top-0 bottom-0 left-3 sm:left-8 w-px bg-rose-300/40 pointer-events-none" />

          {/* Tab Content Switching */}
          <AnimatePresence mode="wait">
            {activeTab === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 sm:space-y-5"
              >
                {/* Heading */}
                <div>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    Susma <span className="text-[#8F1D1D] italic font-normal">Syangdan</span>
                  </h3>
                  <p className="text-xs font-mono text-[#8F1D1D] font-bold mt-0.5">
                    Full-Stack Developer
                  </p>
                </div>

                {/* Narrative */}
                <div className="space-y-3 text-xs sm:text-sm font-sans text-[#2B2724] leading-relaxed max-w-2xl">
                  <p>
                    I&apos;m a developer based in Kathmandu, Nepal, interested in building practical web applications from clean backend logic to responsive frontends.
                  </p>

                  <p>
                    I have worked hands-on with <strong>Python, FastAPI, and SQL</strong> to build functional REST APIs. Alongside backend work, I have learned and built projects with <strong>JavaScript, TypeScript, React, and Next.js</strong>, while grounding my computer science foundations in <strong>C and C++</strong>.
                  </p>
                </div>

                {/* Taped Transit Stamp Badge */}
                <div className="pt-1">
                  <div className="bg-[#FAF3DE] border border-[#C69234] p-3 rounded-lg shadow-sm relative rotate-0.5 inline-block">
                    <div className="text-[10px] font-mono text-[#8F1D1D] font-bold uppercase tracking-wider">
                      CREDENTIALS & FOCUS:
                    </div>
                    <div className="text-xs font-mono text-[#1C1917] mt-1 space-y-0.5">
                      <div>• Tribhuvan University</div>
                      <div>• Hands-on: Python, FastAPI & SQL</div>
                      <div>• Web & Foundations: React, Next.js, C & C++</div>
                      <div>• Location: Kathmandu Valley, Nepal</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                <div className="pb-1.5 sm:pb-2 border-b border-[#D6CCB8]">
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    My Projects
                  </h3>
                </div>

                {/* The Centerpiece Interactive Retro Red CRT Television */}
                <RetroCrtTerminal />
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 sm:space-y-5"
              >
                <div>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    Technical Skills
                  </h3>
                  <p className="text-xs font-mono text-[#4A4641] mt-0.5">
                    CORE ENGINEERING TOOLBOX & TECHNOLOGIES
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {skillsData.map((group, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAF3DE] border-2 border-[#D6CCB8] rounded-xl p-3 sm:p-4 shadow-sm relative group hover:border-[#8F1D1D] transition-colors"
                    >
                      {/* Masking tape on top of each card */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 masking-tape rounded-xs pointer-events-none" />

                      <div className="text-xs font-serif-vintage font-bold text-[#8F1D1D] mb-2 pb-1 border-b border-[#D6CCB8]">
                        {group.category}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {group.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-1.5 py-0.5 rounded bg-[#FFFDF9] text-[10px] sm:text-[11px] font-mono text-[#1C1917] border border-[#D6CCB8] hover:bg-[#8F1D1D] hover:text-white transition-colors cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Architectural note */}
                <div className="p-2.5 sm:p-3 bg-[#EFE8D6] rounded-lg border-l-3 border-[#8F1D1D] text-[11px] sm:text-xs font-mono text-[#2B2724]">
                  <strong>Focus:</strong> Hands-on backend API development with Python & FastAPI, paired with modern React / Next.js frontends and strong programming foundations in C & C++.
                </div>
              </motion.div>
            )}

            {activeTab === "blogs" && (
              <motion.div
                key="blogs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    The Developer&apos;s Logbook
                  </h3>
                </div>

                {/* Animated Handwritten Journal with Fountain Pen */}
                <HandwrittenJourney />
              </motion.div>
            )}

            {activeTab === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 sm:space-y-5"
              >
                <div>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    Let&apos;s Connect & Build
                  </h3>
                  <p className="text-xs font-mono text-[#4A4641] mt-0.5">
                    OPEN TO FULL-STACK & BACKEND OPPORTUNITIES
                  </p>
                </div>

                {/* Taped Telegraph Dispatch Card */}
                <div className="bg-[#FAF3DE] border-2 border-[#8F1D1D] rounded-xl p-4 sm:p-5 shadow-sm space-y-3.5 relative">
                  <div className="absolute -top-2 left-8 w-12 h-3.5 masking-tape rounded-xs pointer-events-none" />

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#D6CCB8]">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-[#4A4641] block">
                        DIRECT FREQUENCY:
                      </span>
                      <span className="font-mono text-sm sm:text-base font-bold text-[#8F1D1D]">
                        {email}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopyEmail}
                        className="px-3 py-1.5 rounded bg-white hover:bg-[#8F1D1D] hover:text-white text-[#1C1917] text-xs font-mono font-bold border border-[#D6CCB8] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                      >
                        {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                        <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href="https://github.com/susma-w12"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white border border-stone-800 text-[#1C1917] hover:bg-stone-900 hover:text-white transition-colors text-xs font-mono font-bold flex items-center gap-2 shadow-2xs"
                    >
                      <GithubIcon size={14} />
                      <span>GitHub: susma-w12</span>
                      <ExternalLink size={10} className="opacity-60" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/susma-syangdan-43392a34a/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors text-xs font-mono font-bold flex items-center gap-2 shadow-2xs"
                    >
                      <LinkedinIcon size={14} />
                      <span>LinkedIn: Susma Syangdan</span>
                      <ExternalLink size={10} className="opacity-60" />
                    </a>

                    <div className="px-3 py-1.5 rounded-lg bg-[#EFE8D6] text-xs font-mono text-[#4A4641] flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#8F1D1D]" />
                      <span>Kathmandu, Nepal</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>


          {/* Bottom Diary Page Flip Navigation (matching Taliah's diary arrows) */}
          <div className="pt-4 mt-6 border-t border-[#D6CCB8]/60 flex items-center justify-between font-mono text-xs select-none">
            {prevTab ? (
              <button
                onClick={() => setActiveTab(prevTab.id)}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#8F1D1D] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 group"
                title={`Go to previous section: ${prevTab.label}`}
              >
                <span className="text-base group-hover:-translate-x-0.5 transition-transform">←</span>
                <span>{prevTab.label}</span>
              </button>
            ) : (
              <div />
            )}

            <span className="text-[10px] sm:text-xs font-mono text-[#8F1D1D] bg-[#EFE8D6] px-2 sm:px-2.5 py-1 rounded font-bold">
              0{currentIdx + 1} / 0{TABS.length}
            </span>

            {nextTab ? (
              <button
                onClick={() => setActiveTab(nextTab.id)}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#8F1D1D] font-bold border border-[#C69234] shadow-2xs transition-all cursor-pointer active:scale-95 group"
                title={`Go to next section: ${nextTab.label}`}
              >
                <span>{nextTab.label}</span>
                <span className="text-base group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>

        {/* --- RIGHT MARGIN: LEATHER COVER WITH STITCHED STRAP (DESKTOP ONLY) --- */}
        <div className="hidden sm:flex w-10 sm:w-16 leather-spine relative flex-col items-center justify-center pointer-events-none shrink-0">
          {/* Leather Closure Strap with stitch lines (direct reference to the image) */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-8 w-14 sm:w-20 h-7 leather-strap rounded-r-md flex items-center justify-end pr-1 shadow-lg pointer-events-auto">
            <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-600 shadow-inner" />
          </div>
        </div>
      </div>
    </div>
  );
}
