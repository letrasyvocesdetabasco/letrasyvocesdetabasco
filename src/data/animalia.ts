// «Animalia Literaria» (2026): datos del libro tomados de los archivos finales de imprenta
// (portada, página legal, prólogo, índice general, colofón y contraportada).
// La numeración «pagina» corresponde al lector en línea: 0 = portada, 1–131 = interior, 132 = contraportada.

export const ANIMALIA = {
  id: 'animalia-literaria',
  titulo: 'Animalia Literaria',
  subtitulo: 'Antología de Narrativa y Lírica',
  sello: 'Sociedad de Escritores «Letras y Voces de Tabasco», A.C.',
  compilador: 'Juan David Pérez Cabrera',
  prologuista: 'Liliana Chuzeville Córdoba',
  edicion: 'Primera edición: agosto de 2026',
  estado: 'Primera edición · presentada el 11 de diciembre de 2026 en la Librería Universitaria UJAT',
  /** Interruptor de la lectura en línea. Abierto en modo solo lectura sin descarga. */
  lecturaAbierta: true,
  avisoLectura: 'Edición completa disponible para lectura gratuita en pantalla. No está disponible para descarga.',
  presentacion: {
    fechaIso: '2026-12-11',
    diaSemana: 'Viernes',
    fecha: '11 de diciembre de 2026',
    hora: '5:00 p. m.',
    sede: 'Librería Universitaria UJAT',
    direccion: 'Av. 27 de Febrero 626, Centro, Villahermosa, Tabasco',
    acceso: 'Entrada libre',
    lema: 'En la mirada de cada animal habita un destello de la Creación',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Librer%C3%ADa+Universitaria+UJAT+Av.+27+de+Febrero+626+Villahermosa',
    programa: [
      { hora: '5:00 p. m.', acto: 'Bienvenida', detalle: 'Conduce: Abigail Vázquez Rodríguez' },
      { hora: '5:05 p. m.', acto: 'Mensaje institucional', detalle: 'Lic. Juan David Pérez Cabrera, Presidente de la Mesa Directiva' },
      { hora: '5:12 p. m.', acto: 'Presentación del libro', detalle: 'Lic. Juan David Pérez Cabrera, compilador y editor' },
      { hora: '5:24 p. m.', acto: 'Voces de Animalia: lecturas', detalle: 'Nadya Vanessa Ortiz Moya · Arlette Alana Pérez Ruiz · Mtro. Juan Manuel Canepa Bertolini · Dra. Natalia Morales Sosa · Dra. María de los Ángeles Cervantes Rosas' },
      { hora: '5:54 p. m.', acto: 'Conversatorio con el público', detalle: 'Diálogo abierto con lectores y autores' },
      { hora: '6:08 p. m.', acto: 'Entrega de reconocimientos', detalle: 'Reconocimientos a los autores participantes' },
      { hora: '6:21 p. m.', acto: 'Clausura y firma de ejemplares', detalle: 'Convivencia y dedicatoria de libros' },
    ],
  },
  portada: '/assets/portadas/animalia_literaria_portada_oficial.webp',
  portadaChica: '/assets/portadas/web/animalia_literaria_portada_oficial.webp',
  imagenSocial: '/assets/portadas/animalia_literaria_og.jpg',
  lector: '/publicaciones/animalia-literaria/leer',
  ficha: '/publicaciones/animalia-literaria',
  totalPaginas: 133,
  contraportada: [
    'Animalia Literaria es una travesía íntima hacia el pulso secreto de la naturaleza. A través del mito, la lírica y la memoria viva, diecinueve textos trazan un puente indómito entre el ser humano y el reino animal: del rugido ancestral del jaguar y el misterio del coyote en el semidesierto, al canto del manatí en los ríos tabasqueños y la noble lealtad del perro guardián.',
    'Entre la contemplación poética y la fuerza del relato, esta antología celebra la belleza sagrada de las criaturas sin artificios, invitando al lector a descubrir que en cada mirada animal palpita un enigma que también nos pertenece.',
  ],
  epigrafe: 'Desde antes de que tus ojos rozaran estas páginas, este libro ya te estaba esperando. Hay un pacto secreto e invisible entre quien busca y quien es hallado; una memoria antigua escrita con la luz del agua, el susurro del viento y la pisada silenciosa de las criaturas.',
  prologoInicio: 'Toda antología es, antes que nada, un encuentro de voces, de miradas y de distintas maneras de comprender el mundo a través de la palabra. Animalia Literaria nace de ese encuentro: diecinueve textos en los que diversos autores se aproximan al universo animal desde la narrativa y la lírica, pero también desde la memoria, la imaginación, la sensibilidad, el conocimiento y la experiencia humana.',
  colofon: '«La palabra es el puente que une la memoria humana con el misterio del mundo.»',
  fichaTecnica: [
    ['Formato', '14 × 21.5 cm, media carta'],
    ['Interior', '131 páginas, 59 de ellas a color'],
    ['Papel', 'Cultural ahuesado de 90 g'],
    ['Encuadernación', 'Rústica, tapa blanda'],
    ['Tipografía', 'EB Garamond'],
    ['Ilustración', 'Cabeceras pintadas al óleo'],
    ['Edición', 'Primera, agosto de 2026'],
    ['Impresión', 'Talleres gráficos de Villahermosa, Tabasco'],
  ] as [string, string][],
};

