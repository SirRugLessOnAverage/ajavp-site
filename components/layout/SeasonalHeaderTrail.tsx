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
  trimColor = "#f8fafc",
  hairColor = "#78350f",
  stripedColor = "#dc2626",
  delayMs = 0,
}: {
  hatColor: string;
  tunicColor: string;
  trimColor?: string;
  hairColor?: string;
  stripedColor?: string;
  delayMs?: number;
}) {
  return (
    <svg
      width="38"
      height="50"
      viewBox="0 0 38 50"
      fill="none"
      aria-hidden="true"
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-seasonal-bob shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
    >
      {/* Orelhas pontiagudas de elfo */}
      <path d="M10.5 19.5L4.5 16.8L10 22.8Z" fill="#fcd5b5" />
      <path d="M27.5 19.5L33.5 16.8L28 22.8Z" fill="#fcd5b5" />
      {/* Cabelo lateral */}
      <path d="M11 16.5C9.5 18 9.2 21.5 10.5 23.5L13 21.5V16.5H11Z" fill={hairColor} />
      <path d="M27 16.5C28.5 18 28.8 21.5 27.5 23.5L25 21.5V16.5H27Z" fill={hairColor} />
      {/* Chapéu curvado de elfo */}
      <path
        d="M9.5 16.5C11.5 8 18 2.5 27.5 4.2C25 7.5 26 11.5 28.5 16.5H9.5Z"
        fill={hatColor}
      />
      {/* Faixa branca / fofa do chapéu */}
      <rect x="8.5" y="14.5" width="21" height="4.2" rx="2.1" fill={trimColor} />
      {/* Guizo / pom-pom dourado na ponta */}
      <circle cx="28" cy="4.4" r="2.8" fill="#fbbf24" />
      <circle cx="27.2" cy="3.6" r="0.8" fill="#fef3c7" />
      {/* Rosto expressivo */}
      <circle cx="19" cy="21.5" r="7.2" fill="#fcd5b5" />
      {/* Sobrancelhas */}
      <path d="M14.5 19.2C15.4 18.5 16.6 18.5 17.3 19" stroke="#78350f" strokeWidth="1" strokeLinecap="round" />
      <path d="M20.7 19C21.4 18.5 22.6 18.5 23.5 19.2" stroke="#78350f" strokeWidth="1" strokeLinecap="round" />
      {/* Olhos */}
      <circle cx="16" cy="21.2" r="1.25" fill="#1e293b" />
      <circle cx="22" cy="21.2" r="1.25" fill="#1e293b" />
      <circle cx="16.4" cy="20.8" r="0.4" fill="#ffffff" />
      <circle cx="22.4" cy="20.8" r="0.4" fill="#ffffff" />
      {/* Bochechas rosadas */}
      <circle cx="13.8" cy="23.2" r="1.4" fill="#f87171" opacity="0.55" />
      <circle cx="24.2" cy="23.2" r="1.4" fill="#f87171" opacity="0.55" />
      {/* Nariz e sorriso */}
      <circle cx="19" cy="22.8" r="0.9" fill="#f5b085" />
      <path d="M16.4 24.5C17.4 26 20.6 26 21.6 24.5" stroke="#9a3412" strokeWidth="1.1" strokeLinecap="round" />
      {/* Braços */}
      <path d="M11.5 29.5L6.5 34.5" stroke={tunicColor} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M26.5 29.5L31.5 34" stroke={tunicColor} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="6.2" cy="34.8" r="2.2" fill="#fcd5b5" />
      <circle cx="31.8" cy="34.3" r="2.2" fill="#fcd5b5" />
      {/* Corpo / Túnica */}
      <path d="M12 28H26L28.5 40.5H9.5L12 28Z" fill={tunicColor} />
      {/* Gola em ziguezague */}
      <path
        d="M11.5 28L14.5 32.5L17 29.5L19 33L21 29.5L23.5 32.5L26.5 28H11.5Z"
        fill={trimColor}
      />
      {/* Cinto preto com fivela dourada */}
      <rect x="10.2" y="34.8" width="17.6" height="3" rx="0.8" fill="#1e293b" />
      <rect x="16.5" y="34.1" width="5" height="4.4" rx="1" fill="#fbbf24" />
      <rect x="17.7" y="35.3" width="2.6" height="2" rx="0.4" fill="#1e293b" />
      {/* Meias às riscas */}
      <rect x="13" y="40.5" width="4.2" height="5.5" fill={trimColor} />
      <rect x="13" y="42.2" width="4.2" height="1.6" fill={stripedColor} />
      <rect x="20.8" y="40.5" width="4.2" height="5.5" fill={trimColor} />
      <rect x="20.8" y="42.2" width="4.2" height="1.6" fill={stripedColor} />
      {/* Botas de elfo com ponta revirada */}
      <path d="M12.2 45.5H17.6V48.5H10.5C9.4 48.5 9.2 46.8 10.6 46.4L12.2 45.5Z" fill="#451a03" />
      <path d="M20.4 45.5H25.8L27.4 46.4C28.8 46.8 28.6 48.5 27.5 48.5H20.4V45.5Z" fill="#451a03" />
    </svg>
  );
}

