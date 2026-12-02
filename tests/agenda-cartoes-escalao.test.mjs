import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  formatEscalaoLabel,
  getEscalaoBadgeStyle,
  formatTitleWithEscalao,
  cleanFutsalEyebrowLabel,
  getSpotlightDayEvents,
  formatSpotlightPillLabel,
  matchesSelectedEscalao,
} from "../lib/agenda/match-formatting.ts";

test("Agenda: cleanFutsalEyebrowLabel remove referências mistas de outros escalões", () => {
  const sub11 = cleanFutsalEyebrowLabel("6ª Jornada & Sub-7", "Sub-11");
  assert.equal(sub11.categoryLabel, "Futsal • 6ª Jornada");
  assert.equal(sub11.usedNoteAsRound, false);

  const sub7 = cleanFutsalEyebrowLabel("6ª Jornada & Sub-7", "Sub-7", "4ª Jornada");
  assert.equal(sub7.categoryLabel, "Futsal • 4ª Jornada");
  assert.equal(sub7.usedNoteAsRound, true);

  const taca = cleanFutsalEyebrowLabel(
    "Taça Concelhia (1ª Elim.) & 6ª Jornada Sub-16",
    "Sub-11",
    "Taça Concelhia (1ª Eliminatória)"
  );
  assert.equal(taca.categoryLabel, "Futsal • Taça Concelhia");
  assert.equal(taca.usedNoteAsRound, false);

  const natal = cleanFutsalEyebrowLabel("Sub-9 Masculinos & Torneio de Natal", "Sub-9");
  assert.equal(natal.categoryLabel, "Futsal • Sub-9 Masculinos");
});

test("Agenda: formatTitleWithEscalao inclui o escalão sem duplicar se já existir", () => {
  assert.equal(
    formatTitleWithEscalao("Vilar do Pinheiro vs Bagunte", "Sub-11"),
    "Sub-11 • Vilar do Pinheiro vs Bagunte"
  );
  assert.equal(
    formatTitleWithEscalao("Sub-13 • Vilar do Pinheiro vs Tougues", "Sub-13"),
    "Sub-13 • Vilar do Pinheiro vs Tougues"
  );
  assert.equal(
    formatTitleWithEscalao("Torneio Sub 9 em Mindelo", "Sub-9"),
    "Torneio Sub 9 em Mindelo"
  );
  assert.equal(formatTitleWithEscalao("Duatlo BTT", undefined), "Duatlo BTT");
});

test("Agenda: formatEscalaoLabel e getEscalaoBadgeStyle distinguem escalões", () => {
  assert.equal(formatEscalaoLabel("sub-11"), "Sub-11");
  assert.equal(formatEscalaoLabel("SUB 7"), "Sub-7");
  assert.equal(formatEscalaoLabel("seniores"), "Seniores");
  assert.equal(formatEscalaoLabel(null), undefined);

  const sub7Style = getEscalaoBadgeStyle("Sub-7");
  const sub9Style = getEscalaoBadgeStyle("Sub-9");
  const sub11Style = getEscalaoBadgeStyle("Sub-11");
  const sub13Style = getEscalaoBadgeStyle("Sub-13");
  const sub16Style = getEscalaoBadgeStyle("Sub-16");

  assert.notEqual(sub7Style, sub11Style);
  assert.notEqual(sub9Style, sub13Style);
  assert.ok(sub16Style.includes("purple"));
  assert.ok(getEscalaoBadgeStyle("Seniores").includes("slate"));
});

