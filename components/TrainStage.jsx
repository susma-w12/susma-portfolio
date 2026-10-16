"use client";

import React from "react";
import dynamic from "next/dynamic";
import RetroVhsPortrait from "./RetroVhsPortrait";

const CargoTruckScene = dynamic(() => import("./CargoTruck3D/CargoTruckScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="flex items-center gap-2 font-mono text-xs text-[#8F1D1D] bg-[#EFE8D6] px-4 py-2 rounded-lg border border-[#C69234]">
        <span className="w-2 h-2 rounded-full bg-[#8F1D1D] animate-ping" />
        <span>INITIALIZING 3D FREIGHT DEPOT PLATFORM...</span>
      </div>
    </div>
  ),
});

export default function TrainStage({ onOpenNotebook }) {
  return (
    <div className="w-full flex flex-col justify-start gap-1 sm:gap-2 py-0.5 select-none">
      {/* Top Header & Navigation Bar: Susma Syangdan + Section Tabs */}
      <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 pb-2 sm:pb-2.5 border-b border-[#8F1D1D]/15 flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-3 text-xs font-mono text-[#4A4641]">
        {/* Susma Syangdan Brand */}
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8F1D1D] animate-ping" />
          <span className="font-serif-vintage text-xl font-black text-[#1C1917] tracking-tight">
            SUSMA SYANGDAN
          </span>
          <span className="text-[11px] font-mono text-[#8F1D1D] font-bold bg-[#EFE8D6] px-2.5 py-0.5 rounded border border-[#C69234]/40 hidden sm:inline-block">
            FULL-STACK DEVELOPER
          </span>
        </div>

        {/* Section Navigation Tabs on Top */}
        <nav className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          <button
            onClick={() => onOpenNotebook("about")}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#4A4641] font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            01. About
          </button>
          <button
            onClick={() => onOpenNotebook("projects")}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#4A4641] font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            02. Projects
          </button>
          <button
            onClick={() => onOpenNotebook("skills")}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#4A4641] font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            03. Skills
          </button>
          <button
            onClick={() => onOpenNotebook("blogs")}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#4A4641] font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            04. Blogs
          </button>
          <button
            onClick={() => onOpenNotebook("contact")}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#FAF3DE] hover:bg-[#8F1D1D] hover:text-[#FAF6EE] border border-[#D6CCB8] text-[#4A4641] font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            05. Contact
          </button>
        </nav>
      </header>

      {/* Main Hero: VHS Portrait placed more on Left & The Syangdan Express on Right */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-1 sm:pt-2 pb-0.5 flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-12">
        {/* Left: Susma Syangdan Photo with Live Grainrad VHS Distortion (placed more on left & a bit down) */}
        <div className="shrink-0 md:mt-4 md:translate-y-2 md:self-end">
          <RetroVhsPortrait videoSrc="/profile-vhs.mp4" fallbackImg="/profile.jpg" alt="Susma Syangdan" />
        </div>

        {/* Right: The Syangdan Express Title & Platform Info */}
        <div className="text-center md:text-left flex-1 md:pl-2">
          {/* Main Title */}
          <h1 className="font-serif-vintage text-3xl sm:text-5xl lg:text-[3.6rem] font-black text-[#1C1917] tracking-tight leading-none mb-1.5">
            The Syangdan <span className="text-[#8F1D1D] italic font-normal">Express</span>
          </h1>

          <p className="font-mono text-xs sm:text-sm text-[#4A4641] tracking-wider uppercase font-semibold">
            FastAPI &bull; Python &bull; React &bull; Next.js &bull; SQL &bull; REST APIs
          </p>
        </div>
      </div>

      {/* Centerpiece: Real 3D Cargo Truck Delivery & Unloading Experience (Full Width) */}
      <div className="mt-0 py-0 w-full overflow-hidden">
        <CargoTruckScene onSelectCargo={onOpenNotebook} />
      </div>
    </div>

  );
}
