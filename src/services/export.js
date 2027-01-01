import { MONTHS, SLOTS } from '../domain/constants.js';

function download(content, name, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
const csv = rows => '\uFEFF' + rows.map(row => row.map(csvCell).join(';')).join('\r\n');
export function exportBackup(state) { download(JSON.stringify(state, null, 2), 'copia_seguranca_testemunho_publico.json', 'application/json'); }
export function exportSchedule(escala, state) {
  const lines = [];
  for (const [kind, title, labels] of [
    ['quarta', 'QUARTA-FEIRA', [`7H-9H (${state.locais.qua07})`, `9H-12H (${state.locais.qua09})`, `14H-17H (${state.locais.qua14})`]],
    ['sabado', 'SÁBADO', [`Manhã (${state.locais.sabM})`, `Tarde (${state.locais.sabT1})`, `Tarde (${state.locais.sabT2})`]]
  ]) {
    lines.push([`TESTEMUNHO PÚBLICO - ${title}`], ['Data', labels[0], labels[1], 'Ajudantes', labels[2], 'Ajudantes']);
    escala[kind].forEach(row => lines.push([row.data, row.pares[0].texto, row.pares[1].texto, row.pares[1].ajudante, row.pares[2].texto, row.pares[2].ajudante]));
    lines.push([]);
  }
  download(csv(lines), `escala_testemunho_${MONTHS[state.mes].toLowerCase()}_${state.ano}.csv`, 'text/csv;charset=utf-8');
}
export function exportApproved(participantes) {
  const sorted = [...participantes].sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  const rows = [['Nº', 'Nome Completo', 'Género', 'Disponibilidade', 'Estado na Escala'], ...sorted.map((p, i) =>
    [i + 1, p.nome, p.genero === 'H' ? 'Irmão' : 'Irmã', p.slots.map(s => SLOTS[s]).join(', '), p.suspenso ? 'Suspenso temporariamente' : 'Ativo'])];
  download(csv(rows), 'aprovados_testemunho_publico_comissao_servico.csv', 'text/csv;charset=utf-8');
}
