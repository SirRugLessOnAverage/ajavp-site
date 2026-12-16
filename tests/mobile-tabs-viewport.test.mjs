import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Mobile-Native Viewport, CSS e Tabs Acessíveis', async (t) => {
  await t.test('app/layout.tsx configura viewportFit cover, interactiveWidget e min-h-dvh', () => {
    const layout = fs.readFileSync(path.resolve('app/layout.tsx'), 'utf-8');
    assert.ok(layout.includes('viewportFit: "cover"'), 'viewportFit cover obrigatório');
    assert.ok(layout.includes('interactiveWidget: "resizes-content"'), 'interactiveWidget resizes-content obrigatório');
    assert.ok(layout.includes('min-h-dvh'), 'body deve usar min-h-dvh');
    assert.ok(!layout.includes('min-h-screen'), 'body não deve usar min-h-screen');
  });

  await t.test('app/globals.css aplica proteções mobile-native (overflow-x: clip, 16px inputs, touch-callout)', () => {
    const css = fs.readFileSync(path.resolve('app/globals.css'), 'utf-8');
    assert.ok(css.includes('overflow-x: clip;'), 'html/body devem usar overflow-x: clip');
    assert.ok(css.includes('-webkit-text-size-adjust: 100%;'), 'deve prevenir inflação de texto em landscape');
    assert.ok(css.includes('-webkit-touch-callout: none;'), 'controlos devem desativar callout de toque longo');
    assert.ok(
      /@media\s*\(pointer:\s*coarse\)[\s\S]*?font-size:\s*16px;/.test(css),
      'inputs devem ter font-size >= 16px em ecrãs táteis para evitar zoom no iOS'
    );
  });

  await t.test('Páginas principais e overlays usam dvh em vez de vh', () => {
    const pagePaths = [
      'app/jif/page.tsx',
      'app/jif/futsal/page.tsx',
      'app/jif/classificacao/page.tsx',
      'app/noticias/page.tsx',
      'app/noticias/[slug]/page.tsx',
    ];
    for (const p of pagePaths) {
      const content = fs.readFileSync(path.resolve(p), 'utf-8');
      assert.ok(content.includes('min-h-dvh'), `${p} deve usar min-h-dvh`);
      assert.ok(!content.includes('min-h-screen'), `${p} não deve usar min-h-screen`);
    }

    const header = fs.readFileSync(path.resolve('components/layout/Header.tsx'), 'utf-8');
    assert.ok(header.includes('max-h-[85dvh]'), 'Header mobile drawer deve usar dvh');

    const search = fs.readFileSync(path.resolve('components/layout/SearchPaletteModal.tsx'), 'utf-8');
    assert.ok(search.includes('max-h-[60dvh]'), 'SearchPaletteModal deve usar dvh');
  });

  await t.test('Barras de tabs JIF e Futsal têm semântica ARIA, scrollIntoView e touch-pan-y', () => {
    const tabComponents = [
      'components/jif/JifHubTabs.tsx',
      'components/jif/futsal/FutsalClassificacoes.tsx',
      'components/jif/futsal/FutsalMarcadores.tsx',
      'components/jif/futsal/FutsalPavilhoesTabs.tsx',
      'components/jif/JifRankingTable.tsx',
      'components/jif/futsal/FutsalTeamMatchesModal.tsx',
      'components/home/AgendaMatchCenter.tsx',
    ];

    for (const comp of tabComponents) {
      const content = fs.readFileSync(path.resolve(comp), 'utf-8');
      assert.ok(content.includes('role="tablist"'), `${comp} deve ter role="tablist"`);
      assert.ok(content.includes('role="tab"'), `${comp} deve ter role="tab"`);
      assert.ok(content.includes('aria-selected='), `${comp} deve ter aria-selected`);
      assert.ok(content.includes('touch-pan-y'), `${comp} deve usar touch-pan-y`);
      assert.ok(content.includes('scrollIntoView'), `${comp} deve centrar a tab selecionada com scrollIntoView`);
    }

    const jornadas = fs.readFileSync(path.resolve('components/jif/futsal/FutsalJornadasView.tsx'), 'utf-8');
    assert.ok(jornadas.includes('touch-pan-y'), 'FutsalJornadasView deve usar touch-pan-y em vez de touch-pan-x');
    assert.ok(!jornadas.includes('touch-pan-x'), 'FutsalJornadasView não deve bloquear scroll vertical com touch-pan-x');

    const agenda = fs.readFileSync(path.resolve('components/home/AgendaMatchCenter.tsx'), 'utf-8');
    assert.ok(agenda.includes('overscroll-x-contain'), 'Carrossel de jogos da homepage deve conter overscroll-x-contain');
    assert.ok(agenda.includes('w-[84vw] max-w-[330px]'), 'Cartões do carrossel mobile devem adaptar-se à largura do ecrã');
  });
});
