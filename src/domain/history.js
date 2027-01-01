export const monthKey = (ano, mes) => `${ano}-${String(mes + 1).padStart(2, '0')}`;
const normalizedName = name => name.trim().toLocaleLowerCase('pt');
export const pairKey = names => JSON.stringify(names.map(normalizedName).sort());

export function archiveSchedule(escala) {
  const designacoes = [];
  for (const row of Object.values(escala).flat()) {
    for (const pair of row.pares) {
      const text = pair.texto.trim();
      if (!text || text === '—') continue;
      const nomes = text.split('/').map(n => n.trim());
      if (nomes.length !== 2 || nomes.some(n => !n || n === '—') || normalizedName(nomes[0]) === normalizedName(nomes[1])) {
        throw new Error(`Corrija o par de ${row.data}: use dois nomes diferentes separados por "/" ou deixe a célula vazia.`);
      }
      designacoes.push({ data: row.iso, horario: pair.id.split('|')[1], nomes });
    }
  }
  return { designacoes };
}

export function historyCounts(history, before = null) {
  const pessoas = {}, duplas = {};
  for (const [month, archive] of Object.entries(history)) {
    if (before && month >= before) continue;
    for (const { nomes } of archive.designacoes) {
      for (const nome of nomes) pessoas[nome] = (pessoas[nome] || 0) + 1;
      const key = pairKey(nomes);
      if (!duplas[key]) duplas[key] = { nomes: [...nomes].sort((a, b) => a.localeCompare(b, 'pt')), total: 0 };
      duplas[key].total++;
    }
  }
  return { pessoas, duplas };
}
