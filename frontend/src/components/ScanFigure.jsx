import React from "react";

// Holographic armored hero rotating on a turntable while a scan beam sweeps —
// as if a candidate is being body-scanned by S.H.I.E.L.D.
export default function ScanFigure() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="scan-stage relative h-[64%] w-[64%]">
        <div className="scan-spinner absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 100 210" className="h-full w-full scan-figure">
            <defs>
              <linearGradient id="holo" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFB273" />
                <stop offset="55%" stopColor="#DF350D" />
                <stop offset="100%" stopColor="#7A1E0A" />
              </linearGradient>
            </defs>
            <g
              fill="rgba(223,53,13,0.14)"
              stroke="url(#holo)"
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              {/* helmet */}
              <path d="M50 8 C58 8 63 15 63 24 C63 31 59 37 50 39 C41 37 37 31 37 24 C37 15 42 8 50 8 Z" />
              {/* faceplate */}
              <path d="M45 20 L55 20 L53 30 L47 30 Z" fill="rgba(255,178,115,0.25)" />
              {/* neck */}
              <path d="M46 39 L54 39 L54 45 L46 45 Z" />
              {/* pauldrons */}
              <path d="M30 47 C24 48 21 55 22 62 L36 58 L36 48 Z" />
              <path d="M70 47 C76 48 79 55 78 62 L64 58 L64 48 Z" />
              {/* torso */}
              <path d="M36 47 L64 47 L61 96 C61 104 55 110 50 110 C45 110 39 104 39 96 Z" />
              {/* chest reactor */}
              <circle cx="50" cy="64" r="6.5" fill="rgba(255,214,150,0.5)" stroke="#FFD79A" strokeWidth="1" className="scan-reactor" />
              {/* abdomen lines */}
              <path d="M43 78 L57 78 M44 86 L56 86" strokeWidth="1" opacity="0.7" />
              {/* arms */}
              <path d="M30 50 C26 62 25 78 28 92 L36 90 C34 76 35 62 37 52 Z" />
              <path d="M70 50 C74 62 75 78 72 92 L64 90 C66 76 65 62 63 52 Z" />
              {/* hands */}
              <circle cx="30" cy="96" r="4" />
              <circle cx="70" cy="96" r="4" />
              {/* legs */}
              <path d="M41 108 L49 108 L48 160 L44 190 L37 190 L39 150 Z" />
              <path d="M59 108 L51 108 L52 160 L56 190 L63 190 L61 150 Z" />
            </g>
          </svg>
        </div>

        {/* turntable base ring */}
        <div className="scan-base absolute bottom-0 left-1/2 h-4 w-[70%] -translate-x-1/2 rounded-[50%]" />

        {/* sweeping scan beam */}
        <div className="scan-beam-h absolute inset-x-0 h-8" />
      </div>

      <style>{`
        .scan-stage { perspective: 700px; }
        .scan-spinner { transform-style: preserve-3d; animation: turntable 7s linear infinite; }
        .scan-figure { filter: drop-shadow(0 0 6px rgba(223,53,13,0.55)); }
        @keyframes turntable {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }
        .scan-reactor { animation: reactorPulse 1.8s ease-in-out infinite; transform-origin: center; }
        @keyframes reactorPulse {
          0%,100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        .scan-base {
          background: radial-gradient(ellipse at center, rgba(223,53,13,0.5), transparent 70%);
          filter: blur(2px);
          animation: basePulse 3.5s ease-in-out infinite;
        }
        @keyframes basePulse { 0%,100% { opacity: 0.4; } 50% { opacity: 0.85; } }
        .scan-beam-h {
          background: linear-gradient(180deg, transparent, rgba(255,178,115,0.85), transparent);
          box-shadow: 0 0 14px rgba(255,178,115,0.6);
          animation: sweep 2.6s ease-in-out infinite;
        }
        @keyframes sweep {
          0% { top: 4%; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { top: 92%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .scan-spinner, .scan-beam-h, .scan-reactor, .scan-base { animation: none; }
        }
      `}</style>
    </div>
  );
}
