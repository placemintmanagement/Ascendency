import { Rocket, Crosshair, Zap, Gauge, Flame, Target, ChevronsUp, Wind, Crown } from "lucide-react";

// Each achievement declares a `check(result, stats)` predicate.
// result carries wpm, accuracy and heroIndex (position in the roster, 0-9).
export const ACHIEVEMENTS = [
  {
    id: "first_deployment",
    name: "First Deployment",
    description: "Complete your first simulation.",
    icon: Rocket,
    check: (_r, stats) => stats.testsCompleted >= 1,
  },
  {
    id: "precision_strike",
    name: "Precision Strike",
    description: "Achieve 99% accuracy.",
    icon: Crosshair,
    check: (r) => r.accuracy >= 99,
  },
  {
    id: "speed_surge",
    name: "Speed Surge",
    description: "Reach 80 WPM.",
    icon: Zap,
    check: (r) => r.wpm >= 80,
  },
  {
    id: "overdrive",
    name: "Overdrive",
    description: "Reach 100 WPM.",
    icon: Gauge,
    check: (r) => r.wpm >= 100,
  },
  {
    id: "break_the_limit",
    name: "Break The Limit",
    description: "Reach 120 WPM.",
    icon: Flame,
    check: (r) => r.wpm >= 120,
  },
  {
    id: "perfect_execution",
    name: "Perfect Execution",
    description: "Complete a test with 100% accuracy.",
    icon: Target,
    check: (r) => r.accuracy >= 100,
  },
  {
    id: "ascension",
    name: "Ascension",
    description: "Unlock ASCENDANT.",
    icon: ChevronsUp,
    check: (r) => r.heroIndex >= 7,
  },
  {
    id: "velocity",
    name: "Velocity",
    description: "Reach the VELOCITY class.",
    icon: Wind,
    check: (r) => r.heroIndex >= 8,
  },
  {
    id: "sovereign",
    name: "Sovereign",
    description: "Reach the highest class.",
    icon: Crown,
    check: (r) => r.heroIndex >= 9,
  },
];
