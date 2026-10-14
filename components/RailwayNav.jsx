"use client";

import React, { useState } from "react";
import { Menu, X, ArrowUpRight, Compass } from "lucide-react";

const STATIONS = [
  { id: "departure", name: "01. Departure", desc: "Terminal" },
  { id: "about", name: "02. About", desc: "Engineer" },
  { id: "cargo", name: "03. Cargo", desc: "Projects" },
  { id: "engine", name: "04. Engine Room", desc: "Stack" },
  { id: "logbook", name: "05. Logbook", desc: "Notes" },
  { id: "telegraph", name: "06. Telegraph", desc: "Contact" },
];

export default function RailwayNav({ activeStation = "departure", onStationSelect }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (onStationSelect) {
      onStationSelect(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF6EE]/95 backdrop-blur-md border-b-2 border-[#8F1D1D]/20 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavClick("departure")}
          className="text-left group flex items-center gap-3 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-[#8F1D1D] text-[#FAF6EE] flex items-center justify-center font-serif text-sm font-bold border border-[#C69234] shadow-xs group-hover:rotate-12 transition-transform">
            SS
          </div>
          <div>
            <div className="text-xs font-mono font-bold tracking-widest text-[#8F1D1D] uppercase">
              The Syangdan Express
            </div>
            <div className="text-[10px] text-[#4A4641] font-mono tracking-tight flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C69234] animate-pulse" />
              <span>Full-Stack Transit Line · KTM</span>
            </div>
          </div>
        </button>

        {/* Desktop Timetable Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#EFE8D6]/80 p-1 rounded-lg border border-[#D6CCB8]">
          {STATIONS.map((st) => {
            const isActive = activeStation === st.id;
            return (
              <button
                key={st.id}
                onClick={() => handleNavClick(st.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#8F1D1D] text-[#FAF6EE] shadow-xs font-bold"
                    : "text-[#4A4641] hover:text-[#8F1D1D] hover:bg-[#FAF6EE]/60"
                }`}
              >
                {st.name}
              </button>
            );
          })}
        </nav>

        {/* Quick Ticket Action */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="mailto:susmasyangdan117@gmail.com"
            className="px-3 py-1.5 rounded-md bg-[#FAF6EE] border border-[#8F1D1D] text-[#8F1D1D] text-xs font-mono font-bold hover:bg-[#8F1D1D] hover:text-[#FAF6EE] transition-all shadow-2xs flex items-center gap-1"
          >
            <span>Book Dispatch</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-md bg-[#EFE8D6] text-[#8F1D1D] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] transition-colors"
          aria-label="Toggle Timetable Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-b-2 border-[#8F1D1D]/30 px-6 py-4 space-y-2 shadow-lg">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#C69234] pb-2 border-b border-[#D6CCB8]">
            Stations & Waypoints
          </div>
          {STATIONS.map((st) => (
            <button
              key={st.id}
              onClick={() => handleNavClick(st.id)}
              className="w-full text-left py-2.5 px-3 rounded-md text-sm font-mono flex items-center justify-between text-[#1C1917] hover:bg-[#EFE8D6] hover:text-[#8F1D1D]"
            >
              <span>{st.name}</span>
              <span className="text-xs text-[#4A4641] uppercase tracking-wider">{st.desc}</span>
            </button>
          ))}
          <div className="pt-3 border-t border-[#D6CCB8]">
            <a
              href="mailto:susmasyangdan117@gmail.com"
              className="block w-full text-center py-2 bg-[#8F1D1D] text-[#FAF6EE] text-xs font-mono font-bold rounded-md"
            >
              Dispatch Telegram (Email)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
