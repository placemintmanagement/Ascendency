import React from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { ACHIEVEMENTS } from "../data/achievements";

export default function Achievements({ unlockedIds }) {
  const unlocked = new Set(unlockedIds || []);
  return (
    <div data-testid="achievements-grid">
      <div className="mb-4 font-hud text-xs tracking-[0.3em] text-avred-400/70">ACHIEVEMENTS</div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {ACHIEVEMENTS.map((a, i) => {
          const Icon = a.icon;
          const has = unlocked.has(a.id);
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              data-testid={`achievement-${a.id}`}
              className={`relative overflow-hidden border p-4 clip-hud ${
                has ? "border-avred-500/50 bg-avred-500/5" : "border-slate-800 bg-black/30"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`grid h-9 w-9 place-items-center border ${
                    has ? "border-avred-400/60 bg-avred-400/10 text-avred-300 glow-primary" : "border-slate-700 text-slate-600"
                  }`}
                >
                  {has ? <Icon className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                </span>
              </div>
              <div className={`mt-3 font-display text-sm font-800 tracking-wide ${has ? "text-cream" : "text-slate-600"}`}>
                {a.name}
              </div>
              <div className={`mt-1 font-hud text-[11px] leading-snug ${has ? "text-slate-400" : "text-slate-700"}`}>
                {a.description}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