export interface EntradaIndice { n?: number; titulo: string; autor?: string; pagina: number; paginaImpresa?: string; parte?: 'narrativa' | 'lirica'; seccion?: boolean }

export const INDICE_ANIMALIA: EntradaIndice[] = [
  { titulo: 'Portada', pagina: 0, seccion: true },
  { titulo: 'Portadilla y página legal', pagina: 1, seccion: true },
  { titulo: 'Prólogo', autor: 'Liliana Chuzeville Córdoba', pagina: 7, paginaImpresa: 'vii', seccion: true },
  { titulo: 'Índice general', pagina: 13, seccion: true },
  { titulo: 'Parte I · Narrativa', pagina: 15, paginaImpresa: '1', seccion: true },
  { n: 1, titulo: 'Accidente Desafortunado', autor: 'Juan David Pérez Cabrera', pagina: 17, paginaImpresa: '4', parte: 'narrativa' },
  { n: 2, titulo: 'El ascenso de Báalam', autor: 'Víctor Manuel Ameca Mena', pagina: 21, paginaImpresa: '8', parte: 'narrativa' },
  { n: 3, titulo: 'El eterno guardián', autor: 'Marlene de la Cruz de la O', pagina: 33, paginaImpresa: '20', parte: 'narrativa' },
  { n: 4, titulo: 'Huella', autor: 'Arlette Alana Pérez Ruiz', pagina: 39, paginaImpresa: '26', parte: 'narrativa' },
  { n: 5, titulo: 'Las patitas del jaguar', autor: 'María de los Ángeles Cervantes Rosas', pagina: 43, paginaImpresa: '30', parte: 'narrativa' },
  { n: 6, titulo: 'Lecciones de un rescate', autor: 'Francis Vestali Romero Alcántara', pagina: 51, paginaImpresa: '38', parte: 'narrativa' },
  { n: 7, titulo: 'Mi dulce Caramelo', autor: 'Natalia Morales Sosa', pagina: 57, paginaImpresa: '44', parte: 'narrativa' },
  { n: 8, titulo: 'Mi guardián y compañero', autor: 'Pragedis Hernández García', pagina: 63, paginaImpresa: '50', parte: 'narrativa' },
  { n: 9, titulo: 'Nipaki y Mimatini', autor: 'María de los Ángeles Muñoz Sánchez', pagina: 67, paginaImpresa: '54', parte: 'narrativa' },
  { n: 10, titulo: 'Playeros amantes', autor: 'Juan Manuel Canepa Bertolini', pagina: 73, paginaImpresa: '60', parte: 'narrativa' },
  { n: 11, titulo: 'Viaje entre cuentos y canciones', autor: 'Liliana Chuzeville Córdoba', pagina: 77, paginaImpresa: '64', parte: 'narrativa' },
  { titulo: 'Parte II · Lírica', pagina: 81, paginaImpresa: '67', seccion: true },
  { n: 12, titulo: 'A una libélula', autor: 'Nadya Vanessa Ortiz Moya', pagina: 83, paginaImpresa: '70', parte: 'lirica' },
  { n: 13, titulo: 'Coyote Ancestral', autor: 'Israel Mendoza Vázquez', pagina: 87, paginaImpresa: '74', parte: 'lirica' },
  { n: 14, titulo: 'El jaguar', autor: 'María de los Ángeles Cervantes Rosas', pagina: 91, paginaImpresa: '78', parte: 'lirica' },
  { n: 15, titulo: 'Haikus a Villahermosa', autor: 'Nadya Vanessa Ortiz Moya', pagina: 97, paginaImpresa: '84', parte: 'lirica' },
  { n: 16, titulo: 'La luna y el jaguar', autor: 'Eva Guadalupe Pineda Cruz', pagina: 101, paginaImpresa: '88', parte: 'lirica' },
  { n: 17, titulo: 'Manatí', autor: 'Flor de Liz Marín Hernández', pagina: 105, paginaImpresa: '92', parte: 'lirica' },
  { n: 18, titulo: 'Minino capuchino', autor: 'Ana Luisa Mosqueda Caraveo', pagina: 109, paginaImpresa: '96', parte: 'lirica' },
  { n: 19, titulo: 'Oda a Judith', autor: 'Marlene de la Cruz de la O', pagina: 117, paginaImpresa: '104', parte: 'lirica' },
  { titulo: 'Glosario de autores', pagina: 121, paginaImpresa: '109', seccion: true },
  { titulo: 'Colofón', pagina: 131, seccion: true },
  { titulo: 'Contraportada', pagina: 132, seccion: true },
];

