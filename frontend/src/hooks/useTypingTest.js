import { useCallback, useEffect, useRef, useState } from "react";
import { calculateWPM, calculateAccuracy } from "../utils/scoring";

// Core real-time typing engine.
// status: "idle" | "running" | "finished"
export function useTypingTest({ passage, duration, onKey, onError, onFinish }) {
  const [status, setStatus] = useState("idle");
  const [entries, setEntries] = useState([]); // [{correct:boolean}]
  const [index, setIndex] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [timeLeft, setTimeLeft] = useState(duration);

  const startRef = useRef(null);
  const intervalRef = useRef(null);
  const samplesRef = useRef([]);
  const statsRef = useRef({ correct: 0, total: 0, errors: 0 });
  const idxRef = useRef(0);
  const lastSampleSecRef = useRef(0);
  const cbRef = useRef({ onKey, onError, onFinish });
  cbRef.current = { onKey, onError, onFinish };

  const finish = useCallback(() => {
    if (statusRef.current === "finished") return;
    setStatus("finished");
    if (intervalRef.current) clearInterval(intervalRef.current);
    const elapsed = startRef.current
      ? (Date.now() - startRef.current) / 1000
      : duration;
    const s = statsRef.current;
    const finalWpm = Math.round(calculateWPM(s.correct, Math.max(1, elapsed)));
    const finalAcc = Math.round(calculateAccuracy(s.correct, s.total));
    cbRef.current.onFinish?.({
      wpm: finalWpm,
      accuracy: finalAcc,
      errors: s.errors,
      correct: s.correct,
      total: s.total,
      elapsed,
      samples: samplesRef.current.slice(),
    });
  }, [duration]);

  const statusRef = useRef("idle");
  statusRef.current = status;

  const tick = useCallback(() => {
    if (!startRef.current) return;
    const elapsed = (Date.now() - startRef.current) / 1000;
    const remaining = Math.max(0, duration - elapsed);
    setTimeLeft(Math.ceil(remaining));

    const s = statsRef.current;
    const liveWpm = Math.round(calculateWPM(s.correct, Math.max(0.001, elapsed)));
    setWpm(liveWpm);
    setAccuracy(Math.round(calculateAccuracy(s.correct, s.total)));

    const sec = Math.floor(elapsed);
    if (sec > lastSampleSecRef.current) {
      lastSampleSecRef.current = sec;
      samplesRef.current.push(liveWpm);
    }

    if (remaining <= 0) finish();
  }, [duration, finish]);

  const start = useCallback(() => {
    startRef.current = Date.now();
    samplesRef.current = [];
    statsRef.current = { correct: 0, total: 0, errors: 0 };
    idxRef.current = 0;
    lastSampleSecRef.current = 0;
    setEntries([]);
    setIndex(0);
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    setTimeLeft(duration);
    setStatus("running");
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(tick, 100);
  }, [duration, tick]);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    startRef.current = null;
    samplesRef.current = [];
    statsRef.current = { correct: 0, total: 0, errors: 0 };
    idxRef.current = 0;
    setStatus("idle");
    setEntries([]);
    setIndex(0);
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    setTimeLeft(duration);
  }, [duration]);

  const handleKey = useCallback(
    (e) => {
      if (statusRef.current !== "running") return;
      const key = e.key;

      if (key === "Backspace") {
        e.preventDefault();
        if (idxRef.current > 0) {
          idxRef.current -= 1;
          setIndex(idxRef.current);
          setEntries((prev) => prev.slice(0, -1));
        }
        return;
      }

      // Ignore non-character keys (Shift, Arrow, etc.)
      if (key.length !== 1) return;
      e.preventDefault();

      const i = idxRef.current;
      if (i >= passage.length) return;

      const expected = passage[i];
      const correct = key === expected;

      const s = statsRef.current;
      s.total += 1;
      if (correct) {
        s.correct += 1;
      } else {
        s.errors += 1;
        setErrors(s.errors);
        cbRef.current.onError?.();
      }
      cbRef.current.onKey?.();

      idxRef.current = i + 1;
      setIndex(idxRef.current);
      setEntries((prev) => [...prev, { correct }]);

      if (idxRef.current >= passage.length) finish();
    },
    [passage, finish]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    status,
    entries,
    index,
    wpm,
    accuracy,
    errors,
    timeLeft,
    start,
    reset,
  };
}
