import { JsonLd, SportsEventJsonLd } from "@/components/seo/JsonLd";
import { FUTSAL_JORNADAS } from "@/data/jif/futsal-jogos";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  Users,
  ChevronRight,
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Shield,
  LayoutDashboard,
  Bell,
} from "lucide-react";
import { supabasePublic } from "@/lib/supabase/public";
import { GESTAO_LINKS } from "@/lib/site";
import { NoticiasSection } from "@/components/home/NoticiasSection";
import { AgendaMatchCenter } from "@/components/home/AgendaMatchCenter";
import { VdpCommunityHub } from "@/components/home/VdpCommunityHub";
import { BannerSociosOficial } from "@/components/home/BannerSociosOficial";
import { obterDadosFutsal } from "@/lib/jif/data-service";
import { obterNoticiasPublicadas } from "@/lib/noticias";
import { formatarNomeEquipa } from "@/lib/jif/team-matches";
import { JIF_MASTER_EVENTS } from "@/data/jif/calendario";
import type { SiteNoticia, SiteEvento } from "@/lib/types/database";

export const revalidate = 60;

function isJogoAjavp(casa: string, fora: string, isAjavp?: boolean): boolean {
  if (isAjavp) return true;
  const texto = `${casa} ${fora}`.toLowerCase();
  return texto.includes("vilar do pinheiro") || texto.includes("ajavp");
}

