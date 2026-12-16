import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Jogo Circuito Mancha Verde (/jogo) & CSP Embed', async (t) => {
  await t.test('next.config.ts autoriza https://arcade.ajavp.pt em frame-src', () => {
    const config = fs.readFileSync(path.resolve('next.config.ts'), 'utf-8');
    assert.ok(
      config.includes('https://arcade.ajavp.pt'),
      'CSP frame-src deve autorizar https://arcade.ajavp.pt'
    );
  });

  await t.test('lib/jogo-launch.ts agenda estreia para 2026-12-19T14:00:00Z', () => {
    const launchFile = fs.readFileSync(path.resolve('lib/jogo-launch.ts'), 'utf-8');
    assert.ok(
      launchFile.includes('2026-12-19T14:00:00Z'),
      'Data oficial de estreia deve ser 19 de dezembro de 2026 às 14h00'
    );
    assert.ok(
      launchFile.includes('https://arcade.ajavp.pt/'),
      'URL oficial do jogo deve apontar para https://arcade.ajavp.pt/'
    );
  });

  await t.test('app/jogo/page.tsx e sitemap.ts configurados com canonical', () => {
    const page = fs.readFileSync(path.resolve('app/jogo/page.tsx'), 'utf-8');
    assert.ok(page.includes('canonical: `${SITE_URL}/jogo`'), '/jogo deve definir canonical');
    assert.ok(page.includes('min-h-dvh'), '/jogo deve usar min-h-dvh');

    const sitemap = fs.readFileSync(path.resolve('app/sitemap.ts'), 'utf-8');
    assert.ok(sitemap.includes('"/jogo"'), 'sitemap.ts deve incluir /jogo');
  });

  await t.test('GameEmbed.tsx inclui iframe responsivo e contagem decrescente', () => {
    const embed = fs.readFileSync(path.resolve('components/jogo/GameEmbed.tsx'), 'utf-8');
    assert.ok(embed.includes('title="Circuito Mancha Verde - AJAVP"'), 'iframe deve ter título acessível');
    assert.ok(embed.includes('h-[min(82dvh,760px)]'), 'iframe deve usar altura dinâmica dvh');
    assert.ok(embed.includes('useJogoCountdown'), 'GameEmbed deve respeitar a contagem decrescente até 19/12 14h00');
  });
});
