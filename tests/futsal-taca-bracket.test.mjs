import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Taça Concelhia: data/jif/taca.ts contém os 4 escalões, 1/8 de Final e sorteio dos 1/4 de Final (13/02)", () => {
  const tacaContent = fs.readFileSync(path.resolve("data/jif/taca.ts"), "utf-8");

  assert.ok(tacaContent.includes("id: 'sub-9'"));
  assert.ok(tacaContent.includes("id: 'sub-11'"));
  assert.ok(tacaContent.includes("id: 'sub-13'"));
  assert.ok(tacaContent.includes("id: 'sub-16'"));
  assert.ok(tacaContent.includes("28/11/2026"));
  assert.ok(tacaContent.includes("13/02/2027"));
  assert.ok(tacaContent.includes("03/04/2027"));
  assert.ok(tacaContent.includes("22/05/2027"));
  assert.ok(tacaContent.includes("fora: 'Tougues'"));
  assert.ok(tacaContent.includes("fora: 'Bagunte'"));
  assert.ok(tacaContent.includes("casa: 'Gião'"));
});

test("Taça Concelhia: calendario.ts e futsal-jogos.ts incluem sorteio de 13/02/2027", () => {
  const calContent = fs.readFileSync(path.resolve("data/jif/calendario.ts"), "utf-8");
  assert.ok(calContent.includes("1/4 de Final da Taça Concelhia"));
  assert.ok(calContent.includes("Sub-9: AJAVP vs Tougues"));
  assert.ok(calContent.includes("1/2 Final da Taça Concelhia"));

  const jogosContent = fs.readFileSync(path.resolve("data/jif/futsal-jogos.ts"), "utf-8");
  assert.ok(jogosContent.includes("2027-02-13"));
  assert.ok(jogosContent.includes("Taça Concelhia (1/4 Final)"));
});

test("Taça Concelhia UI: FutsalTacaBracket integrado em /jif/futsal usando formatarNomeEquipa", () => {
  const bracketContent = fs.readFileSync(
    path.resolve("components/jif/futsal/FutsalTacaBracket.tsx"),
    "utf-8"
  );
  assert.ok(bracketContent.includes('id="taca-concelhia"'));
  assert.ok(bracketContent.includes("formatarNomeEquipa("));

  const futsalPage = fs.readFileSync(path.resolve("app/jif/futsal/page.tsx"), "utf-8");
  assert.ok(futsalPage.includes("<FutsalTacaBracket />"));
});
