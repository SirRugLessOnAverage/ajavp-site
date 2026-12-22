export interface JifEvent {
  id: number;
  date: string; // YYYY-MM-DD
  day: string;
  month: string;
  sport: 'atletismo' | 'futsal' | 'futebol' | 'tenis-mesa' | 'duatlo' | 'badminton futsal' | 'praia' | 'all';
  title: string;
  location: string;
  time: string;
  badge?: string;
}

export const JIF_MASTER_EVENTS: JifEvent[] = [
  {
    id: 1,
    date: '2026-10-03',
    day: '03',
    month: 'OUT',
    sport: 'atletismo',
    title: 'Corta-Mato (Abertura Oficial dos XL JIF) • AJAVP Campeã Geral Concelhia 🏆',
    location: 'Espaço Agros',
    time: '10h00 às 12h30'
  },
  {
    id: 2,
    date: '2026-10-10',
    day: '10',
    month: 'OUT',
    sport: 'futsal',
    title: 'Futsal • 1ª Jornada do Campeonato',
    location: 'Pavilhões Concelhios (Modivas, Canidelo, Fajozes, Mindelo)',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 3,
    date: '2026-10-17',
    day: '17',
    month: 'OUT',
    sport: 'futebol',
    title: '1º Torneio de Futebol dos XL JIF • 6º Geral & Sub-11 no Pódio Concelhio 🥉',
    location: 'Parque de Jogos de Retorta',
    time: 'Sub-11 em 3º Lugar (Bronze)'
  },
  {
    id: 4,
    date: '2026-10-24',
    day: '24',
    month: 'OUT',
    sport: 'futsal',
    title: 'Futsal • 2ª Jornada do Campeonato • Goleada Histórica Sub-9 (1-19) e Sub-11 (9-1)',
    location: 'Pavilhões de Modivas, Canidelo, Fajozes e Caxinas (Sub-7)',
    time: '09h00 às 12h00'
  },
  {
    id: 5,
    date: '2026-10-31',
    day: '31',
    month: 'OUT',
    sport: 'futsal',
    title: 'Futsal • 3ª Jornada • Vitórias Sub-9 (5-1 Canidelo) e Sub-11 (1-7 Junqueira) • Concluído 🏆',
    location: 'Pavilhão Desportivo de Canidelo',
    time: '08h45 às 11h45 • Concluído 🏆'
  },
  {
    id: 6,
    date: '2026-11-07',
    day: '07',
    month: 'NOV',
    sport: 'tenis-mesa',
    title: 'Ténis de Mesa • 1º Encontro • Vitória Histórica da AJAVP em 1º Lugar (14 pts)',
    location: 'Casa da Juventude de Guilhabreu',
    time: 'Manhã 09h30 | Tarde 14h30 • Concluído 🏆'
  },
  {
    id: 7,
    date: '2026-11-14',
    day: '14',
    month: 'NOV',
    sport: 'futsal',
    title: 'Futsal • 4ª Jornada • AJAVP em Fajozes (Sub-13 às 08h45 vs Fajozes e Sub-11 às 09h45 vs Árvore)',
    location: 'Pavilhão Desportivo de Fajozes',
    time: '08h45 (Sub-13) | 09h45 (Sub-11)',
    badge: 'Próxima Prova 🚀'
  },
  {
    id: 8,
    date: '2026-11-21',
    day: '21',
    month: 'NOV',
    sport: 'futsal',
    title: 'Futsal • 5ª Jornada & Sub-7 • AJAVP em Canidelo (Sub-9 e Sub-11), Fajozes (Sub-13) e Caxinas (Sub-7)',
    location: 'Pavilhões de Canidelo, Fajozes e Caxinas (Sub-7)',
    time: 'Canidelo (10h e 11h) | Fajozes (9h) | Caxinas (11h)'
  },
  {
    id: 9,
    date: '2026-11-28',
    day: '28',
    month: 'NOV',
    sport: 'futsal',
    title: 'Futsal • Taça Concelhia (1ª Eliminatória Sub-11 AJAVP vs Tougues às 08h45)',
    location: 'Pavilhão de Canidelo e Pavilhão de Mindelo',
    time: '08h45 (Sub-11 AJAVP vs Tougues em Canidelo)'
  },
  {
    id: 10,
    date: '2026-12-05',
    day: '05',
    month: 'DEZ',
    sport: 'duatlo',
    title: 'Duatlo • 1ª Prova Individual dos XL JIF (135 Atletas • Sub-11, 13, Sub-15 Fem, 16, Seniores e Veteranos)',
    location: 'Cividade de Bagunte (Parque de Estacionamento)',
    time: 'Inscrições até 09h00 | Início 09h30 (pelos Livres)'
  },
  {
    id: 37,
    date: '2026-12-12',
    day: '12',
    month: 'DEZ',
    sport: 'futsal',
    title: 'Futsal • 6ª Jornada & Sub-7 • AJAVP em Mindelo (Sub-11 08h45, Sub-13 09h45), Caxinas (Sub-7 10h15) e Modivas (Sub-9 11h45)',
    location: 'Pavilhões de Mindelo, Caxinas, Modivas, Canidelo e Fajozes',
    time: 'Mindelo (08h45, 09h45) | Caxinas (10h15) | Modivas (11h45)'
  },
  {
    id: 11,
    date: '2026-12-19',
    day: '19',
    month: 'DEZ',
    sport: 'futsal',
    title: 'Futsal • Sub-9 (Arcos vs AJAVP às 10h00 em Macieira) & Torneio de Natal Sub-11 (sem equipa AJAVP — Top 3: Fornelo, Árvore, Bagunte + Seleção)',
    location: 'Pavilhão de Macieira (Sub-9 AJAVP) | Pavilhão Municipal de Desportos (Natal Sub-11)',
    time: '10h00 (Sub-9 AJAVP em Macieira)'
  },
  {
    id: 38,
    date: '2026-12-16',
    day: '16',
    month: 'DEZ',
    sport: 'futsal',
    title: 'Futsal • Jogo em Atraso 5ª Jornada Sub-11: Gião vs AJAVP (Antecipado)',
    location: 'Pavilhão de Canidelo',
    time: '19h10 (Sub-11)'
  },
  {
    id: 12,
    date: '2026-12-26',
    day: '26',
    month: 'DEZ',
    sport: 'futsal',
    title: 'Futsal • 1ª Eliminatória da Taça Concelhia (Restantes Escalões)',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 13,
    date: '2027-01-02',
    day: '02',
    month: 'JAN',
    sport: 'badminton futsal',
    title: 'Futsal • Jogos em Atraso 5ª Jorn. em Mindelo (Sub-9 Junqueira x AJAVP 09h00, Sub-13 Árvore x Junqueira 10h00, Sub-9 Árvore x Modivas 11h00) & Badminton (102 Atletas • Macieira)',
    location: 'Pavilhão de Mindelo (Futsal) & Pavilhão de Macieira (Badminton)',
    time: '09h00 (Sub-9 AJAVP) | 10h00 (Sub-13) | 11h00 (Sub-9) • Badminton 09h30 e 14h00'
  },
  {
    id: 39,
    date: '2027-01-04',
    day: '04',
    month: 'JAN',
    sport: 'all',
    title: 'ADCCVC • Reunião Geral dos XL JIF (Avaliação Badminton, Milha Urbana & Seguro)',
    location: 'Sede da Associação (Vila do Conde)',
    time: 'Horário de reunião'
  },
  {
    id: 14,
    date: '2027-01-09',
    day: '09',
    month: 'JAN',
    sport: 'atletismo',
    title: 'Atletismo • 2ª Prova: Milha Urbana / Estrada',
    location: 'Freguesia de Arcos, Vila do Conde',
    time: '10h00 às 12h30'
  },
  {
    id: 40,
    date: '2027-01-09',
    day: '09',
    month: 'JAN',
    sport: 'futsal',
    title: 'Futsal Veteranos • 1ª Jornada Série A: Árvore x Macieira (19h00) e Tougues x Malta (20h00)',
    location: 'Pavilhão de Macieira',
    time: '19h00 (Árvore x Macieira) | 20h00 (Tougues x Malta)'
  },
  {
    id: 15,
    date: '2027-01-16',
    day: '16',
    month: 'JAN',
    sport: 'futsal',
    title: 'Futsal • 7ª Jornada & Sub-7 • AJAVP em Mindelo (Sub-11 08h45, Sub-9 09h45, Sub-13 10h45) e Caxinas (Sub-7 09h30 e 11h00)',
    location: 'Pavilhões de Mindelo, Caxinas, Canidelo, Fajozes e Macieira',
    time: 'Mindelo (08h45-11h45) | Caxinas Sub-7 (09h30 e 11h00)'
  },
  {
    id: 41,
    date: '2027-01-18',
    day: '18',
    month: 'JAN',
    sport: 'all',
    title: 'ADCCVC • Reunião Geral dos XL JIF',
    location: 'Sede da Associação (Vila do Conde)',
    time: 'Horário de reunião'
  },
  {
    id: 17,
    date: '2027-01-23',
    day: '23',
    month: 'JAN',
    sport: 'futsal',
    title: 'Futsal • 8ª Jornada • AJAVP em Macieira (Sub-13 às 09h00 e Sub-9 às 10h00 vs Touguinha Touguinhó)',
    location: 'Pavilhões de Macieira, Mindelo, Canidelo e Fajozes',
    time: '09h00 (Sub-13) | 10h00 (Sub-9) em Macieira'
  },
  {
    id: 16,
    date: '2027-01-30',
    day: '30',
    month: 'JAN',
    sport: 'tenis-mesa',
    title: 'Ténis de Mesa • 2º Encontro Concelhio Oficial',
    location: 'Casa da Juventude de Guilhabreu',
    time: 'Manhã 09h30 (Sub-11, 13 masc, Sub-15 fem) | Tarde 14h30 (Sub-16 e Livre)'
  },
  {
    id: 18,
    date: '2027-02-06',
    day: '06',
    month: 'FEV',
    sport: 'futsal',
    title: 'Futsal • 9ª Jornada do Campeonato',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 19,
    date: '2027-02-13',
    day: '13',
    month: 'FEV',
    sport: 'futsal',
    title: 'Futsal • 1/4 de Final da Taça Concelhia (Sub-9: AJAVP vs Tougues • Sub-11: AJAVP vs Bagunte • Sub-13: Gião vs AJAVP)',
    location: 'Pavilhões Concelhios (a definir)',
    time: 'Horários e locais a definir'
  },
  {
    id: 20,
    date: '2027-02-20',
    day: '20',
    month: 'FEV',
    sport: 'duatlo',
    title: 'Duatlo • 2ª Prova Individual dos XL JIF',
    location: 'Freguesia a designar',
    time: '09h00 às 12h30'
  },
  {
    id: 21,
    date: '2027-02-27',
    day: '27',
    month: 'FEV',
    sport: 'badminton futsal',
    title: 'Badminton • 2º Encontro Concelhio Oficial & Futsal (Jogos em Atraso)',
    location: 'Pavilhão de Macieira',
    time: '09h00 às 17h30'
  },
  {
    id: 22,
    date: '2027-03-06',
    day: '06',
    month: 'MAR',
    sport: 'praia',
    title: 'Futebol de Praia • 1º Encontro Concelhio (Sub-9, Sub-11, Sub-13 e Sub-16)',
    location: 'Centro Comunitário de Caxinas',
    time: 'Manhã 9h00-13h00 | Tarde 14h30-18h00'
  },
  {
    id: 23,
    date: '2027-03-13',
    day: '13',
    month: 'MAR',
    sport: 'tenis-mesa',
    title: 'Ténis de Mesa • 3º Encontro (Fecho do Troféu Concelhio)',
    location: 'Casa da Juventude de Guilhabreu',
    time: 'Manhã 09h30 (Sub-11, 13 masc, Sub-15 fem) | Tarde 14h30 (Sub-16 e Livre)'
  },
  {
    id: 24,
    date: '2027-03-20',
    day: '20',
    month: 'MAR',
    sport: 'futsal',
    title: 'Futsal • 10ª Jornada do Campeonato',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 25,
    date: '2027-03-27',
    day: '27',
    month: 'MAR',
    sport: 'futsal',
    title: 'Torneio de Páscoa JIF 2027 (Sub-9 e Sub-11)',
    location: 'Pavilhões Concelhios',
    time: 'Dia Completo (09h00 às 18h00)'
  },
  {
    id: 26,
    date: '2027-04-03',
    day: '03',
    month: 'ABR',
    sport: 'futsal',
    title: 'Futsal • 1/2 Final da Taça Concelhia',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 27,
    date: '2027-04-10',
    day: '10',
    month: 'ABR',
    sport: 'futebol',
    title: 'Futebol • 2º Torneio Geral dos XL JIF (Sub-7 a Sub-16)',
    location: 'Parques de Jogos Municipais de Retorta, Vairão e Gião/Rio Ave',
    time: 'Manhã 9h00-13h00 | Tarde 14h00-18h00'
  },
  {
    id: 28,
    date: '2027-04-17',
    day: '17',
    month: 'ABR',
    sport: 'praia',
    title: 'Futebol de Praia • 2º Encontro Concelhio (Fase Final na Areia)',
    location: 'Centro Comunitário de Caxinas',
    time: 'Manhã 9h00-13h00 | Tarde 14h30-18h00'
  },
  {
    id: 29,
    date: '2027-04-24',
    day: '24',
    month: 'ABR',
    sport: 'futsal',
    title: 'Futsal • 1ª Jornada de Play-Off Concelhio',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 30,
    date: '2027-04-25',
    day: '25',
    month: 'ABR',
    sport: 'atletismo',
    title: 'Tradicional Prova de Estrada do 25 de Abril (Todos os Escalões)',
    location: 'Vila do Conde (Cidade / Av. Marginal)',
    time: '10h00 às 12h30'
  },
  {
    id: 31,
    date: '2027-05-08',
    day: '08',
    month: 'MAI',
    sport: 'futsal',
    title: 'Futsal • 2ª Jornada de Play-Off Concelhio',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 32,
    date: '2027-05-15',
    day: '15',
    month: 'MAI',
    sport: 'futsal',
    title: 'Futsal • 3ª Jornada de Play-Off (Finais do Campeonato)',
    location: 'Pavilhões Concelhios',
    time: 'Manhã 8h45-12h30 | Tarde 14h30-18h00'
  },
  {
    id: 33,
    date: '2027-05-22',
    day: '22',
    month: 'MAI',
    sport: 'futsal',
    title: 'Futsal • Grande Final da Taça Concelhia ADCCVC',
    location: 'Pavilhão Municipal de Desportos',
    time: '14h30 às 19h00'
  },
  {
    id: 34,
    date: '2027-05-29',
    day: '29',
    month: 'MAI',
    sport: 'futebol',
    title: 'Futebol • 3º Torneio Geral dos XL JIF (Encerramento de Futebol)',
    location: 'Parques de Jogos Municipais de Retorta, Vairão e Gião/Rio Ave',
    time: 'Dia Completo (09h00 às 18h00)'
  },
  {
    id: 35,
    date: '2027-06-12',
    day: '12',
    month: 'JUN',
    sport: 'all',
    title: 'Grande Festa de Encerramento e Entrega Oficial de Prémios',
    location: 'Auditório Municipal de Vila do Conde',
    time: '18h00'
  }
];

