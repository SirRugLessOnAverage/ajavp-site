export type SeasonalPhase = 'elfos' | 'reis' | 'anonovo';

export interface SeasonalJoke {
  speaker: string;
  text: string;
}

const SEASONAL_TZ = 'Europe/Lisbon';

function getLisbonTimestampParts(now: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
} {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: SEASONAL_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    year: pick('year'),
    month: pick('month'),
    day: pick('day'),
    hour: pick('hour') === 24 ? 0 : pick('hour'),
    minute: pick('minute'),
  };
}

/**
 * Determina o ano celebrado na passagem de ano (ex.: em Dez/2026 -> 2027; em Jan/2027 -> 2027).
 */
export function getCelebrationYear(now: Date = new Date()): number {
  const { year, month } = getLisbonTimestampParts(now);
  return month === 12 ? year + 1 : year;
}

/**
 * Determina a fase sazonal ativa TODOS OS ANOS no fuso horário de Portugal (`Europe/Lisbon`).
 * - Elfos: de 01/12 às 00:00 até 25/12 às 23:59
 * - Ano Novo: de 31/12 às 18:00 até 01/01 às 23:59
 * - Reis Magos: de 26/12 até 06/01 às 23:59 (fora do pico de Ano Novo)
 * - null: de 07/01 até 30/11
 */
export function resolveSeasonalPhase(
  now: Date = new Date(),
  override?: string | null
): SeasonalPhase | null {
  const normalized = override?.trim().toLowerCase();
  if (normalized === 'off') return null;
  if (normalized === 'elfos' || normalized === 'reis' || normalized === 'anonovo') {
    return normalized;
  }

  const { month, day, hour } = getLisbonTimestampParts(now);
  const mmdd = month * 100 + day;

  // Elfos: 1 a 25 de dezembro
  if (mmdd >= 1201 && mmdd <= 1225) {
    return 'elfos';
  }

  // Ano Novo: 31 de dezembro a partir das 18h até 1 de janeiro às 23h59
  if ((mmdd === 1231 && hour >= 18) || mmdd === 101) {
    return 'anonovo';
  }

  // Reis Magos: 26 a 31 de dezembro (até 17h59) e 2 a 6 de janeiro
  if (mmdd >= 1226 || (mmdd >= 102 && mmdd <= 106)) {
    return 'reis';
  }

  return null;
}

export function getSeasonalJokes(
  phase: SeasonalPhase,
  now: Date = new Date()
): SeasonalJoke[] {
  const nextYear = getCelebrationYear(now);
  if (phase === 'anonovo') {
    return [
      { speaker: `AJAVP ${nextYear}`, text: `Bom Ano ${nextYear}! Promessa nº 1: nunca faltar aos treinos!` },
      { speaker: `AJAVP ${nextYear}`, text: `Que venham mais golos, pódios e sorrisos em ${nextYear}!` },
      { speaker: `AJAVP ${nextYear}`, text: 'Rabanadas queimadas em janeiro: missão dupla no pavilhão!' },
      { speaker: `AJAVP ${nextYear}`, text: 'Brindamos à comunidade de Vilar do Pinheiro!' },
    ];
  }
  return SEASONAL_JOKES[phase];
}

export const SEASONAL_JOKES: Record<SeasonalPhase, SeasonalJoke[]> = {
  elfos: [
    { speaker: 'Elfo Tito', text: 'Alguém viu a bola de futsal? Embrulhei-a por engano!' },
    { speaker: 'Elfa Rita', text: 'O Pai Natal já treinou hoje. E tu?' },
    { speaker: 'Elfo Pipo', text: 'A rampa do trenó tem menos inclinação que a subida de Vilar!' },
    { speaker: 'Elfo Tito', text: 'Boas Festas, AJAVP! Rumo ao pódio dos JIF!' },
  ],
  reis: [
    { speaker: 'Belchior', text: 'O GPS diz para ir por Mindelo, mas o jogo mudou para Macieira!' },
    { speaker: 'Gaspar', text: 'Trouxe ouro, incenso e... uma bola nova de futsal!' },
    { speaker: 'Baltazar', text: 'Os camelos pediram pausa para água no Pavilhão.' },
    { speaker: 'Reis Magos', text: 'A seguir a estrela até Vilar do Pinheiro! Bons Reis!' },
  ],
  anonovo: [
    { speaker: 'AJAVP', text: 'Bom Ano Novo! Promessa nº 1: nunca faltar aos treinos!' },
    { speaker: 'AJAVP', text: 'Que venham mais golos, pódios e sorrisos no novo ano!' },
    { speaker: 'AJAVP', text: 'Rabanadas queimadas em janeiro: missão dupla no pavilhão!' },
    { speaker: 'AJAVP', text: 'Brindamos à comunidade de Vilar do Pinheiro!' },
  ],
};

export const SEASONAL_PHASE_META: Record<
  SeasonalPhase,
  { label: string; bgClass: string; badgeClass: string }
> = {
  elfos: {
    label: 'Boas Festas',
    bgClass:
      'from-emerald-950 via-brand-greenDark to-red-950 border-emerald-500/25 text-white',
    badgeClass: 'bg-amber-400 text-slate-950',
  },
  reis: {
    label: 'Rumo aos Reis',
    bgClass:
      'from-indigo-950 via-brand-navy to-slate-950 border-amber-400/30 text-white',
    badgeClass: 'bg-amber-300 text-slate-950',
  },
  anonovo: {
    label: 'Bom Ano 2027',
    bgClass:
      'from-slate-950 via-indigo-950 to-amber-950 border-amber-400/40 text-white',
    badgeClass: 'bg-amber-400 text-slate-950',
  },
};
