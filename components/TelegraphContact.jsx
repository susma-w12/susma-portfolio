
"use client";

import React, { useState } from "react";
import { Mail, Check, Copy, ExternalLink, MapPin, Send, Compass } from "lucide-react";

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function TelegraphContact() {
  const [copied, setCopied] = useState(false);
  const email = "susmasyangdan117@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-6">
      {/* Vintage Telegraph Dispatch Card */}
      <div className="bg-[#FFFDF8] border-3 border-[#8F1D1D] rounded-2xl shadow-lg overflow-hidden relative">
        {/* Top Header Bar */}
        <div className="bg-[#8F1D1D] text-[#FAF6EE] px-6 py-4 flex flex-wrap items-center justify-between border-b-2 border-[#661010]">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#E0B55E]">
            <Compass size={16} />
            <span>KTM RAILWAY TELEGRAPH & DISPATCH TERMINAL</span>
          </div>
          <span className="font-mono text-xs text-[#FAF6EE]/80">
            DISPATCH CODE: SS-2026-OK
          </span>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* Main Statement */}
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C69234] block mb-2">
              Wire Transmission Ready
            </span>
            <h3 className="font-serif-vintage text-2xl sm:text-4xl font-black text-[#1C1917] mb-3">
              Ready to embark on the next engineering journey?
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#4A4641] leading-relaxed">
              Always open to discussing backend architectures, full-stack web applications, technical internships, and collaborative software projects.
            </p>
          </div>

          {/* Punched Boarding Ticket Stub */}
          <div className="bg-[#FAF6EE] border-2 border-dashed border-[#8F1D1D]/50 rounded-xl p-5 sm:p-6 relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#D6CCB8]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#4A4641] block">
                  COMMUNICATION FREQUENCY
                </span>
                <span className="text-base sm:text-lg font-mono font-bold text-[#8F1D1D]">
                  {email}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-2 rounded-lg bg-[#EFE8D6] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] text-[#1C1917] text-xs font-mono font-bold transition-all border border-[#D6CCB8] flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copied ? "COPIED TO SLATE" : "COPY ADDRESS"}</span>
                </button>

                <a
                  href={`mailto:${email}`}
                  className="px-3.5 py-2 rounded-lg bg-[#8F1D1D] hover:bg-[#661010] text-[#FAF6EE] text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-xs"
                >
                  <Send size={14} />
                  <span>SEND WIRE</span>
                </a>
              </div>
            </div>

            {/* Ticket Metadata Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs font-mono text-[#4A4641]">
              <div>
                <span className="text-[10px] uppercase text-[#8F1D1D] block font-bold">STATION ORIGIN</span>
                <span>Kathmandu, Nepal</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#8F1D1D] block font-bold">STATUS</span>
                <span className="text-emerald-700 font-bold">Available for Hire</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#8F1D1D] block font-bold">CORE DOMAIN</span>
                <span>FastAPI · Next.js · SQL</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#8F1D1D] block font-bold">TRANSIT LINE</span>
                <span>The Syangdan Express</span>
              </div>
            </div>
          </div>

          {/* Social Links & External Terminals */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="https://github.com/susma-w12"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF6EE] transition-all font-mono text-xs font-bold flex items-center gap-2 shadow-2xs"
            >
              <GithubIcon size={18} />
              <span>GitHub / susma-w12</span>
              <ExternalLink size={12} className="opacity-60" />
            </a>

            <a
              href="https://www.linkedin.com/in/susma-syangdan-43392a34a/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all font-mono text-xs font-bold flex items-center gap-2 shadow-2xs"
            >
              <LinkedinIcon size={18} />
              <span>LinkedIn: Susma Syangdan</span>
              <ExternalLink size={12} className="opacity-60" />
            </a>

            <div className="px-4 py-2.5 rounded-xl bg-[#EFE8D6] border border-[#D6CCB8] text-[#4A4641] font-mono text-xs flex items-center gap-2">
              <MapPin size={16} className="text-[#8F1D1D]" />
              <span>Kathmandu Valley, Nepal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
