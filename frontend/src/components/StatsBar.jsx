import React from "react";
import { Gauge, Crosshair, AlertTriangle, Timer } from "lucide-react";

const ITEMS = [
  { key: "wpm", label: "WPM", icon: Gauge, color: "text-avred-300" },
  { key: "accuracy", label: "ACCURACY", icon: Crosshair, color: "text-sage-300", suffix: "%" },
  { key: "errors", label: "ERRORS", icon: AlertTriangle, color: "text-red-400" },
  { key: "time", label: "TIME", icon: Timer, color: "text-bronze-300", suffix: "s" },
];

export default function StatsBar({ wpm, accuracy, errors, timeLeft }) {
  const values = { wpm, accuracy, errors, time: timeLeft };
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="stats-bar">
      {ITEMS.map((it) => {
        const Icon = it.icon;
        return (
          <div key={it.key} className="glass hud-corners px-4 py-3 clip-hud" data-testid={`stat-${it.key}`}>
            <div className="flex items-center gap-2 font-mono-hud text-[9px] tracking-[0.25em] text-slate-500">
              <Icon className="h-3 w-3" /> {it.label}
            </div>
            <div className={`mt-1 font-display text-3xl font-800 ${it.color}`}>
              {values[it.key]}
              {it.suffix || ""}
            </div>
          </div>
        );
      })}
    </div>
  );
}
