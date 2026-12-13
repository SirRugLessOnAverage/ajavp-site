import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";
import type { SiteNoticia } from "@/lib/types/database";

interface NoticiasSectionProps {
  noticias: SiteNoticia[];
}

export const FALLBACK_NOTICIAS: SiteNoticia[] = [
  {
    id: "fallback-n-jornada6-comunicado13-sub11",
    slug: "jornada-6-futsal-comunicado-13-antecipacao-sub11",
    titulo: "Vitórias dos Sub-9 (8-1) e Sub-7 (5-2) na 6.ª Jornada e Antecipação dos Sub-11 para 16/Dez",
    resumo:
      "A formação da AJAVP somou triunfos expressivos em Sub-9 (8-1 vs Árvore) e Sub-7 (5-2 vs Canidelo) na 6.ª jornada dos XL JIF. Segundo o Comunicado 13, o jogo em atraso dos Sub-11 frente a Gião foi antecipado para quarta-feira, 16 de dezembro, às 19h10 em Canidelo.",
    conteudo_html: `
      <p>O fim de semana da <strong>6.ª Jornada de Futsal e Sub-7</strong> dos <strong>XL Jogos Inter-Freguesias</strong> (12 de dezembro de 2026) voltou a demonstrar o crescimento e a união da formação da AJAVP dentro das quatro linhas.</p>
      <h3>⚽ Resultados da AJAVP na 6.ª Jornada (12/Dez)</h3>
      <ul>
        <li><strong>Sub-9:</strong> AJAVP (Vilar do Pinheiro) 8-1 Árvore <em>(Pav. Modivas)</em></li>
        <li><strong>Sub-7:</strong> AJAVP (Vilar do Pinheiro) 5-2 Canidelo <em>(Pav. Caxinas)</em></li>
        <li><strong>Sub-11:</strong> AJAVP (Vilar do Pinheiro) 3-7 Bagunte <em>(Pav. Mindelo)</em></li>
        <li><strong>Sub-13:</strong> AJAVP (Vilar do Pinheiro) 0-6 Tougues <em>(Pav. Mindelo)</em></li>
      </ul>
      <h3>📅 Comunicado 13: Sub-11 Antecipados para Quarta-feira (16/Dez)</h3>
      <p>De acordo com o <strong>Comunicado 13 da ADCCVC</strong> (publicado a 08/Dez), o encontro em atraso da 5.ª Jornada de <strong>Sub-11 entre Gião e Vilar do Pinheiro</strong> foi antecipado de 2 de janeiro para <strong>quarta-feira, 16 de dezembro de 2026, às 19h10, no Pavilhão de Canidelo</strong>.</p>
      <p>O comunicado oficial confirmou ainda os horários do <strong>Torneio de Natal Sub-11</strong> (19 de dezembro no Pavilhão Municipal de Desportos) e a nova data da <strong>8.ª Jornada</strong> para <strong>23 de janeiro de 2027</strong>. Consulta todos os quadros e classificações atualizados na secção <a href="/jif/futsal">JIF • Futsal</a>.</p>
    `.trim(),
    capa_url: "/assets/images/noticias/jornada6-sub7-sub9-2026.webp",
    categoria: "Futsal • Formação JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-12-12T22:30:00Z",
    created_at: "2026-12-12T22:30:00Z",
    updated_at: "2026-12-12T22:30:00Z",
  },
  {
    id: "fallback-n-duatlo-bagunte-1a-prova",
    slug: "ajavp-duatlo-bagunte-2026-xl-jif",
    titulo: "AJAVP arranca XL JIF com 4.º Lugar Geral e pódios no Duatlo de Bagunte",
    resumo:
      "Os 15 atletas da AJAVP brilharam na 1.ª prova dos XL Jogos Inter-Freguesias em Bagunte, conquistando o 1.º lugar coletivo em Livre Femininos, 2.º em Sub-11 Masculinos e o 4.º lugar na geral entre 16 freguesias (+26 pontos na Geral JIF, consolidando o 4.º lugar concelhio com 222 pontos).",
    conteudo_html: `
      <p>No arranque da prova de Duatlo dos <strong>XL Jogos Inter-Freguesias</strong>, na Cividade de Bagunte (5 de dezembro de 2026), a comitiva da AJAVP – Associação Jovens e Adultos de Vilar do Pinheiro protagonizou uma manhã de enorme garra, superação e espírito de equipa.</p>
      <p>Com a entrega exemplar dos nossos <strong>15 atletas</strong> em prova entre <strong>16 freguesias participantes</strong>, conquistámos um brilhante <strong>4.º Lugar Geral coletivo (36 pontos de prova)</strong>, somando <strong>+26 pontos</strong> na Classificação Geral Virtual dos XL JIF e consolidando o <strong>4.º lugar concelhio com 222 pontos</strong> (a apenas 6 pontos do pódio).</p>
      <h3>🥇 Classificações Oficiais por Escalão</h3>
      <ul>
        <li><strong>Livre Femininos — 1.º Lugar Coletivo 🥇 (18 pts):</strong> Carina Pereira (1.º Lugar Individual 🥇), Diana Barata (3.º Lugar / Pódio Veteranos Femininos 🥉), Inês Almeida (7.º), Filipa Lima (10.º) e Beatriz Ribeiro (13.º).</li>
        <li><strong>Sub-11 Masculinos — 2.º Lugar Coletivo 🥈 (20 pts):</strong> Rafael Vieira (5.º), Diogo Moura (6.º) e Rodrigo Vieira (9.º).</li>
        <li><strong>Sub-13 Masculinos — 4.º Lugar Coletivo (47 pts):</strong> Leandro Fernandes (12.º), Henrique Ribeiro (17.º) e Gonçalo Bertão (18.º).</li>
        <li><strong>Livre Masculinos — 4.º Lugar Coletivo (49 pts):</strong> Rui Neves (12.º), Rui Vieira (16.º), Maurício Xavier (21.º) e Francisco Azevedo (23.º).</li>
      </ul>
      <p>Deixamos um agradecimento especial a todos os atletas pela entrega dentro de prova, aos treinadores, pais e apoiantes que estiveram em Bagunte a puxar pelas nossas cores. Continuamos juntos na luta pelo pódio!</p>
      <p><em>Fotografia: Guilherme Macedo (@guilhermelostcam)</em></p>
    `.trim(),
    capa_url: "/assets/images/galeria/duatlo_bagunte_2026.jpg",
    categoria: "Competição & JIF",
    autor_nome: "Direção AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-12-07T11:30:00Z",
    created_at: "2026-12-07T11:30:00Z",
    updated_at: "2026-12-07T11:30:00Z",
  },
  {
    id: "fallback-n-taca-sub11-comunicado12",
    slug: "sub11-vencem-taca-e-comunicado-12-duatlo-bagunte",
    titulo: "Sub-11 Vencem Tougues (3-2) na Taça e Comunicado 12 Confirma Duatlo a 05/Dez",
    resumo:
      "A AJAVP garantiu o apuramento nos Sub-11 frente a Tougues (3-2) na 1.ª Eliminatória da Taça Concelhia. O Comunicado 12 confirma ainda o Duatlo em Bagunte no próximo sábado (inscrições até às 09h00, início às 09h30).",
    conteudo_html: `
      <p>A equipa de <strong>Sub-11 da AJAVP</strong> venceu este sábado o Tougues por <strong>3-2</strong>, garantindo a passagem à fase seguinte da <strong>Taça Concelhia de Futsal dos XL JIF</strong>.</p>
      <h3>🏆 Resumo da 1.ª Eliminatória da Taça & 6.ª Jornada Sub-16 (28/Nov)</h3>
      <ul>
        <li><strong>Sub-11 (Taça):</strong> AJAVP (Vilar do Pinheiro) 3-2 Tougues</li>
        <li><strong>Sub-11 (Jogo em atraso 5.ª Jorn.):</strong> Árvore 1-5 Fornelo</li>
        <li><strong>Sub-9 (Taça):</strong> Modivas 2-6 Árvore • Tougues 9-1 Junqueira • Fornelo 0-5 Gião</li>
        <li><strong>Sub-13 (Taça):</strong> Gião 7-6 Mosteiró • Arcos 1-5 Árvore</li>
        <li><strong>Sub-16 (6.ª Jorn.):</strong> Arcos 7-2 Árvore • Bagunte 1-1 Gião</li>
      </ul>
      <h3>🚴‍♂️ Comunicado 12: Duatlo no Próximo Sábado (05/Dez)</h3>
      <p>A 1.ª prova de <strong>Duatlo</strong> realiza-se este sábado na entrada da <strong>Cividade de Bagunte</strong>. As inscrições decorrem até às <strong>09h00</strong> e o início está marcado para as <strong>09h30</strong>. A organização apela a especial atenção ao estacionamento.</p>
      <p>Nota ainda para a reunião de <strong>07 de dezembro</strong> (confirmação e sorteio de Futebol) e para o <strong>Cartão Branco</strong> exibido ao treinador do Bagunte, Hélder Santos, pelo comportamento exemplar.</p>
    `.trim(),
    capa_url: "/assets/images/galeria/sub11_taca_palestra_2026.webp",
    categoria: "Futsal & Duatlo • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: false,
    publicado: true,
    publicado_em: "2026-11-30T12:15:00Z",
    created_at: "2026-11-30T12:15:00Z",
    updated_at: "2026-11-30T12:15:00Z",
  },
  {
    id: "fallback-n-mudanca-canidelo-28nov",
    slug: "mudanca-pavilhao-canidelo-jogos-28-novembro-jif",
    titulo: "Alteração de Recinto: Jogos de Sábado (28/Nov) Passam de Fajozes para o Pavilhão de Canidelo",
    resumo:
      "Os jogos de Futsal dos XL JIF previstos para este sábado, 28 de novembro, no Pavilhão de Fajozes — incluindo a Taça Concelhia Sub-11 (AJAVP vs Tougues às 08h45) — foram transferidos para o Pavilhão de Canidelo.",
    conteudo_html: `
      <p>Informamos todos os atletas, encarregados de educação e adeptos que os encontros dos <strong>XL Jogos Inter-Freguesias</strong> inicialmente previstos para o Pavilhão de Fajozes neste sábado, <strong>28 de novembro de 2026</strong>, passaram oficialmente para o <strong>Pavilhão de Canidelo</strong>.</p>
      <h3>Jogos no Pavilhão de Canidelo (28/Nov)</h3>
      <ul>
        <li><strong>08h45 • Sub-11 (Taça Concelhia - 1.ª Eliminatória):</strong> AJAVP (Vilar do Pinheiro) vs Tougues</li>
        <li><strong>09h45 • Sub-9:</strong> Tougues vs Junqueira</li>
        <li><strong>10h45 • Sub-9:</strong> Fornelo vs Gião</li>
        <li><strong>11h45 • Sub-11 (Jogo em atraso da 5.ª Jornada):</strong> Árvore vs Fornelo</li>
      </ul>
      <p>Os jogos agendados para o <strong>Pavilhão de Mindelo</strong> mantêm-se inalterados.</p>
      <h3>Jogos em atraso a 2 de janeiro de 2027 (Pavilhão de Mindelo)</h3>
      <p>Recordamos ainda que os restantes encontros adiados da 5.ª jornada serão disputados a <strong>02 de janeiro de 2027</strong> no Pavilhão de Mindelo, em simultâneo com o Badminton:</p>
      <ul>
        <li><strong>08h45 • Sub-11:</strong> Gião vs AJAVP (Vilar do Pinheiro)</li>
        <li><strong>09h45 • Sub-9:</strong> Junqueira vs AJAVP (Vilar do Pinheiro)</li>
        <li><strong>10h45 • Sub-13:</strong> Árvore vs Fornelo</li>
      </ul>
    `.trim(),
    capa_url: "/assets/images/galeria/sub11.webp",
    categoria: "Futsal • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-11-25T17:35:00Z",
    created_at: "2026-11-25T17:35:00Z",
    updated_at: "2026-11-25T17:35:00Z",
  },
  {
    id: "fallback-n-comunicado11-duatlo",
    slug: "comunicado-11-duatlo-bagunte-e-torneio-natal-sub11",
    titulo: "Comunicado 11: Duatlo em Bagunte a 05/Dez (09h30) e Novo Formato do Torneio de Natal Sub-11",
    resumo:
      "Com 135 atletas inscritos, o Duatlo Individual arranca às 09h30 na Cividade de Bagunte com regras estritas de capacete no BTT e zona de transição. Já o Torneio de Natal (19/Dez) será exclusivo para Sub-11.",
    conteudo_html: `
      <p>A ADCCVC publicou o <strong>Comunicado Oficial n.º 11</strong> com decisões importantes para as próximas semanas dos <strong>XL Jogos Inter-Freguesias</strong>:</p>
      <h3>🚴‍♂️ Duatlo Individual na Cividade de Bagunte — 05 de Dezembro (09h30)</h3>
      <ul>
        <li><strong>Concentração:</strong> Parque de estacionamento à entrada da Cividade de Bagunte (135 inscritos).</li>
        <li><strong>Início:</strong> <strong>09h30</strong>, com provas seguidas a começar nos escalões Livres.</li>
        <li><strong>Regras Obrigatórias:</strong> Capacete homologado obrigatório apenas no segmento de BTT; proibido usar capacete na corrida; desmontar antes da zona de transição e proibido acompanhamento de técnicos/terceiros (penalização de 3 a 5 lugares).</li>
      </ul>
      <h3>🎄 Torneio de Natal Sub-11 (19 de Dezembro)</h3>
      <p>O Torneio de Natal será disputado exclusivamente no escalão <strong>Sub-11</strong> por 4 equipas: as 3 primeiras classificadas do campeonato (definidas após a 6.ª jornada de 12 de dezembro) e uma Seleção composta por 2 atletas de cada uma das restantes equipas. No mesmo dia disputa-se a 7.ª jornada de Sub-9.</p>
      <h3>🏃 Atletismo Confirmado em Arcos</h3>
      <p>A 2.ª prova de Atletismo, agendada para <strong>09 de janeiro de 2027</strong>, terá lugar na <strong>Freguesia de Arcos</strong>.</p>
    `.trim(),
    capa_url: "/assets/images/galeria/corta_mato_equipa_2026.webp",
    categoria: "Duatlo • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-11-24T17:45:00Z",
    created_at: "2026-11-24T17:45:00Z",
    updated_at: "2026-11-24T17:45:00Z",
  },
  {
    id: "fallback-n-remarcacao-atrasos-2027",
    slug: "remarcacao-jogos-atraso-5a-jornada-mindelo-2027",
    titulo: "Jogos em Atraso da 5.ª Jornada Remarcados para 2 de Janeiro em Mindelo",
    resumo:
      "A ADCCVC oficializou a nova calendarização dos jogos adiados: a AJAVP entra em campo a 02 de janeiro de 2027 no Pavilhão de Mindelo (Sub-11 às 08h45 e Sub-9 às 09h45). Já este sábado (28/11), os Sub-11 jogam a Taça às 08h45 em Fajozes.",
    conteudo_html: `
      <p>A Associação de Desportos e Cultura do Concelho de Vila do Conde (ADCCVC) divulgou a atualização oficial do calendário de Futsal Masculino dos <strong>XL Jogos Inter-Freguesias</strong>, confirmando as novas datas e pavilhões para a reposição dos jogos adiados da 5.ª jornada.</p>
      <h3>📅 Jogos em Atraso da 5.ª Jornada — 02 de Janeiro de 2027</h3>
      <p>Os encontros adiados em Canidelo serão disputados no <strong>Pavilhão Desportivo de Mindelo</strong> na manhã de sábado, <strong>2 de janeiro de 2027</strong>:</p>
      <ul>
        <li><strong>08h45 • Sub-11:</strong> Gião vs <strong>AJAVP (Vilar do Pinheiro)</strong></li>
        <li><strong>09h45 • Sub-9:</strong> Junqueira vs <strong>AJAVP (Vilar do Pinheiro)</strong></li>
        <li><strong>11h45 • Sub-9:</strong> Árvore vs Modivas</li>
      </ul>
      <h3>🏆 Taça Concelhia &amp; Reposição a 28 de Novembro</h3>
      <p>Já este sábado, <strong>28 de novembro de 2026</strong>, no <strong>Pavilhão Desportivo de Fajozes</strong>, o escalão Sub-11 da AJAVP entra em campo para a 1.ª Eliminatória da Taça Concelhia com novo horário confirmado:</p>
      <ul>
        <li><strong>08h45 • Sub-11 (Taça Concelhia):</strong> <strong>AJAVP (Vilar do Pinheiro)</strong> vs Tougues</li>
        <li><strong>11h45 • Sub-11 (Jogo em atraso 5.ª Jornada):</strong> Árvore vs Fornelo</li>
      </ul>
      <p>Todas as restantes jornadas até ao final de janeiro — <strong>6.ª Jornada (12/12)</strong>, <strong>Sub-9 &amp; Torneio de Natal (19/12)</strong>, <strong>7.ª Jornada (16/01/2027)</strong> e <strong>8.ª Jornada (30/01/2027)</strong> — já se encontram totalmente atualizadas no Portal JIF e no Centro de Jogos.</p>
    `.trim(),
    capa_url: "/assets/images/noticias/jogos-atraso-5a-jornada-mindelo.png",
    categoria: "Futsal • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-11-24T16:30:00Z",
    created_at: "2026-11-24T16:30:00Z",
    updated_at: "2026-11-24T16:30:00Z",
  },
  {
    id: "fallback-n-canidelo-adiado",
    slug: "adiamento-jogos-canidelo-5a-jornada-futsal-jif",
    titulo: "Jogos em Atraso da 5.ª Jornada Remarcados para 2 de Janeiro em Mindelo",
    resumo:
      "Os encontros da 5.ª jornada adiados no Pavilhão de Canidelo já têm nova data oficial: 02 de janeiro de 2027 no Pavilhão de Mindelo — Sub-11 (Gião x AJAVP às 08h45) e Sub-9 (Junqueira x AJAVP às 09h45).",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/Sub-9e11.webp",
    categoria: "Futsal • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-11-23T15:20:00Z",
    created_at: "2026-11-23T15:20:00Z",
    updated_at: "2026-11-23T15:20:00Z",
  },
  {
    id: "fallback-n0",
    slug: "vitoria-historica-1o-encontro-tenis-de-mesa-xl-jif",
    titulo: "AJAVP Campeã do 1.º Encontro de Ténis de Mesa dos XL JIF com 9 Pódios e 54 Pontos",
    resumo:
      "Prestação memorável da comitiva de 24 atletas em Guilhabreu: 1.º lugar geral coletivo, pódio 100% AJAVP em Sub-11, ouro em Sub-16 e Livre Masculino, 9 medalhas e pontuação máxima para Vilar do Pinheiro.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/tenis-mesa/tenis_mesa_2026_medalhados_tarde_ajavp.webp",
    categoria: "Ténis de Mesa • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-11-08T11:00:00Z",
    created_at: "2026-11-08T11:00:00Z",
    updated_at: "2026-11-08T11:00:00Z",
  },
  {
    id: "fallback-n1",
    slug: "goleadas-sub9-sub11-2a-jornada-futsal-jif",
    titulo: "Goleadas dos Sub-9 (1-19) e Sub-11 (9-1) na 2.ª Jornada de Futsal",
    resumo:
      "Exibições de gala da formação da AJAVP na 2.ª jornada do Campeonato Concelhio de Futsal dos XL JIF, somando vitórias expressivas em Modivas, Canidelo e Caxinas.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/sub11.webp",
    categoria: "Futsal • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-10-25T19:30:00Z",
    created_at: "2026-10-25T19:30:00Z",
    updated_at: "2026-10-25T19:30:00Z",
  },
  {
    id: "fallback-n2",
    slug: "apresentacao-oficial-novo-equipamento-2026-2027",
    titulo: "Apresentação Oficial do Novo Equipamento 2026/2027",
    resumo:
      "Os escalões de formação da AJAVP já estrearam em campo a nova camisola oficial verde e branca e o equipamento de guarda-redes da época 2026/2027, com o apoio dos patrocinadores oficiais.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/Sub-9e11.webp",
    categoria: "Clube & Equipamentos",
    autor_nome: "Direção AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-10-22T14:00:00Z",
    created_at: "2026-10-22T14:00:00Z",
    updated_at: "2026-10-22T14:00:00Z",
  },
  {
    id: "fallback-n3",
    slug: "sub11-bronze-1o-torneio-futebol-xl-jif",
    titulo: "Sub-11 Conquistam o Bronze no 1.º Torneio de Futebol JIF 🥉",
    resumo:
      "No Parque de Jogos de Retorta, a comitiva de Vilar do Pinheiro alcançou o 6.º lugar geral concelhio entre 19 freguesias e subiu ao pódio com o 3.º lugar do escalão Sub-11.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/sub7banco.webp",
    categoria: "Futebol • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: false,
    publicado: true,
    publicado_em: "2026-10-18T18:00:00Z",
    created_at: "2026-10-18T18:00:00Z",
    updated_at: "2026-10-18T18:00:00Z",
  },
  {
    id: "fallback-n4",
    slug: "escaloes-estreiam-equipamento-oficial-treino-preto",
    titulo: "Noites de Rigor: Escalões Estreiam Equipamento Oficial de Treino Preto",
    resumo:
      "Durante a semana, os nossos escalões de formação treinam a rigor com o novo Equipamento Oficial de Treino Preto no Ringue Polidesportivo e nos pavilhões de Canidelo e MaiaSport.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/sub9_treino_preto.webp",
    categoria: "Formação & Treinos",
    autor_nome: "Coordenação Técnica AJAVP",
    destaque: false,
    publicado: true,
    publicado_em: "2026-10-14T20:00:00Z",
    created_at: "2026-10-14T20:00:00Z",
    updated_at: "2026-10-14T20:00:00Z",
  },
  {
    id: "fallback-n5",
    slug: "vitoria-historica-corta-mato-xl-jif",
    titulo: "Vitória Histórica no Corta-Mato de Abertura dos XL JIF",
    resumo:
      "A AJAVP sagrou-se Campeã Geral Coletiva no Corta-Mato de Abertura dos XL Jogos Inter-Freguesias em Vila do Conde com 34 pontos e cinco presenças no pódio.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/corta_mato_equipa_2026.webp",
    categoria: "Atletismo • JIF",
    autor_nome: "Direção Desportiva AJAVP",
    destaque: true,
    publicado: true,
    publicado_em: "2026-10-04T18:00:00Z",
    created_at: "2026-10-04T18:00:00Z",
    updated_at: "2026-10-04T18:00:00Z",
  },
  {
    id: "fallback-n6",
    slug: "inscricoes-e-treinos-captacao-abertos-2026-2027",
    titulo: "Inscrições e Treinos de Captação Abertos para Toda a Comunidade",
    resumo:
      "Vem experimentar um treino gratuito na AJAVP! Futsal e Futebol a partir dos 4 anos, Atletismo, Ténis de Mesa na Junta de Freguesia, Duatlo BTT, Badminton e Futebol de Praia.",
    conteudo_html: "",
    capa_url: "/assets/images/galeria/prova_25_abril_2025_grupo.webp",
    categoria: "Comunidade",
    autor_nome: "Secretaria AJAVP",
    destaque: false,
    publicado: true,
    publicado_em: "2026-10-01T10:00:00Z",
    created_at: "2026-10-01T10:00:00Z",
    updated_at: "2026-10-01T10:00:00Z",
  },
];