function GiftSvg() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
    >
      <rect x="3" y="10" width="22" height="15" rx="2.5" fill="#dc2626" />
      <rect x="2" y="8" width="24" height="4.5" rx="1.5" fill="#ef4444" />
      <rect x="12" y="8" width="4" height="17" fill="#fbbf24" />
      <rect x="3" y="15.5" width="22" height="3.2" fill="#fbbf24" />
      <path d="M14 8C11.2 8 8.4 5.8 8.4 4.1C8.4 2.7 9.8 2 11.1 2.7C12.4 3.4 13.4 5.5 14 8Z" fill="#fde047" />
      <path d="M14 8C16.8 8 19.6 5.8 19.6 4.1C19.6 2.7 18.2 2 16.9 2.7C15.6 3.4 14.6 5.5 14 8Z" fill="#fde047" />
    </svg>
  );
}

function KingSvg({
  robeColor,
  capeColor,
  skinColor,
  beardColor,
  jewelColor,
  delayMs = 0,
}: {
  robeColor: string;
  capeColor: string;
  skinColor: string;
  beardColor: string;
  jewelColor: string;
  delayMs?: number;
}) {
  return (
    <svg
      width="38"
      height="52"
      viewBox="0 0 38 52"
      fill="none"
      aria-hidden="true"
      style={{ animationDelay: `${delayMs}ms` }}
      className="animate-seasonal-bob shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
    >
      {/* Coroa real */}
      <path d="M11.5 13L13 5L16.5 9.5L19 3.5L21.5 9.5L25 5L26.5 13H11.5Z" fill="#fbbf24" />
      <rect x="11.5" y="11" width="15" height="2.6" rx="1" fill="#d97706" />
      <circle cx="19" cy="12.3" r="1.3" fill={jewelColor} />
      <circle cx="14.2" cy="12.3" r="0.9" fill="#fef3c7" />
      <circle cx="23.8" cy="12.3" r="0.9" fill="#fef3c7" />
      {/* Rosto */}
      <circle cx="19" cy="19.5" r="6.8" fill={skinColor} />
      <circle cx="16.4" cy="18.6" r="1.15" fill="#0f172a" />
      <circle cx="21.6" cy="18.6" r="1.15" fill="#0f172a" />
      <circle cx="16.8" cy="18.2" r="0.35" fill="#ffffff" />
      <circle cx="22" cy="18.2" r="0.35" fill="#ffffff" />
      {/* Barba real */}
      <path
        d="M12.6 20.5C12.8 25.8 15.8 28.8 19 28.8C22.2 28.8 25.2 25.8 25.4 20.5C23.5 22.8 21.3 23.6 19 23.6C16.7 23.6 14.5 22.8 12.6 20.5Z"
        fill={beardColor}
      />
      <path d="M16.2 22.2C17.4 21.2 20.6 21.2 21.8 22.2" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      {/* Capa traseira */}
      <path d="M10.5 27.5H27.5L32 48H6L10.5 27.5Z" fill={capeColor} />
      {/* Manto frontal */}
      <path d="M12.5 27.5H25.5L27.5 48H10.5L12.5 27.5Z" fill={robeColor} />
      {/* Estola dourada bordada */}
      <rect x="16.8" y="27.5" width="4.4" height="20.5" fill="#fbbf24" />
      <circle cx="19" cy="33" r="1.1" fill={robeColor} />
      <circle cx="19" cy="38.5" r="1.1" fill={robeColor} />
      <circle cx="19" cy="44" r="1.1" fill={robeColor} />
      {/* Oferta real (baú / incensário dourado) */}
      <rect x="23" y="31.5" width="8.5" height="6.5" rx="1.2" fill="#fbbf24" />
      <rect x="23" y="33.8" width="8.5" height="1.4" fill="#b45309" />
      <circle cx="23.5" cy="34.5" r="2.2" fill={skinColor} />
      {/* Sapatos */}
      <rect x="13" y="47.5" width="5" height="2.8" rx="1.2" fill="#451a03" />
      <rect x="20" y="47.5" width="5" height="2.8" rx="1.2" fill="#451a03" />
    </svg>
  );
}

