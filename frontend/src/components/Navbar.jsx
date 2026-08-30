import React from "react";
import { Zap, Volume2, VolumeX, Menu, X } from "lucide-react";

const LINKS = [
  { id: "home", label: "HOME" },
  { id: "simulator", label: "SIMULATOR" },
  { id: "avengers", label: "AVENGERS" },
  { id: "leaderboard", label: "LEADERBOARD" },
  { id: "profile", label: "MY PROFILE" },
];

export default function Navbar({ soundEnabled, onToggleSound, onEnterSimulation, onNavigate }) {
  const [open, setOpen] = React.useState(false);

  const go = (id) => {
    setOpen(false);
    if (id === "simulator") return onEnterSimulation();
    onNavigate(id);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-avred-500/20 bg-[#080B1C]/80 backdrop-blur-xl"
      data-testid="main-navbar"
    >
      {/* status marquee strip */}
      <div className="hidden md:block overflow-hidden border-b border-avred-500/10 bg-black/40">
        <div className="marquee-track py-1 text-[10px] tracking-[0.35em] text-avred-400/60 font-mono-hud">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="px-6">
              S.H.I.E.L.D. NETWORK ONLINE &nbsp;//&nbsp; NEURAL LINK ACTIVE &nbsp;//&nbsp; THREAT LEVEL: LOW &nbsp;//&nbsp; SIMULATION SECURE &nbsp;//&nbsp; SPEED PROTOCOL ENGAGED &nbsp;//&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-3"
          data-testid="nav-logo"
        >
          <span className="grid h-9 w-9 place-items-center border border-avred-400/50 bg-avred-400/10 clip-hud">
            <Zap className="h-5 w-5 text-avred-300" />
          </span>
          <span className="text-left leading-none">
            <span className="block font-fridge text-base font-800 tracking-[0.12em] text-gold">AVENGERS</span>
            <span className="block font-hud text-[9px] tracking-[0.3em] text-avred-400/70">TYPING INITIATIVE</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              data-testid={`nav-link-${l.id}`}
              className="px-4 py-2 font-hud text-xs tracking-[0.2em] text-slate-300 transition-colors hover:text-avred-300"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSound}
            data-testid="sound-toggle"
            aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
            className="grid h-9 w-9 place-items-center border border-avred-500/30 bg-black/30 text-avred-300 transition-colors hover:bg-avred-500/10"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-slate-500" />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            data-testid="nav-mobile-toggle"
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center border border-avred-500/30 bg-black/30 text-avred-300 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-avred-500/20 bg-[#080B1C]/95 lg:hidden" data-testid="nav-mobile-menu">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              data-testid={`nav-mobile-link-${l.id}`}
              className="block w-full px-6 py-3 text-left font-hud text-sm tracking-[0.2em] text-slate-300 hover:bg-avred-500/5 hover:text-avred-300"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