export const TEXTOS_ANIMALIA = INDICE_ANIMALIA.filter((e) => e.n);
export const AUTORES_ANIMALIA = [...new Set(TEXTOS_ANIMALIA.map((e) => e.autor!))];

/** Retratos de los autores invitados que no están en el padrón de socios. Son los mismos del glosario de autores del libro impreso. */
export const RETRATOS_ANIMALIA: Record<string, string> = {
  'Marlene de la Cruz de la O': '/assets/personas/marlene-de-la-cruz-de-la-o.webp',
  'Arlette Alana Pérez Ruiz': '/assets/personas/arlette-alana-perez-ruiz.webp',
  'Francis Vestali Romero Alcántara': '/assets/personas/francis-vestali-romero-alcantara.webp',
  'María de los Ángeles Muñoz Sánchez': '/assets/personas/maria-de-los-angeles-munoz-sanchez.webp',
  'Nadya Vanessa Ortiz Moya': '/assets/personas/nadya-vanessa-ortiz-moya.webp',
  'Israel Mendoza Vázquez': '/assets/personas/israel-mendoza-vazquez.webp',
  'Flor de Liz Marín Hernández': '/assets/personas/flor-de-liz-marin-hernandez.webp',
  'Ana Luisa Mosqueda Caraveo': '/assets/personas/ana-luisa-mosqueda-caraveo.webp',
};

