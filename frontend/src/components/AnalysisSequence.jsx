import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Dramatic "S.H.I.E.L.D. is analyzing you" sequence before the reveal.
export default function AnalysisSequence({ metrics, onComplete }) {
  const [line, setLine] = useState(0);

  const rows = [
    { label: "SPEED", value: metrics.speed },
    { label: "ACCURACY", value: metrics.accuracy },
    { label: "REACTION", value: metrics.reaction },
    { label: "CONSISTENCY", value: metrics.consistency },
  ];

  useEffect(() => {
    if (line < rows.length) {
      const t = setTimeout(() => setLine((l) => l + 1), 550);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onComplete, 1100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line]);

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center px-4" data-testid="analysis-sequence">
      {/* biometric scan beam */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="scan-beam absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-avred-400/20 via-avred-400/5 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2 font-fridge text-2xl font-800 tracking-widest text-gold sm:text-3xl"
      >
        SIMULATION COMPLETE
      </motion.div>
      <div className="mb-8 font-mono-hud text-xs tracking-[0.35em] text-slate-500">
        ANALYZING PERFORMANCE...
      </div>

      <div className="glass hud-corners w-full max-w-md p-6 clip-hud">
        <div className="mb-4 font-mono-hud text-[10px] tracking-[0.3em] text-avred-400/70">
          S.H.I.E.L.D. DATABASE // ACCESSING CANDIDATE PROFILE
        </div>
        <div className="space-y-3">
          {rows.map((r, i) => (
            <div key={r.label} className="font-mono-hud text-sm">
              <div className="flex items-center justify-between">
                <span className="tracking-widest text-slate-400">{r.label}</span>
                <span className={i < line ? "text-avred-300" : "text-slate-700"}>
                  {i < line ? `${r.value}%` : "····"}
                </span>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden bg-slate-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-avred-500 to-avred-300"
                  initial={{ width: 0 }}
                  animate={{ width: i < line ? `${r.value}%` : 0 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          ))}
        </div>
        {line >= rows.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-center font-fridge text-lg font-800 tracking-widest text-gold"
          >
            AVENGER MATCH FOUND
          </motion.div>
        )}
      </div>
    </div>
  );
}
