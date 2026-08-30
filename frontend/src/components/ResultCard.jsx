import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, User, Share2, Copy, Check, Sparkles, Award } from "lucide-react";
import ProgressionBar from "./ProgressionBar";
import { getAvengerById } from "../data/avengers";

function EasterEgg({ result }) {
  let egg = null;
  if (result.accuracy >= 100) egg = { title: "PERFECT EXECUTION", body: "Flawless. Not a single misfire." };
  else if (result.wpm >= 130) egg = { title: "QUICKSILVER PROTOCOL ACTIVATED", body: "The system couldn't keep up." };
  else if (result.wpm >= 120) egg = { title: "S.H.I.E.L.D. NOTICE", body: "Enhanced typing ability detected." };
  else if (result.wpm >= 100) egg = { title: "STARK INDUSTRIES ALERT", body: "Okay... that's fast." };
  if (!egg) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-3 border border-bronze-500/40 bg-bronze-500/10 px-4 py-3 clip-hud"
      data-testid="easter-egg"
    >
      <Sparkles className="h-4 w-4 shrink-0 text-bronze-300" />
      <div>
        <div className="font-display text-xs font-800 tracking-widest text-bronze-300">{egg.title}</div>
        <div className="font-hud text-xs text-bronze-200/80">{egg.body}</div>
      </div>
    </motion.div>
  );
}

export default function ResultCard({ result, avenger, progression, newAchievements, onRetry, onViewStats }) {
  const [copied, setCopied] = useState(false);

  const shareText = `━━━━━━━━━━━━━━━━━━━━
AVENGERS TYPING INITIATIVE

   ${avenger.name.toUpperCase()}

   ${result.wpm} WPM
   ${result.accuracy}% ACCURACY
   PERFORMANCE: ${result.performance}

"${avenger.quote}"
━━━━━━━━━━━━━━━━━━━━`;

  const doShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Avengers Typing Initiative", text: shareText });
        return;
      } catch {
        /* fall through to copy */
      }
    }
    doCopy();
  };

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-2xl"
      data-testid="result-card"
    >
      <div
        className="glass hud-corners relative overflow-hidden p-6 clip-hud sm:p-8"
        style={{ borderColor: `${avenger.color}55`, boxShadow: `0 0 40px ${avenger.color}22` }}
      >
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: avenger.color }} />

        <div className="text-center font-mono-hud text-[10px] tracking-[0.4em] text-slate-500">
          S.H.I.E.L.D. ANALYSIS // SIMULATION COMPLETE
        </div>

        <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
          <div
            className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-2"
            style={{ borderColor: avenger.color, boxShadow: `0 0 24px ${avenger.color}66` }}
          >
            <img src={avenger.image} alt={avenger.name} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="text-center sm:text-left">
            <div className="font-mono-hud text-[10px] tracking-[0.3em] text-slate-500">YOU ARE</div>
            <div className="font-fridge text-4xl font-900 leading-none text-glow" style={{ color: avenger.color }}>
              {avenger.name.toUpperCase()}
            </div>
            <div className="mt-1 font-hud text-xs tracking-[0.2em] text-slate-400">
              {avenger.tier.toUpperCase()} TIER · {avenger.rank.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "WPM", value: result.wpm, color: "text-avred-300" },
            { label: "ACCURACY", value: `${result.accuracy}%`, color: "text-sage-300" },
            { label: "ERRORS", value: result.errors, color: "text-red-400" },
          ].map((s) => (
            <div key={s.label} className="border border-slate-700/50 bg-black/30 px-3 py-3 text-center clip-hud">
              <div className={`font-display text-2xl font-800 ${s.color}`}>{s.value}</div>
              <div className="font-mono-hud text-[9px] tracking-[0.2em] text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-1 border-l-2 pl-4 font-hud text-sm text-slate-300" style={{ borderColor: avenger.color }}>
          {avenger.personality.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border border-slate-700/50 bg-black/30 px-4 py-3 clip-hud">
          <span className="font-mono-hud text-[10px] tracking-[0.25em] text-slate-500">PERFORMANCE SCORE</span>
          <span className="font-display text-3xl font-900" style={{ color: avenger.color }}>{result.performance}</span>
        </div>

        <div className="mt-6">
          <ProgressionBar {...progression} />
        </div>

        <EasterEgg result={result} />

        {newAchievements?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2" data-testid="unlocked-achievements">
            {newAchievements.map((a) => (
              <div key={a.id} className="flex items-center gap-2 border border-avred-500/40 bg-avred-500/10 px-3 py-1.5 clip-hud">
                <Award className="h-3.5 w-3.5 text-avred-300" />
                <span className="font-hud text-xs tracking-wide text-avred-200">{a.name}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button
            onClick={onRetry}
            data-testid="result-retry"
            className="flex items-center justify-center gap-2 border border-avred-400 bg-avred-400/10 px-6 py-3 font-hud text-sm tracking-[0.2em] text-avred-200 transition-colors hover:bg-avred-400/20 clip-hud"
          >
            <RotateCw className="h-4 w-4" /> RUN SIMULATION AGAIN
          </button>
          <button
            onClick={onViewStats}
            data-testid="result-view-stats"
            className="flex items-center justify-center gap-2 border border-slate-600/60 px-6 py-3 font-hud text-sm tracking-[0.2em] text-slate-300 transition-colors hover:border-avred-500/50 hover:text-avred-300 clip-hud"
          >
            <User className="h-4 w-4" /> VIEW MY STATS
          </button>
          <button
            onClick={doShare}
            data-testid="result-share"
            className="flex items-center justify-center gap-2 border border-slate-600/60 px-6 py-3 font-hud text-sm tracking-[0.2em] text-slate-300 transition-colors hover:border-bronze-500/50 hover:text-bronze-300 clip-hud"
          >
            <Share2 className="h-4 w-4" /> SHARE MY AVENGER
          </button>
          <button
            onClick={doCopy}
            data-testid="result-copy"
            className="flex items-center justify-center gap-2 border border-slate-600/60 px-6 py-3 font-hud text-sm tracking-[0.2em] text-slate-300 transition-colors hover:border-sage-500/50 hover:text-sage-300 clip-hud"
          >
            {copied ? <><Check className="h-4 w-4 text-sage-400" /> COPIED</> : <><Copy className="h-4 w-4" /> COPY RESULT</>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
