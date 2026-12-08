"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarPlus,
  MapPin,
  Trophy,
  Clock,
  ArrowRight,
  Compass,
  Navigation,
  Sparkles,
  Flame,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Star,
  Download,
  ExternalLink,
  X,
} from "lucide-react";
import type { SiteEvento } from "@/lib/types/database";
import { JIF_MASTER_EVENTS, getRelativeDateLabel } from "@/data/jif/calendario";
import { FUTSAL_JORNADAS } from "@/data/jif/futsal-jogos";
import { JIF_VENUES } from "@/data/jif/pavilhoes";
import {
  getGoogleCalendarUrl,
  downloadIcsFile,
  type CalendarEventData,
} from "@/lib/calendar-export";
import { ShareBar } from "@/components/shared/ShareBar";
import { formatarNomeEquipa } from "@/lib/jif/team-matches";
import {
  formatEscalaoLabel,
  getEscalaoBadgeStyle,
  formatTitleWithEscalao,
  cleanFutsalEyebrowLabel,
  getSpotlightDayEvents,
  formatSpotlightPillLabel,
  matchesSelectedEscalao,
} from "@/lib/agenda/match-formatting";

export {
  formatEscalaoLabel,
  getEscalaoBadgeStyle,
  formatTitleWithEscalao,
  cleanFutsalEyebrowLabel,
};

export interface AgendaMatchCenterProps {
  eventos: SiteEvento[];
}

export interface DynamicAgendaItem {
  id: string;
  dateStr: string; // YYYY-MM-DD
  timeLabel: string;
  categoryLabel: string;
  sportKey: "futsal" | "tenis-mesa" | "atletismo" | "futebol" | "outras";
  escalao?: string;
  title: string;
  opponent?: string;
  locationName: string;
  mapsUrl?: string;
  wazeUrl?: string;
  isAjavpMatch?: boolean;
  notes?: string;
}

const SPORT_LABELS: Record<string, string> = {
  futsal: "Futsal • XL JIF",
  futebol: "Futebol 7 • XL JIF",
  atletismo: "Atletismo • XL JIF",
  "tenis-mesa": "Ténis de Mesa • XL JIF",
  duatlo: "Duatlo BTT • XL JIF",
  "badminton futsal": "Badminton & Futsal • XL JIF",
  praia: "Futebol de Praia • XL JIF",
  all: "Cerimónia Oficial • XL JIF",
};

function findVenueInfo(locationText: string, venueId?: string) {
  const lower = locationText.toLowerCase();
  if (venueId === "tbd" || lower.includes("a definir")) {
    return { mapsUrl: undefined, wazeUrl: undefined };
  }
  if (venueId) {
    const byId = JIF_VENUES.find((v) => v.id === venueId);
    if (byId) return { mapsUrl: byId.mapsUrl, wazeUrl: byId.wazeUrl };
  }
  const matched = JIF_VENUES.find(
    (v) =>
      lower.includes(v.id) ||
      lower.includes(v.shortName.toLowerCase().replace("pav. ", ""))
  );
  if (matched) return { mapsUrl: matched.mapsUrl, wazeUrl: matched.wazeUrl };

  const encoded = encodeURIComponent(`${locationText} Vila do Conde`);
  return {
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encoded}`,
    wazeUrl: `https://waze.com/ul?q=${encoded}&navigate=yes`,
  };
}

