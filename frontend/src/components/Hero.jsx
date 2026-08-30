import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Users, Activity, Shield, Radio } from "lucide-react";

export default function Hero({ onEnterSimulation, onViewAvengers, stats }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
      data-testid="hero-section"
    >
      {/* vertical scan beam */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="scan-beam absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-avred-400/50 to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-3 border border-avred-500/30 bg-avred-500/5 px-4 py-2 clip-hud"
          >
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-avred-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-avred-400" />
            </span>
            <span className="font-mono-hud text-[10px] tracking-[0.4em] text-avred-300">
              S.H.I.E.L.D. // TYPING INITIATIVE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-epic text-6xl font-900 leading-[0.92] tracking-normal sm:text-7xl lg:text-8xl"
          >
            <span className="text-gold">HOW FAST</span>
            <br />
            <span className="text-gold">CAN YOU TYPE?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-md font-hud text-base leading-relaxed text-slate-400"
          >
            Enter the simulation. Prove your speed.
            <br />
            <span className="text-slate-300">Discover which Avenger you are.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={onEnterSimulation}
              data-testid="hero-enter-simulation"
              className="group relative flex items-center justify-center gap-2 overflow-hidden border border-avred-400 bg-avred-400/10 px-8 py-4 font-hud text-sm font-600 tracking-[0.25em] text-avred-200 transition-all hover:bg-avred-400/20 hover:text-cream clip-hud glow-primary"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-avred-400/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              ENTER THE SIMULATION
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={onViewAvengers}
              data-testid="hero-view-avengers"
              className="flex items-center justify-center gap-2 border border-slate-600/60 bg-transparent px-8 py-4 font-hud text-sm tracking-[0.25em] text-slate-300 transition-colors hover:border-avred-500/50 hover:text-avred-300 clip-hud"
            >
              <Users className="h-4 w-4" />
              VIEW AVENGERS
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {[
              { label: "BEST WPM", value: stats.bestWpm || "—" },
              { label: "TESTS RUN", value: stats.testsCompleted || 0 },
              { label: "BEST ACC", value: stats.bestAccuracy ? `${stats.bestAccuracy}%` : "—" },
            ].map((s) => (
              <div key={s.label} className="glass px-3 py-3 clip-hud">
                <div className="font-display text-xl font-800 text-avred-300">{s.value}</div>
                <div className="font-mono-hud text-[9px] tracking-[0.2em] text-slate-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: holographic HUD console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="floaty glass hud-corners relative aspect-square p-8 clip-hud glow-primary">
            <svg viewBox="0 0 300 300" className="h-full w-full text-avred-400/70">
              <circle cx="150" cy="150" r="120" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 6" style={{ animation: "spin 40s linear infinite", transformOrigin: "center" }} />
              <circle cx="150" cy="150" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="150" cy="150" r="60" fill="none" stroke="rgba(135,83,39,0.6)" strokeWidth="0.6" strokeDasharray="2 4" style={{ animation: "spin 24s linear infinite reverse", transformOrigin: "center" }} />
              <circle cx="150" cy="150" r="4" fill="currentColor" />
              {[0, 60, 120, 180, 240, 300].map((a) => {
                const rad = (a * Math.PI) / 180;
                return <line key={a} x1={150} y1={150} x2={150 + 120 * Math.cos(rad)} y2={150 + 120 * Math.sin(rad)} stroke="currentColor" strokeWidth="0.3" opacity="0.4" />;
              })}
            </svg>
            <div className="absolute left-6 top-6 font-mono-hud text-[10px] tracking-widest text-avred-400/70">
              <div className="flex items-center gap-2"><Radio className="h-3 w-3" /> RECRUITMENT SCAN</div>
              <div className="mt-1 text-slate-500">ID #A-04291</div>
            </div>
            <div className="absolute bottom-6 right-6 text-right font-mono-hud text-[10px] tracking-widest text-avred-400/70">
              <div className="flex items-center justify-end gap-2"><Activity className="h-3 w-3" /> SYSTEM 100%</div>
              <div className="mt-1 flex items-center justify-end gap-2 text-slate-500"><Shield className="h-3 w-3" /> SECURE</div>
            </div>
          </div>
          <style>{`@keyframes spin { from { transform: rotate(0);} to { transform: rotate(360deg);} }`}</style>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono-hud text-[10px] tracking-[0.3em] text-slate-600">
        SCROLL TO ASSEMBLE ↓
      </div>
    </section>
  );
}
