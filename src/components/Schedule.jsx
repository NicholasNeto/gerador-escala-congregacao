import { MONTHS } from '../domain/constants.js';
import topo from '../assets/topo.jpg';
import rodape from '../assets/rodape.jpg';

function Table({ title, times, locations, rows, edit }) {
  return <div className="tp-table-wrap"><table className="tp-table">
    <colgroup><col style={{ width: '9%' }} /><col style={{ width: '20%' }} /><col style={{ width: '20%' }} /><col style={{ width: '15.5%' }} /><col style={{ width: '20%' }} /><col style={{ width: '15.5%' }} /></colgroup>
    <thead><tr className="band-title"><th colSpan="6">Testemunho Público – {title}</th></tr>
      <tr className="band-time"><th>{title}</th><th>{times[0]}</th><th colSpan={times[1] === times[2] ? 4 : 2} className="time-alt">{times[1]}</th>{times[1] !== times[2] && <th colSpan="2">{times[2]}</th>}</tr>
      <tr className="band-loc"><th></th><th>{locations[0]}</th><th colSpan="2">{locations[1]}</th><th colSpan="2">{locations[2]}</th></tr>
      <tr className="band-cols"><th>DATA</th><th>Par Principal</th><th>Par Principal</th><th className="col-ajud">Ajudantes</th><th>Par Principal</th><th className="col-ajud">Ajudantes</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.iso}><td className="col-data">{row.data}</td>{row.pares.map((p, idx) => <PairCells key={p.id} pair={p} date={row.data} index={idx} edit={edit} />)}</tr>)}</tbody>
  </table></div>;
}
function PairCells({ pair, date, index, edit }) {
  return <><td className={`col-par${!pair.texto || pair.texto === '—' ? ' col-empty-warn' : ''}`}>
    <input className="cell-input" aria-label={`Par ${index + 1} ${date}`} value={pair.texto} onChange={e => edit('paresManual', pair.id, e.target.value)} />
    <span className="print-cell">{pair.texto}</span></td>
    {index > 0 && <td className="col-ajud"><input className="cell-input" aria-label={`Ajudantes ${index + 1} ${date}`} value={pair.ajudante} onChange={e => edit('ajudantesManual', pair.id, e.target.value)} /><span className="print-cell">{pair.ajudante}</span></td>}</>;
}
export default function Schedule({ state, escala, counts, update, sheetRef }) {
  const edit = (field, id, value) => update({ [field]: { ...state[field], [id]: value } });
  const prefix = `${state.ano}-${String(state.mes + 1).padStart(2, '0')}-`;
  const clearMonth = field => Object.fromEntries(Object.entries(state[field]).filter(([key]) => !key.startsWith(prefix)));
  return <div className="card sheet-card"><div className="preview-toolbar no-print"><div><strong>Pré-visualização do Programa Oficial</strong><div className="hint-line">Edite os pares e ajudantes diretamente. As alterações são guardadas neste navegador.</div></div>
    <div className="toolbar"><button className="btn btn-outline btn-sm" onClick={() => { if (confirm('Baralhar novamente? As edições manuais dos pares deste mês serão apagadas.')) update({ seedRodizio: state.seedRodizio + 1, paresManual: clearMonth('paresManual') }); }}>↻ Baralhar Novamente</button>
      <button className="btn btn-outline btn-sm" onClick={() => { if (confirm('Limpar ajudantes deste mês?')) update({ ajudantesManual: clearMonth('ajudantesManual') }); }}>Limpar Ajudantes do Mês</button></div></div>
    <div className="stats-bar no-print">{Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt')).map(([name, count]) => <span className={`stat-pill${count === 0 ? ' zero' : ''}`} key={name}>{name}: <strong>{count}</strong></span>)}</div>
    <div className="official-sheet" ref={sheetRef}><div className="sheet-header" style={{ backgroundImage: `url("${state.imgTopo || topo}")` }}><h2>{MONTHS[state.mes]}</h2></div>
      <div className="sheet-body">
        <Table title="Quarta-Feira" times={['7H-9H', '9H-12H', '14H-17H']} locations={[state.locais.qua07, state.locais.qua09, state.locais.qua14]} rows={escala.quarta} edit={edit} />
        <Table title="Sábado" times={['Manhã', 'Tarde', 'Tarde']} locations={[state.locais.sabM, state.locais.sabT1, state.locais.sabT2]} rows={escala.sabado} edit={edit} />
      </div>
      {state.imgRodape || (state.textoRef === 'LUCAS : 9:60' && state.textoVerso === '“(…) vai e divulga o Reino de Deus.”')
        ? <div className="footer-banner"><img src={state.imgRodape || rodape} alt="Testemunho Público" /></div>
        : <div className="sheet-footer"><div className="sheet-footer-left">TESTEMUNHO PÚBLICO</div><div className="sheet-footer-verse"><span className="ref">{state.textoRef}</span><span className="quote">{state.textoVerso}</span></div><div className="jw-badge"><span>JW</span><span>.ORG</span></div></div>}
    </div>
  </div>;
}
