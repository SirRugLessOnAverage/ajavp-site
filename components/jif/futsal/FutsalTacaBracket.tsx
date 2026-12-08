"use client";

import { useState } from "react";
import { Trophy, Calendar, Clock, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  TACA_CONCELHIA_BRACKETS,
  type TacaEscalaoId,
  type TacaJogo,
} from "@/data/jif/taca";
import { formatarNomeEquipa } from "@/lib/jif/team-matches";

function BracketMatchCard({ jogo }: { jogo: TacaJogo }) {
  const casa = formatarNomeEquipa(jogo.casa);
  const fora = formatarNomeEquipa(jogo.fora);
  const hasScore = jogo.concluido && typeof jogo.golosCasa === "number" && typeof jogo.golosFora === "number";
  const casaVenceu = hasScore && (jogo.golosCasa ?? 0) > (jogo.golosFora ?? 0);
  const foraVenceu = hasScore && (jogo.golosFora ?? 0) > (jogo.golosCasa ?? 0);

  return (
    <div
      className={`rounded-2xl p-3.5 border transition-colors space-y-2 ${
        jogo.isAjavp
          ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-500/40 ring-1 ring-emerald-500/15"
          : "bg-slate-50/80 dark:bg-slate-800/50 border-slate-200 dark:border-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3 h-3 shrink-0" />
          <span>{jogo.hora || "A definir"}</span>
        </span>
        <span className="inline-flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{jogo.local || "A definir"}</span>
        </span>
      </div>

      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`truncate ${
              jogo.casa.toLowerCase().includes("vilar do pinheiro")
                ? "font-black text-emerald-800 dark:text-emerald-300"
                : casaVenceu
                ? "font-black text-slate-900 dark:text-white"
                : "font-semibold text-slate-700 dark:text-slate-300"
            }`}
          >
            {casa}
          </span>
          {hasScore && (
            <span
              className={`px-2 py-0.5 rounded-md font-mono font-black text-xs shrink-0 ${
                casaVenceu
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              {jogo.golosCasa}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span
            className={`truncate ${
              jogo.fora.toLowerCase().includes("vilar do pinheiro")
                ? "font-black text-emerald-800 dark:text-emerald-300"
                : foraVenceu
                ? "font-black text-slate-900 dark:text-white"
                : "font-semibold text-slate-700 dark:text-slate-300"
            }`}
          >
            {fora}
          </span>
          {hasScore && (
            <span
              className={`px-2 py-0.5 rounded-md font-mono font-black text-xs shrink-0 ${
                foraVenceu
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              {jogo.golosFora}
            </span>
          )}
        </div>
      </div>

      {!jogo.concluido && (
        <div className="pt-1 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-[10px]">
          <span className="font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Sorteado • Por Disputar
          </span>
          {jogo.isAjavp && (
            <span className="font-bold text-emerald-700 dark:text-emerald-300">
              ★ AJAVP
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function FutsalTacaBracket() {
  const [escalaoAtivo, setEscalaoAtivo] = useState<TacaEscalaoId>("sub-11");

  const bracket =
    TACA_CONCELHIA_BRACKETS.find((b) => b.id === escalaoAtivo) ||
    TACA_CONCELHIA_BRACKETS[0];

  return (
    <section
      id="taca-concelhia"
      aria-labelledby="taca-concelhia-heading"
      className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xs overflow-hidden scroll-mt-24"
    >
      {/* Cabeçalho */}
      <div className="p-6 sm:p-8 bg-gradient-to-br from-brand-navy via-slate-900 to-emerald-950 text-white border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5" />
              <span>Taça Concelhia XL JIF • Quadro Eliminatório</span>
            </div>
            <h2
              id="taca-concelhia-heading"
              className="font-heading font-black text-2xl sm:text-3xl text-white"
            >
              Caminho na Taça de Futsal (1/8 Final → Final)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Consulta os resultados já disputados na 1.ª eliminatória (28/11) e os confrontos sorteados da AJAVP nos 1/4 de Final (13/02).
            </p>
          </div>

          {/* Seletor de Escalão */}
          <div
            role="tablist"
            aria-label="Selecionar escalão da Taça Concelhia"
            className="flex flex-wrap gap-2 shrink-0"
          >
            {TACA_CONCELHIA_BRACKETS.map((item) => {
              const isSelected = item.id === escalaoAtivo;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setEscalaoAtivo(item.id)}
                  className={`motion-press px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer border flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-white border-white/15"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.ajavpEmProva && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                        isSelected
                          ? "bg-slate-950/15 text-slate-950"
                          : "bg-emerald-500/25 text-emerald-300"
                      }`}
                    >
                      AJAVP
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Colunas do Bracket (4 Fases) */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Fase 1: 1/8 Final */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                  1.ª Eliminatória
                </span>
                <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                  1/8 de Final
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {bracket.oitavos.data}
              </span>
            </div>

            <div className="space-y-2.5">
              {bracket.oitavos.jogos.map((jogo) => (
                <BracketMatchCard key={jogo.id} jogo={jogo} />
              ))}

              {bracket.oitavos.nota && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/70 dark:border-white/10">
                  {bracket.oitavos.nota}
                </p>
              )}

              {bracket.oitavos.isentasOuApuradas && bracket.oitavos.isentasOuApuradas.length > 0 && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-white/10 space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Isentas / Apuradas Diretamente:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {bracket.oitavos.isentasOuApuradas.map((eq) => {
                      const isAjavp = eq.toLowerCase().includes("vilar do pinheiro");
                      return (
                        <span
                          key={eq}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            isAjavp
                              ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30"
                              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                          }`}
                        >
                          {formatarNomeEquipa(eq)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Fase 2: 1/4 Final */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                  Sorteado • Próxima Fase
                </span>
                <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                  1/4 de Final
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                <Calendar className="w-3.5 h-3.5" />
                {bracket.quartos.data}
              </span>
            </div>

            <div className="space-y-2.5">
              {bracket.quartos.jogos.map((jogo) => (
                <BracketMatchCard key={jogo.id} jogo={jogo} />
              ))}

              {bracket.quartos.nota && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/70 dark:border-white/10">
                  {bracket.quartos.nota}
                </p>
              )}

              {bracket.quartos.isentasOuApuradas && bracket.quartos.isentasOuApuradas.length > 0 && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-white/10 space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Restantes Equipas nos 1/4 Final:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {bracket.quartos.isentasOuApuradas.map((eq) => (
                      <span
                        key={eq}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                      >
                        {formatarNomeEquipa(eq)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Fase 3: 1/2 Final */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Rumo à Final
                </span>
                <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                  1/2 Final
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                {bracket.meias.data}
              </span>
            </div>

            <div className="space-y-2.5">
              {Array.from({ length: bracket.meias.totalJogos }).map((_, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/50 dark:bg-slate-800/20 text-xs text-slate-500 dark:text-slate-400 space-y-1.5"
                >
                  <div className="font-bold text-slate-700 dark:text-slate-300">
                    Meia-Final {i + 1} ({bracket.label})
                  </div>
                  <div className="text-[11px]">Vencedores dos 1/4 de Final</div>
                </div>
              ))}
            </div>
          </div>

          {/* Fase 4: Grande Final */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                  Troféu Concelhio
                </span>
                <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                  Grande Final
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                <Trophy className="w-3.5 h-3.5" />
                {bracket.final.data}
              </span>
            </div>

            <div className="p-4 rounded-2xl border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-black text-amber-800 dark:text-amber-300">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Final {bracket.label} • XL JIF</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Vencedor Meia-Final 1 vs Vencedor Meia-Final 2
              </p>
              <div className="pt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>{bracket.final.local}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
