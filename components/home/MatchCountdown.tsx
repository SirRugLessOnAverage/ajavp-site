"use client";

import React, { useEffect, useState } from "react";

interface MatchCountdownProps {
  dateStr: string;
  timeLabel: string;
}

/**
 * Relógio isolado de contagem decrescente para evitar re-renderizações a 1s
 * em todo o componente pai `AgendaMatchCenter`.
 */
export function MatchCountdown({ dateStr, timeLabel }: MatchCountdownProps) {
  const [tempoRestante, setTempoRestante] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    const [ano, mes, dia] = dateStr.split("-").map(Number);
    let hora = 9;
    let minuto = 0;
    const horaMatch = timeLabel.match(/(\d{1,2})h(\d{2})?/i);
    if (horaMatch) {
      hora = parseInt(horaMatch[1], 10);
      if (horaMatch[2]) minuto = parseInt(horaMatch[2], 10);
    }

    const dataAlvo = new Date(ano, mes - 1, dia, hora, minuto, 0).getTime();

    const atualizar = () => {
      const diff = dataAlvo - Date.now();
      if (diff <= 0) {
        setTempoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
        return;
      }

      setTempoRestante({
        dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
        horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutos: Math.floor((diff / (1000 * 60)) % 60),
        segundos: Math.floor((diff / 1000) % 60),
      });
    };

    atualizar();
    const interval = setInterval(atualizar, 1000);
    return () => clearInterval(interval);
  }, [dateStr, timeLabel]);

  return (
    <div className="w-full max-w-sm bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-center shadow-xl">
      <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300 block mb-3">
        Tempo Restante Para o Jogo
      </span>

      <div className="grid grid-cols-4 gap-2 text-center select-none font-heading">
        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/10">
          <span className="block font-black text-2xl sm:text-3xl text-emerald-400 tabular-nums">
            {tempoRestante.dias}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-400">Dias</span>
        </div>

        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/10">
          <span className="block font-black text-2xl sm:text-3xl text-emerald-400 tabular-nums">
            {String(tempoRestante.horas).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-400">Horas</span>
        </div>

        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/10">
          <span className="block font-black text-2xl sm:text-3xl text-emerald-400 tabular-nums">
            {String(tempoRestante.minutos).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-400">Min</span>
        </div>

        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/10">
          <span className="block font-black text-2xl sm:text-3xl text-amber-400 tabular-nums">
            {String(tempoRestante.segundos).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase font-bold text-slate-400">Seg</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-300 mt-3.5 leading-snug">
        Veste a Mancha Verde e vem apoiar os atletas de Vilar do Pinheiro no pavilhão!
      </p>
    </div>
  );
}
