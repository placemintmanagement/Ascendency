import React from "react";

// Holographic armored hero rotating on a turntable while a scan beam sweeps —
// as if a candidate is being body-scanned by the Hero Initiative.
export default function ScanFigure() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="scan-stage relative h-[64%] w-[64%]">
        <div className="scan-spinner absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 140 220" className="h-full w-full scan-figure">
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
              <path d="M70 8 C79 8 84 16 84 25 C84 33 79 39 70 41 C61 39 56 33 56 25 C56 16 61 8 70 8 Z" />
              {/* visor */}
              <path d="M63 21 C66 19 74 19 77 21 L74 31 L66 31 Z" fill="rgba(255,178,115,0.3)" />
              {/* neck */}
              <path d="M65 41 L75 41 L75 48 L65 48 Z" />
              {/* shoulders + torso (broad to narrow waist) */}
              <path d="M54 51 C56 48 62 48 70 48 C78 48 84 48 86 51 L82 97 C81 105 76 111 70 111 C64 111 59 105 58 97 Z" />
              {/* chest reactor */}
              <circle cx="70" cy="67" r="6.8" fill="rgba(255,214,150,0.5)" stroke="#FFD79A" strokeWidth="1.1" className="scan-reactor" />
              {/* suit seams */}
              <path d="M60 82 L80 82 M62 91 L78 91 M70 99 L70 111" strokeWidth="1" opacity="0.7" />

              {/* LEFT arm — spread out to the side */}
              <path d="M55 53 C42 55 27 61 14 73 C12 75 12 79 15 80 C28 69 43 63 56 62 Z" />
              <g strokeWidth="1.2">
                <circle cx="12" cy="77" r="4.8" fill="rgba(255,178,115,0.25)" />
                <path d="M8 74 L4 71 M9 78 L3 78 M10 81 L5 84" opacity="0.9" />
              </g>

              {/* RIGHT arm — spread out to the side */}
              <path d="M85 53 C98 55 113 61 126 73 C128 75 128 79 125 80 C112 69 97 63 84 62 Z" />
              <g strokeWidth="1.2">
                <circle cx="128" cy="77" r="4.8" fill="rgba(255,178,115,0.25)" />
                <path d="M132 74 L136 71 M131 78 L137 78 M130 81 L135 84" opacity="0.9" />
              </g>

              {/* pelvis */}
              <path d="M58 108 L82 108 L79 121 L61 121 Z" />
              {/* LEFT leg */}
              <path d="M60 119 L69 119 L67 161 L64 200 L55 200 L58 159 Z" />
              {/* RIGHT leg */}
              <path d="M80 119 L71 119 L73 161 L76 200 L85 200 L82 159 Z" />
              {/* boots */}
              <path d="M53 197 L67 197 L67 205 L53 205 Z" />
              <path d="M73 197 L87 197 L87 205 L73 205 Z" />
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
