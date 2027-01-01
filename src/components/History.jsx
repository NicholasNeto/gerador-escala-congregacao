import { historyCounts } from '../domain/history.js';
import { MONTHS, SLOTS } from '../domain/constants.js';

const slots = { ...SLOTS, SAB_T1: 'Sáb Tarde 1', SAB_T2: 'Sáb Tarde 2' };
export default function History({ history, close }) {
  const pairs = Object.values(historyCounts(history).duplas).sort((a, b) => b.total - a.total || a.nomes[0].localeCompare(b.nomes[0], 'pt'));
  const months = Object.entries(history).sort(([a], [b]) => b.localeCompare(a));
  return <div className="modal-backdrop open no-print" onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="modal-box history-modal" role="dialog" aria-modal="true" aria-labelledby="history-title">
      <div className="modal-header"><h3 id="history-title">Histórico de designações e duplas</h3><button className="btn btn-outline btn-sm" onClick={close}>Fechar</button></div>
      <div className="modal-body">
        <p>O histórico inclui apenas escalas confirmadas. A contagem antiga por pessoa não identifica duplas.</p>
        {months.length === 0 ? <p>Ainda não há escalas arquivadas.</p> : <>
          <h4>Duplas e número de vezes</h4>
          {pairs.length ? <table className="simple-table"><thead><tr><th>Dupla</th><th>Vezes</th></tr></thead><tbody>
            {pairs.map(p => <tr key={JSON.stringify(p.nomes)}><td>{p.nomes.join(' / ')}</td><td>{p.total}</td></tr>)}</tbody></table> : <p>Sem duplas arquivadas.</p>}
          <h4>Designações por mês</h4>
          {months.map(([key, archive]) => <details className="cfg-details" key={key}><summary>{MONTHS[Number(key.slice(5, 7)) - 1]} {key.slice(0, 4)} — {archive.designacoes.length} duplas</summary>
            {archive.designacoes.length ? <table className="simple-table"><thead><tr><th>Data</th><th>Horário</th><th>Dupla</th></tr></thead><tbody>
              {archive.designacoes.map((d, i) => <tr key={i}><td>{d.data.split('-').reverse().join('/')}</td><td>{slots[d.horario]}</td><td>{d.nomes.join(' / ')}</td></tr>)}</tbody></table> : <p>Sem designações.</p>}</details>)}
        </>}
      </div>
    </div>
  </div>;
}
