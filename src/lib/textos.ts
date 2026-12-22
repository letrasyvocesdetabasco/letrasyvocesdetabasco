// Textos de los socios: un archivo por texto en src/data/textos/*.txt (encabezado + cuerpo).
// Para publicar uno nuevo basta con agregar el archivo; el perfil y la página de lectura se crean solos.
// Formato del cuerpo: línea en blanco = párrafo o estrofa · *cursiva* · **negrita** · *** = separación
// de escena · «| » al inicio de la línea = verso dentro de la prosa.
export interface Texto {
  slug: string; autor: string; orden: number; titulo: string; subtitulo?: string; genero: string;
  forma: 'prosa' | 'verso'; libro?: string; editorial?: string; anio?: string; paginas?: string; isbn?: string;
  /** Página del lector en línea de «Animalia Literaria». */
  leer?: number;
  /** Epígrafe: « / » separa versos. */
  epigrafe?: string; epigrafe_de?: string;
  dedicatoria?: string; fuente?: string; cuerpo: string; palabras: number; minutos: number; inicio: string;
}

const crudos = import.meta.glob('../data/textos/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const plano = (t: string) => t.replace(/\*+/g, '').replace(/^\| /gm, '');

function leerTexto(ruta: string, crudo: string): Texto {
  const [, cabeza, cuerpo] = crudo.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
  const d = Object.fromEntries(cabeza.split('\n').map((l) => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2)]; }));
  const t = cuerpo.trim(), n = plano(t).split(/\s+/).filter(Boolean).length;
  const bloques = t.split(/\n\s*\n/);
  const inicio = d.forma === 'verso' ? plano(bloques[0]).split('\n').slice(0, 3).join('\n') : plano(bloques.slice(0, 3).join(' ')).slice(0, 240).replace(/[\s,;:.]*\s\S*$/, '…');
  return { ...d, slug: ruta.split('/').pop()!.replace('.txt', ''), orden: Number(d.orden), leer: d.leer ? Number(d.leer) : undefined, cuerpo: t, palabras: n, minutos: Math.max(1, Math.round(n / 200)), inicio } as Texto;
}

export const TEXTOS: Texto[] = Object.entries(crudos).map(([r, c]) => leerTexto(r, c)).sort((a, b) => a.autor.localeCompare(b.autor) || a.orden - b.orden);
export const textosDe = (autor: string) => TEXTOS.filter((t) => t.autor === autor);
export const urlTexto = (t: Texto) => `/autores/${t.autor}/${t.slug}`;

/** «Animalia Literaria», Letras y Voces de Tabasco, A.C., 2026, págs. 4-5 */
export const procedencia = (t: Texto) => t.libro
  ? [`«${t.libro}»`, t.editorial, t.anio, t.paginas && `págs. ${t.paginas.replace('-', '–')}`, t.isbn && `ISBN ${t.isbn}`].filter(Boolean).join(', ') + '.'
  : t.fuente ?? '';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const enfasis = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/gs, '<strong>$1</strong>').replace(/\*(.+?)\*/gs, '<em>$1</em>');
const versos = (s: string) => s.split('\n').map((v) => `<span class="un-verso">${enfasis(v.replace(/^\| /, ''))}</span>`).join('');

/** Cuerpo del texto en HTML (contenido propio, escapado). */
export function aHtml(t: Texto): string {
  return t.cuerpo.split(/\n\s*\n/).map((b) => {
    if (b.trim() === '***') return '<hr class="escena" />';
    if (t.forma === 'verso' || b.startsWith('| ')) return `<p class="estrofa">${versos(b)}</p>`;
    return `<p>${enfasis(b)}</p>`;
  }).join('\n');
}
