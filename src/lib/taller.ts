// Calendario del Taller Literario (mismo archivo que usa el bot: taller_calendario.json)
import cal from '../data/taller_calendario.json';

export interface Sesion {
  fecha: string; sesion?: number; modulo?: string; modulo_nombre?: string; titulo?: string;
  eje?: string; lecturas?: string; ejercicio?: string; nota?: string; sin_taller?: string;
}
export const TALLER = cal as { nombre: string; horario: string; sede: string; acceso: string; calendario_base: string; calendario: Sesion[] };
/** Sábados cancelados (sin_taller sin número de sesión): la sesión de esa fecha no se imparte y el temario avanza. */
const CANCELADAS = new Set(TALLER.calendario.filter((s) => !s.sesion && s.sin_taller).map((s) => s.fecha));
export const SESIONES = TALLER.calendario.filter((s) => s.sesion && !CANCELADAS.has(s.fecha));
export const TOTAL_SESIONES = 24;

const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
export function fechaLarga(iso: string, conDia = true) {
  const [y, m, d] = iso.split('-').map(Number);
  const f = new Date(Date.UTC(y, m - 1, d, 12));
  return `${conDia ? DIAS[f.getUTCDay()] + ' ' : ''}${d} de ${MESES[m - 1]}${y !== 2026 ? ' de ' + y : ''}`;
}
export function hoyMx(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date());
}
/** Próxima sesión (o la de hoy hasta las 13:00) y si hay receso de por medio. */
export function sesionVigente(hoy = hoyMx()) {
  const proxima = SESIONES.find((s) => s.fecha >= hoy) ?? null;
  const anterior = [...SESIONES].reverse().find((s) => s.fecha < hoy) ?? null;
  const recesos = TALLER.calendario.filter((s) => !s.sesion && s.fecha >= hoy && (!proxima || s.fecha < proxima.fecha));
  return { proxima, anterior, recesos, esHoy: proxima?.fecha === hoy };
}
/** Motivo legible de un sábado sin sesión. */
export function esVacacion(s: Sesion) { return (s.sin_taller || '').startsWith('Vacaciones'); }
export function motivoReceso(s: Sesion) {
  if (esVacacion(s)) return 'por vacaciones de invierno';
  const m = (s.sin_taller || '').trim();
  return m ? 'por ' + m.charAt(0).toLowerCase() + m.slice(1) : 'por ajustes en la programación de la sede';
}
/** «el 14 de noviembre», «el 26 de diciembre y el 2 de enero» o, si son más de dos sábados seguidos, «del 12 de diciembre al 2 de enero de 2027». */
export function fechasReceso(r: Sesion[]) {
  if (r.length > 2) return `del ${fechaLarga(r[0].fecha, false)} al ${fechaLarga(r[r.length - 1].fecha, false)}`;
  return 'el ' + r.map((x) => fechaLarga(x.fecha, false)).join(' y el ');
}
export function modulos() {
  const m = new Map<string, { modulo: string; nombre: string; sesiones: Sesion[] }>();
  for (const s of SESIONES) {
    const k = s.modulo!;
    if (!m.has(k)) m.set(k, { modulo: k, nombre: s.modulo_nombre!, sesiones: [] });
    m.get(k)!.sesiones.push(s);
  }
  return [...m.values()];
}
export function lecturas(s: Sesion) {
  return (s.lecturas || '').split(';').map((x) => x.trim().replace(/\.$/, '')).filter(Boolean).map((x) => {
    const i = x.indexOf(',');
    return i > 0 ? { autor: x.slice(0, i).trim(), obra: x.slice(i + 1).trim() } : { autor: x, obra: '' };
  });
}
