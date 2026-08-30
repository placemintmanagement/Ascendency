import { useCallback, useRef, useState } from "react";

// Lightweight Web Audio API sound engine. No autoplay, no external files.
export function useSound() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);
  const enabledRef = useRef(false);
  enabledRef.current = enabled;

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (freq, dur, type = "sine", vol = 0.05, delay = 0) => {
      if (!enabledRef.current) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      try {
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur);
      } catch {
        /* ignore audio errors */
      }
    },
    [ensureCtx]
  );

  const sounds = useRef({
    key: () => tone(380 + Math.random() * 120, 0.028, "square", 0.022),
    error: () => tone(110, 0.14, "sawtooth", 0.045),
    beep: () => tone(680, 0.13, "sine", 0.06),
    start: () => {
      tone(320, 0.16, "sine", 0.06);
      tone(520, 0.22, "sine", 0.06, 0.13);
    },
    complete: () => {
      [440, 620, 820].forEach((f, i) => tone(f, 0.22, "sine", 0.05, i * 0.12));
    },
    reveal: () => {
      tone(180, 0.7, "sine", 0.07);
      [523, 659, 784, 1046].forEach((f, i) =>
        tone(f, 0.5, "triangle", 0.05, 0.25 + i * 0.09)
      );
    },
    achievement: () => {
      [660, 880, 1180].forEach((f, i) => tone(f, 0.16, "triangle", 0.05, i * 0.09));
    },
  });

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        const ctx = ensureCtx();
        if (ctx) {
          // tiny confirmation blip
          setTimeout(() => tone(720, 0.1, "sine", 0.05), 0);
        }
      }
      return next;
    });
  }, [ensureCtx, tone]);

  return { enabled, toggle, sounds: sounds.current };
}
