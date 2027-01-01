import { DEFAULT_LOCAIS, initialState, SLOTS } from '../domain/constants.js';

const KEY = 'tp_gerador_congregacao_react_v1';
const LEGACY_KEYS = ['tp_gerador_congregacao_v9', 'tp_gerador_congregacao_v8'];
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const stringMap = value => object(value) && Object.values(value).every(v => typeof v === 'string');

export function normalizeState(data) {
  if (!object(data) || !Array.isArray(data.participantes) || !data.participantes.every(p =>
    object(p) && typeof p.nome === 'string' && p.nome.trim() && ['H', 'M'].includes(p.genero) &&
    Array.isArray(p.slots) && p.slots.every(s => Object.hasOwn(SLOTS, s)) &&
    (p.conjuge === undefined || typeof p.conjuge === 'string') &&
    (p.familia === undefined || typeof p.familia === 'string') &&
    (p.apenasMesmoGenero === undefined || typeof p.apenasMesmoGenero === 'boolean') &&
    (p.suspenso === undefined || typeof p.suspenso === 'boolean') &&
    (p.naoSaiComIrmas === undefined || typeof p.naoSaiComIrmas === 'boolean'))) {
    throw new Error('A cópia não contém uma lista de participantes válida.');
  }
  const defaults = initialState();
  const valid = (field, predicate) => data[field] === undefined || predicate(data[field]);
  if (!valid('mes', v => Number.isInteger(v) && v >= 0 && v <= 11) ||
      !valid('ano', v => Number.isInteger(v) && v >= 100 && v <= 9999) ||
      !valid('seedRodizio', Number.isFinite) ||
      !valid('datasExcluidas', v => Array.isArray(v) && v.every(d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))) ||
      !valid('historicoContagem', v => object(v) && Object.values(v).every(n => Number.isFinite(n) && n >= 0)) ||
      !valid('historicoEscalas', v => object(v) && Object.entries(v).every(([month, archive]) =>
        /^\d{4}-(0[1-9]|1[0-2])$/.test(month) && object(archive) && Array.isArray(archive.designacoes) &&
        archive.designacoes.every(d => object(d) && typeof d.data === 'string' && d.data.startsWith(month + '-') &&
          /^\d{4}-\d{2}-\d{2}$/.test(d.data) && ['QUA_07', 'QUA_09', 'QUA_14', 'FDS_M', 'SAB_T1', 'SAB_T2'].includes(d.horario) &&
          Array.isArray(d.nomes) && d.nomes.length === 2 && d.nomes.every(n => typeof n === 'string' && n.trim())))) ||
      !valid('ajudantesManual', stringMap) || !valid('paresManual', stringMap) ||
      !valid('locais', stringMap) ||
      !['tituloCong', 'textoRef', 'textoVerso', 'imgTopo', 'imgRodape'].every(k => valid(k, v => typeof v === 'string'))) {
    throw new Error('A cópia contém configurações inválidas.');
  }
  return { ...defaults, ...data, participantes: data.participantes.map(p => ({ conjuge: '', familia: '', naoSaiComIrmas: false, suspenso: false, ...p, apenasMesmoGenero: p.apenasMesmoGenero ?? (p.genero === 'H' && Boolean(p.naoSaiComIrmas)) })), locais: { ...DEFAULT_LOCAIS, ...data.locais } };
}

export function loadState() {
  for (const key of [KEY, ...LEGACY_KEYS]) {
    const raw = localStorage.getItem(key);
    if (raw !== null) return { state: normalizeState(JSON.parse(raw)), migrated: key !== KEY };
  }
  return { state: initialState(), migrated: false };
}
export function saveState(state) { localStorage.setItem(KEY, JSON.stringify(state)); }
