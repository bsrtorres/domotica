/* Cadena de pasos: enseña el mensaje según pasa por cada pieza */
function cadena(el, piezas) {
  el.className = 'cadena';
  el.innerHTML = piezas.map(p => `<div class="pz" style="--c:${p.c}"><b>${p.n}</b><small>${p.t}</small><code></code></div>`).join('');
  let turno = 0;
  return async function enviar(textos, fin) {
    const mio = ++turno, cajas = [...el.children], espera = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 750;
    cajas.forEach(c => { c.classList.remove('va', 'mal', 'hecho'); c.lastChild.textContent = ''; });
    for (let i = 0; i < textos.length; i++) {
      if (mio !== turno) return;
      const t = textos[i], mal = typeof t === 'object';
      cajas[i - 1]?.classList.replace('va', 'hecho');
      cajas[i].classList.add(mal ? 'mal' : 'va');
      cajas[i].lastChild.textContent = mal ? t.mal : t;
      if (mal) break;
      if (espera && i < textos.length - 1) await new Promise(r => setTimeout(r, espera));
    }
    if (mio === turno) fin?.();
  };
}
