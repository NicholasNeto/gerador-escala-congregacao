import { initialParticipants } from './participants.js';

export const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
export const SHORT_MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const SLOTS = { QUA_07: 'Qua 7H-9H', QUA_09: 'Qua 9H-12H', QUA_14: 'Qua 14H-17H', FDS_M: 'Sáb Manhã', FDS_T: 'Sáb Tarde' };
export const DEFAULT_LOCAIS = { qua07: 'Central Autocarros', qua09: 'Feira', qua14: 'Feira', sabM: 'Semáforos', sabT1: 'Semáforos', sabT2: 'Muralhas' };

export function initialState() {
  const next = new Date();
  next.setDate(1);
  next.setMonth(next.getMonth() + 1);
  return {
    participantes: structuredClone(initialParticipants),
    historicoContagem: {}, historicoEscalas: {}, datasExcluidas: [], ajudantesManual: {}, paresManual: {}, seedRodizio: 0,
    mes: next.getMonth(), ano: next.getFullYear(), tituloCong: 'Escala de Testemunho Público',
    locais: { ...DEFAULT_LOCAIS }, textoRef: 'LUCAS : 9:60',
    textoVerso: '“(…) vai e divulga o Reino de Deus.”', imgTopo: '', imgRodape: ''
  };
}
