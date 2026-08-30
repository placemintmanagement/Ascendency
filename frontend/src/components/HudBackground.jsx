import React from "react";

// Fixed decorative background: calm, premium deep-space gradient with soft
// warm/cool glows, faint stars and subtle rotating HUD rings. No busy rays.
export default function HudBackground() {
  const stars = Array.from({ length: 30 });
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* smooth deep base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0B1024 0%, #090C1E 45%, #060814 100%)",
        }}
      />

      {/* soft cinematic glows — warm ember low, cool wash high */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 700px at 50% 108%, rgba(223,53,13,0.14), transparent 70%), radial-gradient(900px 600px at 82% -8%, rgba(70,96,180,0.10), transparent 70%), radial-gradient(700px 500px at 10% 8%, rgba(135,83,39,0.08), transparent 70%)",
        }}
      />

      {/* very faint grid */}
      <div className="absolute inset-0 hud-grid opacity-30" />

      {/* rotating HUD rings, top-right */}
      <svg
        className="absolute -top-28 -right-28 w-[440px] h-[440px] text-avred-500/10"
        viewBox="0 0 200 200"
        style={{ animation: "spin 80s linear infinite" }}
      >
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="6 4" />
        <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 6" />
      </svg>
      <svg
        className="absolute bottom-[-140px] left-[-140px] w-[400px] h-[400px] text-bronze-500/10"
        viewBox="0 0 200 200"
        style={{ animation: "spin 110s linear infinite reverse" }}
      >
        <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 6" />
      </svg>

      {/* faint stars */}
      {stars.map((_, i) => {
        const size = i % 4 === 0 ? 2 : 1;
        const left = (i * 41) % 100;
        const top = (i * 29) % 100;
        const dur = 5 + (i % 6);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-white/30"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              animation: `twinkle ${dur}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        );
      })}

      {/* gentle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 60%, rgba(3,5,12,0.5) 100%)",
        }}
      />

      <style>{`
        @keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }
        @keyframes twinkle { 0%,100% { opacity: 0.15;} 50% { opacity: 0.7;} }
      `}</style>
    </div>
  );
}
