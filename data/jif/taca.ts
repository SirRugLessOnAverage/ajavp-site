export type TacaEscalaoId = 'sub-9' | 'sub-11' | 'sub-13' | 'sub-16';

export interface TacaJogo {
  id: string;
  casa: string;
  fora: string;
  golosCasa?: number;
  golosFora?: number;
  hora?: string;
  local?: string;
  concluido: boolean;
  isAjavp: boolean;
}

export interface TacaFaseInfo {
  data: string;
  jogos: TacaJogo[];
  isentasOuApuradas?: string[];
  nota?: string;
}

export interface TacaEscalaoBracket {
  id: TacaEscalaoId;
  label: string;
  ajavpEmProva: boolean;
  oitavos: TacaFaseInfo;
  quartos: TacaFaseInfo;
  meias: {
    data: string;
    totalJogos: number;
  };
  final: {
    data: string;
    local: string;
  };
}

export const TACA_CONCELHIA_BRACKETS: TacaEscalaoBracket[] = [
  {
    id: 'sub-9',
    label: 'Sub-9',
    ajavpEmProva: true,
    oitavos: {
      data: '28/11/2026',
      jogos: [
        {
          id: 'taca-s9-of-1',
          casa: 'Tougues',
          fora: 'Junqueira',
          golosCasa: 9,
          golosFora: 1,
          hora: '10:00',
          local: 'Pav. Junqueira',
          concluido: true,
          isAjavp: false,
        },
        {
          id: 'taca-s9-of-2',
          casa: 'Fornelo',
          fora: 'Gião',
          golosCasa: 0,
          golosFora: 5,
          hora: '11:00',
          local: 'Pav. Junqueira',
          concluido: true,
          isAjavp: false,
        },
        {
          id: 'taca-s9-of-3',
          casa: 'Modivas',
          fora: 'Árvore',
          golosCasa: 2,
          golosFora: 6,
          hora: '11:00',
          local: 'Pav. Mindelo',
          concluido: true,
          isAjavp: false,
        },
      ],
      isentasOuApuradas: [
        'Vilar do Pinheiro',
        'Arcos',
        'Bagunte',
        'Canidelo',
        'Touguinha Touguinhó',
      ],
    },
    quartos: {
      data: '13/02/2027',
      jogos: [
        {
          id: 'taca-s9-qf-1',
          casa: 'Bagunte',
          fora: 'Touguinha Touguinhó',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s9-qf-2',
          casa: 'Árvore',
          fora: 'Gião',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s9-qf-ajavp',
          casa: 'Vilar do Pinheiro',
          fora: 'Tougues',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: true,
        },
        {
          id: 'taca-s9-qf-4',
          casa: 'Canidelo',
          fora: 'Arcos',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
      ],
    },
    meias: { data: '03/04/2027', totalJogos: 2 },
    final: { data: '22/05/2027', local: 'Pavilhão Municipal de Desportos' },
  },
  {
    id: 'sub-11',
    label: 'Sub-11',
    ajavpEmProva: true,
    oitavos: {
      data: '28/11/2026',
      jogos: [
        {
          id: 'taca-s11-of-ajavp',
          casa: 'Vilar do Pinheiro',
          fora: 'Tougues',
          golosCasa: 3,
          golosFora: 2,
          hora: '08:45',
          local: 'Pav. Canidelo',
          concluido: true,
          isAjavp: true,
        },
      ],
      isentasOuApuradas: [
        'Árvore',
        'Bagunte',
        'Fajozes',
        'Fornelo',
        'Gião',
        'Junqueira',
        'Touguinha Touguinhó',
      ],
    },
    quartos: {
      data: '13/02/2027',
      jogos: [
        {
          id: 'taca-s11-qf-1',
          casa: 'Touguinha Touguinhó',
          fora: 'Fornelo',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s11-qf-2',
          casa: 'Junqueira',
          fora: 'Fajozes',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s11-qf-ajavp',
          casa: 'Vilar do Pinheiro',
          fora: 'Bagunte',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: true,
        },
        {
          id: 'taca-s11-qf-4',
          casa: 'Árvore',
          fora: 'Gião',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
      ],
    },
    meias: { data: '03/04/2027', totalJogos: 2 },
    final: { data: '22/05/2027', local: 'Pavilhão Municipal de Desportos' },
  },
  {
    id: 'sub-13',
    label: 'Sub-13',
    ajavpEmProva: true,
    oitavos: {
      data: '28/11/2026',
      jogos: [
        {
          id: 'taca-s13-of-1',
          casa: 'Gião',
          fora: 'Mosteiró',
          golosCasa: 1,
          golosFora: 5,
          hora: '09:00',
          local: 'Pav. Mindelo',
          concluido: true,
          isAjavp: false,
        },
        {
          id: 'taca-s13-of-2',
          casa: 'Arcos',
          fora: 'Árvore',
          golosCasa: 7,
          golosFora: 6,
          hora: '10:00',
          local: 'Pav. Mindelo',
          concluido: true,
          isAjavp: false,
        },
      ],
      isentasOuApuradas: [
        'Vilar do Pinheiro',
        'Bagunte',
        'Fajozes',
        'Junqueira',
        'Tougues',
        'Touguinha Touguinhó',
      ],
    },
    quartos: {
      data: '13/02/2027',
      jogos: [
        {
          id: 'taca-s13-qf-1',
          casa: 'Touguinha Touguinhó',
          fora: 'Árvore',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s13-qf-2',
          casa: 'Junqueira',
          fora: 'Fajozes',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s13-qf-ajavp',
          casa: 'Gião',
          fora: 'Vilar do Pinheiro',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: true,
        },
        {
          id: 'taca-s13-qf-4',
          casa: 'Bagunte',
          fora: 'Tougues',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
      ],
    },
    meias: { data: '03/04/2027', totalJogos: 2 },
    final: { data: '22/05/2027', local: 'Pavilhão Municipal de Desportos' },
  },
  {
    id: 'sub-16',
    label: 'Sub-16',
    ajavpEmProva: false,
    oitavos: {
      data: '28/11/2026',
      jogos: [],
      isentasOuApuradas: [
        'Arcos',
        'Árvore',
        'Bagunte',
        'Gião',
        'Junqueira',
        'Outeiro Maior',
        'Vairão',
      ],
      nota: 'Sem eliminatória prévia — 7 equipas apuradas diretamente para os 1/4 de Final.',
    },
    quartos: {
      data: '13/02/2027',
      jogos: [
        {
          id: 'taca-s16-qf-1',
          casa: 'Gião',
          fora: 'Arcos',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
        {
          id: 'taca-s16-qf-2',
          casa: 'Outeiro Maior',
          fora: 'Junqueira',
          hora: 'A definir',
          local: 'A definir',
          concluido: false,
          isAjavp: false,
        },
      ],
      isentasOuApuradas: [
        'Bagunte',
        'Árvore',
      ],
      nota: 'Bagunte e Árvore já apuradas diretamente para as 1/2 Finais (AJAVP não compete em Sub-16).',
    },
    meias: { data: '03/04/2027', totalJogos: 2 },
    final: { data: '22/05/2027', local: 'Pavilhão Municipal de Desportos' },
  },
];
