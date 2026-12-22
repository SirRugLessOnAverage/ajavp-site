export interface JifCircularHighlight {
  title: string;
  badge?: string;
  description: string;
}

export interface JifCircular {
  id: number;
  numberFormatted: string;
  date: string;
  formattedDate: string;
  badge?: string;
  badgeColor?: 'amber' | 'emerald' | 'rose' | 'slate';
  title: string;
  summaryQuote?: string;
  highlights: JifCircularHighlight[];
}

export const JIF_VICTORY_SPOTLIGHT = {
  title: '"Vilar do Pinheiro está de parabéns pelo facto de ter vencido esta prova."',
  circularNumber: 4,
  date: '04 de Outubro de 2026',
  description:
    'A AJAVP e toda a freguesia de Vilar do Pinheiro foram oficialmente consagradas como vencedoras da prova de abertura dos XL Jogos Inter-Freguesias no Espaço Agros, perante 327 participantes de todo o concelho. A cerimónia contou com o Presidente da Câmara Municipal, Prof. Dr. Vítor Costa, e com o Presidente da ADCCVC, Idalécio Pontes, na entrega dos troféus aos 13 escalões.',
  position: '1º Lugar',
  category: 'Vencedores Coletivos',
  location: 'Corta-Mato Espaço Agros'
};