export function getNoticiaLink(item: SiteNoticia): { href: string; label: string } {
  const cat = (item.categoria || "").toLowerCase();
  const slug = (item.slug || "").toLowerCase();
  if (slug === "ajavp-duatlo-bagunte-2026-xl-jif") {
    return { href: "/multimedia?categoria=duatlo#galeria-fotos", label: "Ver Galeria de Fotos do Duatlo" };
  }
  if (slug.includes("duatlo") || cat.includes("duatlo")) {
    return { href: "/jif#duatlo", label: "Ver Quadro de Honra & Duatlo" };
  }
  if (slug.includes("tenis") || cat.includes("ténis") || cat.includes("tenis")) {
    return { href: "/jif/classificacao#tenis-de-mesa", label: "Ver Quadro de Honra Ténis de Mesa" };
  }
  if (slug.includes("equipamento-oficial-treino") || cat.includes("treinos")) {
    return { href: "/modalidades#horarios", label: "Ver Horários & Escalões" };
  }
  if (slug.includes("equipamento") || cat.includes("equipamento")) {
    return { href: "/patrocinadores#novo-equipamento", label: "Ver Novo Equipamento 26/27" };
  }
  if (cat.includes("jif") || cat.includes("futsal") || cat.includes("futebol") || cat.includes("atletismo")) {
    return { href: "/jif#resultados", label: "Ver Resultados no Portal JIF" };
  }
  if (cat.includes("comunidade") || slug.includes("inscricoes")) {
    return { href: "/contactos", label: "Marcar Treino Gratuito" };
  }
  return { href: "/multimedia", label: "Ver Galeria & Destaques" };
}

