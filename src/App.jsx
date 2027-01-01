import { useEffect, useMemo, useRef, useState } from 'react';
import Settings from './components/Settings.jsx';
import Participants from './components/Participants.jsx';
import Schedule from './components/Schedule.jsx';
import Approved from './components/Approved.jsx';
import History from './components/History.jsx';
import { initialState, MONTHS } from './domain/constants.js';
import { contarTurnos, gerarEscala } from './domain/schedule.js';
import { archiveSchedule, monthKey } from './domain/history.js';
import { loadState, normalizeState, saveState } from './services/storage.js';
import { exportBackup, exportSchedule } from './services/export.js';
import { savePng } from './services/image.js';

function initialize() {
  try { return { ...loadState(), error: '', blocked: false }; }
  catch (error) { return { state: initialState(), error: `Não foi possível carregar os dados guardados: ${error.message}. Restaure uma cópia ou confirme a reposição antes de continuar.`, blocked: true }; }
}
export default function App() {
  const [initial] = useState(initialize);
  const [state, setState] = useState(initial.state);
  const [blocked, setBlocked] = useState(initial.blocked);
  const [error, setError] = useState(initial.error);
  const [approved, setApproved] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const sheetRef = useRef(null);
  const escala = useMemo(() => gerarEscala(state), [state]);
  const counts = useMemo(() => contarTurnos(escala, state.participantes), [escala, state.participantes]);
  useEffect(() => {
    if (blocked) return;
    try { saveState(state); setError(''); }
    catch (err) { setError(`Não foi possível guardar os dados neste navegador: ${err.message}. Exporte uma cópia e verifique o espaço disponível.`); }
  }, [state, blocked]);
  const update = patch => setState(current => ({ ...current, ...patch }));
  async function importBackup(file, cancel) {
    try {
      const imported = normalizeState(JSON.parse(await file.text()));
      if (!confirm('Restaurar a cópia e substituir os dados atuais?')) return;
      setState(imported); setBlocked(false); cancel();
      alert('Cópia de segurança restaurada.');
    } catch (err) { alert(`Não foi possível restaurar a cópia: ${err.message}`); }
  }
  function nextMonth() {
    let upToDate = false;
    try { upToDate = JSON.stringify(state.historicoEscalas[monthKey(state.ano, state.mes)]) === JSON.stringify(archiveSchedule(escala)); } catch { /* Invalid manual cells are not archived. */ }
    if (!confirm(upToDate ? 'Avançar para o mês seguinte?' : 'A escala atual não foi arquivada ou tem alterações após o arquivo. Avançar sem arquivar?')) return;
    update({ mes: (state.mes + 1) % 12, ano: state.ano + (state.mes === 11 ? 1 : 0), seedRodizio: state.seedRodizio + 1 });
  }
  function archive() {
    if (blocked) return alert('Restaure uma cópia ou confirme a reposição dos dados antes de arquivar.');
    try {
      const key = monthKey(state.ano, state.mes);
      const snapshot = archiveSchedule(escala);
      const message = state.historicoEscalas[key]
        ? `Substituir a escala arquivada de ${MONTHS[state.mes]} ${state.ano} pela escala visível?`
        : `Confirmar e arquivar a escala visível de ${MONTHS[state.mes]} ${state.ano}?`;
      if (!confirm(message)) return;
      const updated = { ...state, historicoEscalas: { ...state.historicoEscalas, [key]: snapshot } };
      saveState(updated);
      setState(updated);
      alert('Escala arquivada no histórico.');
    } catch (err) { alert(`Não foi possível arquivar a escala: ${err.message}`); }
  }
  return <>
    <div className="container">
      <header className="no-print"><div><h1>Gerador Inteligente — Testemunho Público</h1><p>Gere escalas equilibradas e crie o PDF no modelo oficial.</p></div>
        <div className="toolbar"><button className="btn btn-rotate" onClick={nextMonth}>↻ Próximo Mês</button><button className="btn btn-pdf" onClick={() => window.print()}>📄 Imprimir / Guardar PDF</button>
          <button className="btn btn-excel" onClick={() => savePng(sheetRef.current, `escala-${state.ano}-${String(state.mes + 1).padStart(2, '0')}.png`)}>Guardar escala PNG</button>
          <button className="btn" onClick={archive}>Confirmar / Arquivar escala</button><button className="btn btn-outline" onClick={() => setHistoryOpen(true)}>Histórico de duplas</button>
          <button className="btn btn-purple" onClick={() => setApproved(true)}>Lista de irmãos aprovados</button><button className="btn btn-excel" onClick={() => exportSchedule(escala, state)}>Exportar CSV</button></div></header>
      {error && <div role="alert" className="storage-error no-print">{error} {blocked && <button className="btn btn-outline btn-sm" onClick={() => { if (confirm('Substituir os dados guardados pela lista inicial?')) setBlocked(false); }}>Repor dados</button>}</div>}
      {initial.migrated && <p className="hint-line no-print">Dados encontrados na versão anterior deste navegador. Guarde uma cópia de segurança.</p>}
      <div className="layout"><div className="no-print"><Settings state={state} update={update} />
        <Participants state={state} update={update} onExport={() => exportBackup(state)} onImport={importBackup} /></div>
        <Schedule state={state} escala={escala} counts={counts} update={update} sheetRef={sheetRef} /></div>
    </div>
    {approved && <Approved state={state} close={() => setApproved(false)} />}
    {historyOpen && <History history={state.historicoEscalas} close={() => setHistoryOpen(false)} />}
  </>;
}
