import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { computeEvolutionChartScale } from "../lib/jif/chart-scale.ts";

test("Gráfico JIF: computeEvolutionChartScale adapta-se a máximos superiores a 245 pts sem cortar", () => {
  const scale = computeEvolutionChartScale([57, 87, 142, 196, 222, 245], 5);

  assert.ok(scale.maxPts > 245, "maxPts deve ter folga acima de 245 pts");
  assert.ok(scale.gridTicks.includes(250), "Grelha deve incluir 250");
  assert.equal(scale.height, 280);
  assert.ok(scale.padding.top >= 50, "Padding superior deve comportar badges acima do ponto");
  assert.ok(scale.getY(245) > 25, "Ponto máximo deve manter margem suficiente para badge");
});

test("Gráfico JIF: computeEvolutionChartScale suporta valores negativos e muitas etapas", () => {
  const negScale = computeEvolutionChartScale([3, -12, -37, -19, -15], 5);
  assert.ok(negScale.minPts < -37);
  assert.ok(negScale.gridTicks.includes(0));

  const manyStages = computeEvolutionChartScale([50, 120, 200, 310, 420, 510, 600], 7);
  assert.ok(manyStages.width > 680, "Largura deve expandir com 7+ etapas");
  assert.ok(manyStages.gridTicks.includes(600));
});

test("Gráfico JIF: JifEvolucaoKpiChart usa escala e textos dinâmicos", () => {
  const content = fs.readFileSync(
    path.resolve("components/jif/JifEvolucaoKpiChart.tsx"),
    "utf-8"
  );

  assert.ok(content.includes("computeEvolutionChartScale("));
  assert.ok(content.includes("chartConfig.gridTicks.map"));
  assert.ok(!content.includes("const maxPts = 190"));
  assert.ok(!content.includes("[0, 50, 100, 150].map"));
  assert.ok(!content.includes("vs Pós-Futebol"));
  assert.ok(!content.includes("ativa.pontos / 3"));
});
