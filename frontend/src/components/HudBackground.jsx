import React from "react";
import poster from "../assets/poster.png";

// Fixed background: the Infinity War poster itself, very heavily blurred and
// darkened so its color essence shows through without hurting readability.
export default function HudBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* deep base (fills any gaps around the blurred image) */}
      <div className="absolute inset-0" style={{ background: "#05060F" }} />

      {/* the poster, blown up and very heavily blurred */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 object-cover"
        style={{ filter: "blur(70px) saturate(1.15) brightness(0.72)", transform: "translate(-50%, -50%) scale(1.15)" }}
      />

      {/* darken + settle for readability */}
      <div className="absolute inset-0" style={{ background: "rgba(6,8,20,0.5)" }} />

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
