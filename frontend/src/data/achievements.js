import { Swords, Crosshair, Zap, Shield, Brain, Flame, Target } from "lucide-react";

// Each achievement declares a `check(result, stats)` predicate.
export const ACHIEVEMENTS = [
  {
    id: "first_blood",
    name: "First Blood",
    description: "Complete your first typing simulation.",
    icon: Swords,
    check: (_r, stats) => stats.testsCompleted >= 1,
  },
  {
    id: "precision_strike",
    name: "Precision Strike",
    description: "Achieve 99% accuracy in a run.",
    icon: Crosshair,
    check: (r) => r.accuracy >= 99,
  },
  {
    id: "flawless",
    name: "Flawless",
    description: "Complete a test with 100% accuracy.",
    icon: Target,
    check: (r) => r.accuracy >= 100,
  },
  {
    id: "speed_demon",
    name: "Speed Demon",
    description: "Reach 80 WPM.",
    icon: Zap,
    check: (r) => r.wpm >= 80,
  },
  {
    id: "super_soldier",
    name: "Super Soldier",
    description: "Reach 100 WPM.",
    icon: Shield,
    check: (r) => r.wpm >= 100,
  },
  {
    id: "genius_level",
    name: "Genius Level",
    description: "Reach 120 WPM.",
    icon: Brain,
    check: (r) => r.wpm >= 120,
  },
  {
    id: "mightiest",
    name: "Earth's Mightiest",
    description: "Reach 130+ WPM.",
    icon: Flame,
    check: (r) => r.wpm >= 130,
  },
];
