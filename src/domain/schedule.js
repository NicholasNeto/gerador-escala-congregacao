import { SHORT_MONTHS } from './constants.js';
import { historyCounts, monthKey, pairKey } from './history.js';

export function escolherPar(ativos, slot, dia, designados, turnos, ultimo, historico, seed, duplas = {}) {
  const disponiveis = ativos.filter(p => p.slots.includes(slot) && !designados.has(p.nome));
  const score = (p, idx) => (turnos[p.nome] || 0) * 10 + (historico[p.nome] || 0) * 2 +
    (dia - (ultimo[p.nome] ?? -99) <= 4 ? 50 : 0) +
    (Math.abs(Math.sin((idx + 1) * 12.9898 + seed * 78.233)) % 1) * 0.6;
  let melhor = null;
  for (let i = 0; i < disponiveis.length; i++) {
    for (let j = i + 1; j < disponiveis.length; j++) {
      const a = disponiveis[i], b = disponiveis[j];
      const normalize = value => (value || '').trim().toLocaleLowerCase('pt');
      const casal = (a.conjuge && normalize(a.conjuge) === normalize(b.nome)) ||
        (b.conjuge && normalize(b.conjuge) === normalize(a.nome));
      const familia = casal || (normalize(a.familia) && normalize(a.familia) === normalize(b.familia));
      const restrito = p => p.apenasMesmoGenero ?? (p.genero === 'H' && p.naoSaiComIrmas);
      if (!familia && a.genero !== b.genero && (restrito(a) || restrito(b))) continue;
      const custo = score(a, i) + score(b, j) + (duplas[pairKey([a.nome, b.nome])] || 0) * 8;
      if (!melhor || custo < melhor.custo) melhor = { custo, nomes: [a.nome, b.nome] };
    }
  }
  return melhor?.nomes ?? [];
}

export function gerarEscala(state) {
  const { mes, ano, participantes, datasExcluidas, historicoContagem, seedRodizio, paresManual = {}, ajudantesManual } = state;
  const ativos = participantes.filter(p => !p.suspenso);
  const previous = historyCounts(state.historicoEscalas || {}, monthKey(ano, mes));
  const historico = { ...historicoContagem };
  for (const [nome, total] of Object.entries(previous.pessoas)) historico[nome] = (historico[nome] || 0) + total;
  const duplas = Object.fromEntries(Object.entries(previous.duplas).map(([key, value]) => [key, value.total]));
  const turnos = {}, ultimo = {};
  let seed = seedRodizio;
  const resultado = { quarta: [], sabado: [] };
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  for (let dia = 1; dia <= totalDias; dia++) {
    const iso = `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    const dow = new Date(ano, mes, dia).getDay();
    if (datasExcluidas.includes(iso) || (dow !== 3 && dow !== 6)) continue;
    const designados = new Set();
    const slots = dow === 3 ? [['QUA_07', 'QUA_07'], ['QUA_09', 'QUA_09'], ['QUA_14', 'QUA_14']] :
      [['FDS_M', 'FDS_M'], ['FDS_T', 'SAB_T1'], ['FDS_T', 'SAB_T2']];
    const pares = slots.map(([slot, key]) => {
      const id = `${iso}|${key}`;
      const gerado = escolherPar(ativos, slot, dia, designados, turnos, ultimo, historico, seed++, duplas);
      const texto = Object.hasOwn(paresManual, id) ? paresManual[id] : (gerado.length ? gerado.join(' / ') : '—');
      const nomes = texto.split('/').map(n => n.trim()).filter(n => n && n !== '—');
      if (nomes.length === 2 && nomes[0] !== nomes[1]) {
        const key = pairKey(nomes);
        duplas[key] = (duplas[key] || 0) + 1;
      }
      nomes.forEach(nome => {
        designados.add(nome);
        turnos[nome] = (turnos[nome] || 0) + 1;
        ultimo[nome] = dia;
      });
      return { id, texto, ajudante: ajudantesManual[id] || '' };
    });
    resultado[dow === 3 ? 'quarta' : 'sabado'].push({ iso, data: `${String(dia).padStart(2, '0')}/${SHORT_MONTHS[mes]}`, pares });
  }
  return resultado;
}

export function contarTurnos(escala, participantes) {
  const counts = Object.fromEntries(participantes.filter(p => !p.suspenso).map(p => [p.nome, 0]));
  Object.values(escala).flat().forEach(row => row.pares.forEach(pair => {
    pair.texto.split('/').map(s => s.trim()).filter(n => n && n !== '—').forEach(n => { counts[n] = (counts[n] || 0) + 1; });
  }));
  return counts;
}