function StarSvg() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className="animate-seasonal-sparkle shrink-0 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]"
    >
      <path
        d="M17 1L20.6 12.2L32 17L20.6 21.8L17 33L13.4 21.8L2 17L13.4 12.2L17 1Z"
        fill="#fde047"
      />
      <circle cx="17" cy="17" r="4.5" fill="#fef9c3" />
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
      className={`relative h-14 sm:h-16 w-full bg-gradient-to-r ${meta.bgClass} border-b overflow-x-clip overflow-y-hidden select-none`}
      aria-label={`Modo festivo: ${meta.label}`}
    >
      {/* Brilhos sutis de fundo */}
      <span
        aria-hidden="true"
        className="absolute left-[10%] top-3 w-1.5 h-1.5 rounded-full bg-amber-300/85 animate-seasonal-sparkle pointer-events-none"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "700ms" }}
        className="absolute left-[42%] bottom-3 w-2 h-2 rounded-full bg-white/65 animate-seasonal-sparkle pointer-events-none"
      />
      <span
        aria-hidden="true"
        style={{ animationDelay: "1300ms" }}
        className="absolute right-[16%] top-3.5 w-1.5 h-1.5 rounded-full bg-emerald-300/85 animate-seasonal-sparkle pointer-events-none"
      />

      {/* Desfile de personagens grandes e bem visíveis */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex items-end gap-3 sm:gap-4 pb-1 pointer-events-none animate-seasonal-walk"
      >
        {phase === "elfos" && (
          <>
            <ElfSvg hatColor="#dc2626" tunicColor="#16a34a" hairColor="#92400e" stripedColor="#dc2626" delayMs={0} />
            <GiftSvg />
            <ElfSvg hatColor="#16a34a" tunicColor="#dc2626" hairColor="#f59e0b" stripedColor="#16a34a" delayMs={180} />
            <ElfSvg hatColor="#047857" tunicColor="#b91c1c" hairColor="#451a03" stripedColor="#047857" delayMs={320} />
          </>
        )}
        {phase === "reis" && (
          <>
            <KingSvg robeColor="#6b21a8" capeColor="#4c1d95" skinColor="#fcd5b5" beardColor="#e2e8f0" jewelColor="#ef4444" delayMs={0} />
            <KingSvg robeColor="#047857" capeColor="#065f46" skinColor="#f1c27d" beardColor="#78350f" jewelColor="#38bdf8" delayMs={180} />
            <KingSvg robeColor="#b45309" capeColor="#92400e" skinColor="#8d5524" beardColor="#1e293b" jewelColor="#34d399" delayMs={340} />
            <StarSvg />
          </>
        )}
        {phase === "anonovo" && (
          <>
            <StarSvg />
            <span className="px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 font-heading font-black text-base leading-none mb-2.5 shadow-lg">
              {celebrationYear}
            </span>
            <ElfSvg hatColor="#f59e0b" tunicColor="#1d4ed8" hairColor="#92400e" stripedColor="#f59e0b" delayMs={120} />
            <StarSvg />
          </>
        )}
      </div>

      {/* Topo / Direita: Balão de fala humorístico compacto e clicável */}
      <div className="relative z-10 h-full max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 flex items-start justify-end sm:justify-between pt-1.5 gap-2">
        <div className="hidden sm:block w-8 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={handleNextJoke}
          title="Toca para ver outra frase"
          className="motion-press flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 hover:bg-slate-950/85 backdrop-blur-xs border border-white/20 text-[11px] sm:text-xs font-medium text-white max-w-[calc(100%-36px)] shadow-md cursor-pointer"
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
          className="shrink-0 p-1 rounded-full bg-slate-950/40 text-white/85 hover:text-white hover:bg-slate-950/70 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