export function getRelativeDateLabel(eventDateStr: string, todayStr: string): { text: string; pulse: boolean; color: string } {
  if (eventDateStr === todayStr) {
    return { text: 'Hoje', pulse: true, color: 'bg-emerald-400 text-slate-950' };
  }

  const eventDate = new Date(eventDateStr + 'T00:00:00');
  const todayDate = new Date(todayStr + 'T00:00:00');
  const diffDays = Math.round((eventDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { text: 'Amanhã', pulse: true, color: 'bg-amber-400 text-slate-950' };
  }

  const dayOfWeek = eventDate.getDay(); // 0: Dom, 6: Sab
  if (diffDays > 1 && diffDays <= 7) {
    if (dayOfWeek === 6) return { text: 'Este Sábado', pulse: true, color: 'bg-amber-400 text-slate-950' };
    if (dayOfWeek === 0) return { text: 'Este Domingo', pulse: true, color: 'bg-amber-400 text-slate-950' };
  }

  return { text: 'Próxima Prova', pulse: false, color: 'bg-amber-400 text-slate-950' };
}


export interface ProximoEventoInfo {
  evento: JifEvent;
  labelRelativo: { text: string; pulse: boolean; color: string };
  diasRestantes: number;
  ehHoje: boolean;
}

export function getProximoEventoJif(
  filtroSport?: string,
  dataReferencia: Date = new Date()
): ProximoEventoInfo | null {
  const ano = dataReferencia.getFullYear();
  const mes = String(dataReferencia.getMonth() + 1).padStart(2, '0');
  const dia = String(dataReferencia.getDate()).padStart(2, '0');
  const todayStr = `${ano}-${mes}-${dia}`;

  const eventosFuturos = JIF_MASTER_EVENTS.filter((e) => {
    if (filtroSport && filtroSport !== 'all' && e.sport !== filtroSport) {
      return false;
    }
    return e.date >= todayStr;
  });

  if (eventosFuturos.length === 0) {
    const ultimo = JIF_MASTER_EVENTS[JIF_MASTER_EVENTS.length - 1];
    return {
      evento: ultimo,
      labelRelativo: { text: 'Concluído', pulse: false, color: 'bg-slate-200 text-slate-800' },
      diasRestantes: 0,
      ehHoje: false,
    };
  }

  const proximo = eventosFuturos[0];
  const label = getRelativeDateLabel(proximo.date, todayStr);
  const eventDate = new Date(proximo.date + 'T00:00:00');
  const todayDate = new Date(todayStr + 'T00:00:00');
  const diffDays = Math.round((eventDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));

  return {
    evento: proximo,
    labelRelativo: label,
    diasRestantes: diffDays,
    ehHoje: proximo.date === todayStr,
  };
}


export interface MesCalendarioInfo {
  chave: string; // "2026-10"
  label: string; // "Outubro 2026"
  mesAbrev: string; // "Out"
  ano: string; // "2026"
  totalEventos: number;
}

const NOMES_MESES: Record<string, { nome: string; abrev: string }> = {
  '01': { nome: 'Janeiro', abrev: 'Jan' },
  '02': { nome: 'Fevereiro', abrev: 'Fev' },
  '03': { nome: 'Março', abrev: 'Mar' },
  '04': { nome: 'Abril', abrev: 'Abr' },
  '05': { nome: 'Maio', abrev: 'Mai' },
  '06': { nome: 'Junho', abrev: 'Jun' },
  '07': { nome: 'Julho', abrev: 'Jul' },
  '08': { nome: 'Agosto', abrev: 'Ago' },
  '09': { nome: 'Setembro', abrev: 'Set' },
  '10': { nome: 'Outubro', abrev: 'Out' },
  '11': { nome: 'Novembro', abrev: 'Nov' },
  '12': { nome: 'Dezembro', abrev: 'Dez' },
};

export function getListaMesesCalendario(events: JifEvent[] = JIF_MASTER_EVENTS): MesCalendarioInfo[] {
  const mapa = new Map<string, number>();

  events.forEach((e) => {
    const chave = e.date.substring(0, 7); // "YYYY-MM"
    mapa.set(chave, (mapa.get(chave) || 0) + 1);
  });

  const chavesOrdenadas = Array.from(mapa.keys()).sort();

  return chavesOrdenadas.map((chave) => {
    const [ano, mes] = chave.split('-');
    const infoMes = NOMES_MESES[mes] || { nome: mes, abrev: mes };
    return {
      chave,
      label: `${infoMes.nome} ${ano}`,
      mesAbrev: infoMes.abrev,
      ano,
      totalEventos: mapa.get(chave) || 0,
    };
  });
}

export function getEventosProximasDuasSemanas(
  events: JifEvent[] = JIF_MASTER_EVENTS,
  dataReferencia: Date = new Date()
): JifEvent[] {
  const ano = dataReferencia.getFullYear();
  const mes = String(dataReferencia.getMonth() + 1).padStart(2, '0');
  const dia = String(dataReferencia.getDate()).padStart(2, '0');
  const todayStr = `${ano}-${mes}-${dia}`;

  // 14 dias para a frente
  const limiteDate = new Date(dataReferencia.getTime() + 14 * 24 * 60 * 60 * 1000);
  const limAno = limiteDate.getFullYear();
  const limMes = String(limiteDate.getMonth() + 1).padStart(2, '0');
  const limDia = String(limiteDate.getDate()).padStart(2, '0');
  const limiteStr = `${limAno}-${limMes}-${limDia}`;

  return events.filter((e) => e.date >= todayStr && e.date <= limiteStr);
}
