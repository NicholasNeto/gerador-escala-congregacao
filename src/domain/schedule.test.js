import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState } from './constants.js';
import { escolherPar, contarTurnos, gerarEscala } from './schedule.js';
import { normalizeState } from '../services/storage.js';
import { archiveSchedule, historyCounts, monthKey, pairKey } from './history.js';

test('respeita a restrição de género, permitindo o cônjuge', () => {
  const man = { nome: 'João', genero: 'H', conjuge: 'Maria', naoSaiComIrmas: true, slots: ['FDS_M'] };
  const woman = { nome: 'Ana', genero: 'M', conjuge: '', slots: ['FDS_M'] };
  const choose = list => escolherPar(list, 'FDS_M', 1, new Set(), {}, {}, {}, 0);
  assert.deepEqual(choose([man, woman]), []);
  assert.deepEqual(choose([man, { ...woman, nome: 'Maria' }]), ['João', 'Maria']);
});

test('gera quartas e sábados, exclui datas e respeita edições manuais', () => {
  const state = { ...initialState(), ano: 2027, mes: 0, datasExcluidas: ['2027-01-02'], paresManual: { '2027-01-06|QUA_07': 'Pessoa A / Pessoa B' } };
  const schedule = gerarEscala(state);
  assert.equal(schedule.sabado.some(row => row.iso === '2027-01-02'), false);
  assert.equal(schedule.quarta[0].pares[0].texto, 'Pessoa A / Pessoa B');
  assert.equal(contarTurnos(schedule, state.participantes)['Pessoa A'], 1);
  assert.ok([...schedule.quarta, ...schedule.sabado].every(row => [3, 6].includes(new Date(`${row.iso}T12:00:00`).getDay())));
});

test('aceita cópia antiga e preserva lista vazia, rejeitando dados inválidos', () => {
  const restored = normalizeState({ participantes: [], mes: 1, ano: 2027 });
  assert.deepEqual(restored.participantes, []);
  assert.deepEqual(restored.paresManual, {});
  assert.throws(() => normalizeState({ participantes: [{ nome: 'A', genero: 'H', slots: ['INVALIDO'] }] }));
  assert.throws(() => normalizeState({ participantes: [], mes: 99 }));
});

test('aplica restrição dos dois géneros e permite familiares sem obrigar a escolher a família', () => {
  const man = { nome: 'João', genero: 'H', familia: 'Silva', apenasMesmoGenero: true, slots: ['FDS_M'] };
  const woman = { nome: 'Maria', genero: 'M', familia: 'silva', apenasMesmoGenero: true, slots: ['FDS_M'] };
  const outsider = { ...man, nome: 'Pedro', familia: '' };
  const choose = list => escolherPar(list, 'FDS_M', 1, new Set(), {}, {}, {}, 0, {});
  assert.deepEqual(choose([man, { ...woman, familia: '' }]), []);
  assert.deepEqual(choose([man, woman]), ['João', 'Maria']);
  const previous = { [pairKey(['João', 'Maria'])]: 3 };
  assert.deepEqual(escolherPar([man, woman, outsider], 'FDS_M', 1, new Set(), {}, {}, {}, 0, previous), ['João', 'Pedro']);
});

test('arquivo guarda duplas, contabiliza ordem inversa e rejeita células inválidas', () => {
  const row = (date, texto) => ({ iso: date, data: date, pares: [{ id: `${date}|FDS_M`, texto }] });
  const first = archiveSchedule({ quarta: [], sabado: [row('2027-01-02', 'Ana / João')] });
  const second = archiveSchedule({ quarta: [], sabado: [row('2027-02-06', 'João / Ana')] });
  const archives = { '2027-01': first, '2027-02': second };
  assert.equal(historyCounts(archives).duplas[pairKey(['Ana', 'João'])].total, 2);
  assert.equal(historyCounts(archives, '2027-02').pessoas.Ana, 1);
  assert.equal(monthKey(2027, 0), '2027-01');
  assert.throws(() => archiveSchedule({ quarta: [], sabado: [row('2027-01-02', 'Ana')] }), /dois nomes/);
  assert.deepEqual(normalizeState({ participantes: [], historicoEscalas: archives }).historicoEscalas, archives);
  assert.throws(() => normalizeState({ participantes: [], historicoEscalas: { '2027-01': { designacoes: [{ data: '2027-02-06', horario: 'FDS_M', nomes: ['Ana', 'João'] }] } } }));
});

test('importa restrição de género da versão anterior', () => {
  const data = normalizeState({ participantes: [{ nome: 'João', genero: 'H', naoSaiComIrmas: true, slots: ['FDS_M'] }] });
  assert.equal(data.participantes[0].apenasMesmoGenero, true);
  assert.equal(data.participantes[0].familia, '');
});
