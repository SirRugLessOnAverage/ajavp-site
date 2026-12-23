import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Modo Natalício & Reis (SeasonalHeaderTrail)', async (t) => {
  const seasonalTs = fs.readFileSync(path.resolve('lib/seasonal.ts'), 'utf-8');
  const componentTsx = fs.readFileSync(path.resolve('components/layout/SeasonalHeaderTrail.tsx'), 'utf-8');
  const headerTsx = fs.readFileSync(path.resolve('components/layout/Header.tsx'), 'utf-8');
  const css = fs.readFileSync(path.resolve('app/globals.css'), 'utf-8');

  await t.test('lib/seasonal.ts define as 3 fases recorrentes todos os anos (01/12 a 06/01)', () => {
    assert.ok(seasonalTs.includes("timeZone: SEASONAL_TZ") && seasonalTs.includes("'Europe/Lisbon'"));
    assert.ok(seasonalTs.includes('elfos: [') && seasonalTs.includes('reis: [') && seasonalTs.includes('anonovo: ['));
    assert.ok(seasonalTs.includes('mmdd >= 1201 && mmdd <= 1225'), 'Elfos devem decorrer de 01/12 a 25/12 todos os anos');
    assert.ok(seasonalTs.includes('(mmdd === 1231 && hour >= 18) || mmdd === 101'), 'Ano Novo inicia a 31/12 às 18h00 todos os anos');
    assert.ok(seasonalTs.includes('mmdd >= 1226 || (mmdd >= 102 && mmdd <= 106)'), 'Reis Magos duram até 06/01 todos os anos');
    assert.ok(!seasonalTs.includes('year === 2026'), 'Não deve restringir ao ano 2026');
    assert.ok(seasonalTs.includes('getCelebrationYear'), 'Ano Novo deve calcular o ano dinamicamente');
  });

  await t.test('SeasonalHeaderTrail suporta ?natal= override, botão fechar e SVGs leves', () => {
    assert.ok(componentTsx.includes('params.get("natal")'), 'Deve suportar pré-visualização via ?natal=');
    assert.ok(componentTsx.includes('sessionStorage.setItem(DISMISS_KEY'), 'Deve permitir ocultar na sessão');
    assert.ok(componentTsx.includes('ElfSvg') && componentTsx.includes('KingSvg'), 'Deve incluir SVGs dos elfos e reis');
    assert.ok(headerTsx.includes('<SeasonalHeaderTrail />'), 'Header deve renderizar SeasonalHeaderTrail');
  });

  await t.test('app/globals.css anima apenas compositor e respeita prefers-reduced-motion', () => {
    assert.ok(css.includes('@keyframes seasonalWalk'));
    assert.ok(css.includes('@keyframes seasonalBob'));
    assert.ok(css.includes('.animate-seasonal-walk'));
    const reducedBlock = css.slice(css.indexOf('prefers-reduced-motion: reduce'));
    assert.ok(reducedBlock.includes('.animate-seasonal-walk'), 'reduced-motion deve parar a caminhada');
    assert.ok(reducedBlock.includes('.animate-seasonal-bob'), 'reduced-motion deve parar o bob');
    assert.ok(reducedBlock.includes('.animate-seasonal-sparkle'), 'reduced-motion deve parar os brilhos');
  });
});
