"use client";

import React from "react";
import { X, Calendar, Clock, MapPin, Download, ExternalLink } from "lucide-react";
import { formatarNomeEquipa, type ConsolidatedMatch } from "@/lib/jif/team-matches";
import {
  downloadIcsFile,
  getGoogleCalendarUrl,
  parseEventTime,
  type CalendarEventData,
} from "@/lib/calendar-export";
import { ModalDialog } from "@/components/shared/ModalDialog";

interface FutsalDateModalProps {
  match: ConsolidatedMatch | null;
  isOpen: boolean;
  onClose: () => void;
}

export function FutsalDateModal({
  match,
  isOpen,
  onClose,
}: FutsalDateModalProps) {
  if (!isOpen || !match) return null;

  const { formattedDate: dataFormatada } = parseEventTime(match.data, match.hora, 60);
  const casaNome = formatarNomeEquipa(match.casa);
  const foraNome = formatarNomeEquipa(match.fora);

  const eventData: CalendarEventData = {
    title: `JIF Futsal: ${casaNome} vs ${foraNome} (${match.escalao})`,
    description: `XL Jogos Inter-Freguesias de Vila do Conde\n${match.jornadaLabel} - Escalão ${match.escalao}\nConfronto: ${casaNome} vs ${foraNome}\nLocal: ${match.pavilhao}\nMais informações em: https://ajavp.pt/jif/futsal`,
    location: `${match.pavilhao}, Vila do Conde`,
    dateStr: match.data,
    timeStr: match.hora,
    durationMinutes: 60,
  };

  const googleCalUrl = getGoogleCalendarUrl(eventData);
  const handleDownloadIcs = () =>
    downloadIcsFile(eventData, `jif-${match.casa}-${match.fora}`);

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="date-modal-title"
      alignBottomOnMobile
      panelClassName="w-full sm:w-[calc(100vw-2rem)] sm:max-w-md"
    >
      <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden flex flex-col animate-in fade-in duration-200">
        {/* Topo do Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-slate-800/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                Calendário & Agenda Oficial
              </span>
              <h3
                id="date-modal-title"
                className="font-heading font-black text-base text-slate-900 dark:text-white"
              >
                Adicionar à Tua Agenda
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Detalhes do Jogo */}
        <div className="p-6 space-y-5">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-slate-900 dark:bg-slate-700 text-white">
                {match.escalao}
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {match.jornadaLabel}
              </span>
            </div>

            <p className="font-heading font-black text-sm text-slate-900 dark:text-white">
              {match.casa} vs {match.fora}
            </p>

            <div className="pt-2 border-t border-slate-200/60 dark:border-white/5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>
                  {dataFormatada} &bull; {match.hora}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{match.pavilhao}</span>
              </div>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="space-y-2.5">
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs shadow-xs hover:bg-slate-800 dark:hover:bg-slate-100 transition-all cursor-pointer active:scale-[0.97]"
            >
              <span>Adicionar ao Google Calendar</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>

            <button
              onClick={handleDownloadIcs}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 font-bold text-xs shadow-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer active:scale-[0.97]"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Descarregar Ficheiro .ics (Apple / Outlook)</span>
            </button>
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-white/10 text-center">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Sincroniza os jogos com o teu calendário no telemóvel ou computador.
          </p>
        </div>
      </div>
    </ModalDialog>
  );
}
