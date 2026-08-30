import React from "react";

// Fixed decorative comic/HUD background: layered navy gradients, warm glows,
// radial sunburst, halftone, subtle particles and rotating rings.
export default function HudBackground() {
  const particles = Array.from({ length: 22 });
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* deep layered base gradient — cosmic navy edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, #241026 0%, #16112E 34%, #0A0E24 62%, #05070F 100%)",
        }}
      />

      {/* Infinity War fiery core: warm amber/orange center fading to navy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(255,140,40,0.16), transparent 34%), radial-gradient(ellipse at 50% 42%, rgba(223,53,13,0.14), transparent 46%), radial-gradient(circle at 14% 22%, rgba(90,70,180,0.12), transparent 40%), radial-gradient(circle at 88% 24%, rgba(60,90,190,0.10), transparent 42%)",
        }}
      />

      {/* comic radial sunburst behind hero — warm amber, subtle */}
      <div
        className="absolute left-1/2 top-[36%] h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        style={{
          background:
            "repeating-conic-gradient(from 0deg at 50% 50%, #FF8C28 0deg 6deg, transparent 6deg 12deg)",
          maskImage: "radial-gradient(circle, black 0%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 60%)",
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