export function NoticiasSection({ noticias }: NoticiasSectionProps) {
  const dbNews = noticias.filter((n) => n.publicado);
  const publishedNews = dbNews.length > 0 ? dbNews : FALLBACK_NOTICIAS;

  return (
    <section id="noticias" className="py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Notícias &amp; Comunicados</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              Atualidade da AJAVP
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Fica a par de tudo o que acontece na nossa associação e nas modalidades.
            </p>
          </div>
          <Link
            href="/multimedia"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-green dark:text-emerald-400 hover:text-brand-greenDark transition-colors group"
          >
            <span>Ver arquivo multimédia</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Content */}
        {publishedNews.length === 0 ? (
          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 text-center">
            <Newspaper className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-200">
              Sem comunicados recentes neste momento
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
              As novidades oficiais são publicadas diretamente pela direção e secretaria. Consulta as nossas redes sociais para atualizações diárias.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedNews.map((item) => {
              const formattedDate = item.publicado_em
                ? new Date(item.publicado_em).toLocaleDateString("pt-PT", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })
                : null;

              const cta = getNoticiaLink(item);
              const coverSrc =
                item.capa_url ||
                (item.slug?.includes("corta-mato")
                  ? "/assets/images/galeria/corta_mato_equipa_2026.webp"
                  : "/assets/images/galeria/Sub-9e11.webp");

              const articleHref = `/noticias/${item.slug}`;

              return (
                <article
                  key={item.id}
                  className="motion-card group flex flex-col bg-slate-50 dark:bg-slate-800/60 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 hover:border-emerald-300 dark:hover:border-emerald-500/40 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Capa Clicável -> Artigo */}
                  <Link
                    href={articleHref}
                    className="relative aspect-video overflow-hidden bg-slate-200 dark:bg-slate-700 block"
                  >
                    <Image
                      src={coverSrc}
                      alt={item.titulo}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={75}
                      className="object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                    {item.categoria && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-bold tracking-wide uppercase border border-white/15">
                        {item.categoria}
                      </span>
                    )}
                  </Link>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    {formattedDate && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-2.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                        <time>{formattedDate}</time>
                      </div>
                    )}
                    <Link href={articleHref} className="block mb-2">
                      <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug">
                        {item.titulo}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed flex-1 mb-4">
                      {item.resumo}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/80 dark:border-white/10 mt-auto">
                      <Link
                        href={articleHref}
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-navy dark:text-white hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
                      >
                        <span>Ler notícia</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      <Link
                        href={cta.href}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-green dark:text-emerald-400 hover:underline text-right"
                      >
                        <span>{cta.label}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
