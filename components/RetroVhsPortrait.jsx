"use client";

import React from "react";

export default function RetroVhsPortrait({
  videoSrc = "/profile-vhs.mp4",
  fallbackImg = "/profile.jpg",
  alt = "Susma Syangdan",
  className = "",
}) {
  return (
    <div
      className={`relative inline-block select-none group ${className}`}
      title="Susma Syangdan — VHS Distortion"
    >
      {/* Vintage Desk Taped Accent on Top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 w-16 h-4.5 masking-tape rotate-[-2deg] opacity-90 shadow-2xs pointer-events-none" />

      {/* Outer Card Frame (Sized Up) */}
      <div className="relative w-[140px] sm:w-[165px] md:w-[185px] h-[185px] sm:h-[218px] md:h-[245px] p-1.5 bg-[#1C1917] rounded-xl shadow-md border-2 border-[#8F1D1D]/30 transition-transform duration-300 hover:scale-[1.02]">
        {/* Screen Bezel & Container */}
        <div className="relative w-full h-full overflow-hidden rounded-lg bg-black crt-screen">
          {/* Grainrad Video Loop (Super Lightweight 248KB) */}
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover select-none pointer-events-none"
            poster={fallbackImg}
          />

          {/* CRT Glass Reflection & Vignette */}
          <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_0_0_18px_rgba(0,0,0,0.85)] bg-gradient-to-tr from-transparent via-white/5 to-white/10" />

          {/* Red REC Recording Indicator Only */}
          <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 font-mono text-[9px] font-bold text-red-500 drop-shadow-[0_0_4px_rgba(239,68,68,0.9)] select-none">
            <span>REC</span>
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          </div>
        </div>
      </div>
    </div>
  );
}
