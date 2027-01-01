import { MONTHS } from '../domain/constants.js';

const locations = [['qua07', 'Qua 7H-9H'], ['qua09', 'Qua 9H-12H'], ['qua14', 'Qua 14H-17H'], ['sabM', 'Sáb Manhã'], ['sabT1', 'Sáb Tarde 1'], ['sabT2', 'Sáb Tarde 2']];

export default function Settings({ state, update }) {
  function upload(event, field) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update({ [field]: reader.result });
    reader.onerror = () => alert('Não foi possível ler a imagem.');
    reader.readAsDataURL(file);
    event.target.value = '';
  }
  return <section className="card">
    <h2>1. Mês, Locais e Personalização</h2>
    <div className="row-2">
      <label>Mês<select value={state.mes} onChange={e => update({ mes: Number(e.target.value) })}>{MONTHS.map((m, i) => <option value={i} key={m}>{m}</option>)}</select></label>
      <label>Ano<input type="number" min="100" max="9999" value={state.ano} onChange={e => { const year = Number(e.target.value); if (year >= 100 && year <= 9999) update({ ano: year }); }} /></label>
    </div>
    <label>Título da Congregação<input value={state.tituloCong} onChange={e => update({ tituloCong: e.target.value })} /></label>
    <label htmlFor="excluded-date">Excluir Dias Específicos</label>
    <div className="inline-fields"><input type="date" id="excluded-date" /><button className="btn btn-outline btn-sm" onClick={() => {
      const el = document.getElementById('excluded-date');
      if (el.value) update({ datasExcluidas: [...new Set([...state.datasExcluidas, el.value])].sort() });
      el.value = '';
    }}>Excluir Dia</button></div>
    <div className="excluded-tags">{state.datasExcluidas.map(date => <span className="ex-tag" key={date}>{date.split('-').reverse().join('/')} <button aria-label={`Remover ${date}`} onClick={() => update({ datasExcluidas: state.datasExcluidas.filter(d => d !== date) })}>×</button></span>)}</div>
    <details className="cfg-details"><summary>Locais dos Carrinhos, Rodapé e Imagens</summary>
      <div className="cfg-inner"><div className="row-3">{locations.map(([key, label]) => <label key={key}>{label}<input value={state.locais[key]} onChange={e => update({ locais: { ...state.locais, [key]: e.target.value } })} /></label>)}</div>
        <div className="row-2"><label>Referência Bíblica<input value={state.textoRef} onChange={e => update({ textoRef: e.target.value })} /></label>
          <label>Texto<input value={state.textoVerso} onChange={e => update({ textoVerso: e.target.value })} /></label></div>
        <div className="row-2">{[['imgTopo', 'Topo'], ['imgRodape', 'Rodapé']].map(([key, label]) => <div key={key}>
          <label>Imagem de {label}<input type="file" accept="image/*" onChange={e => upload(e, key)} /></label>
          <button className="btn btn-outline btn-sm" onClick={() => update({ [key]: '' })}>Repor {label} Original</button>
        </div>)}</div>
      </div>
    </details>
  </section>;
}
