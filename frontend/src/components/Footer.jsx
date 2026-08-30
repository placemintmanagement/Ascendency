import React from "react";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-avred-500/15 bg-black/40 py-10" data-testid="footer">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 text-center">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center border border-avred-400/50 bg-avred-400/10 clip-hud">
            <Zap className="h-4 w-4 text-avred-300" />
          </span>
          <span className="font-fridge text-base font-800 tracking-[0.1em] text-gold">AVENGERS TYPING INITIATIVE</span>
        </div>
        <p className="max-w-md font-hud text-xs leading-relaxed text-slate-500">
          A fan-made S.H.I.E.L.D. training simulation. Avengers-inspired original mission text — not affiliated with Marvel.
          All character artwork is placeholder imagery.
        </p>
        <div className="font-mono-hud text-[10px] tracking-[0.3em] text-slate-600">
          SIMULATION ID #A-04291 // SYSTEM STATUS: ONLINE // THREAT LEVEL: LOW
        </div>
      </div>
    </footer>
  );
}