export function buildDynamicAgenda(
  dbEventos: SiteEvento[],
  todayStr: string
): DynamicAgendaItem[] {
  const items: DynamicAgendaItem[] = [];

  // 1. Todas as Próximas Jornadas de Futsal com jogos detalhados da AJAVP
  const upcomingJornadas = FUTSAL_JORNADAS.filter((j) => j.date >= todayStr);
  const futsalDatesCovered = new Set<string>();

  for (const jornada of upcomingJornadas) {
    let addedForJornada = false;
    for (const session of jornada.venueSessions) {
      for (const match of session.matches) {
        if (match.isAjavp && !match.isCompleted) {
          const isHome = match.homeTeam.toLowerCase().includes("vilar do pinheiro");
          const homeTeam = formatarNomeEquipa(match.homeTeam);
          const awayTeam = formatarNomeEquipa(match.awayTeam);
          const opponent = formatarNomeEquipa(isHome ? match.awayTeam : match.homeTeam);
          const venue = findVenueInfo(session.venueName, session.venueId);
          const { categoryLabel, usedNoteAsRound } = cleanFutsalEyebrowLabel(
            jornada.label,
            match.category,
            match.notes
          );
          const escalaoFormatted = formatEscalaoLabel(match.category) || match.category;

          items.push({
            id: `futsal-j${jornada.number}-${match.category}-${match.time}-${match.homeTeam}`,
            dateStr: jornada.date,
            timeLabel: `${match.time.replace(":", "h")}`,
            categoryLabel,
            sportKey: "futsal",
            escalao: escalaoFormatted,
            title: formatTitleWithEscalao(`${homeTeam} vs ${awayTeam}`, escalaoFormatted),
            opponent,
            locationName: session.venueName,
            mapsUrl: venue.mapsUrl,
            wazeUrl: venue.wazeUrl,
            isAjavpMatch: true,
            notes: usedNoteAsRound ? undefined : match.notes,
          });
          addedForJornada = true;
        }
      }
    }
    if (addedForJornada) {
      futsalDatesCovered.add(jornada.date);
    }
  }

  // 2. Eventos futuros da base de dados (site_eventos)
  for (const ev of dbEventos) {
    if (ev.realizado) continue;
    const evDateStr = ev.data_hora ? ev.data_hora.slice(0, 10) : "";
    if (!evDateStr || evDateStr < todayStr) continue;

    const isDuplicate = items.some(
      (i) =>
        i.dateStr === evDateStr &&
        ev.escalao_id &&
        (i.escalao || i.categoryLabel)
          .toLowerCase()
          .includes(ev.escalao_id.toLowerCase())
    );
    if (isDuplicate) continue;

    const dt = new Date(ev.data_hora);
    const timeStr = dt.toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const mId = (ev.modalidade_id || "").toLowerCase();
    let sportKey: DynamicAgendaItem["sportKey"] = "outras";
    if (mId.includes("futsal")) sportKey = "futsal";
    else if (mId.includes("tenis") || mId.includes("mesa")) sportKey = "tenis-mesa";
    else if (mId.includes("atletismo") || mId.includes("corta")) sportKey = "atletismo";
    else if (mId.includes("futebol")) sportKey = "futebol";

    const venue = findVenueInfo(ev.local_nome);
    const escalaoFormatted = formatEscalaoLabel(ev.escalao_id);
    const sportLabel = (ev.modalidade_id || "Competição")
      .replace(/-/g, " ")
      .toUpperCase();

    const tituloNormalizado = ev.titulo.replace(
      /Vilar do Pinheiro\s*\(AJAVP\)/gi,
      "AJAVP (Vilar do Pinheiro)"
    );

    items.push({
      id: `db-${ev.id}`,
      dateStr: evDateStr,
      timeLabel: timeStr.replace(":", "h"),
      categoryLabel: `${sportLabel} • XL JIF`,
      sportKey,
      escalao: escalaoFormatted,
      title: formatTitleWithEscalao(tituloNormalizado, escalaoFormatted),
      opponent: ev.adversario ? formatarNomeEquipa(ev.adversario) : undefined,
      locationName: ev.local_nome,
      mapsUrl: ev.maps_url || venue.mapsUrl,
      wazeUrl: venue.wazeUrl,
      isAjavpMatch: true,
    });
  }

  // 3. Próximas Provas Oficiais do Calendário Mestre dos XL JIF
  const upcomingCalendarEvents = JIF_MASTER_EVENTS.filter(
    (e) => e.date >= todayStr
  );

  for (const calEv of upcomingCalendarEvents) {
    if (futsalDatesCovered.has(calEv.date) && calEv.sport === "futsal") {
      continue;
    }

    let sportKey: DynamicAgendaItem["sportKey"] = "outras";
    if (calEv.sport === "futsal") sportKey = "futsal";
    else if (calEv.sport === "tenis-mesa") sportKey = "tenis-mesa";
    else if (calEv.sport === "atletismo") sportKey = "atletismo";
    else if (calEv.sport === "futebol") sportKey = "futebol";

    const venue = findVenueInfo(calEv.location);

    items.push({
      id: `cal-${calEv.id}`,
      dateStr: calEv.date,
      timeLabel: calEv.time,
      categoryLabel: SPORT_LABELS[calEv.sport] || "XL JIF 2026/27",
      sportKey,
      title: calEv.title,
      locationName: calEv.location,
      mapsUrl: venue.mapsUrl,
      wazeUrl: venue.wazeUrl,
      isAjavpMatch: calEv.title.toLowerCase().includes("ajavp"),
    });
  }

  // Ordenar cronologicamente por data e hora
  items.sort((a, b) => {
    if (a.dateStr !== b.dateStr) return a.dateStr.localeCompare(b.dateStr);
    return a.timeLabel.localeCompare(b.timeLabel);
  });

  return items;
}

