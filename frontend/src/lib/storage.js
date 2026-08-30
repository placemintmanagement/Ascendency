const KEY = "ati_profile_v1";

function defaultStats() {
  return {
    agentName: "",
    bestWpm: 0,
    bestAccuracy: 0,
    bestPerformance: 0,
    testsCompleted: 0,
    totalWpm: 0,
    totalAccuracy: 0,
    currentAvengerId: null,
    highestAvengerId: null,
    achievements: [],
    history: [],
  };
}

export function loadStats() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultStats();
    return { ...defaultStats(), ...JSON.parse(raw) };
  } catch {
    return defaultStats();
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
    /* localStorage unavailable — fail silently */
  }
}

export function setAgentName(name) {
  const s = loadStats();
  s.agentName = (name || "").slice(0, 24);
  saveStats(s);
  return s;
}

// tierOrder: array of avenger ids from lowest to highest for "highest unlocked".
export function recordResult(result, avengerId, tierOrder, newAchievements) {
  const s = loadStats();
  s.testsCompleted += 1;
  s.totalWpm += result.wpm;
  s.totalAccuracy += result.accuracy;
  s.bestWpm = Math.max(s.bestWpm, result.wpm);
  s.bestAccuracy = Math.max(s.bestAccuracy, result.accuracy);
  s.bestPerformance = Math.max(s.bestPerformance, result.performance);
  s.currentAvengerId = avengerId;

  const curIdx = tierOrder.indexOf(avengerId);
  const highIdx = s.highestAvengerId ? tierOrder.indexOf(s.highestAvengerId) : -1;
  if (curIdx > highIdx) s.highestAvengerId = avengerId;

  if (newAchievements?.length) {
    s.achievements = Array.from(new Set([...s.achievements, ...newAchievements]));
  }

  s.history = [
    {
      wpm: result.wpm,
      accuracy: result.accuracy,
      performance: result.performance,
      avengerId,
      at: new Date().toISOString(),
    },
    ...s.history,
  ].slice(0, 25);

  saveStats(s);
  return s;
}
