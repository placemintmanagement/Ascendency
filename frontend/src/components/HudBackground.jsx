import React from "react";

// Fixed decorative comic/HUD background: layered navy gradients, warm glows,
// radial sunburst, halftone, subtle particles and rotating rings.
export default function HudBackground() {
  const particles = Array.from({ length: 22 });
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* deep layered base gradient (not flat) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #0E1330 0%, #0A0E24 40%, #06091A 75%, #04060F 100%)",
        }}
      />

      {/* warm comic glows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 12% 28%, rgba(223,53,13,0.16), transparent 42%), radial-gradient(circle at 88% 18%, rgba(135,83,39,0.14), transparent 40%), radial-gradient(circle at 70% 90%, rgba(223,53,13,0.10), transparent 50%)",
        }}
      />

      {/* comic radial sunburst behind hero (left) */}
      <div
        className="absolute -left-40 top-1/4 h-[820px] w-[820px] opacity-[0.10]"
        style={{
          background:
            "repeating-conic-gradient(from 0deg at 50% 50%, #DF350D 0deg 6deg, transparent 6deg 12deg)",
          maskImage: "radial-gradient(circle, black 0%, transparent 62%)",
          WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 62%)",
        }}
      />

      {/* moving grid */}
      <div className="absolute inset-0 hud-grid opacity-50" />

      {/* comic halftone */}
      <div className="absolute inset-0 halftone opacity-[0.06]" />

      {/* rotating HUD rings, top-right */}
      <svg
        className="absolute -top-24 -right-24 w-[420px] h-[420px] text-avred-500/12"
        viewBox="0 0 200 200"
        style={{ animation: "spin 60s linear infinite" }}
      >
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="6 4" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 6" />
      </svg>
      <svg
        className="absolute bottom-[-120px] left-[-120px] w-[380px] h-[380px] text-bronze-500/12"
        viewBox="0 0 200 200"
        style={{ animation: "spin 90s linear infinite reverse" }}
      >
        <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 6" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.4" />
      </svg>

      {/* floating particles */}
      {particles.map((_, i) => {
        const size = 1 + (i % 3);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const dur = 8 + (i % 7) * 2;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-bronze-200/40"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              boxShadow: "0 0 6px rgba(226,178,74,0.5)",
              animation: `floaty ${dur}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        );
      })}

      {/* vignette for focus + readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(2,4,10,0.55) 100%)",
        }}
      />

      <style>{`@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }`}</style>
    </div>
  );
}
