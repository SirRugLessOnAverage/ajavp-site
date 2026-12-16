"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Gamepad2,
  Maximize2,
  ExternalLink,
  Trophy,
  Clock,
  Sparkles,
  Users,
  ShieldCheck,
} from "lucide-react";
import { JOGO_ARCADE_URL, useJogoCountdown } from "@/lib/jogo-launch";

export function GameEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fullscreenError, setFullscreenError] = useState(false);
  const { launched, days, hours, minutes, seconds, ready } = useJogoCountdown();

  const handleFullscreen = async () => {
    setFullscreenError(false);
    try {
      if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else {
        setFullscreenError(true);
      }
    } catch {
      setFullscreenError(true);
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="space-y-8">
      {!launched ? (
        <div className="max-w-2xl mx-auto rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-brand-navy text-white border border-emerald-500/30 shadow-2xl p-6 sm:p-10 text-center space-y-6 relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Estreia Oficial • Sábado, 19 de Dezembro às 14h00</span>
            </div>

            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-lg">
              <Gamepad2 className="w-8 h-8" />
            </div>

            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
              Circuito Mancha Verde está quase a arrancar!
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
              O arcade oficial da AJAVP desbloqueia automaticamente este sábado às{" "}
              <strong className="text-amber-300">14h00</strong>. Prepara-te para correr pelas modalidades de Vilar do Pinheiro e conquistar o Trono Mancha Verde!
            </p>

            {/* Contagem decrescente ao vivo */}
            <div
              className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto pt-2"
              aria-live="polite"
              aria-label="Contagem decrescente para a estreia do jogo"
            >
              {[
                { label: "Dias", value: ready ? pad(days) : "--" },
                { label: "Horas", value: ready ? pad(hours) : "--" },
                { label: "Min", value: ready ? pad(minutes) : "--" },
                { label: "Seg", value: ready ? pad(seconds) : "--" },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs py-3 px-2"
                >
                  <div className="font-heading font-black text-2xl sm:text-3xl tabular-nums text-amber-300">
                    {unit.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-300 mt-0.5">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div ref={containerRef} className="w-full max-w-[540px] mx-auto space-y-3">
          {/* Barra de controlos do jogo */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Circuito Mancha Verde • Arcade AJAVP</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleFullscreen}
                className="motion-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Ecrã Inteiro</span>
              </button>

              <a
                href={JOGO_ARCADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green hover:bg-brand-greenDark text-white text-xs font-bold transition-colors"
              >
                <span>Nova Aba</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {fullscreenError && (
            <p className="text-xs text-amber-700 dark:text-amber-300 text-center">
              O teu browser não suportou ecrã inteiro direto — usa &ldquo;Nova Aba&rdquo; para jogar em ecrã completo.
            </p>
          )}

          {/* Iframe Responsivo Oficial */}
          <div className="rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl bg-[#052e16]">
            <iframe
              src={JOGO_ARCADE_URL}
              title="Circuito Mancha Verde - AJAVP"
              allow="fullscreen"
              loading="lazy"
              className="w-full h-[min(82dvh,760px)] border-0 block bg-[#052e16]"
            />
          </div>
        </div>
      )}

      {/* Cartão informativo do Trono Mancha Verde */}
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xs space-y-2.5">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-heading font-black text-sm">
            <Trophy className="w-4 h-4 shrink-0" />
            <span>Desafio Trono Mancha Verde (168h)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Quem mantiver o 1.º lugar no ranking global durante 7 dias seguidos (168 horas) recebe o código oficial{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 font-mono text-[11px]">
              AJAVP-XXXX-XXXX
            </code>{" "}
            para ser promovido a protagonista da próxima edição!
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 font-heading font-black text-sm">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Queres jogar fora do ecrã?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Experimenta gratuitamente as nossas modalidades reais em Vilar do Pinheiro: Futsal, Atletismo, Duatlo e Ténis de Mesa.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/modalidades"
              className="motion-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-navy dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ver Modalidades</span>
            </Link>
            <Link
              href="/socios"
              className="motion-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 text-xs font-bold"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Fazer-me Sócio</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