test("Agenda: AgendaMatchCenter usa títulos com escalão e substitui chip redundante Adversário", () => {
  const agendaContent = fs.readFileSync(
    path.resolve("components/home/AgendaMatchCenter.tsx"),
    "utf-8"
  );

  assert.ok(
    !agendaContent.includes("Adversário: {ev.opponent}"),
    "Cartão não deve repetir 'Adversário:' abaixo do título"
  );
  assert.ok(
    agendaContent.includes("Escalão: {ev.escalao}"),
    "Cartão deve destacar 'Escalão: {ev.escalao}'"
  );
  assert.ok(
    agendaContent.includes("formatTitleWithEscalao("),
    "buildDynamicAgenda deve formatar títulos com formatTitleWithEscalao"
  );
  assert.ok(
    agendaContent.includes("cleanFutsalEyebrowLabel("),
    "buildDynamicAgenda deve limpar eyebrows com cleanFutsalEyebrowLabel"
  );
  assert.ok(
    agendaContent.includes("formatarNomeEquipa("),
    "buildDynamicAgenda deve formatar equipas com formatarNomeEquipa para exibir AJAVP (Vilar do Pinheiro)"
  );
  assert.ok(
    agendaContent.includes("getSpotlightDayEvents("),
    "AgendaMatchCenter deve agrupar todos os jogos/provas do mesmo dia no Spotlight"
  );
  assert.ok(
    agendaContent.includes("prefers-reduced-motion: reduce"),
    "Auto-slide do Spotlight deve respeitar prefers-reduced-motion"
  );
});

test("Agenda: getSpotlightDayEvents devolve todos os jogos e atividades do mesmo dia", () => {
  const sample = [
    {
      dateStr: "2026-12-12",
      escalao: "Sub-11",
      categoryLabel: "Futsal • 6ª Jornada",
      timeLabel: "08h45",
      title: "Sub-11 • AJAVP (Vilar do Pinheiro) vs Bagunte",
      isAjavpMatch: true,
    },
    {
      dateStr: "2026-12-12",
      escalao: "Sub-13",
      categoryLabel: "Futsal • 6ª Jornada",
      timeLabel: "09h45",
      title: "Sub-13 • AJAVP (Vilar do Pinheiro) vs Tougues",
      isAjavpMatch: true,
    },
    {
      dateStr: "2026-12-12",
      escalao: undefined,
      categoryLabel: "Duatlo BTT • XL JIF",
      timeLabel: "Inscrições até 09h00 | Início 09h30",
      title: "Duatlo BTT",
      isAjavpMatch: false,
    },
    {
      dateStr: "2026-12-19",
      escalao: "Sub-9",
      categoryLabel: "Futsal • Sub-9 Masculinos",
      timeLabel: "10h00",
      title: "Sub-9 • Arcos vs AJAVP (Vilar do Pinheiro)",
      isAjavpMatch: true,
    },
  ];

  const allSameDay = getSpotlightDayEvents(sample, "todos");
  assert.equal(allSameDay.length, 3);
  assert.equal(allSameDay[0].escalao, "Sub-11");
  assert.equal(allSameDay[1].escalao, "Sub-13");
  assert.equal(allSameDay[2].title, "Duatlo BTT");

  const onlySub13 = getSpotlightDayEvents(sample, "Sub-13");
  assert.equal(onlySub13.length, 1);
  assert.equal(onlySub13[0].escalao, "Sub-13");

  assert.equal(formatSpotlightPillLabel(sample[0]), "Sub-11 • 08h45");
  assert.equal(formatSpotlightPillLabel(sample[2]), "Duatlo BTT • 09h00");
});

test("Agenda: filtro O Meu Escalão suporta Sub-15 Feminino em provas e eventos", () => {
  assert.equal(formatEscalaoLabel("sub-15-feminino"), "Sub-15 Feminino");
  assert.equal(formatEscalaoLabel("Sub-15 Fem"), "Sub-15 Feminino");
  assert.ok(getEscalaoBadgeStyle("Sub-15 Feminino").includes("rose"));

  const duatlo = {
    escalao: undefined,
    categoryLabel: "Duatlo BTT • XL JIF",
    title: "Duatlo • 1ª Prova Individual (Sub-11, 13, Sub-15 Fem, 16, Seniores)",
    timeLabel: "Início 09h30",
  };
  const futsalSub11 = {
    escalao: "Sub-11",
    categoryLabel: "Futsal • 6ª Jornada",
    title: "Sub-11 • AJAVP (Vilar do Pinheiro) vs Bagunte",
    timeLabel: "08h45",
  };

  assert.equal(matchesSelectedEscalao(duatlo, "Sub-15 Feminino"), true);
  assert.equal(matchesSelectedEscalao(futsalSub11, "Sub-15 Feminino"), false);

  const agendaContent = fs.readFileSync(
    path.resolve("components/home/AgendaMatchCenter.tsx"),
    "utf-8"
  );
  assert.ok(agendaContent.includes('"Sub-15 Feminino"'));
});