export default async function HomePage() {
  const [noticias, eventosRes, futsalData] = await Promise.all([
    obterNoticiasPublicadas(6),
    supabasePublic
      .from("site_eventos")
      .select("*")
      .order("data_hora", { ascending: true })
      .limit(6)
      .then((res) => res, () => ({ data: null, error: true })),
    obterDadosFutsal(),
  ]);

  const eventos: SiteEvento[] =
    !eventosRes.error && eventosRes.data ? (eventosRes.data as SiteEvento[]) : [];

  const destaqueNoticia = noticias.find((n) => n.destaque) ?? null;

  const isConcluida = (estado: string) =>
    estado.toLowerCase().includes("conclu");

  const jornadasComAjavp = futsalData.jornadas.filter((j) =>
    j.pavilhoes.some((p) => p.jogos.some((g) => isJogoAjavp(g.casa, g.fora, g.isAjavp)))
  );
  const proximaJornada =
    jornadasComAjavp.find((j) => j.numero === futsalData.jornadaAtiva) ??
    jornadasComAjavp.find((j) => !isConcluida(j.estado)) ??
    jornadasComAjavp[jornadasComAjavp.length - 1] ??
    null;

  const proximosJogosAjavp = proximaJornada
    ? proximaJornada.pavilhoes
        .flatMap((pav) =>
          pav.jogos
            .filter((g) => isJogoAjavp(g.casa, g.fora, g.isAjavp))
            .map((g) => ({
              ...g,
              pavilhaoNome: pav.nome
                .replace(/^Pavilh[ãa]o\s*(Desportivo\s*de|Municipal\s*de|de)?\s*/i, "Pav. ")
                .replace(/\s*\(Campo\s*\d+\)/i, "")
                .trim(),
            }))
        )
        .sort((a, b) => (a.hora || "99:99").localeCompare(b.hora || "99:99"))
    : [];

  const pavilhaoResumo =
    proximosJogosAjavp.length > 0
      ? Array.from(new Set(proximosJogosAjavp.map((j) => j.pavilhaoNome))).join(" / ")
      : "A definir";

  const jornadaMetaIso = proximaJornada
    ? FUTSAL_JORNADAS.find((fj) => fj.number === proximaJornada.numero)?.date
    : undefined;

  const sportsEventsJsonLd = proximaJornada && jornadaMetaIso
    ? proximosJogosAjavp.map((j) => ({
        name: `XL JIF Futsal (${j.escalao || "Formação"}): ${formatarNomeEquipa(j.casa)} vs ${formatarNomeEquipa(j.fora)}`,
        startDate: j.hora ? `${jornadaMetaIso}T${j.hora.replace("h", ":")}:00` : jornadaMetaIso,
        locationName: j.pavilhaoNome,
        performers: [formatarNomeEquipa(j.casa), formatarNomeEquipa(j.fora)],
        description: `${proximaJornada.numero}ª Jornada de Futsal dos XL Jogos Inter-Freguesias em ${j.pavilhaoNome}.`,
      }))
    : [];

  return (
    <>
      <JsonLd />
      <SportsEventJsonLd events={sportsEventsJsonLd} />
      {/* Hero Section com Imagem Amálgama das Modalidades */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-slate-200 dark:border-white/10 transition-colors">
        {/* Imagem de Fundo Amálgama com Overlay Gradiente Adaptativo */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src="/assets/images/hero-amalgama.webp"
            alt="Amálgama desportiva da AJAVP: Futsal Formação, Corta-Mato, 25 de Abril, Duatlo BTT e Futebol de Praia"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={75}
            className="object-cover object-center opacity-90 dark:opacity-75 contrast-105 saturate-110"
          />
          <div className="absolute inset-0 bg-linear-to-r from-white/95 via-white/82 to-white/20 dark:from-slate-950/95 dark:via-slate-950/80 dark:to-slate-950/25" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-50/90 via-transparent to-white/30 dark:from-slate-950/90 dark:via-transparent dark:to-slate-950/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/95 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/30 text-emerald-900 dark:text-emerald-300 text-xs font-bold tracking-wide shadow-2xs backdrop-blur-xs">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Associação Jovens e Adultos &bull; Época 2026/27</span>
              </div>

              <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-brand-navy dark:text-white tracking-tight leading-[1.1] drop-shadow-2xs">
                A Tua Terra <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green via-emerald-600 to-amber-600 dark:from-emerald-400 dark:via-teal-300 dark:to-amber-300">
                  Tem Futuro.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Promovemos o desporto, a formação de jovens e o convívio comunitário em Vilar do Pinheiro. Da formação ao escalão sénior, todos têm lugar na nossa equipa.
              </p>

              {/* Destaque Dinâmico (Notícia em destaque ou fallback XL JIF Ténis de Mesa) */}
              <Link
                href={destaqueNoticia ? "/#noticias" : "/jif"}
                className="motion-press group block p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-emerald-500/15 to-white/70 dark:from-amber-950/40 dark:via-emerald-950/30 dark:to-slate-900 border-2 border-amber-400/80 dark:border-amber-400/50 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-left backdrop-blur-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center shrink-0 shadow-xs">
                      🏆
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500 text-slate-950">
                          {destaqueNoticia?.categoria || "XL Jogos Inter-Freguesias"}
                        </span>
                        <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                          {destaqueNoticia ? "Em Destaque" : "1º Encontro Ténis de Mesa"}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-heading font-black text-slate-900 dark:text-white mt-0.5">
                        {destaqueNoticia?.titulo ||
                          "AJAVP Campeã do Encontro com 1º Lugar Geral e 9 Pódios!"}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:translate-x-1 transition-transform shrink-0">
                    <span>{destaqueNoticia ? "Ler Notícia" : "Quadro de Honra"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={GESTAO_LINKS.inscricao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-green hover:bg-brand-greenDark text-white font-heading font-bold px-7 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
                >
                  <Users className="w-5 h-5" />
                  <span>Inscreve-te &bull; Treino Gratuito</span>
                </a>

                <Link
                  href="/jif"
                  className="motion-press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/90 hover:bg-white dark:bg-slate-900/80 dark:hover:bg-slate-900 border border-slate-300 dark:border-white/20 text-brand-navy dark:text-white font-heading font-bold px-7 py-4 rounded-2xl transition-all text-sm sm:text-base backdrop-blur-md shadow-md"
                >
                  <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                  <span>XL Jogos Inter-Freguesias</span>
                </Link>
              </div>

              {/* Badges / Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-300/80 dark:border-white/15 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="font-heading font-black text-2xl sm:text-3xl text-brand-green dark:text-emerald-400">
                    6+
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Modalidades Ativas
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-heading font-black text-2xl sm:text-3xl text-amber-700 dark:text-amber-400">
                    150+
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Atletas e Jovens
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-heading font-black text-2xl sm:text-3xl text-brand-navy dark:text-white">
                    19
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Freguesias nos JIF
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card / Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-6 sm:p-7 bg-white/90 dark:bg-slate-950/85 backdrop-blur-xl border border-slate-200/90 dark:border-white/20 shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    Destaque Competitivo
                  </span>
                  <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-400/30">
                    Futsal JIF
                  </span>
                </div>

                {/* Card Próxima Jornada AJAVP (Dinâmico via obterDadosFutsal) */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/90 to-teal-50/60 dark:from-emerald-950/40 dark:to-slate-900/60 border border-emerald-200 dark:border-emerald-500/30 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        {proximaJornada
                          ? proximaJornada.numero === 6
                            ? "Próxima Jornada • Taça (1ª Elim.)"
                            : `Próxima Jornada • ${
                                proximaJornada.label
                                  ? proximaJornada.label
                                      .split("&")[0]
                                      .trim()
                                      .replace(/Jornada/i, "Jorn.")
                                  : `${proximaJornada.numero}ª Jorn.`
                              }`
                          : "Próxima Jornada"}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      {proximaJornada?.data ? `${proximaJornada.data} • ${pavilhaoResumo}` : pavilhaoResumo}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {proximosJogosAjavp.length > 0 ? (
                      proximosJogosAjavp.map((jogo, idx) => (
                        <div
                          key={`${jogo.escalao ?? "futsal"}-${jogo.hora}-${idx}`}
                          className="flex items-center justify-between p-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-100 dark:border-white/10 text-xs gap-2"
                        >
                          <span className="flex flex-col min-w-0">
                            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 min-w-0">
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-[10px] font-extrabold shrink-0">
                                {jogo.escalao || "Futsal"}
                              </span>
                              <span className="truncate">
                                {formatarNomeEquipa(jogo.casa, true)} vs {formatarNomeEquipa(jogo.fora, true)}
                              </span>
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium pl-0.5 truncate sm:hidden">
                              {jogo.pavilhaoNome}
                            </span>
                          </span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            <span className="hidden sm:inline text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                              {jogo.pavilhaoNome}
                            </span>
                            <span className="font-mono font-black text-emerald-700 dark:text-emerald-400 text-xs">
                              {jogo.hora ? jogo.hora.replace(":", "h") : "—"}
                            </span>
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="p-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-100 dark:border-white/10 text-xs text-slate-600 dark:text-slate-300">
                        Consulta o calendário completo de jogos no Centro de Jogos abaixo.
                      </div>
                    )}
                  </div>

                  {/* Aviso Jogos em Atraso 5.ª Jornada */}
                  <a
                    href="#agenda"
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50/90 hover:bg-amber-100/90 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 border border-amber-200/90 dark:border-amber-500/30 text-[11px] transition-colors"
                  >
                    <span className="font-bold text-amber-900 dark:text-amber-300">
                      📅 Jogos em Atraso (5.ª Jorn.): <span className="font-black">02 Jan &bull; Mindelo</span> (Sub-11 08h45, Sub-9 09h45)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                  </a>
                </div>

                <div className="space-y-2">
                  <a
                    href="#agenda"
                    className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/90 hover:bg-emerald-100/90 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 transition-colors border border-emerald-200 dark:border-emerald-500/30 group text-emerald-950 dark:text-emerald-200 font-bold text-xs sm:text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-sm">⚡</span>
                      <span>Ver Centro de Jogos &amp; Próximas Jornadas</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <Link
                    href="/jif/futsal"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/70 dark:bg-white/10 dark:hover:bg-white/15 transition-colors border border-slate-200 dark:border-white/10 group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      Resultados e Marcadores Semanais
                    </span>
                    <ChevronRight className="w-4 h-4 text-brand-green dark:text-emerald-400 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/jif/classificacao"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-amber-50/70 dark:bg-white/10 dark:hover:bg-white/15 transition-colors border border-slate-200 dark:border-white/10 group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      Classificação Geral Virtual dos XL JIF
                    </span>
                    <ChevronRight className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/jif#calendario"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/70 dark:bg-white/10 dark:hover:bg-white/15 transition-colors border border-slate-200 dark:border-white/10 group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>📅</span>
                      <span>Calendário das {JIF_MASTER_EVENTS.length} Provas Oficiais</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-brand-green dark:text-emerald-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="pt-1 text-center">
                  <Link
                    href="/jif"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-300 hover:underline transition-colors"
                  >
                    <span>Explorar regulamentos e pavilhões</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centro de Jogos & Agenda Desportiva AJAVP (Match Center Nobre) */}
      <AgendaMatchCenter eventos={eventos} />

      {/* Hub Comunitário de Vilar do Pinheiro (Meteo, Ringue, Treinos & Contactos Locais) */}
      <VdpCommunityHub />

      {/* Banner Oficial de Notificações Web Push & Avisos no Telemóvel */}
      <section className="bg-linear-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 py-5 sm:py-6 shadow-md border-y border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center md:text-left">
              <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0 shadow-md">
                <Bell className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h3 className="font-heading font-black text-base sm:text-lg text-slate-950 leading-tight">
                    Avisos de Treinos &amp; Convocatórias no Telemóvel
                  </h3>
                  <span className="hidden sm:inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-950 text-amber-300">
                    Oficial PWA
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-900 font-medium leading-relaxed mt-0.5">
                  Recebe alertas instantâneos de alterações de pavilhões, horários de jogos dos JIF e avisos urgentes.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-center">
              <button
                data-push-toggle
                type="button"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 active:bg-black text-white font-heading font-black text-xs uppercase tracking-wider shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer border border-slate-800"
              >
                <Bell className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="push-btn-text">Ativar Avisos no Telemóvel</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Supabase Dynamic News Section */}
      <NoticiasSection noticias={noticias} />

      {/* Modalidades Grid Section */}
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
              As Nossas Modalidades
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
              Desporto para Todas as Idades
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Treinos semanais com treinadores dedicados no Ringue Polidesportivo de Vilar do Pinheiro e recintos oficiais de apoio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Futsal Masculino & Feminino",
                desc: "Escalões de formação (Sub-7 a Sub-16) e seniores. Treinos no Ringue Polidesportivo de Vilar do Pinheiro e nos pavilhões de Canidelo e MaiaSport.",
                icon: "⚽",
                tag: "Formação & Seniores",
              },
              {
                title: "Atletismo & Corta-Mato",
                desc: "Participação nas provas oficiais dos JIF e eventos municipais de corta-mato e corrida de estrada.",
                icon: "🏃‍♂️",
                tag: "Todas as Idades",
              },
              {
                title: "Ténis de Mesa",
                desc: "Treinos técnicos e torneios de preparação para as jornadas competitivas inter-freguesias.",
                icon: "🏓",
                tag: "Individual & Equipas",
              },
              {
                title: "Duatlo em Duplas",
                desc: "Modalidade de resistência combinando corrida e ciclismo com espírito de entreajuda.",
                icon: "🚴",
                tag: "Duplas",
              },
              {
                title: "Badminton",
                desc: "Agilidade, reflexos e convívio desportivo em recintos cobertos para jovens e adultos.",
                icon: "🏸",
                tag: "Recreativo & JIF",
              },
              {
                title: "Futebol de Praia",
                desc: "Competição de verão nas praias de Vila do Conde com o entusiasmo da nossa terra.",
                icon: "🏖️",
                tag: "Verão",
              },
            ].map((m, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-white/10 hover:border-emerald-300 dark:hover:border-emerald-500/30 transition-all hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{m.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
                <div className="pt-6 mt-4 border-t border-slate-200/60 dark:border-white/5">
                  <Link
                    href="/modalidades"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400 hover:text-brand-greenDark transition-colors"
                  >
                    <span>Horários e Inscrições</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Oficial de Sócios (Estilo Portal de Sócio) */}
      <BannerSociosOficial />
    </>
  );
}
