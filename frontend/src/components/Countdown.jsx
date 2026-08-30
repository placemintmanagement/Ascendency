import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SEQUENCE = ["3", "2", "1", "ASSEMBLE."];

export default function Countdown({ onComplete, onBeep }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    onBeep?.(step);
    const isLast = step === SEQUENCE.length - 1;
    const t = setTimeout(() => {
      if (isLast) onComplete();
      else setStep((s) => s + 1);
    }, isLast ? 900 : 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const current = SEQUENCE[step];
  const isAssemble = current === "ASSEMBLE.";

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center" data-testid="countdown">
      <div className="mb-8 font-mono-hud text-xs tracking-[0.4em] text-avred-400/70">MISSION STARTING</div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: isAssemble ? 1 : 1.6, opacity: 1 }}
          exit={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`font-display font-900 ${
            isAssemble
              ? "text-5xl text-avred-300 text-glow sm:text-7xl"
              : "text-8xl text-cream text-glow sm:text-9xl"
          }`}
        >
          {current}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
