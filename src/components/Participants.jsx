import { useState } from 'react';
import { SLOTS } from '../domain/constants.js';
import { initialParticipants } from '../domain/participants.js';

const empty = () => ({ nome: '', genero: 'H', conjuge: '', familia: '', apenasMesmoGenero: false, naoSaiComIrmas: false, suspenso: false, slots: Object.keys(SLOTS) });

export default function Participants({ state, update, onImport, onExport }) {
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const change = patch => setForm(current => ({ ...current, ...patch }));
  const cancel = () => { setEditing(null); setForm(empty()); };
  const suspended = state.participantes.filter(p => p.suspenso).length;
  function submit(e) {
    e.preventDefault();
    const nome = form.nome.trim();
    if (!nome || !form.slots.length) return alert('Escreva o nome e selecione pelo menos um horário.');
    if (state.participantes.some((p, i) => i !== editing && p.nome.trim().toLocaleLowerCase('pt') === nome.toLocaleLowerCase('pt'))) return alert('Já existe um participante com esse nome.');
    const person = { ...form, nome, conjuge: form.conjuge.trim(), familia: form.familia.trim(), naoSaiComIrmas: form.genero === 'H' && form.apenasMesmoGenero };
    const pessoas = [...state.participantes];
    if (editing === null) pessoas.push(person); else pessoas[editing] = person;
    update({ participantes: pessoas }); cancel();
  }
  function changePerson(index, patch) {
    update({ participantes: state.participantes.map((p, i) => i === index ? { ...p, ...patch } : p) });
  }
  return <>
    <form className="card" onSubmit={submit}>
      <h2><span>{editing === null ? '2. Adicionar / Editar Participante' : `A editar: ${state.participantes[editing]?.nome || ''}`}</span>{editing !== null && <button type="button" className="btn btn-outline btn-sm" onClick={cancel}>Cancelar</button>}</h2>
      <div className="row-3">
        <label>Nome<input value={form.nome} onChange={e => change({ nome: e.target.value })} placeholder="Ex: João Silva" required /></label>
        <label>Género<select value={form.genero} onChange={e => change({ genero: e.target.value })}><option value="H">Irmão (H)</option><option value="M">Irmã (M)</option></select></label>
        <label>Cônjuge (Opcional)<input value={form.conjuge} onChange={e => change({ conjuge: e.target.value })} /></label>
      </div>
      <label>Grupo familiar (opcional)<input value={form.familia} onChange={e => change({ familia: e.target.value })} placeholder="Ex: Família Silva" /></label>
      <p className="hint-line">Use o mesmo nome de grupo para todos os familiares. O cônjuge também é considerado família.</p>
      <div className="rule-box"><label><input type="checkbox" checked={form.apenasMesmoGenero} onChange={e => change({ apenasMesmoGenero: e.target.checked })} /> Só sai com {form.genero === 'H' ? 'irmãos' : 'irmãs'}, exceto familiares</label></div>
      <label>Horários em que pode participar:</label><div className="slots-box">{Object.entries(SLOTS).map(([key, label]) => <label className="slot-check" key={key}>
        <input type="checkbox" checked={form.slots.includes(key)} onChange={e => change({ slots: e.target.checked ? [...form.slots, key] : form.slots.filter(s => s !== key) })} /> {label}</label>)}</div>
      <button className="btn full-width">{editing === null ? '+ Adicionar à Lista' : 'Guardar Alterações'}</button>
    </form>
    <section className="card">
      <h2><span>3. Irmãos ({state.participantes.length - suspended} ativos / {suspended} susp.)</span>
        <span className="toolbar">{suspended > 0 && <button className="btn btn-outline btn-sm" onClick={() => update({ participantes: state.participantes.map(p => ({ ...p, suspenso: false })) })}>Reativar</button>}
          <button className="btn btn-outline btn-sm" onClick={() => { if (confirm('Limpar a lista? A contagem antiga, as datas excluídas e as edições manuais de pares também serão apagadas. As escalas arquivadas serão preservadas.')) { update({ participantes: structuredClone(initialParticipants), historicoContagem: {}, datasExcluidas: [], seedRodizio: 0, paresManual: {} }); cancel(); } }}>Limpar Lista</button></span></h2>
      <div className="filter-bar"><input aria-label="Procurar participante" placeholder="Procurar irmão para suspender ou editar..." value={filter} onChange={e => setFilter(e.target.value)} /></div>
      <div className="pub-list">{state.participantes.map((p, idx) => p.nome.toLocaleLowerCase('pt').includes(filter.trim().toLocaleLowerCase('pt')) && <div key={idx} className={`pub-item${p.suspenso ? ' suspended' : ''}${editing === idx ? ' editing' : ''}`}>
        <div><span className={`tag ${p.genero === 'H' ? 'tag-h' : 'tag-m'}`}>{p.genero === 'H' ? 'Irmão' : 'Irmã'}</span> <strong>{p.nome}</strong> {p.conjuge && <span className="tag tag-c">Casal: {p.conjuge}</span>} {p.familia && <span className="tag tag-c">Família: {p.familia}</span>} {(p.apenasMesmoGenero ?? (p.genero === 'H' && p.naoSaiComIrmas)) && <span className="tag tag-r">Mesmo género / família</span>} {p.suspenso && <span className="tag tag-s">Suspenso</span>}
          <div className="pub-meta">{p.slots.length === 5 ? 'Todos os horários' : p.slots.map(s => SLOTS[s]).join(', ')}</div></div>
        <div className="pub-actions"><button className={`btn-suspend ${p.suspenso ? 'active' : ''}`} onClick={() => changePerson(idx, { suspenso: !p.suspenso })}>{p.suspenso ? 'Reativar' : 'Suspender'}</button>
          <button className="btn-edit" onClick={() => { setEditing(idx); setForm({ ...empty(), ...p, apenasMesmoGenero: p.apenasMesmoGenero ?? (p.genero === 'H' && Boolean(p.naoSaiComIrmas)), slots: [...p.slots] }); }}>Editar</button>
          <button className="btn-danger" aria-label={`Remover ${p.nome}`} onClick={() => { if (confirm(`Remover ${p.nome}?`)) { update({ participantes: state.participantes.filter((_, i) => i !== idx) }); cancel(); } }}>X</button></div>
      </div>)}</div>
      <div className="backup-bar"><button className="btn btn-outline btn-sm" onClick={onExport}>⬇ Guardar Cópia</button>
        <label className="btn btn-outline btn-sm file-button">⬆ Restaurar Cópia<input type="file" accept=".json,application/json" onChange={e => { const file = e.target.files?.[0]; if (file) onImport(file, cancel); e.target.value = ''; }} /></label></div>
    </section>
  </>;
}
