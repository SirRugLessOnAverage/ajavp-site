'use client';

import React, { useState } from 'react';
import { TrendingUp, Award, Users, UserPlus, Sparkles } from 'lucide-react';
import { GESTAO_LINKS } from '@/lib/site';

interface EpocaHistorico {
  readonly epoca: string;
  readonly epocaCurta: string;
  readonly aptos: number;
  readonly inscritos: number;
  readonly crescimentoAptos: string | null;
  readonly crescimentoInscritos: string | null;
  readonly classificacao: string;
  readonly freguesias: string;
  readonly destaque: string;
  readonly atual?: boolean;
}

const HISTORICO_EPOCAS: readonly EpocaHistorico[] = [
  {
    epoca: '2022/2023',
    epocaCurta: '22/23',
    aptos: 20,
    inscritos: 20,
    crescimentoAptos: null,
    crescimentoInscritos: null,
    classificacao: '12.º Lugar Geral',
    freguesias: '15 freguesias',
    destaque: 'Arranque do projeto competitivo da Mancha Verde nos Jogos Inter-Freguesias.',
  },
  {
    epoca: '2023/2024',
    epocaCurta: '23/24',
    aptos: 38,
    inscritos: 38,
    crescimentoAptos: '+90%',
    crescimentoInscritos: '+90%',
    classificacao: '11.º Lugar Geral',
    freguesias: '15 freguesias',
    destaque: 'Quase duplicação do plantel (+18 atletas) e subida na tabela geral.',
  },
  {
    epoca: '2024/2025',
    epocaCurta: '24/25',
    aptos: 54,
    inscritos: 54,
    crescimentoAptos: '+42%',
    crescimentoInscritos: '+42%',
    classificacao: '8.º Lugar Geral',
    freguesias: '17 freguesias',
    destaque: 'Entrada no Top 8 concelhio com participação alargada a 9 modalidades.',
  },
  {
    epoca: '2025/2026',
    epocaCurta: '25/26',
    aptos: 61,
    inscritos: 61,
    crescimentoAptos: '+13%',
    crescimentoInscritos: '+13%',
    classificacao: '6.º Lugar Geral',
    freguesias: '18 freguesias • 220 pts',
    destaque: 'Melhor marca de sempre: 2.º em Ténis de Mesa (48 pts) e 2.º em Badminton (26 pts).',
  },
  {
    epoca: '2026/2027',
    epocaCurta: '26/27',
    aptos: 73,
    inscritos: 90,
    crescimentoAptos: '+20%',
    crescimentoInscritos: '+48%',
    classificacao: 'Época em curso',
    freguesias: '4.º no Duatlo de Bagunte',
    destaque: '73 atletas já aptos para competir + 17 inscritos a concluir documentação.',
    atual: true,
  },
];

type ModoVisualizacao = 'aptos' | 'inscritos';

