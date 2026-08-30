import React from "react";

// Fixed background: heavily-blurred abstract color field (warm core, cosmic
// navy edges). Original artwork — no third-party imagery.
export default function HudBackground() {
  const blobs = [
    { c: "#FF9A3C", x: "50%", y: "26%", s: 620, o: 0.24 },
    { c: "#DF350D", x: "50%", y: "40%", s: 560, o: 0.22 },
    { c: "#7A1E0A", x: "46%", y: "58%", s: 640, o: 0.28 },
    { c: "#C0521A", x: "50%", y: "104%", s: 720, o: 0.34 },
    { c: "#3A2E7A", x: "8%", y: "14%", s: 520, o: 0.4 },
    { c: "#274C9E", x: "92%", y: "16%", s: 520, o: 0.36 },
    { c: "#1A1140", x: "10%", y: "82%", s: 560, o: 0.5 },
    { c: "#120E2E", x: "90%", y: "86%", s: 560, o: 0.5 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* deep base */}
      <div className="absolute inset-0" style={{ background: "#05060F" }} />

      {/* heavily blurred color field */}
      <div className="absolute inset-0" style={{ filter: "blur(90px)" }}>
        {blobs.map((b, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: b.s,
              height: b.s,
              left: b.x,
              top: b.y,
              transform: "translate(-50%, -50%)",
              background: b.c,
              opacity: b.o,
            }}
          />
        ))}
      </div>

      {/* faint grid + halftone texture */}
      <div className="absolute inset-0 hud-grid opacity-15" />
      <div className="absolute inset-0 halftone opacity-[0.04]" />

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 46%, rgba(3,4,10,0.7) 100%)",
        }}
      />
    </div>
  );
}