// Crónica de la presentación del 11 de diciembre de 2026 (fotos compartidas por Abigail Vázquez Rodríguez;
// prensa: Diario Presente y su suplemento cultural Ventana Sur, núm. 122, 12-dic-2026).
const FP = '/assets/animalia/presentacion/';
export const CRONICA_ANIMALIA = {
  titulo: 'Así presentamos Animalia Literaria',
  fecha: 'Viernes 11 de diciembre de 2026',
  sede: 'Librería Universitaria UJAT · Villahermosa, Tabasco',
  parrafos: [
    'La tarde del viernes 11 de diciembre, la Librería Universitaria de la Universidad Juárez Autónoma de Tabasco abrió sus puertas a las dieciséis voces de Animalia Literaria. Autoras, autores, lectores y amigos llenaron la sala para celebrar el primer libro de la Mesa Directiva 2026–2029.',
    'Hubo mensaje institucional y presentación del libro, lectura en voz de sus autores, un conversatorio abierto con el público y la entrega de reconocimientos. La conducción estuvo a cargo de Abigail Vázquez Rodríguez.',
  ],
  cifras: [['19', 'textos'], ['16', 'voces'], ['5', 'lecturas en voz alta']] as [string, string][],
  credito: 'Fotografías compartidas por Abigail Vázquez Rodríguez.',
  fotos: [
    { k: '01', t: 'Foto de grupo', d: 'Autoras, autores, invitados y público al cierre de la presentación.', ancho: true },
    { k: '03', t: 'El libro', d: 'Ejemplares de Animalia Literaria en la mesa de presentación.' },
    { k: '04', t: 'La sala', d: 'La Librería Universitaria UJAT, con el público atento.' },
    { k: '06', t: 'La conducción', d: 'Abigail Vázquez Rodríguez, maestra de ceremonias.' },
    { k: '07', t: 'Presentación del libro', d: 'Mensaje y presentación de la antología.', alto: true },
    { k: '05', t: 'Voces en la mesa', d: 'Autoras y autores de la antología, listos para leer.' },
    { k: '08', t: 'Lectura', d: 'Nadya Vanessa Ortiz Moya lee su obra.' },
    { k: '09', t: 'Lectura', d: 'Arlette Alana Pérez Ruiz lee «Huella».' },
    { k: '10', t: 'Lectura', d: 'Juan Manuel Canepa Bertolini lee «Playeros amantes».' },
    { k: '11', t: 'Lectura', d: 'Natalia Morales Sosa lee «Mi dulce Caramelo».' },
    { k: '12', t: 'Lectura', d: 'María de los Ángeles Cervantes Rosas lee su obra.' },
    { k: '13', t: 'Conversatorio', d: 'Risas y anécdotas en el diálogo con el público.' },
    { k: '14', t: 'Conversatorio', d: 'Natalia Morales Sosa responde al público.' },
    { k: '15', t: 'La voz del público', d: 'Una lectora comparte su comentario.' },
    { k: '16', t: 'El público', d: 'Aplausos para las voces de Animalia.' },
    { k: '17', t: 'Reconocimiento', d: 'Nadya Vanessa Ortiz Moya recibe su reconocimiento.' },
    { k: '18', t: 'Reconocimiento', d: 'Natalia Morales Sosa recibe su reconocimiento.' },
    { k: '19', t: 'Reconocimiento', d: 'María de los Ángeles Cervantes Rosas recibe su reconocimiento.' },
    { k: '20', t: 'Con el libro en la mano', d: 'María de los Ángeles Cervantes Rosas, autora de «El jaguar» y «Las patitas del jaguar».' },
    { k: '21', t: 'Con el libro en la mano', d: 'Nadya Vanessa Ortiz Moya, autora de «Haikus a Villahermosa» y «A una libélula».' },
    { k: '02', t: 'Las voces de Animalia', d: 'Autoras y autores con sus reconocimientos.', ancho: true },
  ].map((f) => ({ ...f, src: `${FP}${f.k}.webp`, mini: `${FP}${f.k}_m.webp` })),
  prensa: [
    {
      medio: 'Ventana Sur · suplemento cultural de Diario Presente',
      titulo: 'La fábula de sabernos humanos: Animalia Literaria, de autoría colectiva',
      autor: 'Abigail Vázquez Rodríguez',
      fecha: 'Sábado 12 de diciembre de 2026 · núm. 122, página 7',
      cita: 'Su lectura permite advertir cuánto de nuestra historia depositamos en los animales que escribimos',
      imagen: '/assets/animalia/prensa/ventanasur_resena.jpg',
      portada: '/assets/animalia/prensa/ventanasur_portada.jpg',
      url: 'https://ventanasur.com',
    },
    {
      medio: 'Diario Presente',
      titulo: 'La Sociedad de Escritores Letras y Voces de Tabasco A.C. realizó la presentación del libro Animalia Literaria',
      autor: 'Nota y fotografías',
      fecha: 'Viernes 11 de diciembre de 2026',
      url: 'https://www.facebook.com/share/p/1ANJjxnnzZ/',
    },
  ],
};