const FILTER_TABS = [
  { key: "todos", label: "Todos os Jogos" },
  { key: "futsal", label: "Futsal JIF" },
  { key: "tenis-mesa", label: "Ténis de Mesa" },
  { key: "atletismo", label: "Corta-Mato / Corrida" },
  { key: "outras", label: "Outras Provas" },
] as const;

const ESCALOES_OPCOES = [
  { key: "todos", label: "Todos" },
  { key: "Sub-7", label: "Sub-7" },
  { key: "Sub-9", label: "Sub-9" },
  { key: "Sub-11", label: "Sub-11" },
  { key: "Sub-13", label: "Sub-13" },
  { key: "Sub-15 Feminino", label: "Sub-15 Feminino" },
  { key: "Sub-16", label: "Sub-16" },
  { key: "Seniores", label: "Seniores" },
] as const;

export function AgendaMatchCenter({ eventos }: AgendaMatchCenterProps) {
  const [activeFilter, setActiveFilter] = useState<string>("todos");
  const [meuEscalao, setMeuEscalao] = useState<string>("todos");
  const [agendaModalMatch, setAgendaModalMatch] = useState<DynamicAgendaItem | null>(null);
  const [tempoRestante, setTempoRestante] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSlidePaused, setIsSlidePaused] = useState(false);

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const allAgendaItems = useMemo(
    () => buildDynamicAgenda(eventos, todayStr),
    [eventos, todayStr]
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ajavp_meu_escalao");
      if (saved) setMeuEscalao(saved);
    } catch {}
  }, []);

  const handleSelectEscalao = (esc: string) => {
    setMeuEscalao(esc);
    try {
      localStorage.setItem("ajavp_meu_escalao", esc);
    } catch {}
  };

  // Spotlight: Todos os jogos/provas do mesmo dia do próximo evento AJAVP
  const spotlightEvents = useMemo(
    () => getSpotlightDayEvents(allAgendaItems, meuEscalao),
    [allAgendaItems, meuEscalao]
  );

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [meuEscalao, spotlightEvents.length]);

  useEffect(() => {
    if (spotlightEvents.length <= 1 || isSlidePaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % spotlightEvents.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [spotlightEvents.length, isSlidePaused]);

  const safeSlideIndex =
    spotlightEvents.length > 0 ? activeSlideIndex % spotlightEvents.length : 0;
  const proximoJogo = spotlightEvents[safeSlideIndex] ?? null;

  // Contagem decrescente em tempo real para o Spotlight
  useEffect(() => {
    if (!proximoJogo) return;

    const [ano, mes, dia] = proximoJogo.dateStr.split("-").map(Number);
    // Parse hora aproximada (ex: "08h45" ou "10h00")
    let hora = 9;
    let minuto = 0;
    const horaMatch = proximoJogo.timeLabel.match(/(\d{1,2})h(\d{2})?/i);
    if (horaMatch) {
      hora = parseInt(horaMatch[1], 10);
      if (horaMatch[2]) minuto = parseInt(horaMatch[2], 10);
    }

    const dataAlvo = new Date(ano, mes - 1, dia, hora, minuto, 0).getTime();

    const atualizar = () => {
      const agora = Date.now();
      const diff = dataAlvo - agora;

      if (diff <= 0) {
        setTempoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
        return;
      }

      const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diff / (1000 * 60)) % 60);
      const segundos = Math.floor((diff / 1000) % 60);

      setTempoRestante({ dias, horas, minutos, segundos });
    };

    atualizar();
    const interval = setInterval(atualizar, 1000);
    return () => clearInterval(interval);
  }, [proximoJogo]);

  // Filtragem dos eventos combinada com modalidade e escalão
  const filteredItems = useMemo(() => {
    return allAgendaItems
      .filter((i) => {
        // 1. Filtro de Modalidade
        if (activeFilter !== "todos") {
          if (activeFilter === "outras") {
            if (i.sportKey !== "outras" && i.sportKey !== "futebol") return false;
          } else if (i.sportKey !== activeFilter) {
            return false;
          }
        }
        // 2. Filtro de Escalão do Utilizador
        if (!matchesSelectedEscalao(i, meuEscalao)) return false;
        return true;
      })
      .slice(0, 8);
  }, [allAgendaItems, activeFilter, meuEscalao]);

  return (
    <section
      id="agenda"
      aria-label="Centro de Jogos & Agenda Desportiva da AJAVP"
      className="py-14 sm:py-20 bg-slate-50 dark:bg-slate-950 transition-colors border-t border-slate-200/80 dark:border-white/5 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Cabeçalho da Secção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-400/30 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Centro de Jogos &amp; Próximas Jornadas • 2026/27</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight">
              Agenda Desportiva &amp; Próximas Provas
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              Acompanha as 36 provas oficiais dos XL JIF e os jogos das nossas equipas de formação. Consulta recintos com rotas GPS num só toque.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/jif#calendario"
              className="motion-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-green hover:bg-brand-greenDark text-white font-heading font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-[transform,background-color] duration-160 active:scale-[0.97] group cursor-pointer"
            >
              <span>Ver Calendário Completo (36 Provas)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/jif/classificacao"
              className="motion-press inline-flex items-center gap-2 px-4.5 py-3 rounded-full bg-white dark:bg-white/10 hover:bg-slate-100 dark:hover:bg-white/15 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-colors shadow-2xs"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Classificação Geral</span>
            </Link>
          </div>
        </div>

        {/* 1. SPOTLIGHT: PRÓXIMO CONFRONTO AJAVP (CARD NOBRE COM CONTAGEM DECRESCENTE E SLIDE DO DIA) */}
        {proximoJogo && (
          <div
            onMouseEnter={() => setIsSlidePaused(true)}
            onMouseLeave={() => setIsSlidePaused(false)}
            onFocusCapture={() => setIsSlidePaused(true)}
            onBlurCapture={() => setIsSlidePaused(false)}
            className="relative overflow-hidden rounded-3xl sm:rounded-4xl bg-linear-to-r from-brand-navy via-slate-900 to-emerald-950 text-white border border-white/10 shadow-2xl p-6 sm:p-8 lg:p-10 space-y-6"
          >
            {/* Ambient Glows */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {spotlightEvents.length > 1 && (
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 shrink-0 mr-1">
                    {spotlightEvents.length} neste dia:
                  </span>
                  {spotlightEvents.map((evItem, idx) => {
                    const isSelected = idx === safeSlideIndex;
                    return (
                      <button
                        key={evItem.id}
                        type="button"
                        onClick={() => setActiveSlideIndex(idx)}
                        aria-current={isSelected ? "true" : undefined}
                        className={`motion-press px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 border active:scale-[0.97] ${
                          isSelected
                            ? "bg-amber-400 text-slate-950 border-amber-300 shadow-sm font-black"
                            : "bg-white/10 hover:bg-white/20 text-slate-200 border-white/15"
                        }`}
                      >
                        {formatSpotlightPillLabel(evItem)}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-end gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex(
                        (prev) => (prev - 1 + spotlightEvents.length) % spotlightEvents.length
                      )
                    }
                    aria-label="Jogo anterior do dia"
                    className="motion-press p-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer active:scale-[0.95]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-black tabular-nums text-slate-300 min-w-[38px] text-center">
                    {safeSlideIndex + 1} / {spotlightEvents.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex((prev) => (prev + 1) % spotlightEvents.length)
                    }
                    aria-label="Próximo jogo do dia"
                    className="motion-press p-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer active:scale-[0.95]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Lado Esquerdo do Spotlight */}
              <div className="lg:col-span-7 space-y-4 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Próximo Jogo AJAVP
                  </span>

                  {(() => {
                    const badge = getRelativeDateLabel(proximoJogo.dateStr, todayStr);
                    return (
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider ${badge.color}`}>
                        {badge.text}
                      </span>
                    );
                  })()}

                  {proximoJogo.escalao && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-black uppercase tracking-wider">
                      {proximoJogo.escalao}
                    </span>
                  )}

                  <span className="text-xs font-bold text-slate-300">
                    {proximoJogo.categoryLabel}
                  </span>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                  {proximoJogo.title}
                </h3>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs sm:text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    {new Date(`${proximoJogo.dateStr}T12:00:00`).toLocaleDateString("pt-PT", {
                      weekday: "long",
                      day: "2-digit",
                      month: "long",
                    })}{" "}
                    &bull; {proximoJogo.timeLabel}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    {proximoJogo.locationName}
                  </span>
                </div>

                {/* Botões GPS rápidos para o recinto */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
                    Rotas GPS:
                  </span>
                  {proximoJogo.mapsUrl && (
                    <a
                      href={proximoJogo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="motion-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors active:scale-[0.97]"
                    >
                      <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Google Maps</span>
                    </a>
                  )}
                  {proximoJogo.wazeUrl && (
                    <a
                      href={proximoJogo.wazeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="motion-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors active:scale-[0.97]"
                    >
                      <Compass className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Waze</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setAgendaModalMatch(proximoJogo)}
                    className="motion-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all active:scale-[0.97] cursor-pointer shadow-md"
                    title="Adicionar jogo à minha agenda do telemóvel"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Adicionar à Agenda</span>
                  </button>
                </div>

                {/* Partilha Dinâmica para WhatsApp, Facebook e Instagram */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                    Convidar:
                  </span>
                  <ShareBar
                    title={`Jogo AJAVP: ${proximoJogo.title}`}
                    text={`${proximoJogo.categoryLabel} • ${proximoJogo.dateStr} às ${proximoJogo.timeLabel} (${proximoJogo.locationName})`}
                    url="https://ajavp.pt/#agenda"
                    compact
                    darkSurface
                  />
                </div>
              </div>

              {/* Lado Direito do Spotlight: Contagem Decrescente */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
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
              </div>
            </div>
          </div>
        )}

        {/* 2. BARRA DE FILTROS POR MODALIDADE E ESCALÃO FAVORITO */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar touch-pan-y scroll-smooth">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`motion-press px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-[transform,background-color,border-color,color] duration-160 ease-out active:scale-[0.97] cursor-pointer shrink-0 border ${
                    isActive
                      ? "bg-brand-navy dark:bg-emerald-500 text-white dark:text-slate-950 border-brand-navy dark:border-emerald-400 shadow-sm"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 border-slate-200 dark:border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sub-barra: O Meu Escalão (Pais & Atletas com Memória Local) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar touch-pan-y scroll-smooth pt-0.5">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 shrink-0 mr-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>O Meu Escalão:</span>
            </span>
            {ESCALOES_OPCOES.map((esc) => {
              const isSelected = meuEscalao === esc.key;
              return (
                <button
                  key={esc.key}
                  type="button"
                  onClick={() => handleSelectEscalao(esc.key)}
                  className={`motion-press px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all duration-150 active:scale-[0.97] cursor-pointer shrink-0 border ${
                    isSelected
                      ? "bg-brand-green dark:bg-emerald-400 text-white dark:text-slate-950 border-brand-green dark:border-emerald-300 shadow-xs"
                      : "bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 border-slate-200/80 dark:border-white/10"
                  }`}
                >
                  {esc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. GRELHA DESKTOP & CARROSSEL SNAP MOBILE (MOBILE-NATIVE) */}
        {filteredItems.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-center space-y-2">
            <Calendar className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Sem jogos agendados para esta categoria
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Seleciona &ldquo;Todos os Jogos&rdquo; ou consulta o calendário integral das 36 provas concelhias.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 sm:overflow-visible overflow-x-auto sm:pb-0 pb-4 snap-x snap-mandatory touch-pan-y no-scrollbar sm:grid">
            {filteredItems.map((ev) => {
              const dt = new Date(`${ev.dateStr}T12:00:00`);
              const dateFormatted = dt.toLocaleDateString("pt-PT", {
                weekday: "short",
                day: "2-digit",
                month: "short",
              });
              const relBadge = getRelativeDateLabel(ev.dateStr, todayStr);

              return (
                <article
                  key={ev.id}
                  className={`motion-card min-w-[285px] sm:min-w-0 snap-start bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border transition-[transform,box-shadow,border-color] duration-160 shadow-xs hover:shadow-xl flex flex-col justify-between ${
                    ev.isAjavpMatch
                      ? "border-emerald-300/90 dark:border-emerald-500/40 ring-1 ring-emerald-500/15"
                      : "border-slate-200/80 dark:border-white/10 hover:border-amber-300 dark:hover:border-amber-500/30"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider text-[10px] sm:text-[11px] truncate">
                        {ev.categoryLabel}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 flex items-center gap-1 ${relBadge.color}`}
                      >
                        {relBadge.pulse && (
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping" />
                        )}
                        <span>{relBadge.text}</span>
                      </span>
                    </div>

                    <h4 className="font-heading font-black text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                      {ev.title}
                    </h4>

                    {(ev.escalao || ev.notes) && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ev.escalao && (
                          <div
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-xs font-extrabold ${getEscalaoBadgeStyle(ev.escalao)}`}
                          >
                            <Trophy className="w-3.5 h-3.5 shrink-0 opacity-80" />
                            <span>Escalão: {ev.escalao}</span>
                          </div>
                        )}
                        {ev.notes && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                            {ev.notes}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-2.5 text-xs text-slate-700 dark:text-slate-300 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0" />
                        <span className="capitalize">{dateFormatted}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-amber-800 dark:text-amber-300 font-bold">
                          {ev.timeLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                        <span className="truncate font-medium">{ev.locationName}</span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setAgendaModalMatch(ev)}
                          className="motion-press px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 text-[10px] font-black text-amber-800 dark:text-amber-300 transition-colors flex items-center gap-1 active:scale-[0.97] cursor-pointer border border-amber-200/80 dark:border-amber-400/30"
                          title="Adicionar à agenda do telemóvel"
                        >
                          <CalendarPlus className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                          <span>Agenda</span>
                        </button>
                        {ev.mapsUrl && (
                          <a
                            href={ev.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="motion-press px-2 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 dark:bg-white/10 dark:hover:bg-emerald-500/20 text-[10px] font-black text-brand-green dark:text-emerald-300 transition-colors flex items-center gap-1 active:scale-[0.97]"
                            title="Abrir no Google Maps"
                          >
                            <Navigation className="w-3 h-3" />
                            <span>Maps</span>
                          </a>
                        )}
                        {ev.wazeUrl && (
                          <a
                            href={ev.wazeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="motion-press px-2 py-1 rounded-lg bg-slate-100 hover:bg-cyan-50 dark:bg-white/10 dark:hover:bg-cyan-500/20 text-[10px] font-black text-cyan-700 dark:text-cyan-300 transition-colors flex items-center gap-1 active:scale-[0.97]"
                            title="Abrir no Waze"
                          >
                            <Compass className="w-3 h-3" />
                            <span>Waze</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 4. MODAL AMIGÁVEL TÁTIL PARA GUARDAR NA AGENDA */}
        {agendaModalMatch && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setAgendaModalMatch(null)}
          >
            <div
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl p-6 border border-slate-200 dark:border-white/10 shadow-2xl space-y-4 animate-in slide-in-from-bottom-5 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <CalendarPlus className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-black text-base text-slate-900 dark:text-white">
                    Adicionar à Minha Agenda
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAgendaModalMatch(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 space-y-1.5">
                <div className="text-[11px] font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                  {agendaModalMatch.categoryLabel}
                </div>
                <div className="font-heading font-black text-base text-slate-900 dark:text-white leading-tight">
                  {agendaModalMatch.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2 pt-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0" />
                  <span>{agendaModalMatch.dateStr} &bull; {agendaModalMatch.timeLabel}</span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{agendaModalMatch.locationName}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={getGoogleCalendarUrl({
                    title: agendaModalMatch.title,
                    description: `${agendaModalMatch.categoryLabel} - AJAVP\nLocal: ${agendaModalMatch.locationName}\nMais em: https://ajavp.pt`,
                    location: agendaModalMatch.locationName,
                    dateStr: agendaModalMatch.dateStr,
                    timeStr: agendaModalMatch.timeLabel,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-press w-full min-h-[44px] px-4 py-3 rounded-2xl bg-brand-green hover:bg-brand-greenDark text-white font-heading font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Adicionar ao Google Calendar</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    downloadIcsFile(
                      {
                        title: agendaModalMatch.title,
                        description: `${agendaModalMatch.categoryLabel} - AJAVP\nLocal: ${agendaModalMatch.locationName}\nMais em: https://ajavp.pt`,
                        location: agendaModalMatch.locationName,
                        dateStr: agendaModalMatch.dateStr,
                        timeStr: agendaModalMatch.timeLabel,
                      },
                      `ajavp-${agendaModalMatch.id}`
                    );
                    setAgendaModalMatch(null);
                  }}
                  className="motion-press w-full min-h-[44px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-900 dark:text-white font-heading font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200 dark:border-white/10 active:scale-[0.98]"
                >
                  <Download className="w-4 h-4 text-amber-500" />
                  <span>Descarregar Ficheiro .ics (Apple / Outlook)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

