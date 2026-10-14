"use client";

import React from "react";
import { Cpu, Server, Terminal, Gauge, Flame, Wrench } from "lucide-react";

export default function EngineRoomSkills({ skills }) {
  const getIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Flame size={18} className="text-[#8F1D1D]" />;
      case 1:
        return <Cpu size={18} className="text-[#C69234]" />;
      default:
        return <Wrench size={18} className="text-[#1C1917]" />;
    }
  };

  const getSubtext = (idx) => {
    switch (idx) {
      case 0:
        return "High-Pressure Core & Storage Engine";
      case 1:
        return "Interactive Cabin Dials & Visual Dispatch";
      default:
        return "Foundational Ironware & Version Controls";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-4">
      {/* Engine Status Banner */}
      <div className="bg-[#EFE8D6] border-2 border-[#8F1D1D]/30 rounded-xl p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#8F1D1D] text-[#E0B55E] flex items-center justify-center border border-[#C69234]">
            <Gauge size={18} />
          </div>
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#8F1D1D]">
              Locomotive Engine Diagnostics
            </div>
            <div className="text-[11px] font-mono text-[#4A4641]">
              STATUS: 100% OPERATIONAL · STEAM PRESSURE: OPTIMAL
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 bg-[#FAF6EE] px-3 py-1.5 rounded border border-[#D6CCB8]">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>FastAPI Server: READY</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#FAF6EE] px-3 py-1.5 rounded border border-[#D6CCB8]">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>Next.js Engine: LINKED</span>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map((group, idx) => (
          <div
            key={idx}
            className="bg-[#FFFDF8] border-2 border-[#D6CCB8] rounded-xl p-6 shadow-xs relative overflow-hidden transition-all duration-300 hover:border-[#8F1D1D] hover:shadow-md group"
          >
            {/* Top Mechanical Rivets */}
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-[#EFE8D6]">
              <div className="flex items-center gap-2">
                {getIcon(idx)}
                <h4 className="font-serif-vintage font-bold text-base text-[#1C1917] group-hover:text-[#8F1D1D] transition-colors">
                  {group.category}
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#8F1D1D] bg-[#EFE8D6] px-2 py-0.5 rounded">
                SECTION 0{idx + 1}
              </span>
            </div>

            <p className="text-[11px] font-mono text-[#4A4641] mb-5">
              {getSubtext(idx)}
            </p>

            {/* Badges / Gauges */}
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#D6CCB8] text-xs font-mono text-[#1C1917] flex items-center gap-1.5 hover:bg-[#8F1D1D] hover:text-[#FAF6EE] hover:border-[#8F1D1D] transition-colors cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C69234]" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
