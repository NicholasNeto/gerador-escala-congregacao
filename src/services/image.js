import { toPng } from 'html-to-image';

export async function exportPng(element, filename, width = 1200) {
  if (!element) throw new Error('Documento não encontrado.');
  const originalWidth = element.style.width;
  const originalMaxWidth = element.style.maxWidth;
  element.style.width = `${width}px`;
  element.style.maxWidth = 'none';
  element.classList.add('png-export');
  try {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const dataUrl = await toPng(element, { pixelRatio: 2, backgroundColor: '#ffffff', cacheBust: false });
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  } finally {
    element.classList.remove('png-export');
    element.style.width = originalWidth;
    element.style.maxWidth = originalMaxWidth;
  }
}

export async function savePng(element, filename, width) {
  try { await exportPng(element, filename, width); }
  catch (error) { alert(`Não foi possível gerar a imagem PNG: ${error.message}`); }
}
