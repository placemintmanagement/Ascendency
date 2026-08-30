import React from "react";
import { motion } from "framer-motion";

export default function CharacterCard({ avenger, index, highlighted }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden clip-hud"
      data-testid={`character-card-${avenger.id}`}
      style={{ border: `1px solid ${highlighted ? avenger.color : "rgba(148,163,184,0.18)"}` }}
    >
      <div className="absolute inset-x-0 top-0 z-10 h-1 transition-all" style={{ background: avenger.color }} />
      <div className="relative h-52 overflow-hidden">
        <img
          src={avenger.image}
          alt={avenger.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 30%, #0B0F2A 95%)` }} />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 60px ${avenger.color}66` }}
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="border px-2 py-0.5 font-mono-hud text-[9px] tracking-widest" style={{ borderColor: `${avenger.color}88`, color: avenger.color }}>
            {avenger.tier.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="bg-[#0B0F2A]/90 p-5">
        <h3 className="font-display text-xl font-800 tracking-tight" style={{ color: avenger.color }}>
          {avenger.name.toUpperCase()}
        </h3>
        <div className="mt-0.5 font-hud text-[11px] tracking-[0.2em] text-slate-500">{avenger.role.toUpperCase()}</div>
        <p className="mt-3 font-hud text-sm leading-relaxed text-slate-400">{avenger.description}</p>

        <div className="mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
          <div className="space-y-2 border-t border-slate-700/50 pt-3 font-mono-hud text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500">TYPING TRAIT</span>
              <span className="text-slate-300">{avenger.typingTrait}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SPEED TIER (adj. WPM)</span>
              <span style={{ color: avenger.color }}>
                {avenger.minWpm}
                {avenger.maxWpm >= 9999 ? "+" : `–${avenger.maxWpm}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">RANK</span>
              <span className="text-slate-300">{avenger.rank}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
