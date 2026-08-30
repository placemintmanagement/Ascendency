import React from "react";
import { motion } from "framer-motion";

export default function CharacterCard({ avenger, index, highlighted }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}
      className="comic-card group relative overflow-hidden bg-navy-800"
      data-testid={`character-card-${avenger.id}`}
      style={{ boxShadow: `6px 6px 0 ${avenger.color}` }}
    >
      <div className="absolute inset-x-0 top-0 z-20 h-1.5" style={{ background: avenger.color }} />
      <div className="relative h-52 overflow-hidden">
        <img
          src={avenger.image}
          alt={avenger.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        {/* comic halftone shading */}
        <div className="pointer-events-none absolute inset-0 halftone opacity-20 mix-blend-multiply" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 25%, #0B0F2A 96%)` }} />
        {/* bold ink base line under image */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-[#08090f]" />
        {/* starburst tier badge */}
        <div className="absolute left-2 top-2 z-10 grid h-14 w-14 place-items-center">
          <span className="starburst absolute inset-0" style={{ background: avenger.color }} />
          <span className="starburst absolute inset-[3px] bg-[#08090f]" />
          <span className="relative font-display text-[9px] font-800 uppercase tracking-tight text-cream">
            {avenger.tier}
          </span>
        </div>
      </div>

      <div className="relative bg-navy-800 p-5">
        <div className="pointer-events-none absolute inset-0 halftone opacity-[0.04]" />
        <h3
          className="relative font-fridge text-2xl tracking-wide ink-outline"
          style={{ color: avenger.color }}
        >
          {avenger.name.toUpperCase()}
        </h3>
        <div className="relative mt-1 inline-block bg-[#08090f] px-2 py-0.5 font-hud text-[10px] tracking-[0.2em] text-cream/90">
          {avenger.role.toUpperCase()}
        </div>
        <p className="relative mt-3 font-hud text-sm leading-relaxed text-slate-300">{avenger.description}</p>

        <div className="relative mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
          <div className="space-y-2 border-t-2 border-dashed border-slate-600/50 pt-3 font-mono-hud text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-400">TYPING TRAIT</span>
              <span className="text-slate-200">{avenger.typingTrait}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">SPEED TIER (adj. WPM)</span>
              <span className="font-800" style={{ color: avenger.color }}>
                {avenger.minWpm}
                {avenger.maxWpm >= 9999 ? "+" : `–${avenger.maxWpm}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">RANK</span>
              <span className="text-slate-200">{avenger.rank}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
