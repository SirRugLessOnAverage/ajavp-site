"use client";

import React from "react";
import Link from "next/link";
import { Gamepad2, ArrowRight, Clock } from "lucide-react";
import { useJogoCountdown } from "@/lib/jogo-launch";

export function JogoPromoCard() {
  const { launched, days, hours, minutes, seconds, ready } = useJogoCountdown();
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Link
      href="/jogo"
      className="motion-press group block rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-brand-navy text-white border border-emerald-500/35 shadow-xl hover:shadow-2xl p-6 sm:p-8 transition-all relative overflow-hidden"
    >
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0 shadow-md">
            <Gamepad2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                {launched ? "Arcade Oficial • Disponível" : "Estreia Sábado • 19/Dez às 14h00"}
              </span>
              {!launched && ready && (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-300 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {days > 0 ? `${days}d ` : ""}
                  {pad(hours)}h:{pad(minutes)}m:{pad(seconds)}s
                </span>
              )}
            </div>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Circuito Mancha Verde • Jogo Oficial AJAVP
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {launched
                ? "Corre pelas modalidades da AJAVP, bate o recorde e luta pelo Trono Mancha Verde!"
                : "Acompanha a contagem decrescente para a estreia oficial do nosso jogo arcade este sábado às 14h00."}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 font-heading font-black text-xs sm:text-sm shrink-0 shadow-lg transition-colors">
          <span>{launched ? "Jogar Agora" : "Ver Contagem"}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
