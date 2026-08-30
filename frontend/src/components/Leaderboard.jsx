import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Trophy, Loader2, Database } from "lucide-react";
import { getAvengerById } from "../data/avengers";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Leaderboard({ refreshKey }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    axios
      .get(`${API}/leaderboard?limit=25`)
      .then((res) => {
        if (!cancelled) setRows(res.data || []);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  return (
    <section id="leaderboard" className="relative py-24" data-testid="leaderboard-section">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <div className="flex items-center justify-center gap-2 font-mono-hud text-[11px] tracking-[0.4em] text-avred-400/70">
            <Database className="h-3.5 w-3.5" /> CLASSIFIED DATABASE
          </div>
          <h2 className="mt-3 font-fridge text-4xl font-900 leading-[1.15] pb-1 tracking-tight text-cream sm:text-5xl">
            GLOBAL <span className="text-gold">LEADERBOARD</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass hud-corners overflow-hidden clip-hud"
        >
          <div className="grid grid-cols-[48px_1fr_80px_1fr] gap-2 border-b border-avred-500/20 bg-black/40 px-4 py-3 font-mono-hud text-[10px] tracking-[0.2em] text-slate-500 sm:grid-cols-[56px_1fr_90px_1fr]">
            <span>RANK</span>
            <span>AGENT</span>
            <span className="text-right">WPM</span>
            <span className="text-right">HERO</span>
          </div>

          {loading && (
            <div className="flex items-center justify-center gap-2 py-16 text-slate-500" data-testid="leaderboard-loading">
              <Loader2 className="h-4 w-4 animate-spin" /> ACCESSING DATABASE...
            </div>
          )}

          {!loading && error && (
            <div className="py-16 text-center font-hud text-sm text-red-400">
              CONNECTION FAILED — DATABASE OFFLINE
            </div>
          )}

          {!loading && !error && rows.length === 0 && (
            <div className="py-16 text-center font-hud text-sm text-slate-500" data-testid="leaderboard-empty">
              NO RECORDS YET. BE THE FIRST AGENT TO SET A SCORE.
            </div>
          )}

          {!loading &&
            !error &&
            rows.map((r, i) => {
              const av = getAvengerById(r.avenger_id);
              const color = av?.color || "#94a3b8";
              const medal = i === 0 ? "text-bronze-300" : i === 1 ? "text-slate-300" : i === 2 ? "text-bronze-300" : "text-slate-600";
              return (
                <div
                  key={r.id}
                  data-testid={`leaderboard-row-${i}`}
                  className={`grid grid-cols-[48px_1fr_80px_1fr] items-center gap-2 px-4 py-3 font-mono-hud text-sm sm:grid-cols-[56px_1fr_90px_1fr] ${
                    i % 2 ? "bg-white/[0.015]" : ""
                  }`}
                >
                  <span className={`flex items-center gap-1 font-800 ${medal}`}>
                    {i < 3 && <Trophy className="h-3.5 w-3.5" />}#{i + 1}
                  </span>
                  <span className="truncate text-slate-200">{r.agent_name}</span>
                  <span className="text-right font-display font-800 text-avred-300">{r.wpm}</span>
                  <span className="truncate text-right" style={{ color }}>
                    {r.avenger}
                  </span>
                </div>
              );
            })}
        </motion.div>
      </div>
    </section>
  );
}
