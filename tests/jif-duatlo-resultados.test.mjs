import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Duatlo 1ª Prova: dados oficiais e quadro de honra da AJAVP", () => {
  const duatloContent = fs.readFileSync(path.resolve("data/jif/duatlo.ts"), "utf-8");

  assert.ok(duatloContent.includes("DUATLO_1A_PROVA_RESULTADOS"));
  assert.ok(duatloContent.includes("equipasParticipantes: 16"));
  assert.ok(duatloContent.includes("ajavpPontosJif: 26"));
  assert.ok(duatloContent.includes("ajavpTotalAtletas: 15"));
  assert.ok(duatloContent.includes("Ana Pereira"));
  assert.ok(duatloContent.includes("Sub-11 Masculinos"));
});

test("Classificação Geral JIF: integra Duatlo E1 com base em 16 equipas participantes", () => {
  const clasContent = fs.readFileSync(path.resolve("data/jif/classificacao.ts"), "utf-8");

  assert.ok(clasContent.includes("stageId: 'dt'"));
  assert.ok(clasContent.includes("dtRank: 4, dtPts: 26"));
  assert.ok(clasContent.includes("dtRank: 1, dtPts: 32"));
  assert.ok(clasContent.includes("dtNp: true"));
  assert.ok(clasContent.includes("dtPts: -10"));
});

test("UI JIF & Notícia: tabela inclui coluna Duatlo e notícia oficial publicada com foto", () => {
  const tableContent = fs.readFileSync(
    path.resolve("components/jif/JifRankingTable.tsx"),
    "utf-8"
  );
  assert.ok(tableContent.includes("'duatlo'"));
  assert.ok(tableContent.includes("🚴 Duatlo"));
  assert.ok(tableContent.includes("1º = 32 pts"));

  const noticiasContent = fs.readFileSync(
    path.resolve("components/home/NoticiasSection.tsx"),
    "utf-8"
  );
  assert.ok(
    noticiasContent.includes("duatlo-jif-ajavp-vilar-do-pinheiro-4-lugar-ouro-feminino-prata-sub11")
  );
  assert.ok(noticiasContent.includes("/assets/images/galeria/duatlo_bagunte_2026.jpg"));
  assert.ok(fs.existsSync(path.resolve("public/assets/images/galeria/duatlo_bagunte_2026.jpg")));
});
