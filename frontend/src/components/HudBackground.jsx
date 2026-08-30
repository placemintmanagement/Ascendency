import React from "react";

// Fixed decorative HUD background: animated grid, floating particles, rotating rings.
export default function HudBackground() {
  const particles = Array.from({ length: 26 });
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#070A1A]" aria-hidden="true">
      {/* radial glows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(223,53,13,0.10), transparent 45%), radial-gradient(circle at 85% 75%, rgba(135,83,39,0.08), transparent 45%), radial-gradient(circle at 50% 100%, rgba(223,53,13,0.06), transparent 55%)",
        }}
      />
      {/* moving grid */}
      <div className="absolute inset-0 hud-grid opacity-70" />

      {/* comic halftone + speed lines */}
      <div className="absolute inset-0 halftone opacity-[0.05]" />
      <div className="absolute inset-0 speed-lines opacity-60" />

      {/* rotating HUD rings, top-right */}
      <svg
        className="absolute -top-24 -right-24 w-[420px] h-[420px] text-avred-500/15"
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
            className="absolute rounded-full bg-avred-300/40"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              boxShadow: "0 0 6px rgba(223,53,13,0.6)",
              animation: `floaty ${dur}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        );
      })}

      <style>{`@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }`}</style>
    </div>
  );
}
