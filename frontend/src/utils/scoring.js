import { AVENGERS, RANKS } from "../data/avengers";

export function calculateWPM(correctChars, elapsedSeconds) {
  if (elapsedSeconds <= 0) return 0;
  return (correctChars / 5) / (elapsedSeconds / 60);
}

export function calculateAccuracy(correctKeystrokes, totalKeystrokes) {
  if (totalKeystrokes <= 0) return 100;
  return (correctKeystrokes / totalKeystrokes) * 100;
}

// Consistency from per-second WPM samples (lower variance -> higher score).
export function calculateConsistency(samples) {
  const valid = samples.filter((s) => s > 0);
  if (valid.length < 2) return 100;
  const mean = valid.reduce((a, b) => a + b, 0) / valid.length;
  if (mean <= 0) return 0;
  const variance =
    valid.reduce((a, b) => a + (b - mean) ** 2, 0) / valid.length;
  const cv = Math.sqrt(variance) / mean; // coefficient of variation
  return Math.max(0, Math.min(100, Math.round((1 - cv) * 100)));
}

// Composite performance score (for display / progression).
export function performanceScore(wpm, accuracy, consistency) {
  const score = wpm * 0.65 + accuracy * 0.25 + consistency * 0.1;
  return Math.max(0, Math.round(score));
}

// Accuracy-weighted speed used for the actual Avenger match, so that
// raw speed with poor accuracy cannot beat clean, controlled typing.
export function adjustedWpm(wpm, accuracy) {
  return wpm * (accuracy / 100);
}

export function assignAvenger(wpm, accuracy) {
  const adj = adjustedWpm(wpm, accuracy);
  // Highest tier whose window contains the adjusted WPM.
  let match = AVENGERS[0];
  for (const a of AVENGERS) {
    if (adj >= a.minWpm) match = a;
  }
  return match;
}

// The next Avenger to chase, plus how much adjusted WPM is needed.
export function getNextAvenger(currentId) {
  const idx = AVENGERS.findIndex((a) => a.id === currentId);
  if (idx < 0 || idx >= AVENGERS.length - 1) return null;
  const next = AVENGERS[idx + 1];
  return next;
}

export function progressToNext(wpm, accuracy) {
  const adj = adjustedWpm(wpm, accuracy);
  const current = assignAvenger(wpm, accuracy);
  const next = getNextAvenger(current.id);
  if (!next) return { current, next: null, percent: 100, remaining: 0 };
  const span = next.minWpm - current.minWpm;
  const done = adj - current.minWpm;
  const percent = Math.max(0, Math.min(100, Math.round((done / span) * 100)));
  const remaining = Math.max(0, Math.ceil(next.minWpm - adj));
  return { current, next, percent, remaining };
}

export function rankIndex(rank) {
  return Math.max(0, RANKS.indexOf(rank));
}
