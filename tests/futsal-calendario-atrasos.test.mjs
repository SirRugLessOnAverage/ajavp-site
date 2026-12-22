import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Atualização do Calendário de Futsal & Jogos em Atraso', async (t) => {
  const jogosPath = path.resolve('data/jif/futsal-jogos.ts');
  const jogosContent = fs.readFileSync(jogosPath, 'utf-8');

  const calPath = path.resolve('data/jif/calendario.ts');
  const calContent = fs.readFileSync(calPath, 'utf-8');

  await t.test('Taça Concelhia (28/11) tem horário corrigido para 08:45 e inclui Árvore x Fornelo às 11:45', () => {
    assert.ok(
      jogosContent.includes("{ time: '08:45', category: 'Sub-11', homeTeam: 'Vilar do Pinheiro', awayTeam: 'Tougues'"),
      'Jogo da AJAVP Sub-11 a 28/11 deve estar às 08:45'
    );
    assert.ok(
      jogosContent.includes("{ time: '11:45', category: 'Sub-11', homeTeam: 'Árvore', awayTeam: 'Fornelo', score: '1-5', isCompleted: true, isAjavp: false, notes: 'Jogo adiado 5ª Jornada' }"),
      'Jogo adiado Árvore x Fornelo deve estar registado em 28/11 às 11:45 com resultado 1-5'
    );
  });

  await t.test('Jornada de Jogos em Atraso: Sub-11 antecipado para 16/12/2026 e restantes em 02/01/2027', () => {
    assert.ok(jogosContent.includes("date: '2026-12-16'"), 'Deve existir sessão dedicada a 2026-12-16 para o Sub-11 antecipado');
    assert.ok(
      jogosContent.includes("{ time: '19:10', category: 'Sub-11', homeTeam: 'Gião', awayTeam: 'Vilar do Pinheiro'"),
      'Sub-11 Gião x Vilar do Pinheiro antecipado para 19:10 em Canidelo'
    );
    assert.ok(jogosContent.includes("date: '2027-01-02'"), 'Deve existir jornada de jogos em atraso a 2027-01-02');
    assert.ok(
      jogosContent.includes("{ time: '09:00', category: 'Sub-9', homeTeam: 'Junqueira', awayTeam: 'Vilar do Pinheiro'"),
      'Sub-9 Junqueira x Vilar do Pinheiro às 09:00 em 02/01/2027'
    );
  });

  await t.test('Novas jornadas (6ª 12/12 com placares, Sub-9 19/12, 7ª 16/01 e 8ª 23/01) estão presentes em FUTSAL_JORNADAS', () => {
    assert.ok(jogosContent.includes("date: '2026-12-12'"), 'Deve incluir 6ª Jornada (12/12/2026)');
    assert.ok(
      jogosContent.includes("homeTeam: 'Vilar do Pinheiro', awayTeam: 'Árvore', score: '8-1', isCompleted: true"),
      '6ª Jornada deve incluir placar oficial Sub-9 (8-1)'
    );
    assert.ok(jogosContent.includes("date: '2026-12-19'"), 'Deve incluir Sub-9 & Torneio de Natal (19/12/2026)');
    assert.ok(
      jogosContent.includes("venueId: 'macieira',\n        venueName: 'Pavilhão de Macieira'") ||
      /date:\s*'2026-12-19'[\s\S]*?venueId:\s*'macieira'[\s\S]*?homeTeam:\s*'Arcos',\s*awayTeam:\s*'Vilar do Pinheiro'/.test(jogosContent),
      'Jogos de Sub-9 de 19/12 (AJAVP) devem apontar para Pavilhão de Macieira'
    );
    assert.ok(
      calContent.includes('Arcos vs AJAVP às 10h00 em Macieira'),
      'Calendário mestre de 19/12 deve indicar Pavilhão de Macieira'
    );
    assert.ok(jogosContent.includes('Pavilhão Municipal de Desportos'), '19/12 deve incluir Torneio de Natal Sub-11');
    assert.ok(jogosContent.includes("date: '2027-01-16'"), 'Deve incluir 7ª Jornada (16/01/2027)');
    assert.ok(jogosContent.includes("date: '2027-01-23'"), 'Deve incluir 8ª Jornada (23/01/2027)');
    assert.ok(jogosContent.includes('Pavilhão de Macieira'), 'Deve incluir Pavilhão de Macieira');
  });

  await t.test('Comunicado 13 e Taça Concelhia (1/4 Final completos) atualizados', () => {
    const comContent = fs.readFileSync(path.resolve('data/jif/comunicados.ts'), 'utf-8');
    const tacaContent = fs.readFileSync(path.resolve('data/jif/taca.ts'), 'utf-8');
    assert.ok(comContent.includes("numberFormatted: '15'"), 'Comunicados deve conter o Comunicado 15');
    assert.ok(comContent.includes("numberFormatted: '14'"), 'Comunicados deve conter o Comunicado 14');
    assert.ok(
      jogosContent.includes("homeTeam: 'Fornelo', awayTeam: 'Gião', score: '13-1', isCompleted: true"),
      '6ª Jornada Sub-11 deve ter Fornelo 13-1 Gião conforme mapa oficial e classificações'
    );
    assert.ok(
      jogosContent.includes("homeTeam: 'Gião', awayTeam: 'Vilar do Pinheiro', score: '2-1', isCompleted: true"),
      '16/12 Sub-11 deve registar Gião 2-1 Vilar do Pinheiro'
    );
    assert.ok(
      jogosContent.includes("homeTeam: 'Arcos', awayTeam: 'Vilar do Pinheiro', score: '0-7', isCompleted: true"),
      '19/12 Sub-9 deve registar Arcos 0-7 Vilar do Pinheiro'
    );
    assert.ok(
      jogosContent.includes("{ time: '10:00', category: 'Sub-13', homeTeam: 'Árvore', awayTeam: 'Junqueira'"),
      '02/01 Sub-13 deve estar corrigido para Árvore x Junqueira'
    );
    const jsonContent = fs.readFileSync(path.resolve('public/assets/data/jif-futsal.json'), 'utf-8');
    assert.ok(jsonContent.includes('"nome": "Cid Ferreira"') && jsonContent.includes('"golos": 13'), 'Marcadores Sub-9 atualizados');
    assert.ok(jsonContent.includes('"nome": "Lourenço Duarte"') && jsonContent.includes('"golos": 12'), 'Marcadores Sub-11 atualizados');
    assert.ok(comContent.includes("numberFormatted: '13'"), 'Comunicados deve conter o Comunicado 13');
    assert.ok(tacaContent.includes("id: 'taca-s9-qf-1'"), 'Taça Sub-9 1/4 Final completo');
    assert.ok(tacaContent.includes('Bagunte e Árvore já apuradas diretamente para as 1/2 Finais'), 'Taça Sub-16 deve assinalar apurados');
    assert.ok(
      /id:\s*'taca-s13-of-1'[\s\S]*?golosCasa:\s*7[\s\S]*?golosFora:\s*6/.test(tacaContent),
      'Taça Sub-13 1/8 Final: Gião 7-6 Mosteiró'
    );
    assert.ok(
      /id:\s*'taca-s13-of-2'[\s\S]*?golosCasa:\s*1[\s\S]*?golosFora:\s*5/.test(tacaContent),
      'Taça Sub-13 1/8 Final: Arcos 1-5 Árvore'
    );
  });

  await t.test('JIF_MASTER_EVENTS inclui 12/12, 08h45 em 28/11 e detalhes dos Jogos em Atraso em 02/01/2027', () => {
    assert.ok(calContent.includes('08h45 (Sub-11 AJAVP vs Tougues em Canidelo)'), '28/11 deve estar às 08h45 em Canidelo');
    assert.ok(calContent.includes("date: '2026-12-12'"), 'Calendário deve incluir 6ª Jornada em 12/12/2026');
    assert.ok(calContent.includes('Jogos em Atraso 5ª Jorn. em Mindelo'), 'Calendário de 02/01/2027 deve detalhar Jogos em Atraso em Mindelo');
  });

  await t.test('Notícia da 5ª Jornada reflete a remarcação oficial para 02 de Janeiro em Mindelo', () => {
    const newsPath = path.resolve('components/home/NoticiasSection.tsx');
    const newsContent = fs.readFileSync(newsPath, 'utf-8');
    assert.ok(
      newsContent.includes('02 de janeiro de 2027 no Pavilhão de Mindelo'),
      'A notícia deve informar a nova data oficial em Mindelo'
    );
  });
});
