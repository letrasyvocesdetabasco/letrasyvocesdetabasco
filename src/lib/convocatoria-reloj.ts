// Estado y cuenta regresiva de las convocatorias, calculados en el navegador.
// Cada [data-conv] lleva data-abre y data-cierra (ISO con -06:00). Dentro:
//   [data-fase="antes abierta"] se ve solo en esas fases; [data-n="d|h|m|s"] recibe el tiempo que falta
//   (a la apertura antes de abrir; al cierre mientras está abierta).
function actualizar() {
  const ahora = Date.now();
  document.querySelectorAll<HTMLElement>('[data-conv]').forEach((el) => {
    const abre = Date.parse(el.dataset.abre!), cierra = Date.parse(el.dataset.cierra!);
    const f = ahora < abre ? 'antes' : ahora <= cierra ? 'abierta' : 'cerrada';
    const propio = (n: Element) => n.closest('[data-conv]') === el;
    if (el.dataset.faseActual !== f) {
      el.dataset.faseActual = f;
      el.querySelectorAll<HTMLElement>('[data-fase]').forEach((n) => { if (propio(n)) n.toggleAttribute('data-fuera', !n.dataset.fase!.split(' ').includes(f)); });
    }
    const resta = Math.max(0, (f === 'antes' ? abre : f === 'abierta' ? cierra : ahora) - ahora);
    const v: Record<string, number> = { d: Math.floor(resta / 864e5), h: Math.floor(resta / 36e5) % 24, m: Math.floor(resta / 6e4) % 60, s: Math.floor(resta / 1e3) % 60 };
    el.querySelectorAll<HTMLElement>('[data-n]').forEach((x) => {
      if (!propio(x)) return;
      const k = x.dataset.n!; const t = k === 'd' ? String(v[k]) : String(v[k]).padStart(2, '0');
      if (x.textContent !== t) x.textContent = t;
    });
  });
}
let reloj: number | undefined;
document.addEventListener('astro:page-load', () => {
  window.clearInterval(reloj); reloj = undefined;
  if (!document.querySelector('[data-conv]')) return;
  actualizar();
  if (document.querySelector('[data-conv] [data-n]')) reloj = window.setInterval(actualizar, 1000);
});
