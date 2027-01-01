import { useRef } from 'react';
import { savePng } from '../services/image.js';

export default function Approved({ state, close }) {
  const documentRef = useRef(null);
  const pessoas = [...state.participantes].sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  function print() {
    const cleanup = () => document.body.classList.remove('printing-approved');
    document.body.classList.add('printing-approved');
    window.addEventListener('afterprint', cleanup, { once: true });
    try { window.print(); } catch (error) { cleanup(); alert(`Não foi possível imprimir: ${error.message}`); }
  }
  return <div className="modal-backdrop open" onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="approved-title">
      <div className="modal-header"><h3 id="approved-title">Lista de irmãos aprovados</h3><button className="btn btn-outline btn-sm" onClick={close}>Fechar</button></div>
      <div className="modal-body"><div className="approved-document" ref={documentRef}>
        <h2>Congregação Valença</h2>
        <h3>Lista de irmãos aprovados para o testemunho público</h3>
        <ol>{pessoas.map((p, i) => <li key={i}>{p.nome}</li>)}</ol>
        <p>Este documento é confidencial.</p>
      </div></div>
      <div className="modal-footer"><button className="btn btn-pdf" onClick={print}>Imprimir / Guardar PDF</button>
        <button className="btn btn-excel" onClick={() => savePng(documentRef.current, 'lista-irmaos-aprovados.png', 900)}>Guardar PNG</button>
        <button className="btn btn-outline" onClick={close}>Fechar</button></div>
    </div>
  </div>;
}
