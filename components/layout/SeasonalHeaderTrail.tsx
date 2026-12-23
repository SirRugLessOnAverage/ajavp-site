"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  getCelebrationYear,
  getSeasonalJokes,
  resolveSeasonalPhase,
  SEASONAL_PHASE_META,
  type SeasonalPhase,
} from "@/lib/seasonal";

const DISMISS_KEY = "ajavp_seasonal_dismissed_v1";

function ElfSvg({
  hatColor,
  tunicColor,
  delayMs = 0,
}: {
  hatColor: string;
  tunicColor: string;
  delayMs?: number;
}) {
  return (
    <svg
      width="22"
      height="26"
      viewBox="0 0 22 26"
      fill="none"
      aria-hidden="true"
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-seasonal-bob shrink-0"
    >
      {/* Chapéu pontiagudo */}
      <path d="M5 10L11 1L17 10H5Z" fill={hatColor} />
      <circle cx="11" cy="1.8" r="1.6" fill="#fde68a" />
      <rect x="4" y="9" width="14" height="2.4" rx="1.2" fill="#f8fafc" />
      {/* Rosto */}
      <circle cx="11" cy="13.5" r="3.2" fill="#fcd5b5" />
      <circle cx="9.9" cy="13.2" r="0.5" fill="#1e293b" />
      <circle cx="12.1" cy="13.2" r="0.5" fill="#1e293b" />
      {/* Túnica */}
      <path d="M6.5 16.5H15.5L17 23H5L6.5 16.5Z" fill={tunicColor} />
      <rect x="6" y="19.2" width="10" height="1.5" rx="0.7" fill="#fbbf24" />
      {/* Botas */}
      <rect x="7" y="23" width="3" height="2.2" rx="1" fill="#451a03" />
      <rect x="12" y="23" width="3" height="2.2" rx="1" fill="#451a03" />
    </svg>
  );
}

function GiftSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="5" width="12" height="9" rx="1.5" fill="#ef4444" />
      <rect x="7" y="5" width="2" height="9" fill="#fbbf24" />
      <rect x="2" y="8.5" width="12" height="2" fill="#fbbf24" />
      <path d="M8 5C6.5 5 5 3.6 5 2.7C5 1.9 5.7 1.5 6.4 1.9C7.1 2.3 7.7 3.6 8 5Z" fill="#fde047" />
      <path d="M8 5C9.5 5 11 3.6 11 2.7C11 1.9 10.3 1.5 9.6 1.9C8.9 2.3 8.3 3.6 8 5Z" fill="#fde047" />
    </svg>
  );
}

function KingSvg({
  robeColor,
  skinColor,
  delayMs = 0,
}: {
  robeColor: string;
  skinColor: string;
  delayMs?: number;
}) {
  return (
    <svg
      width="22"
      height="28"
      viewBox="0 0 22 28"
      fill="none"
      aria-hidden="true"
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-seasonal-bob shrink-0"
    >
      {/* Coroa */}
      <path d="M6.5 7.5L7.5 2.5L11 5.5L14.5 2.5L15.5 7.5H6.5Z" fill="#fbbf24" />
      {/* Rosto */}
      <circle cx="11" cy="10.8" r="3.2" fill={skinColor} />
      <circle cx="9.9" cy="10.5" r="0.5" fill="#0f172a" />
      <circle cx="12.1" cy="10.5" r="0.5" fill="#0f172a" />
      {/* Barba */}
      <path d="M8.5 12.2C9.2 14.3 12.8 14.3 13.5 12.2H8.5Z" fill="#e2e8f0" opacity="0.85" />
      {/* Manto real */}
      <path d="M6 14.2H16L18 25.5H4L6 14.2Z" fill={robeColor} />
      <rect x="9.8" y="14.2" width="2.4" height="11.3" fill="#fde047" opacity="0.9" />
      {/* Oferta dourada */}
      <circle cx="16.2" cy="18.2" r="2.1" fill="#fbbf24" />
    </svg>
  );
}

function StarSvg() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="animate-seasonal-sparkle shrink-0"
    >
      <path
        d="M10 1L12.1 7.6L19 10L12.1 12.4L10 19L7.9 12.4L1 10L7.9 7.6L10 1Z"
        fill="#fde047"
      />
    </svg>
  );
}

