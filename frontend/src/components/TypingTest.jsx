import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Zap } from "lucide-react";
import { useTypingTest } from "../hooks/useTypingTest";
import { buildPassage, PASSAGE_CATEGORIES } from "../data/passages";
import { AVENGERS } from "../data/avengers";
import { ACHIEVEMENTS } from "../data/achievements";
import {
  performanceScore,
  calculateConsistency,
  assignAvenger,
  progressToNext,
} from "../utils/scoring";
import { loadStats, recordResult, setAgentName } from "../lib/storage";
import Countdown from "./Countdown";
import TypingBox from "./TypingBox";
import StatsBar from "./StatsBar";
import AnalysisSequence from "./AnalysisSequence";
import AvengerReveal from "./AvengerReveal";
import ResultCard from "./ResultCard";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const TIER_ORDER = AVENGERS.map((a) => a.id);

const MODES = [
  { id: "quick", label: "Quick Battle", seconds: 15, tag: "15s" },
  { id: "standard", label: "Standard Mission", seconds: 30, tag: "30s" },
  { id: "training", label: "Hero Training", seconds: 60, tag: "60s" },
  { id: "endgame", label: "Endgame", seconds: 120, tag: "120s" },
  { id: "custom", label: "Custom", seconds: 45, tag: "??s" },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export default function TypingTest({ onClose, sounds, onResult }) {
  const [step, setStep] = useState("briefing");
  const [modeId, setModeId] = useState("training");
  const [categoryId, setCategoryId] = useState("avengers");
  const [customSec, setCustomSec] = useState(45);
  const [duration, setDuration] = useState(60);
  const [passage, setPassage] = useState("");
  const [name, setName] = useState(() => loadStats().agentName || "");

  const [result, setResult] = useState(null);
  const [avenger, setAvenger] = useState(null);
  const [progression, setProgression] = useState(null);
  const [analysisMetrics, setAnalysisMetrics] = useState(null);
  const [newAchievements, setNewAchievements] = useState([]);

  const handleFinish = useCallback(
    (data) => {
      sounds.complete();
      const consistency = calculateConsistency(data.samples);
      const perf = performanceScore(data.wpm, data.accuracy, consistency);
      const matched = assignAvenger(data.wpm, data.accuracy);
      const prog = progressToNext(data.wpm, data.accuracy);
      const res = {
        wpm: data.wpm,
        accuracy: data.accuracy,
        errors: data.errors,
        performance: perf,
        consistency,
        heroIndex: AVENGERS.findIndex((a) => a.id === matched.id),
      };

      const prevStats = loadStats();
      const already = new Set(prevStats.achievements);
      const provisional = { ...prevStats, testsCompleted: prevStats.testsCompleted + 1 };
      const unlocked = ACHIEVEMENTS.filter(
        (a) => !already.has(a.id) && a.check(res, provisional)
      );

      recordResult(res, matched.id, TIER_ORDER, unlocked.map((a) => a.id));

      setResult(res);
      setAvenger(matched);
      setProgression(prog);
      setNewAchievements(unlocked);
      setAnalysisMetrics({
        speed: clamp(Math.round(data.wpm / 1.5), 5, 99),
        accuracy: clamp(Math.round(data.accuracy), 5, 100),
        reaction: clamp(Math.round((consistency + data.accuracy) / 2), 5, 99),
        consistency: clamp(consistency, 5, 100),
      });

      // Submit to backend leaderboard (best-effort).
      const agentName = (name || prevStats.agentName || "").trim() || `Agent-${Math.floor(1000 + Math.random() * 8999)}`;
      setAgentName(agentName);
      axios
        .post(`${API}/leaderboard`, {
          agent_name: agentName,
          wpm: res.wpm,
          accuracy: res.accuracy,
          performance: res.performance,
          errors: res.errors,
          avenger: matched.name,
          avenger_id: matched.id,
          duration,
        })
        .catch(() => {});

      setStep("analysis");
      onResult?.();
    },
    [sounds, name, duration, onResult]
  );

  const typing = useTypingTest({
    passage,
    duration,
    onKey: () => sounds.key(),
    onError: () => sounds.error(),
    onFinish: handleFinish,
  });

  const beginCountdown = () => {
    const mode = MODES.find((m) => m.id === modeId);
    const secs = mode.id === "custom" ? clamp(Number(customSec) || 30, 5, 300) : mode.seconds;
    setDuration(secs);
    setPassage(buildPassage(categoryId, Math.max(1200, secs * 22)));
    if (name.trim()) setAgentName(name.trim());
    setStep("countdown");
  };

  const onCountdownDone = () => {
    sounds.start();
    typing.start();
    setStep("typing");
  };

  const retry = () => {
    typing.reset();
    setPassage(buildPassage(categoryId, Math.max(1200, duration * 22)));
    setResult(null);
    setAvenger(null);
    setNewAchievements([]);
    setStep("countdown");
  };

  useEffect(() => {
    if (step === "result" && newAchievements.length) sounds.achievement();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // Escape to close (only when not typing)
  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape" && step !== "typing") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [step, onClose]);

  const currentMode = MODES.find((m) => m.id === modeId);

  return (
    <div
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#070A1A]/95 backdrop-blur-md"
      data-testid="simulator-overlay"
    >
      <div className="mx-auto min-h-screen w-full max-w-4xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono-hud text-[11px] tracking-[0.3em] text-avred-400/70">
            <Zap className="h-4 w-4" /> MISSION 01 // TYPING SIMULATION
          </div>
          <button
            onClick={onClose}
            data-testid="simulator-close"
            aria-label="Close simulator"
            className="grid h-9 w-9 place-items-center border border-slate-600/60 text-slate-300 transition-colors hover:border-red-500/50 hover:text-red-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {step === "briefing" && (
            <motion.div
              key="briefing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="comic-card relative overflow-hidden bg-navy-800 p-6 sm:p-8"
              style={{ boxShadow: "6px 6px 0 rgba(0,0,0,0.55)" }}
              data-testid="mission-briefing"
            >
              <div className="pointer-events-none absolute inset-0 halftone opacity-[0.05]" />
              <div className="font-mono-hud text-[10px] tracking-[0.35em] text-slate-500">MISSION BRIEFING</div>
              <h2 className="mt-2 font-fridge text-3xl font-800 tracking-tight text-gold sm:text-4xl">
                CONFIGURE SIMULATION
              </h2>

              <div className="mt-8">
                <div className="mb-3 font-hud text-xs tracking-[0.25em] text-avred-400/70">SELECT DURATION</div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setModeId(m.id)}
                      data-testid={`mode-${m.id}`}
                      className={`comic-btn px-3 py-4 text-center ${
                        modeId === m.id
                          ? "bg-avred-500 text-cream"
                          : "bg-navy-800 text-slate-300 hover:bg-navy-700"
                      }`}
                    >
                      <div className="font-fridge text-xl">{m.tag}</div>
                      <div className="mt-1 font-hud text-[10px] tracking-wide">{m.label}</div>
                    </button>
                  ))}
                </div>
                {modeId === "custom" && (
                  <div className="mt-4 flex items-center gap-3">
                    <label className="font-hud text-xs tracking-widest text-slate-400" htmlFor="custom-seconds">
                      SECONDS (5–300)
                    </label>
                    <input
                      id="custom-seconds"
                      data-testid="custom-seconds-input"
                      type="number"
                      min={5}
                      max={300}
                      value={customSec}
                      onChange={(e) => setCustomSec(e.target.value)}
                      className="w-28 border border-avred-500/40 bg-black/40 px-3 py-2 font-mono-hud text-avred-200 outline-none focus:border-avred-400"
                    />
                  </div>
                )}
              </div>

              <div className="mt-8">
                <div className="mb-3 font-hud text-xs tracking-[0.25em] text-avred-400/70">PASSAGE CATEGORY</div>
                <div className="flex flex-wrap gap-2">
                  {PASSAGE_CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCategoryId(c.id)}
                      data-testid={`category-${c.id}`}
                      className={`comic-btn px-4 py-2 font-hud text-xs tracking-widest ${
                        categoryId === c.id
                          ? "bg-bronze-500 text-cream"
                          : "bg-navy-800 text-slate-300 hover:bg-navy-700"
                      }`}
                    >
                      {c.label.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-3 font-hud text-xs tracking-[0.25em] text-avred-400/70">AGENT CODENAME</div>
                <input
                  data-testid="agent-name-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={24}
                  placeholder="e.g. NovaByte"
                  className="w-full max-w-sm border border-avred-500/40 bg-black/40 px-4 py-3 font-mono-hud text-avred-100 outline-none placeholder:text-slate-600 focus:border-avred-400"
                />
              </div>

              <button
                onClick={beginCountdown}
                data-testid="start-simulation"
                className="comic-btn group mt-8 flex w-full items-center justify-center gap-2 overflow-hidden bg-avred-500 px-8 py-4 font-fridge text-lg tracking-[0.1em] text-cream ink-outline hover:bg-avred-400 sm:w-auto"
              >
                <Play className="h-5 w-5" /> INITIALIZE SIMULATION
              </button>
            </motion.div>
          )}

          {step === "countdown" && (
            <Countdown key="countdown" onComplete={onCountdownDone} onBeep={() => sounds.beep()} />
          )}

          {step === "typing" && (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
              data-testid="typing-active"
            >
              <StatsBar wpm={typing.wpm} accuracy={typing.accuracy} errors={typing.errors} timeLeft={typing.timeLeft} />
              <div className="comic-card bg-navy-800 p-6 sm:p-8" style={{ boxShadow: "6px 6px 0 rgba(0,0,0,0.55)" }}>
                <TypingBox passage={passage} index={typing.index} entries={typing.entries} active />
              </div>
              <div className="text-center font-mono-hud text-[10px] tracking-[0.3em] text-slate-600">
                JUST START TYPING — THE SIMULATION IS LIVE
              </div>
            </motion.div>
          )}

          {step === "analysis" && analysisMetrics && (
            <AnalysisSequence key="analysis" metrics={analysisMetrics} onComplete={() => setStep("reveal")} />
          )}

          {step === "reveal" && avenger && (
            <AvengerReveal
              key="reveal"
              avenger={avenger}
              onComplete={() => {
                sounds.reveal();
                setStep("result");
              }}
            />
          )}

          {step === "result" && result && avenger && (
            <ResultCard
              key="result"
              result={result}
              avenger={avenger}
              progression={progression}
              newAchievements={newAchievements}
              onRetry={retry}
              onViewStats={() => {
                onClose();
                setTimeout(() => {
                  document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
                }, 120);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
