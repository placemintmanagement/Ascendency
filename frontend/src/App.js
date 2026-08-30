import React, { useCallback, useState } from "react";
import "@/App.css";
import HudBackground from "@/components/HudBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AvengersGrid from "@/components/AvengersGrid";
import Leaderboard from "@/components/Leaderboard";
import ProfilePanel from "@/components/ProfilePanel";
import Footer from "@/components/Footer";
import TypingTest from "@/components/TypingTest";
import { useSound } from "@/hooks/useSound";
import { loadStats } from "@/lib/storage";

function App() {
  const { enabled, toggle, sounds } = useSound();
  const [simOpen, setSimOpen] = useState(false);
  const [stats, setStats] = useState(() => loadStats());
  const [leaderboardKey, setLeaderboardKey] = useState(0);

  const refresh = useCallback(() => {
    setStats(loadStats());
    setLeaderboardKey((k) => k + 1);
  }, []);

  const scrollTo = useCallback((id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="scanlines relative min-h-screen text-slate-100">
      <HudBackground />

      <Navbar
        soundEnabled={enabled}
        onToggleSound={toggle}
        onEnterSimulation={() => setSimOpen(true)}
        onNavigate={scrollTo}
      />

      <main>
        <Hero
          onEnterSimulation={() => setSimOpen(true)}
          onViewAvengers={() => scrollTo("avengers")}
          stats={stats}
        />
        <AvengersGrid currentAvengerId={stats.currentAvengerId} />
        <Leaderboard refreshKey={leaderboardKey} />
        <ProfilePanel stats={stats} onEnterSimulation={() => setSimOpen(true)} />
      </main>

      <Footer />

      {simOpen && (
        <TypingTest
          onClose={() => setSimOpen(false)}
          sounds={sounds}
          onResult={refresh}
        />
      )}
    </div>
  );
}

export default App;
