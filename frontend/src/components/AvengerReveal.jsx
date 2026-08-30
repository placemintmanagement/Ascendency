import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Cinematic character reveal with particle burst and colored glow.
export default function AvengerReveal({ avenger, onComplete }) {
  const [phase, setPhase] = useState(0); // 0 "YOU ARE", 1 name+image

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1100);
    const t2 = setTimeout(() => onComplete?.(), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const color = avenger.color;
  const burst = Array.from({ length: 22 });

  return (
    <div className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden" data-testid="avenger-reveal">
      <motion.div
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-fridge text-3xl font-900 tracking-[0.2em] text-gold"
      >
        YOU ARE...
      </motion.div>

      {phase === 1 && (
        <>
          {/* radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(circle at center, ${color}33, transparent 60%)` }}
          />
          {/* particle burst */}
          {burst.map((_, i) => {
            const angle = (i / burst.length) * Math.PI * 2;
            const dist = 120 + (i % 5) * 30;
            return (
              <motion.span
                key={i}
                className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
            className="relative z-10 mt-6 flex flex-col items-center"
          >
            <div
              className="relative h-40 w-40 overflow-hidden rounded-full border-2 sm:h-48 sm:w-48"
              style={{ borderColor: color, boxShadow: `0 0 40px ${color}88` }}
            >
              <img
                src={avenger.image}
                alt={avenger.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className="mt-6 font-fridge text-5xl font-900 leading-[1.1] pb-1 tracking-tight text-slant text-glow sm:text-6xl"
              style={{ color }}
            >
              {avenger.name.toUpperCase()}
            </div>
            <div className="mt-2 font-hud text-sm tracking-[0.3em] text-slate-300">
              {avenger.role.toUpperCase()}
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
