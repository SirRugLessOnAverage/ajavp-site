"use client";

import React from "react";
import Link from "next/link";
import { Gamepad2, ArrowRight, Clock, Sparkles, Gift } from "lucide-react";
import { useJogoCountdown } from "@/lib/jogo-launch";

export function JogoPromoCard() {
  const { launched, days, hours, minutes, seconds, ready } = useJogoCountdown();
  const pad = (n: number) => String(n).padStart(2, "0");

  if (!launched) {
    return (
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-brand-navy text-white border border-emerald-500/35 shadow-xl p-6 sm:p-8 relative overflow-hidden">
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-300/35 flex items-center justify-center text-amber-300 shrink-0 shadow-md">
              <Gift className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Surpresa • Sábado, 19/Dez às 14h00</span>
              </div>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
                Uma Surpresa Especial Está a Chegar!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Fica atento ao contador. Este sábado às{" "}
                <strong className="text-amber-300">14h00</strong> vamos revelar uma novidade especial para toda a comunidade de Vilar do Pinheiro!
              </p>
            </div>
          </div>

          <div
            className="grid grid-cols-4 gap-2 sm:gap-2.5 shrink-0 w-full sm:w-auto"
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
                className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs py-2.5 px-3 sm:px-4 text-center min-w-[64px]"
              >
                <div className="font-heading font-black text-xl sm:text-2xl tabular-nums text-amber-300 leading-none">
                  {unit.value}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1 flex items-center justify-center gap-1">
                  {unit.label === "Dias" && <Clock className="w-2.5 h-2.5 opacity-75 hidden sm:inline" />}
                  <span>{unit.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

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
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider">
              Arcade Oficial • Disponível
            </span>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Circuito Mancha Verde • Jogo Oficial AJAVP
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Corre pelas modalidades da AJAVP, bate o recorde e luta pelo Trono Mancha Verde!
            </p>
          </div>
        </div>

        <span className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 font-heading font-black text-xs sm:text-sm shrink-0 shadow-lg transition-colors">
          <span>Jogar Agora</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
