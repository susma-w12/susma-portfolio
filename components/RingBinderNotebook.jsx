"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  User, 
  Code2, 
  Cpu, 
  Send, 
  MapPin, 
  Check, 
  Copy, 
  ExternalLink, 
  Sparkles, 
  Terminal,
  BookOpen
} from "lucide-react";

import RetroCrtTerminal from "./RetroCrtTerminal";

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
  { id: "about", label: "01. About", icon: User },
  { id: "projects", label: "02. Projects", icon: Code2 },
  { id: "skills", label: "03. Skills", icon: Cpu },
  { id: "contact", label: "04. Contact", icon: Send },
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
      category: "Backend & Databases",
      tags: ["Python", "FastAPI", "MySQL", "SQL Queries", "REST APIs", "CRUD Architectures"],
    },
    {
      category: "Frontend Architecture",
      tags: ["React", "Next.js 16", "JavaScript (ES6+)", "Tailwind CSS v4", "HTML5 / CSS3", "State Management"],
    },
    {
      category: "Systems & Version Control",
      tags: ["Git & GitHub", "Java", "C / C++", "Vercel Deployments", "Linux / CLI"],
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-2 sm:px-4">
      {/* Top Bar Navigation: Close / Return to Train Ribbon */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onClose}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8F1D1D] hover:bg-[#661010] text-[#FAF6EE] text-xs font-mono font-bold shadow-md transition-all cursor-pointer active:scale-95"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          <span>← RETURN TO TRAIN DIORAMA</span>
        </button>

        <div className="text-[11px] font-mono text-[#8F1D1D] font-bold bg-[#EFE8D6] px-3 py-1.5 rounded border border-[#C69234]/40">
          SUSMA’S CSIT LOGBOOK · NO. 2026
        </div>
      </div>

      {/* ========================================================
          OPEN RING-BINDER NOTEBOOK CONTAINER
          ======================================================== */}
      <div className="relative rounded-2xl shadow-2xl flex items-stretch overflow-hidden border-2 border-stone-800/40">
        
        {/* --- LEFT MARGIN: METAL BINDER RINGS --- */}
        <div className="w-12 sm:w-16 bg-[#D8D2C2] border-r border-[#B8B09E] relative flex flex-col justify-around py-8 items-center z-20 shadow-inner">
          {/* Ring holes with 3D Chrome Metal Clips */}
          {Array.from({ length: 6 }).map((_, rIdx) => (
            <div key={rIdx} className="relative flex items-center justify-center">
              {/* Paper punched hole */}
              <div className="w-4 h-4 rounded-full bg-[#1C1917] shadow-inner" />
              {/* Silver Chrome Ring arched over the hole */}
              <div className="absolute w-7 sm:w-9 h-3 rounded-full chrome-ring -left-2 border border-stone-400" />
            </div>
          ))}
        </div>

        {/* --- CENTER / MAIN: CRISP NOTEBOOK PAPER PAGE --- */}
        <div className="flex-1 bg-[#FFFDF9] p-6 sm:p-10 relative overflow-hidden text-[#1C1917]">
          {/* Paper faint margin line & texture */}
          <div className="absolute top-0 bottom-0 left-6 sm:left-8 w-px bg-rose-300/40 pointer-events-none" />

          {/* Tab Content Switching */}
          <AnimatePresence mode="wait">
            {activeTab === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Editorial Heading */}
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C69234] font-bold block mb-1">
                    ENGINEER DOSSIER · KATHMANDU
                  </span>
                  <h3 className="font-serif-vintage text-3xl sm:text-4xl font-black text-[#1C1917]">
                    Susma <span className="text-[#8F1D1D] italic font-normal">Syangdan</span>
                  </h3>
                  <p className="text-xs font-mono text-[#8F1D1D] font-bold mt-1">
                    B.Sc. CSIT Student & Full-Stack Developer
                  </p>
                </div>

                {/* Hand-written / Editorial Narrative (like Taliah's text) */}
                <div className="space-y-4 text-sm sm:text-base font-sans text-[#2B2724] leading-relaxed max-w-2xl">
                  <p>
                    I&apos;m a computer science and IT student based in Kathmandu, Nepal, dedicated to building thoughtful, scalable web software from the ground up. I help ideas take shape through solid backend architectures, clean API design, and purposeful user experiences.
                  </p>

                  <p>
                    I&apos;m drawn to systems that solve real problems with high reliability. Coming from a foundational focus in <strong>FastAPI, Python, and SQL</strong>, I expanded into <strong>React and Next.js</strong> to bridge data pipelines with responsive, accessible user interfaces that connect not just work that looks good.
                  </p>
                </div>

                {/* Taped Passport / Transit Stamp Badge */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div className="bg-[#FAF3DE] border border-[#C69234] p-3 rounded-lg shadow-sm relative rotate-1 inline-block">
                    <div className="text-[10px] font-mono text-[#8F1D1D] font-bold uppercase tracking-wider">
                      TRANSIT CREDENTIALS:
                    </div>
                    <div className="text-xs font-mono text-[#1C1917] mt-1 space-y-0.5">
                      <div>• Tribhuvan University (B.Sc. CSIT)</div>
                      <div>• Specialization: Backend APIs & React Frontends</div>
                      <div>• Location: Kathmandu Valley, Nepal</div>
                    </div>
                  </div>

                  {/* Marker Annotation Button to Projects */}
                  <button
                    onClick={() => setActiveTab("projects")}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8F1D1D] hover:underline cursor-pointer"
                  >
                    <span>Inspect Projects on CRT Screen ➔</span>
                  </button>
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
                className="space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#D6CCB8]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C69234] font-bold block">
                      SECTION 02 · FULL-STACK MANIFEST
                    </span>
                    <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                      Interactive CRT Terminal
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#8F1D1D] bg-[#EFE8D6] px-2.5 py-1 rounded font-bold">
                    3 CHANNELS LOADED
                  </span>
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
                className="space-y-6"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C69234] font-bold block mb-1">
                    SECTION 03 · POWERHOUSE STACK
                  </span>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    Technical Apparatus & Toolbox
                  </h3>
                  <p className="text-xs font-mono text-[#4A4641] mt-1">
                    TAPED INDEX CARDS FROM THE ENGINEER&apos;S LAB
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {skillsData.map((group, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAF3DE] border-2 border-[#D6CCB8] rounded-xl p-4 shadow-sm relative group hover:border-[#8F1D1D] transition-colors"
                    >
                      {/* Masking tape on top of each card */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 masking-tape rounded-xs pointer-events-none" />

                      <div className="text-xs font-serif-vintage font-bold text-[#8F1D1D] mb-3 pb-1 border-b border-[#D6CCB8]">
                        {group.category}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {group.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-[#FFFDF9] text-[11px] font-mono text-[#1C1917] border border-[#D6CCB8] hover:bg-[#8F1D1D] hover:text-white transition-colors cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Architectural note */}
                <div className="p-3.5 bg-[#EFE8D6] rounded-lg border-l-3 border-[#8F1D1D] text-xs font-mono text-[#2B2724]">
                  <strong>Philosophy:</strong> Clean endpoint structure, declarative frontend state, and low-latency database queries.
                </div>
              </motion.div>
            )}

            {activeTab === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C69234] font-bold block mb-1">
                    SECTION 04 · TELEGRAPH DISPATCH
                  </span>
                  <h3 className="font-serif-vintage text-2xl sm:text-3xl font-black text-[#1C1917]">
                    Let&apos;s Connect & Build
                  </h3>
                  <p className="text-xs font-mono text-[#4A4641] mt-1">
                    OPEN TO FULL-STACK & BACKEND OPPORTUNITIES
                  </p>
                </div>

                {/* Taped Telegraph Dispatch Card */}
                <div className="bg-[#FAF3DE] border-2 border-[#8F1D1D] rounded-xl p-5 shadow-sm space-y-4 relative">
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

                      <a
                        href={`mailto:${email}`}
                        className="px-3.5 py-1.5 rounded bg-[#8F1D1D] hover:bg-[#661010] text-[#FAF6EE] text-xs font-mono font-bold flex items-center gap-1 shadow-xs transition-colors"
                      >
                        <Send size={13} />
                        <span>DISPATCH</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="https://github.com/susma-w12"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-white border border-stone-800 text-[#1C1917] hover:bg-stone-900 hover:text-white transition-colors text-xs font-mono font-bold flex items-center gap-2 shadow-2xs"
                    >
                      <GithubIcon size={15} />
                      <span>GitHub: susma-w12</span>
                      <ExternalLink size={11} className="opacity-60" />
                    </a>

                    <a
                      href="https://linkedin.com/in/susmasyangdan"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-white border border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors text-xs font-mono font-bold flex items-center gap-2 shadow-2xs"
                    >
                      <LinkedinIcon size={15} />
                      <span>LinkedIn: Susma Syangdan</span>
                      <ExternalLink size={11} className="opacity-60" />
                    </a>

                    <div className="px-3 py-2 rounded-lg bg-[#EFE8D6] text-xs font-mono text-[#4A4641] flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#8F1D1D]" />
                      <span>Kathmandu, Nepal</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- RIGHT MARGIN: LEATHER COVER WITH STITCHED STRAP --- */}
        <div className="w-8 sm:w-16 leather-spine relative flex flex-col items-center justify-center pointer-events-none">
          {/* Leather Closure Strap with stitch lines (direct reference to the image) */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-8 w-14 sm:w-20 h-7 leather-strap rounded-r-md flex items-center justify-end pr-1 shadow-lg pointer-events-auto">
            <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-600 shadow-inner" />
          </div>
        </div>
      </div>

      {/* --- NOTEBOOK DIVIDER TABS (ALONG BOTTOM / RIGHT) --- */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        {TABS.map((t) => {
          const isActive = activeTab === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-b-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border-2 ${
                isActive
                  ? "bg-[#8F1D1D] text-[#FAF6EE] border-[#8F1D1D] shadow-md -translate-y-0.5"
                  : "bg-[#EFE8D6] text-[#4A4641] border-[#D6CCB8] hover:bg-[#FAF3DE] hover:text-[#8F1D1D]"
              }`}
            >
              <Icon size={13} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