export const JIF_CIRCULARS: JifCircular[] = [
  {
    id: 15,
    numberFormatted: '15',
    date: '2026-12-22',
    formattedDate: '22 de Dezembro de 2026',
    badge: 'Comunicado 15 • Natal, Veteranos & Badminton',
    badgeColor: 'amber',
    title: 'Comunicado 15: Fornelo Vence Torneio de Natal, Sub-9 (Arcos 0-7 AJAVP), Veteranos e Badminton (02/Jan)',
    summaryQuote:
      '"Com grande animação e desportivismo decorreu na manhã de sábado no Pavilhão de Desportos o Torneio de Natal em futsal para o escalão de sub 11. Fornelo venceu o torneio derrotando na final a equipa de Bagunte... Em simultâneo foi realizado em Macieira e Fajozes os jogos da 6ª jornada do escalão de sub 9."',
    highlights: [
      {
        title: 'Torneio de Natal Sub-11 (19/Dez) • Fornelo Vencedor',
        badge: 'Final: Fornelo 4-3 Bagunte 🏆',
        description:
          'Resultados no Pav. Municipal de Desportos: Fornelo 7-1 Árvore, Seleção ADCCVC 1-4 Bagunte, 3.º/4.º Lugar Árvore 4-2 Seleção ADCCVC e Final Fornelo 4-3 Bagunte. Prémios entregues pela Eng.ª Catarina Monteiro (Câmara Municipal).'
      },
      {
        title: 'Sub-9 (19/Dez) • AJAVP Vence em Arcos (0-7)',
        badge: 'V. Pinheiro 5J • 5V • 50-4 golos',
        description:
          'Resultados: Touguinha/Touguinhó 5-3 Fornelo, Arcos 0-7 V. Pinheiro, Gião 4-2 Modivas, Junqueira 3-2 Canidelo e Bagunte 1-2 Tougues. Top 3 Sub-9: 1.º Tougues (6J/18 pts), 2.º Bagunte (7J/18 pts), 3.º V. Pinheiro (5J/15 pts).'
      },
      {
        title: 'Badminton (02/Jan, 102 Atletas) & Futsal em Atraso',
        badge: '02/Jan • Macieira & Mindelo',
        description:
          '1.º Encontro de Badminton (Pav. Macieira): 09h30 Sub-15 fem. e Sub-16 masc.; 14h00 Livre masc. e Livre fem. Em simultâneo no Pav. de Mindelo (Futsal em atraso): 09h00 Junqueira x V. Pinheiro (Sub-9), 10h00 Árvore x Junqueira (Sub-13) e 11h00 Árvore x Modivas (Sub-9).'
      },
      {
        title: 'Torneio de Veteranos (09/Jan), Inscrições & Reuniões',
        badge: 'Inscrições até 29/Dez • Seguro 04/Jan',
        description:
          'Futsal Veteranos (idades 1987, 1986, 1985...): 1.ª Jornada Série A no Pav. de Macieira (19h00 Árvore x Macieira, 20h00 Tougues x Malta). Novas inscrições terminam a 29/Dez (seguro a 04/Jan). Próximas reuniões na Sede: 04 e 18 de Janeiro de 2027.'
      }
    ]
  },
  {
    id: 14,
    numberFormatted: '14',
    date: '2026-12-13',
    formattedDate: '13 de Dezembro de 2026',
    badge: 'Comunicado 14 • Natal, Veteranos & Resultados',
    badgeColor: 'emerald',
    title: 'Comunicado 14: Resultados da Jornada, Seleção Torneio de Natal Sub-11, Veteranos (09/Jan) e Reuniões',
    summaryQuote:
      '"No próximo sábado será realizado no Pavilhão de Desportos o Torneio de Natal, este ano em moldes diferentes dos anos anteriores. Este torneio destina-se ao escalão de sub 11... Os atletas da seleção devem comparecer no pavilhão pelas 9 horas."',
    highlights: [
      {
        title: 'Resultados Oficiais (Sub-7 & Futsal)',
        badge: 'Sub-9 8-1 • Sub-7 5-2',
        description:
          'Destaques AJAVP: Sub-9 V. Pinheiro 8-1 Árvore e Sub-7 V. Pinheiro 5-2 Canidelo (Sub-11 3-7 Bagunte; Sub-13 0-6 Tougues). Outros placares Sub-11: Fornelo 3-6 Gião, Fajozes 2-3 Árvore, Touguinha 0-5 Junqueira. Sub-16: Gião 4-0 Arcos e Árvore 0-4 Junqueira.'
      },
      {
        title: 'Torneio de Natal Sub-11 (19/Dez) • Seleção & Horários',
        badge: 'Pav. Desportos • Concentração 09h00',
        description:
          'Calendário: 08h45 Fornelo x Árvore, 09h45 Seleção x Bagunte, 10h45 3.º/4.º Lugar e 11h45 Final. A AJAVP não participa como equipa (fora do Top 3), integrando apenas 2 atletas na Seleção Sub-11 orientada por Filipe Campos (Fajozes).'
      },
      {
        title: 'Torneio de Veteranos Futsal • Início Previsto a 09/Jan',
        badge: 'Inscrições até fim de Dezembro',
        description:
          'Início previsto para 09 de Janeiro de 2027 (a aguardar disponibilidade definitiva de pavilhão). 1.ª Jornada: 18h00 Árvore x Macieira e 19h00 Tougues x Malta.'
      },
      {
        title: 'Alteração Sub-11 (16/Dez) & Reuniões (21/Dez e 04/Jan)',
        badge: '16/Dez 19h10 (Canidelo)',
        description:
          'Confirmado Gião x V. Pinheiro (Sub-11) a 16/Dez às 19h10 em Canidelo. Reunião na Sede a 21/Dez (avaliação 6.ª/7.ª Jorn. Sub-9, Natal, inscrições Badminton e Veteranos) e nova reunião marcada para 04 de Janeiro de 2027.'
      }
    ]
  },
  {
    id: 13,
    numberFormatted: '13',
    date: '2026-12-08',
    formattedDate: '08 de Dezembro de 2026',
    badge: 'Comunicado 13 • Duatlo, Natal & Sub-11',
    badgeColor: 'amber',
    title: 'Comunicado 13: Balanço do 1.º Duatlo, Antecipação Sub-11 (16/Dez), Torneio de Natal e Veteranos',
    summaryQuote:
      '"Na sequência da reunião extraordinária... o jogo em atraso da 5.ª jornada de Sub-11 entre Gião e Vilar do Pinheiro foi antecipado para quarta-feira, dia 16 de Dezembro, às 19h10, no Pavilhão de Canidelo. Nota: emitido originalmente com o n.º 12 por lapso editorial da ADCCVC."',
    highlights: [
      {
        title: 'Antecipação Sub-11 • Gião x Vilar do Pinheiro',
        badge: '16 de Dezembro • 19h10 (Canidelo)',
        description:
          'O jogo em atraso da 5.ª Jornada em Sub-11 entre Gião e Vilar do Pinheiro foi antecipado de 02 de Janeiro para quarta-feira, 16 de Dezembro de 2026, às 19h10, no Pavilhão de Canidelo.'
      },
      {
        title: 'Balanço do 1.º Duatlo (Cividade de Bagunte)',
        badge: 'Bagunte 1.º • Ajustes na 2.ª Prova',
        description:
          'Bagunte venceu a 1.ª prova individual de Duatlo. Para a 2.ª prova (20/Fev), a distância de ciclismo nos escalões Sub-16 Masculinos e Livres Femininos será reduzida a metade e o início passa para as 09h00.'
      },
      {
        title: 'Torneio de Natal Sub-11 (19/Dez) & Torneio de Veteranos',
        badge: 'Pav. Desportos • 08h45–12h30',
        description:
          'Sorteio do Torneio de Natal Sub-11 (Pav. Municipal de Desportos, 19/Dez): 08h45 Fornelo x Árvore, 09h45 Seleção Sub-11 x Bagunte, 10h45 3.º/4.º Lugar e 11h45 Final. Definidas ainda as Séries A e B do Torneio de Veteranos (10 associações).'
      },
      {
        title: 'Disciplina & Próxima Reunião ADCCVC',
        badge: 'Multa 25€ (Tougues) • Reunião 21/Dez',
        description:
          'Aplicada multa regulamentar de 25€ à associação de Tougues por infração ao Art. XIV.4 em Sub-11. Próxima reunião geral marcada para 21 de Dezembro de 2026.'
      }
    ]
  },
  {
    id: 12,
    numberFormatted: '12',
    date: '2026-11-29',
    formattedDate: '29 de Novembro de 2026',
    badge: 'Comunicado 12 • Taça & Duatlo',
    badgeColor: 'emerald',
    title: 'Comunicado 12: Resultados da 1.ª Eliminatória da Taça (AJAVP Sub-11 3-2 Tougues), Duatlo a 05/Dez e Disciplina',
    summaryQuote:
      '"No sábado passado foi realizada a 1ª eliminatória da Taça de futsal, uma jornada de sub 16, assim como um jogo em atraso de sub 11... No próximo sábado será realizada a 1ª prova de duatlo. Concentração: Entrada da cividade de Bagunte. Início às 9.30 horas. Inscrições: Até às 9 horas."',
    highlights: [
      {
        title: '1.ª Eliminatória da Taça & Jogo em Atraso (28/Nov)',
        badge: 'AJAVP Sub-11 3-2 Tougues 🏆',
        description:
          'Sub-11: Vilar do Pinheiro 3-2 Tougues (apuramento AJAVP) e Árvore 1-5 Fornelo (jogo em atraso 5ª Jorn.). Sub-9: Modivas 2-6 Árvore, Tougues 9-1 Junqueira, Fornelo 0-5 Gião. Sub-13: Gião 7-6 Mosteiró, Arcos 1-5 Árvore. 6ª Jorn. Sub-16: Arcos 7-2 Árvore, Bagunte 1-1 Gião.'
      },
      {
        title: 'Duatlo na Cividade de Bagunte • 05 de Dezembro',
        badge: 'Inscrições até 09h00 • Início 09h30',
        description:
          'Concentração à entrada da Cividade de Bagunte (UF Bagunte, Ferreiró, Outeiro Maior e Parada). Inscrições até às 09h00, início às 09h30. Atenção especial ao estacionamento para evitar constrangimentos.'
      },
      {
        title: 'Disciplina & Cartão Branco (Fair-Play)',
        badge: 'Cartão Branco 🤍',
        description:
          'Mostrado Cartão Branco ao treinador do Bagunte, Hélder Santos, pela atitude e comportamento exemplar. No processo Sub-16 (4ª Jorn., Arcos x Junqueira), sem elementos para penalização; fica nota ao monitor da Junqueira para sensibilizar o adepto em causa.'
      },
      {
        title: 'Futebol, Torneio de Natal (19/Dez) & Reunião (07/Dez)',
        badge: 'Sede ADCCVC • 07/Dez',
        description:
          'Próxima reunião a 07/Dezembro (avaliação Taça/Duatlo, marcação 6ª Jorn. e Torneio de Natal, confirmação e sorteio de Futebol). Torneio de Natal (19/Dez): Top 3 após a 6ª jornada + Seleção (2 atletas de cada equipa do 4.º ao 9.º class., orientada pelo treinador do 4.º lugar).'
      }
    ]
  },
  {
    id: 11,
    numberFormatted: '11',
    date: '2026-11-24',
    formattedDate: '24 de Novembro de 2026',
    badge: 'Comunicado 11 • Duatlo & Natal',
    badgeColor: 'amber',
    title: 'Comunicado 11: Jogos em Atraso, Duatlo na Cividade de Bagunte (05/12), Torneio de Natal Sub-11 e Futebol',
    summaryQuote:
      '"Foi uma manhã bastante complicada, marcada pela muita chuva e pelos pisos escorregadios, o que acabou por resultar no adiamento de cinco jogos... Os restantes serão realizados no dia 2 de janeiro em simultâneo com o badminton. Inscreveram-se 135 atletas para a prova de duatlo a realizar no dia 5/dez. junto à Cividade de Bagunte."',
    highlights: [
      {
        title: 'Adiamentos da 5.ª Jornada & Remarcação Oficial',
        badge: '28/Nov & 02/Jan',
        description:
          'Cinco jogos adiados por chuva e piso escorregadio em Canidelo e Modivas. Árvore x Fornelo (Sub-11) realiza-se já a 28/Nov (11h45 em Canidelo); os restantes disputam-se a 02/Jan/2027 no Pavilhão de Mindelo em simultâneo com o Badminton (Sub-11 Gião x AJAVP às 08h45, Sub-9 Junqueira x AJAVP às 09h45, Sub-13 Árvore x Fornelo às 10h45).'
      },
      {
        title: 'Prova de Duatlo Individual • 05 de Dezembro (09h30)',
        badge: '135 Atletas • Cividade de Bagunte',
        description:
          'Concentração no parque de estacionamento da Cividade de Bagunte (UF Bagunte, Ferreiró, Outeiro Maior e Parada). Início pelas 09h30 com provas seguidas a começar nos Livres. Uso obrigatório de capacete homologado no segmento BTT e proibição de acompanhamento.'
      },
      {
        title: 'Torneio de Natal (19/Dez) • Novo Formato Sub-11',
        badge: 'Sub-11 & 7ª Jorn. Sub-9',
        description:
          'O Torneio de Natal será disputado exclusivamente no escalão Sub-11 por 4 equipas: as 3 primeiras classificadas do campeonato (definidas após a 6.ª jornada de 12/Dez) e 1 Seleção composta por 2 atletas de cada uma das restantes equipas (orientada pelo treinador do 4.º classificado). No mesmo dia realiza-se a 7.ª jornada de Sub-9 em Mindelo e Fajozes.'
      },
      {
        title: 'Futebol, Disciplina & Próximas Reuniões',
        badge: '07 Dez & 09 Jan',
        description:
          'Reunião a 07/Dez para confirmação das 10 equipas de Futebol em duas séries alternadas (Fajozes, Mindelo e Macieira). Averiguação disciplinar Sub-16 (Arcos x Junqueira). Prova de Atletismo de 09/Jan/2027 confirmada na Freguesia de Arcos.'
      }
    ]
  },
  {
    id: 9,
    numberFormatted: '09',
    date: '2026-11-08',
    formattedDate: '08 de Novembro de 2026',
    badge: 'Ténis Mesa & 9 Pódios',
    badgeColor: 'amber',
    title: 'Vitória Histórica da AJAVP no 1º Encontro de Ténis de Mesa, 54 Pontos e 9 Medalhas Concelhias',
    summaryQuote:
      '"Disputou-se no passado sábado na Casa da Juventude de Guilhabreu o 1º Encontro de Ténis de Mesa dos XL Jogos Inter-Freguesias... Vilar do Pinheiro sagrou-se vencedora coletiva do encontro com 14 pontos, somando a pontuação máxima de 54 pontos na classificação geral concelhia."',
    highlights: [
      {
        title: '1º Lugar Coletivo Geral (14 Pontos)',
        badge: 'Campeões do Encontro 🏆',
        description:
          'Com 24 atletas em prova nos 6 escalões, a AJAVP venceu com autoridade o 1º Encontro com 14 pontos (Sub-11: 1º, Sub-13: 5º, Sub-15F: 3º, Sub-16: 1º, Livre M: 2º, Livre F: 2º), superando Gião (25 pts) e Árvore (26 pts).'
      },
      {
        title: '9 Pódios Concelhios (3🥇 • 3🥈 • 3🥉)',
        badge: 'Quadro de Honra',
        description:
          'Sub-11 Masc: Pódio 100% AJAVP (🥇 Johnny Ye, 🥈 Dong Xuan, 🥉 Francisco Fernandes). Sub-16 Masc: Final 100% AJAVP (🥇 Afonso Fernandes, 🥈 Rodrigo Pereira). Livre Masc: 🥇 Pedro Cruz (Campeão Individual). Sub-13 Masc: 🥈 Rafael Dawson e 🥉 Pedro Moreira. Livre Fem: 🥉 Diana Barata.'
      },
      {
        title: 'Classificação Geral & Medalheiro dos XL JIF',
        badge: '54 Pontos & 15 Medalhas',
        description:
          'Vilar do Pinheiro conquista a pontuação máxima de 54 pontos da modalidade e consolida a liderança destacada no medalheiro concelhio dos XL JIF com 15 medalhas conquistadas (6 Ouros, 5 Pratas, 4 Bronzes).'
      }
    ]
  },
  {
    id: 8,
    numberFormatted: '08',
    date: '2026-11-01',
    formattedDate: '01 de Novembro de 2026',
    badge: '3ª Jorn. Futsal & Ténis Mesa',
    badgeColor: 'emerald',
    title: 'Resultados da 3ª Jornada de Futsal, Liderança Sub-9, Goleada Sub-11 (1-7), Disciplina e Ténis de Mesa',
    summaryQuote:
      '"Foi disputada a 3ª Jornada de futsal... No próximo sábado será realizado na Casa da Juventude de Guilhabreu o 1º Encontro de Ténis de Mesa... Por comportamento incorreto (palavras dirigidas ao árbitro) - 15 dias de suspensão ao treinador Jerôme Almeida (Junqueira)."',
    highlights: [
      {
        title: '3ª Jornada de Futsal (Resultados AJAVP)',
        badge: 'Vitórias Sub-9 & Sub-11',
        description:
          'Sub-9: Vilar do Pinheiro 5 - 1 Canidelo (3 jogos, 3 vitórias, 35 golos marcados e liderança isolada com 9 pts). Sub-11: Junqueira 1 - 7 Vilar do Pinheiro (goleada fora e subida ao 2º lugar concelhio). Sub-13: Árvore 12 - 0 Vilar do Pinheiro.'
      },
      {
        title: 'Marcadores: Domínio de Vilar do Pinheiro',
        badge: 'Top Artilheiros ⚽',
        description:
          'Sub-9: Cid Ferreira isolado no topo com 12 golos (1º), seguido de Miguel Magalhães com 8 golos (2º) e Kevin Ferreira com 6 golos (7º). Sub-11: Lourenço Duarte com 9 golos (2º) e Leandro Costa com 5 golos (5º).'
      },
      {
        title: 'Decisões Disciplinares & Regresso',
        badge: 'Disciplina',
        description:
          'Suspensão de 15 dias (01 a 15 de novembro) ao treinador Jerôme Almeida (Junqueira, Sub-16) por palavras dirigidas ao árbitro e registo de danos na porta do balneário por atletas da Junqueira. O treinador Ricardo Leça (AJAVP) cumpriu o castigo em 01/Nov, regressando ao comando técnico.'
      },
      {
        title: '1º Encontro de Ténis de Mesa & Calendário',
        badge: '07 Nov',
        description:
          'Casa da Juventude de Guilhabreu a 07/Nov: 09h30 (Sub-11, 13 masc. e Sub-15 fem.) e 14h30 (Sub-16 e Livre). Reunião da ADCCVC a 09/Nov (21h30). 4ª Jornada de Futsal a 14/Nov nos Pavilhões de Mindelo, Canidelo, Fajozes e Modivas. Duatlo a 05/Dez.'
      }
    ]
  },

  {
    id: 7,
    numberFormatted: '07',
    date: '2026-10-27',
    formattedDate: '27 de Outubro de 2026',
    badge: 'Goleada Sub-9 (1-19) & Desistência Vairão',
    badgeColor: 'emerald',
    title: 'Resultados da 2ª Jornada de Futsal, Desistência de Vairão (Sub-16) e Sanções Disciplinares',
    summaryQuote:
      '"Foi disputada a 2ª Jornada de futsal... A equipa do Vairão, no escalão de Sub-16, desistiu da sua participação nas modalidades de futsal, futebol e futebol de praia. A desistência de uma equipa depois de iniciada a competição provoca necessariamente constrangimentos na organização... entendemos que devem ser aplicadas penalizações."',
    highlights: [
      {
        title: 'Resultados da 2ª Jornada de Futsal',
        badge: 'Goleada 1-19 💥',
        description:
          'Sub-9: Modivas 1 - 19 Vilar do Pinheiro (exibição de gala dos campeões). Sub-11: V. Pinheiro 9 - 1 Touguinha/Touguinhó. Sub-7: Gião 3 - 1 V. Pinheiro (1ª Jorn.) e V. Pinheiro 3 - 1 Aveleda (2ª Jorn. - 1ª vitória concelhia dos Sub-7). Sub-13: V. Pinheiro 3 - 10 Arcos.'
      },
      {
        title: 'Desistência Oficial de Vairão',
        badge: 'Sub-16',
        description:
          'A equipa do Vairão desistiu oficialmente de participar no escalão de Sub-16 nas modalidades de Futsal, Futebol e Futebol de Praia. A organização deliberou aplicar penalizações regulamentares para salvaguardar o normal funcionamento dos jogos e o compromisso das restantes equipas.'
      },
      {
        title: 'Sanção Disciplinar à Junqueira',
        badge: 'Multa 50€',
        description:
          'Aplicação de uma multa no valor de 50 euros à UDCR Junqueira na sequência de insultos e ameaças registados por parte do público afeto ao clube contra membros da organização (Artigo XIII, ponto 4 das Regras Gerais dos JIF).'
      },
      {
        title: 'Candidaturas, Ténis de Mesa & Agenda',
        badge: '07 Nov',
        description:
          'Malta e Arcos apresentaram candidatura para receber a Milha Urbana; Bagunte para o Duatlo. 1º Encontro de Ténis de Mesa a 07/Nov em Guilhabreu (Aveleda, Fornelo e Vairão devem regularizar atletas). Inscrições abertas até 31/Out. Próxima reunião da ADCCVC a 09/Nov (21h30).'
      }
    ]
  },
  {
    id: 6,
    numberFormatted: '06',
    date: '2026-10-19',
    formattedDate: '19 de Outubro de 2026',
    badge: 'Sub-11 no Pódio 🥉',
    badgeColor: 'amber',
    title: 'Balanço do 1º Torneio de Futebol em Retorta, Pódio Sub-11 da AJAVP, 2ª Jornada de Futsal e Decisões Disciplinares',
    summaryQuote:
      '"Com muito entusiasmo, mais de meio milhar de atletas e treinadores participaram no passado sábado no 1º torneio de futebol, realizado em Retorta. O muito nevoeiro existente no início do torneio não impediu a realização do mesmo. Tougues nos sub 7 e sub 9 e Bagunte nos sub 11, sub 13 e sub 16 foram os vencedores dos respetivos escalões. Coletivamente BAGUNTE venceu."',
    highlights: [
      {
        title: '1º Torneio Futebol (Retorta)',
        badge: '6º Lugar Geral',
        description: 'Coletivo: 1º Bagunte (8 pts) • 6º Vilar do Pinheiro (35 pts). Destaque de ouro para os Sub-11 da AJAVP que conquistaram o 3º Lugar Concelhio (Medalha de Bronze 🥉).'
      },
      {
        title: '2ª Jornada de Futsal (24 Out)',
        description: 'Sub-7 (Pav. Caxinas C2): 09h30 vs Gião & 11h45 vs Aveleda. Sub-9 (Pav. Modivas): 10h00 vs Modivas. Sub-11 (Pav. Canidelo): 10h45 vs Touguinha/Touguinhó. Sub-13 (Pav. Modivas): 09h00 vs Arcos.'
      },
      {
        title: 'Agenda & Candidaturas',
        description: 'Reunião: 26/Out (21h30) na Sede da ADCCVC (balanço de futebol e inscrições para o 1º Encontro de Ténis de Mesa a 07/Nov em Guilhabreu). Candidaturas abertas para Duatlo (até 26/Out) e Milha Urbana (até 23/Nov).'
      },
      {
        title: 'Decisões Disciplinares',
        description: 'Suspensão preventiva de 15 dias do treinador Ricardo Leça (AJAVP) e 2 jogos para Leandro Gomes (Arcos). Situação de indisciplina do público sob análise da comissão.'
      }
    ]
  },
  {
    id: 5,
    numberFormatted: '05',
    date: '2026-10-13',
    formattedDate: '13 de Outubro de 2026',
    badge: 'Futsal & Futebol',
    badgeColor: 'emerald',
    title: 'Arranque do Futsal, Resultados Oficiais, 1º Torneio de Futebol e Regras de Segurança',
    highlights: [
      {
        title: 'Resultados da 1ª Jornada de Futsal',
        description: 'Sub-9: Vilar do Pinheiro 11 - 1 Fornelo. Sub-11: Fajozes 4 - 2 Vilar do Pinheiro. Sub-13: Junqueira 5 - 0 Vilar do Pinheiro.'
      },
      {
        title: '1º Torneio de Futebol (17 Out)',
        description: 'Realizado no Parque de Jogos Municipal de Retorta. 4 campos sintéticos habituais + 2 campos centrais para Sub-7. Tempos regulamentares: 20 min (Sub-9 a 16) e 15 min (Sub-7).'
      },
      {
        title: 'Segurança Estrita de Recinto',
        description: 'Não é permitida a permanência de familiares ou atletas sem jogo no interior do relvado ou sentados no muro com pernas para dentro. Proibido comer dentro dos balneários.'
      },
      {
        title: 'Damas, Sueca & Próxima Reunião',
        description: 'Abertura dos torneios populares de Damas e Sueca. Próxima reunião agendada para 26 de outubro às 21h30 na sede da ADCCVC.'
      }
    ]
  },
  {
    id: 4,
    numberFormatted: '04',
    date: '2026-10-04',
    formattedDate: '04 de Outubro de 2026',
    badge: 'Vitória AJAVP 🏆',
    badgeColor: 'amber',
    title: 'Balanço do Corta-Mato no Espaço Agros (327 Atletas) e Preparação do Futsal',
    highlights: [
      {
        title: 'Vitória de Vilar do Pinheiro',
        description: 'Felicitações oficiais da ADCCVC a Vilar do Pinheiro pela conquista do 1º Lugar Coletivo Concelhio na abertura dos Jogos com 34 pontos e 5 presenças no pódio.'
      },
      {
        title: 'Presenças Institucionais',
        description: 'Entrega de troféus pelo Presidente da CM Vila do Conde, Prof. Dr. Vítor Costa, Eng.ª Catarina Monteiro, Sr. Amândio Couteiro e Idalécio Pontes (Pres. ADCCVC).'
      },
      {
        title: 'Futsal & Ténis de Mesa',
        description: 'Sorteio de Sub-7 agendado para 12 de outubro com 11 equipas. 1º Encontro Concelhio de Ténis de Mesa marcado para 7 de novembro na Casa da Juventude de Guilhabreu.'
      }
    ]
  },
  {
    id: 3,
    numberFormatted: '03',
    date: '2026-09-29',
    formattedDate: '29 de Setembro de 2026',
    badge: 'Corta-Mato',
    badgeColor: 'slate',
    title: 'Convocatória para o Corta-Mato, Prazos de Seguro e 11 Equipas em Sub-7',
    highlights: [
      {
        title: 'Normas do Corta-Mato',
        description: 'Início às 10h00 no Espaço Agros; fichas entregues até às 09h30. Familiares obrigatoriamente na bancada. Distribuição de sacos ecológicos e garrafas.'
      },
      {
        title: 'Janela Alargada de Inscrições',
        description: 'Prorrogação até 8 de outubro para permitir a regularização documental de atletas antes da emissão definitiva da apólice de seguros.'
      },
      {
        title: 'Sub-7 e Jogos de Mesa',
        description: 'Confirmadas 11 freguesias com inscrição no novo escalão Sub-7. Inscrições abertas para Sueca e Damas até 16 de outubro.'
      }
    ]
  },
  {
    id: 2,
    numberFormatted: '02',
    date: '2026-09-23',
    formattedDate: '23 de Setembro de 2026',
    badge: 'Regulamentos',
    badgeColor: 'slate',
    title: 'Matriz de Futsal, Regra Obrigatória do Corta-Mato, Dorsais e Sustentabilidade',
    highlights: [
      {
        title: 'Obrigatoriedade Corta-Mato',
        description: 'Todas as equipas inscritas no futsal têm de ter obrigatoriamente pelo menos um atleta a pontuar no Corta-Mato inaugural sob pena de penalização regulamentar.'
      },
      {
        title: 'Dorsais Unificados',
        description: 'Os mesmos dorsais numerados são utilizados ao longo de todas as provas de Atletismo e Duatlo da época 2026/27 para evitar desperdício de papel e plástico.'
      },
      {
        title: 'Matriz AJAVP Confirmada',
        description: 'Homologação oficial das equipas da AJAVP nos 4 escalões de formação concelhia: Sub-7, Sub-9, Sub-11 e Sub-13.'
      }
    ]
  },
  {
    id: 1,
    numberFormatted: '01',
    date: '2026-09-09',
    formattedDate: '09 de Setembro de 2026',
    badge: 'Abertura',
    badgeColor: 'slate',
    title: 'Abertura da 40.ª Edição dos Jogos Inter-Freguesias, Modalidades e Arbitragem',
    highlights: [
      {
        title: '18 Freguesias Presentes',
        description: 'Reunião magna de abertura na sede da ADCCVC com a presença dos delegados da AJAVP e de mais 17 associações desportivas concelhias.'
      },
      {
        title: 'Quadro Geral de Modalidades',
        description: 'Apresentação das competições oficiais: Corta-Mato, Futsal (5 escalões), Futebol (3 torneios), Ténis de Mesa, Duatlo, Badminton, Futebol de Praia, Jogos Tradicionais e Festa de Encerramento.'
      }
    ]
  }
];