export function EvolucaoJifInfografico() {
  const [modo, setModo] = useState<ModoVisualizacao>('aptos');
  const [indiceAtivo, setIndiceAtivo] = useState<number>(HISTORICO_EPOCAS.length - 1);

  const maxEscala = modo === 'inscritos' ? 100 : 85;
  const epocaSelecionada = HISTORICO_EPOCAS[indiceAtivo] ?? HISTORICO_EPOCAS[HISTORICO_EPOCAS.length - 1];
  const valorSelecionado = modo === 'aptos' ? epocaSelecionada.aptos : epocaSelecionada.inscritos;

  return (
    <section
      aria-label="Evolução da participação da AJAVP nos Jogos Inter-Freguesias"
      className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
    >
      {/* Cabeçalho editorial */}
      <div className="p-6 sm:p-8 border-b border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/20">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Evolução Histórica JIF • 2022–2027</span>
          </div>
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-brand-navy dark:text-white tracking-tight">
            Crescimento da Mancha Verde
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            De <strong className="text-slate-900 dark:text-white">20 atletas em 2022/23</strong> para{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">73 atletas aptos</strong> (90 inscritos no total) em 2026/27 — um crescimento de{' '}
            <strong className="text-amber-600 dark:text-amber-400">+265%</strong> acompanhado pela subida do 12.º ao 6.º lugar geral.
          </p>
        </div>

        {/* Seletor de métrica */}
        <div
          role="group"
          aria-label="Alternar entre atletas aptos e total de inscritos"
          className="inline-flex self-start lg:self-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-1 gap-1"
        >
          <button
            type="button"
            onClick={() => setModo('aptos')}
            className={`px-3.5 py-2 rounded-xl font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              modo === 'aptos'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Atletas Aptos (73)
          </button>
          <button
            type="button"
            onClick={() => setModo('inscritos')}
            className={`px-3.5 py-2 rounded-xl font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer ${
              modo === 'inscritos'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Total Inscritos (90)
          </button>
        </div>
      </div>

      {/* KPIs de resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-6 sm:px-8 sm:pt-6 sm:pb-0">
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Crescimento em 5 Épocas
            </div>
            <div className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white">
              +265% <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">(20 → 73 aptos)</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-50/70 dark:bg-amber-950/25 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Melhor Classificação
            </div>
            <div className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white">
              6.º Lugar <span className="text-xs font-bold text-amber-600 dark:text-amber-400">(12.º → 6.º)</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-brand-navy dark:bg-slate-800 text-amber-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Plantel 2026/27
            </div>
            <div className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white">
              90 Inscritos <span className="text-xs font-bold text-slate-500 dark:text-slate-400">(+17 em docs)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Área do gráfico interativo */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-5 gap-2 sm:gap-5 items-end h-60 sm:h-72 pt-8 border-b-2 border-slate-200 dark:border-slate-800">
          {HISTORICO_EPOCAS.map((item, idx) => {
            const valor = modo === 'aptos' ? item.aptos : item.inscritos;
            const cresc = modo === 'aptos' ? item.crescimentoAptos : item.crescimentoInscritos;
            const pct = Math.max(16, Math.round((valor / maxEscala) * 100));
            const selecionado = idx === indiceAtivo;

            return (
              <button
                key={item.epoca}
                type="button"
                onClick={() => setIndiceAtivo(idx)}
                aria-pressed={selecionado}
                className="h-full flex flex-col justify-end items-center gap-1.5 group focus:outline-none cursor-pointer"
              >
                <span
                  className={`text-[11px] sm:text-xs font-black px-2 py-0.5 rounded-full min-h-[22px] inline-flex items-center ${
                    cresc
                      ? item.atual
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/40'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                      : 'opacity-0'
                  }`}
                >
                  {cresc ?? '+0%'}
                </span>

                <span
                  className={`font-heading font-black text-xl sm:text-3xl tabular-nums transition-transform group-hover:scale-105 ${
                    item.atual
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {valor}
                </span>

                <div
                  style={{ height: `${pct}%` }}
                  className={`w-full max-w-[76px] rounded-t-2xl transition-all duration-300 flex items-start justify-center pt-2 ${
                    item.atual
                      ? 'bg-gradient-to-b from-amber-400 to-amber-500 shadow-lg shadow-amber-500/25'
                      : 'bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-md shadow-emerald-600/20'
                  } ${
                    selecionado
                      ? 'ring-3 ring-brand-navy dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-slate-900'
                      : 'opacity-85 group-hover:opacity-100'
                  }`}
                >
                  {item.atual && (
                    <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-wider text-slate-950">
                      {modo === 'aptos' ? 'Aptos' : 'Total'}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Eixo X: Épocas + Classificação */}
        <div className="grid grid-cols-5 gap-2 sm:gap-5 -mt-3">
          {HISTORICO_EPOCAS.map((item, idx) => {
            const selecionado = idx === indiceAtivo;
            return (
              <button
                key={item.epoca}
                type="button"
                onClick={() => setIndiceAtivo(idx)}
                className="flex flex-col items-center gap-1.5 text-center cursor-pointer"
              >
                <span
                  className={`font-heading font-black text-xs sm:text-base ${
                    selecionado
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {item.epocaCurta}
                </span>
                <span
                  className={`text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-lg border whitespace-nowrap ${
                    item.atual
                      ? 'bg-amber-500/10 border-amber-400/40 text-amber-700 dark:text-amber-300'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.atual ? 'Em curso' : item.classificacao.replace(' Geral', '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Painel de detalhe da época selecionada */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading font-black text-base sm:text-lg text-brand-navy dark:text-white">
                Época {epocaSelecionada.epoca}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                {valorSelecionado} atletas
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                {epocaSelecionada.classificacao}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                • {epocaSelecionada.freguesias}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {epocaSelecionada.destaque}
            </p>
          </div>

          <a
            href={GESTAO_LINKS.inscricao}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-brand-green hover:from-emerald-500 hover:to-emerald-600 text-white font-heading font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all shrink-0 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Fazer Parte da Mancha Verde</span>
          </a>
        </div>
      </div>
    </section>
  );
}
