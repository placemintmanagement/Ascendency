import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function ProgressionBar({ current, next, percent, remaining }) {
  return (
    <div className="w-full" data-testid="progression-bar">
      <div className="mb-2 flex items-center justify-between font-mono-hud text-[10px] tracking-[0.2em]">
        <span style={{ color: current.color }}>{current.name.toUpperCase()}</span>
        {next ? (
          <span className="text-slate-500">
            NEXT: <span className="text-slate-300">{next.name.toUpperCase()}</span>
          </span>
        ) : (
          <span className="text-sage-300">MAX TIER REACHED</span>
        )}
      </div>
      <div className="relative h-2.5 w-full overflow-hidden bg-slate-800/80">
        <motion.div
          className="h-full"
          style={{ background: `linear-gradient(90deg, ${current.color}, ${next ? next.color : current.color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      {next && (
        <div className="mt-2 flex items-center gap-1 font-hud text-xs text-slate-400">
          <ChevronRight className="h-3 w-3 text-avred-400" />
          <span className="text-avred-300">{remaining} adjusted WPM</span> more to reach {next.name}
        </div>
      )}
    </div>
  );
}
