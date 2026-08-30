import React from "react";
import { motion } from "framer-motion";
import { AVENGERS } from "../data/avengers";
import CharacterCard from "./CharacterCard";

export default function AvengersGrid({ currentAvengerId }) {
  return (
    <section id="avengers" className="relative py-24" data-testid="avengers-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <div className="font-mono-hud text-[11px] tracking-[0.4em] text-avred-400/70">ASCENDANCY ROSTER</div>
          <h2 className="mt-3 font-adventure text-5xl leading-[1.15] pb-1 tracking-wide text-cream sm:text-6xl">
            THE <span className="text-gold">ASCENDANCY</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-hud text-base text-slate-400">
            Ten classifications. Your typing performance determines which one you become. Higher accuracy unlocks higher tiers.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {AVENGERS.map((a, i) => (
            <CharacterCard key={a.id} avenger={a} index={i} highlighted={a.id === currentAvengerId} />
          ))}
        </div>
      </div>
    </section>
  );
}
