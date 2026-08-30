import React from "react";
import { motion } from "framer-motion";
import { UserX, Play, Gauge, Crosshair, Trophy, Repeat, Award } from "lucide-react";
import { getAvengerById } from "../data/avengers";
import Achievements from "./Achievements";

function StatBlock({ label, value, color = "text-avred-300" }) {
  return (
    <div className="glass hud-corners px-5 py-5 clip-hud">
      <div className="font-mono-hud text-[10px] tracking-[0.25em] text-slate-500">{label}</div>
      <div className={`mt-2 font-display text-3xl font-900 ${color}`}>{value}</div>
    </div>
  );
}

export default function ProfilePanel({ stats, onEnterSimulation }) {
  const hasProfile = stats.testsCompleted > 0;
  const avenger = getAvengerById(stats.currentAvengerId);
  const highest = getAvengerById(stats.highestAvengerId);
  const avgWpm = hasProfile ? Math.round(stats.totalWpm / stats.testsCompleted) : 0;
  const avgAcc = hasProfile ? Math.round(stats.totalAccuracy / stats.testsCompleted) : 0;

  return (
    <section id="profile" className="relative py-24" data-testid="profile-section">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <div className="font-mono-hud text-[11px] tracking-[0.4em] text-avred-400/70">AGENT DOSSIER</div>
          <h2 className="mt-3 font-fridge text-4xl font-900 leading-[1.15] pb-1 tracking-tight text-cream sm:text-5xl">
            HERO INITIATIVE <span className="text-gold">PROFILE</span>
          </h2>
        </motion.div>

        {!hasProfile ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass hud-corners flex flex-col items-center gap-5 p-12 text-center clip-hud"
            data-testid="profile-empty"
          >
            <span className="grid h-16 w-16 place-items-center border border-slate-700 text-slate-500">
              <UserX className="h-7 w-7" />
            </span>
            <div>
              <div className="font-display text-xl font-800 tracking-widest text-slate-300">NO AGENT PROFILE DETECTED</div>
              <p className="mx-auto mt-2 max-w-sm font-hud text-sm text-slate-500">
                Complete your first simulation to generate your Hero Initiative profile and unlock your Avenger.
              </p>
            </div>
            <button
              onClick={onEnterSimulation}
              data-testid="profile-begin-mission"
              className="flex items-center gap-2 border border-avred-400 bg-avred-400/10 px-8 py-3 font-hud text-sm tracking-[0.25em] text-avred-200 transition-colors hover:bg-avred-400/20 clip-hud glow-primary"
            >
              <Play className="h-4 w-4" /> BEGIN FIRST MISSION
            </button>
          </motion.div>
        ) : (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass hud-corners flex flex-col items-center gap-6 p-6 clip-hud sm:flex-row sm:items-center"
              style={{ borderColor: `${avenger?.color || "#DF350D"}44` }}
            >
              {avenger && (
                <div
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2"
                  style={{ borderColor: avenger.color, boxShadow: `0 0 24px ${avenger.color}66` }}
                >
                  <img src={avenger.image} alt={avenger.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
              )}
              <div className="text-center sm:text-left">
                <div className="font-mono-hud text-[10px] tracking-[0.3em] text-slate-500">CURRENT HERO</div>
                <div className="font-display text-3xl font-900" style={{ color: avenger?.color }}>
                  {avenger?.name?.toUpperCase()}
                </div>
                <div className="mt-1 font-hud text-xs tracking-[0.2em] text-slate-400">
                  HIGHEST CLASS: <span className="text-avred-300">{(highest || avenger)?.rank?.toUpperCase()}</span>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatBlock label="BEST SPEED" value={`${stats.bestWpm} WPM`} />
              <StatBlock label="BEST ACCURACY" value={`${stats.bestAccuracy}%`} color="text-sage-300" />
              <StatBlock label="BEST PERFORMANCE" value={stats.bestPerformance} color="text-bronze-300" />
              <StatBlock label="TESTS COMPLETED" value={stats.testsCompleted} color="text-bronze-300" />
              <StatBlock label="AVERAGE WPM" value={avgWpm} />
              <StatBlock label="AVERAGE ACCURACY" value={`${avgAcc}%`} color="text-sage-300" />
              <div className="glass hud-corners col-span-2 flex items-center justify-center clip-hud">
                <button
                  onClick={onEnterSimulation}
                  data-testid="profile-run-again"
                  className="flex items-center gap-2 font-hud text-sm tracking-[0.25em] text-avred-300 transition-transform hover:scale-105"
                >
                  <Repeat className="h-4 w-4" /> RUN NEW SIMULATION
                </button>
              </div>
            </div>

            <Achievements unlockedIds={stats.achievements} />
          </div>
        )}
      </div>
    </section>
  );
}