export function SeasonalHeaderTrail() {
  const [phase, setPhase] = useState<SeasonalPhase | null>(null);
  const [celebrationYear, setCelebrationYear] = useState<number>(2027);
  const [dismissed, setDismissed] = useState(false);
  const [jokeIdx, setJokeIdx] = useState(0);

  useEffect(() => {
    try {
      const now = new Date();
      const params = new URLSearchParams(window.location.search);
      const override = params.get("natal");
      const resolved = resolveSeasonalPhase(now, override);
      setPhase(resolved);
      setCelebrationYear(getCelebrationYear(now));

      if (!override && sessionStorage.getItem(DISMISS_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      const now = new Date();
      setPhase(resolveSeasonalPhase(now));
      setCelebrationYear(getCelebrationYear(now));
    }
  }, []);

  useEffect(() => {
    if (!phase || dismissed) return;
    const count = getSeasonalJokes(phase).length;
    const timer = window.setInterval(() => {
      setJokeIdx((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [phase, dismissed]);

  if (!phase || dismissed) return null;

  const meta = SEASONAL_PHASE_META[phase];
  const jokes = getSeasonalJokes(phase, new Date(celebrationYear, 0, 1));
  const activeJoke = jokes[jokeIdx % jokes.length];

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  const handleNextJoke = () => {
    setJokeIdx((prev) => (prev + 1) % jokes.length);
  };

  return (
    <div
      className={`relative h-9 w-full bg-gradient-to-r ${meta.bgClass} border-b overflow-x-clip overflow-y-hidden select-none`}
      aria-label={`Modo festivo: ${meta.label}`}
    >
      {/* Brilhos sutis de fundo */}
      <span
        aria-hidden="true"
        className="absolute left-[12%] top-2 w-1 h-1 rounded-full bg-amber-300/80 animate-seasonal-sparkle pointer-events-none"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "700ms" }}
        className="absolute left-[46%] bottom-2 w-1.5 h-1.5 rounded-full bg-white/60 animate-seasonal-sparkle pointer-events-none"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "1300ms" }}
        className="absolute right-[18%] top-2.5 w-1 h-1 rounded-full bg-emerald-300/80 animate-seasonal-sparkle pointer-events-none"
      />

      {/* Personagens a caminhar atrás do texto */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex items-end gap-2 pb-0.5 opacity-80 sm:opacity-95 pointer-events-none animate-seasonal-walk"
      >
        {phase === "elfos" && (
          <>
            <ElfSvg hatColor="#dc2626" tunicColor="#16a34a" delayMs={0} />
            <GiftSvg />
            <ElfSvg hatColor="#16a34a" tunicColor="#dc2626" delayMs={180} />
            <ElfSvg hatColor="#059669" tunicColor="#b91c1c" delayMs={320} />
          </>
        )}
        {phase === "reis" && (
          <>
            <KingSvg robeColor="#7e22ce" skinColor="#fcd5b5" delayMs={0} />
            <KingSvg robeColor="#047857" skinColor="#f1c27d" delayMs={180} />
            <KingSvg robeColor="#b45309" skinColor="#8d5524" delayMs={340} />
            <StarSvg />
          </>
        )}
        {phase === "anonovo" && (
          <>
            <StarSvg />
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-heading font-black text-[11px] leading-none mb-1.5 shadow-sm">
              {celebrationYear}
            </span>
            <ElfSvg hatColor="#f59e0b" tunicColor="#1d4ed8" delayMs={120} />
            <StarSvg />
          </>
        )}
      </div>

      {/* Centro: Balão de fala humorístico clicável */}
      <div className="relative z-10 h-full max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleNextJoke}
          title="Toca para ver outra frase"
          className="motion-press mx-auto flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/65 hover:bg-slate-950/80 backdrop-blur-xs border border-white/15 text-[11px] font-medium text-white max-w-[calc(100%-36px)] cursor-pointer"
        >
          <span
            className={`px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 ${meta.badgeClass}`}
          >
            {activeJoke.speaker}
          </span>
          <span className="truncate">{activeJoke.text}</span>
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Ocultar faixa festiva"
          className="shrink-0 p-1 rounded-full text-white/75 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
