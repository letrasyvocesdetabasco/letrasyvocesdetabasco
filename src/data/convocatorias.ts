// Extraído de Convocatorias.astro (rediseño 2026)
export const CONCURSOS_EXTERNOS_DESTACADOS = [
  {
    titulo: 'Premio Internacional de Poesía «Jaime Sabines»',
    organizador: 'Consejo Estatal para las Culturas y las Artes / INBAL',
    genero: 'Poesía Lírica',
    premio: '$100,000 MXN + Publicación',
    cierre: 'Convocatoria Anual Regular',
    enlace: 'https://inba.gob.mx/convocatorias',
    categoria: 'Nacional / Internacional'
  },
  {
    titulo: 'Premio Bellas Artes de Cuento «Amparo Dávila»',
    organizador: 'Instituto Nacional de Bellas Artes y Literatura (INBAL)',
    genero: 'Cuento Fantástico / Breve',
    premio: '$100,000 MXN + Diploma',
    cierre: 'Plataforma Digital INBAL',
    enlace: 'https://inba.gob.mx/convocatorias',
    categoria: 'Nacional'
  },
  {
    titulo: 'Premio Iberoamericano de Novela «Elena Poniatowska»',
    organizador: 'Secretaría de Cultura de la CDMX',
    genero: 'Novela Inédita',
    premio: '$500,000 MXN',
    cierre: 'Convocatoria Iberoamericana',
    enlace: 'https://www.cultura.cdmx.gob.mx/',
    categoria: 'Internacional'
  },
  {
    titulo: 'Directorio Global de Concursos Literarios (Escritores.org)',
    organizador: 'Plataforma Internacional Escritores.org',
    genero: 'Poesía, Novela, Cuento, Ensayo, Teatro',
    premio: 'Diversas Cuantías & Publicaciones',
    cierre: 'Actualización Diaria Permanente',
    enlace: 'https://www.escritores.org/concursos/concursos-1/concursos-literarios',
    categoria: 'Directorio Global'
  }
];

export const RECURSOS_ESCRITORES = [
  {
    nombre: 'INDAUTOR (Registro Público de Derechos de Autor)',
    descripcion: 'Trámite oficial para el registro y protección jurídica de obras literarias y poemarios en México.',
    url: 'https://www.indautor.gob.mx/',
    tipo: 'Legal / Derechos'
  },
  {
    nombre: 'Escritores.org (Concursos & Recursos)',
    descripcion: 'La mayor base de datos hispanohablante de certámenes literarios, becas y asesoría editorial.',
    url: 'https://www.escritores.org/concursos/concursos-1/concursos-literarios',
    tipo: 'Concursos & Guías'
  },
  {
    nombre: 'Sistema de Apoyos a la Creación (SACPC / FONCA)',
    descripcion: 'Becas Jóvenes Creadores, Sistema Nacional de Creadores de Arte y residencias literarias.',
    url: 'https://sistemacreacion.cultura.gob.mx/',
    tipo: 'Becas & Estímulos'
  },
  {
    nombre: 'Diccionario RAE & Corpus del Español',
    descripcion: 'Consultas léxicas, Diccionario Panhispánico de Dudas y gramática académica oficial.',
    url: 'https://dle.rae.es/',
    tipo: 'Herramientas de Lengua'
  }
];

// Convocatorias propias de LVT. Todo dato sale de las bases oficiales (PDF en /public/convocatorias/).
// Las horas van con -06:00 (hora del centro de México, sin horario de verano desde 2022).
export interface ConvocatoriaLVT {
  id: string; titulo: string; subtitulo: string; lema: string; tipo: string; url: string;
  abre: string; cierra: string; abreLargo: string; cierraLargo: string; abreCorto: string; cierraCorto: string;
  resumen: string; tarjeta: string; og: string; pdf: string; cartel: string; cartelWeb: string;
}
export const CONVOCATORIAS_LVT: ConvocatoriaLVT[] = [
  {
    id: 'mujeres-incandescentes',
    titulo: 'Mujeres incandescentes',
    subtitulo: 'Narrativa y Lírica Latinoamericanas · Edición 2027',
    lema: '¿Cuántas historias caben en las palabras que nos enseñaron a callar?',
    tipo: 'Convocatoria internacional · Antología feminista',
    url: '/convocatorias/mujeres-incandescentes/',
    abre: '2026-12-15T00:00:00-06:00',
    cierra: '2027-01-31T23:59:59-06:00',
    abreLargo: 'martes 15 de diciembre de 2026',
    cierraLargo: 'domingo 31 de enero de 2027 a las 23:59 h',
    abreCorto: '15 dic 2026',
    cierraCorto: '31 ene 2027 · 23:59 h',
    resumen: 'Narrativa y lírica que vinculen creación literaria y crítica social feminista. Abierta a escritoras de México, América Latina y el extranjero, mayores de 18 años, con textos en español o en una lengua originaria con su traducción al español.',
    tarjeta: '/assets/convocatorias/mujeres_incandescentes_tarjeta.webp',
    og: '/assets/convocatorias/mujeres_incandescentes_og.jpg',
    pdf: '/convocatorias/Convocatoria_MUJERES_INCANDESCENTES_LVT.pdf',
    cartel: '/convocatorias/Convocatoria_MUJERES_INCANDESCENTES_LVT.jpg',
    cartelWeb: '/assets/convocatorias/mujeres_incandescentes_cartel.webp',
  },
  {
    id: 'plantae-literaria',
    titulo: 'Plantae Literaria',
    subtitulo: 'Antología de Poesía y Narrativa',
    lema: 'Donde las raíces de nuestra tierra florecen en palabra impresa',
    tipo: 'Segunda Antología Literaria Nacional 2026–2027',
    url: '/convocatorias/plantae-literaria/',
    abre: '2026-12-24T00:00:00-06:00',
    cierra: '2027-03-31T23:59:59-06:00',
    abreLargo: 'jueves 24 de diciembre de 2026',
    cierraLargo: 'miércoles 31 de marzo de 2027 a las 23:59 h',
    abreCorto: '24 dic 2026',
    cierraCorto: '31 mar 2027 · 23:59 h',
    resumen: 'Poesía y narrativa inéditas sobre la Flora de México: la ceiba, la nochebuena, el cempasúchil, el cacao, la pitaya y los árboles de nuestra memoria. Abierta a todo público mexicano o extranjero residente en México, mayor de 18 años.',
    tarjeta: '/assets/convocatorias/plantae_literaria_tarjeta.webp',
    og: '/assets/convocatorias/plantae_literaria_og.jpg',
    pdf: '/convocatorias/Convocatoria_PLANTAE_LITERARIA_LVT.pdf',
    cartel: '/convocatorias/Convocatoria_PLANTAE_LITERARIA_LVT.jpg',
    cartelWeb: '/assets/convocatorias/plantae_literaria_cartel.webp',
  },
];
export const convocatoria = (id: string) => CONVOCATORIAS_LVT.find((c) => c.id === id)!;
export type FaseConvocatoria = 'antes' | 'abierta' | 'cerrada';
/** Fase según la fecha (en el servidor, la de la compilación; en el navegador la recalcula convocatoria-reloj.ts). */
export const faseConvocatoria = (c: ConvocatoriaLVT, ahora = Date.now()): FaseConvocatoria =>
  ahora < Date.parse(c.abre) ? 'antes' : ahora <= Date.parse(c.cierra) ? 'abierta' : 'cerrada';
