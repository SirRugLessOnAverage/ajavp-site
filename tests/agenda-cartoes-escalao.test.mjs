import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  formatEscalaoLabel,
  getEscalaoBadgeStyle,
  formatTitleWithEscalao,
  cleanFutsalEyebrowLabel,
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
});
