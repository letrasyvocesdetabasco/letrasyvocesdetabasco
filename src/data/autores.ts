// src/data/autores.ts - Padrón y Membresía Histórica de Letras y Voces de Tabasco, A.C.
// Depuración estatutaria y distinción rigurosa de funciones (Actualización 2026)

export interface Autor {
  id: string;
  nombre: string;
  tratamiento?: string;
  rolGremial: string;
  /** Retrato (archivo de LVT), 600×750 */
  foto?: string;
  esMesaDirectiva?: boolean;
  categoria: 'Mesa Directiva & Órganos Colegiados' | 'Socios Activos & Colaboradores' | 'Expresidentes & Fundadores Históricos';
  generoPrincipal: 'Poesía' | 'Narrativa' | 'Ensayo' | 'Dramaturgia' | 'Multidisciplinario';
  semblanza: string;
  obraRepresentativa: string;
  antologiasParticipadas: string[];
  destacado?: boolean;
  /** Trabajos publicados en revistas, sitios u otros medios: se enlazan, no se reproducen. */
  publicaciones?: Publicacion[];
}

export interface Publicacion {
  titulo: string;
  /** Coautores, revista, volumen, páginas y año. */
  referencia: string;
  resumen?: string;
  enlaces: { texto: string; url: string }[];
}

export const PADRON_AUTORES: Autor[] = [
  // =========================================================================
  // 1. MESA DIRECTIVA CONSTITUCIONAL & COMISIÓN DE HONOR Y JUSTICIA (2026–2029)
  // =========================================================================
  {
    id: 'juan-david-perez-cabrera',
    foto: '/assets/personas/juan-david-perez-cabrera.webp',
    nombre: 'Juan David Pérez Cabrera',
    tratamiento: 'Lic.',
    rolGremial: 'Presidente LVT (2026–2029) · Compilador y Editor',
    esMesaDirectiva: true,
    categoria: 'Mesa Directiva & Órganos Colegiados',
    generoPrincipal: 'Narrativa',
    semblanza: 'Físico, escritor y editor. Presidente de la Sociedad de Escritores «Letras y Voces de Tabasco», A.C. Compilador y diseñador editorial general de «Animalia Literaria».',
    obraRepresentativa: '«Animalia Literaria» (Compilación & Cuento)',
    antologiasParticipadas: ['Animalia Literaria', 'El arte de ser (hacer) LiteArte', 'Caminar sobre raíces', 'Memoria Narrativa y Fotográfica LVT'],
    destacado: true
  },
  {
    id: 'eva-guadalupe-pineda-cruz',
    foto: '/assets/personas/eva-guadalupe-pineda-cruz.webp',
    nombre: 'Eva Guadalupe Pineda Cruz',
    tratamiento: 'Dra.',
    rolGremial: 'Secretaria General LVT (2026–2029) · Poeta y Docente',
    esMesaDirectiva: true,
    categoria: 'Mesa Directiva & Órganos Colegiados',
    generoPrincipal: 'Poesía',
    semblanza: 'Doctora en Educación y docente con 28 años de trayectoria pedagógica. Poeta de honda delicadeza lírica, colaboradora en antologías estatales y coeditora de memorias gremiales.',
    obraRepresentativa: '«La luna y el jaguar»',
    antologiasParticipadas: ['Animalia Literaria', 'Tardes Tabasqueñas de Ópalos y Topacios', 'La Mujer en el Siglo XXI', 'La Navidad que anhelo'],
    destacado: true
  },
  {
    id: 'ana-laura-hernandez-jimenez',
    foto: '/assets/personas/ana-laura-hernandez-jimenez.webp',
    nombre: 'Ana Laura Hernández Jiménez',
    tratamiento: 'Mtra.',
    rolGremial: 'Tesorera LVT (2026–2029) · Compiladora y Ensayista',
    esMesaDirectiva: true,
    categoria: 'Mesa Directiva & Órganos Colegiados',
    generoPrincipal: 'Ensayo',
    semblanza: 'Tesorera de la Sociedad de Escritores Letras y Voces de Tabasco, A.C., compiladora y revisora técnica de la antología «Tardes Tabasqueñas de Ópalos y Topacios».',
    obraRepresentativa: '«Nociones de feminidad»',
    antologiasParticipadas: ['Tardes Tabasqueñas de Ópalos y Topacios', 'La Mujer en el Siglo XXI'],
    destacado: true
  },
  {
    id: 'liliana-chuzeville-cordoba',
    foto: '/assets/personas/liliana-chuzeville-cordoba.webp',
    nombre: 'Liliana Chuzeville Córdoba',
    tratamiento: 'Dra.',
    rolGremial: 'Directora de la Escuela «José Gorostiza» · Expresidenta LVT · Comisión de Honor y Justicia · Delegada Emérita LVT',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Narrativa',
    semblanza: 'Doctora en Criminología, Expresidenta de LVT, titular de la Comisión de Honor y Justicia, Delegada Emérita de la Sociedad de Escritores y Directora General de la Escuela de Escritores «José Gorostiza». Distinguida con las «Palmas de Oro» y «México en tus manos».',
    obraRepresentativa: '«Viaje entre cuentos y canciones»',
    antologiasParticipadas: ['Animalia Literaria (Prólogo)', 'Amarellus', 'Tardes Tabasqueñas', 'La Mujer en el Siglo XXI'],
    destacado: true
  },
  {
    id: 'pragedis-hernandez-garcia',
    foto: '/assets/personas/pragedis-hernandez-garcia.webp',
    nombre: 'Pragedis Hernández García',
    tratamiento: 'Mtra.',
    rolGremial: 'Expresidenta LVT (2022–2026)',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Multidisciplinario',
    semblanza: 'Originaria de Tamulté de las Sabanas. Expresidenta de LVT. Maestra en Innovación Educativa, cuentacuentos y promotora cultural. Compiladora de «Tardes Tabasqueñas» y «La Mujer en el Siglo XXI».',
    obraRepresentativa: '«Oda a la mujer en el siglo XXI»',
    antologiasParticipadas: ['Tardes Tabasqueñas de Ópalos y Topacios', 'La Mujer en el Siglo XXI', 'Animalia Literaria', 'Escuela con sus plumas de ceiba'],
    destacado: true
  },

  // =========================================================================
  // 2. SOCIOS ACTIVOS, AUTORAS Y COLABORADORES PARTICIPANTES (NO MESA DIRECTIVA)
  // =========================================================================
  {
    id: 'juan-manuel-canepa-bertolini',
    foto: '/assets/personas/juan-manuel-canepa-bertolini.webp',
    nombre: 'Juan Manuel Cánepa Bertolini',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Activo LVT · Escritor, Compositor y Promotor Cultural',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Poesía',
    semblanza: 'Compositor musical, conferencista, escritor y miembro activo de la Sociedad de Escritores Letras y Voces de Tabasco, A.C. Autor de tres libros de poesía y reflexiones con destacada presencia en encuentros de lectura.',
    obraRepresentativa: '«Playeros amantes»',
    antologiasParticipadas: ['Animalia Literaria', 'Tardes Tabasqueñas', 'La Mujer en el Siglo XXI'],
    destacado: true
  },
  {
    id: 'maria-de-los-angeles-cervantes',
    foto: '/assets/personas/maria-de-los-angeles-cervantes.webp',
    nombre: 'María de los Ángeles Cervantes Rosas',
    tratamiento: 'Dra.',
    rolGremial: 'Socia Activa LVT · Poeta y Pintora Plástica',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Poesía',
    semblanza: 'Doctora en Ciencias Administrativas (SNI I), catedrática investigadora y socia de LVT. Autora del poemario «A corazón abierto», con cuyas pinturas al óleo ilustra sus propias publicaciones y exposiciones visuales.',
    obraRepresentativa: '«A corazón abierto» (Poemario)',
    antologiasParticipadas: ['A corazón abierto', 'Animalia Literaria', 'La Mujer en el Siglo XXI'],
    destacado: true,
    publicaciones: [
      {
        titulo: 'A corazón abierto',
        referencia: 'Poemario ilustrado con sus propias pinturas al óleo.',
        enlaces: [{ texto: 'Leer el libro en línea', url: '/publicaciones/a-corazon-abierto' }],
      },
    ],
  },
  {
    id: 'paulina-pineda',
    nombre: 'Paulina Pineda',
    rolGremial: 'Socia Activa LVT · Escritora y Promotora Cultural',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Poesía',
    semblanza: 'Escritora y colaboradora activa de la Sociedad de Escritores Letras y Voces de Tabasco, A.C., participante en recitales poéticos, talleres y proyectos colectivos del gremio.',
    obraRepresentativa: '«Voces del Agua»',
    antologiasParticipadas: ['Antologías y Muestras LVT'],
    destacado: true
  },

  // -------------------------------------------------------------------------
  // Socios admitidos en 2026 (acuerdo 042/2026 de la Mesa Directiva, 28 de noviembre de 2026).
  // Semblanzas tomadas de la solicitud, el currículum o la semblanza que entregó cada quien.
  // -------------------------------------------------------------------------
  {
    id: 'victor-manuel-ameca-mena',
    foto: '/assets/personas/victor-manuel-ameca-mena.webp',
    nombre: 'Víctor Manuel Ameca Mena',
    tratamiento: 'Ing.',
    rolGremial: 'Socio Activo LVT · Narrador',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Narrativa',
    semblanza: 'Originario de Villahermosa, Tabasco. Ingeniero ambiental por la Universidad Juárez Autónoma de Tabasco. Apasionado del arte, en especial de la pintura, la escritura, la música y el baile; comenzó a escribir con sus propias canciones, poemas e historias. Socio de LVT desde 2026.',
    obraRepresentativa: '«El ascenso de Báalam» (cuento, en Animalia Literaria)',
    antologiasParticipadas: ['Animalia Literaria'],
  },
  {
    id: 'carlos-manuel-lopez-arellano',
    foto: '/assets/personas/carlos-manuel-lopez-arellano.webp',
    nombre: 'Carlos Manuel López Arellano',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Activo LVT · Físico y divulgador científico',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Ensayo',
    semblanza: 'Licenciado en Física por la Universidad Juárez Autónoma de Tabasco, con estudios de Maestría en Ciencias. Escribe divulgación científica; sus temas son la teoría cuántica de campos, la relatividad general y la mecánica clásica, y es aficionado al estudio de la música académica. Socio de LVT desde 2026.',
    obraRepresentativa: '«Singular Lagrangians and the Faddeev-Jackiw Formalism in Classical Mechanics» (International Journal of Theoretical Physics, 2024)',
    antologiasParticipadas: [],
    publicaciones: [
      {
        titulo: 'Singular Lagrangians and the Faddeev-Jackiw Formalism in Classical Mechanics',
        referencia: 'Con J. M. Paulin-Fuentes y J. M. Cabrera. International Journal of Theoretical Physics, vol. 63, artículo 111 (2024). En inglés.',
        resumen: 'Artículo sobre los lagrangianos singulares de la mecánica clásica, estudiados con el formalismo de Faddeev y Jackiw.',
        enlaces: [
          { texto: 'Leer la versión de acceso libre', url: 'https://arxiv.org/abs/2311.09407' },
          { texto: 'Ver en la revista', url: 'https://doi.org/10.1007/s10773-024-05626-7' },
        ],
      },
      {
        titulo: 'Deducción de las ecuaciones de Maxwell mediante la prueba de Feynman-Dayson y su generalización relativista',
        referencia: 'Con Arias-Jiménez, Manuel-Cabrera y Paulin Fuentes. Journal of Basic Sciences (UJAT), vol. 11, núm. 32, págs. 52–67 (septiembre–diciembre de 2025).',
        resumen: 'Llega a las ecuaciones de Maxwell, las leyes de la electricidad y el magnetismo, por el camino de Feynman, y extiende el resultado al caso relativista.',
        enlaces: [{ texto: 'Leer en la revista', url: 'https://revistajobs.ujat.mx/jobs/en/article/view/6637' }],
      },
    ],
  },
  {
    id: 'edgar-luis-luna-hernandez',
    foto: '/assets/personas/edgar-luis-luna-hernandez.webp',
    nombre: 'Edgar Luis Luna Hernández',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Activo LVT · Físico, docente y divulgador',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Ensayo',
    semblanza: 'Licenciado en Física y pasante de la Maestría en Ciencias Matemáticas por la Universidad Juárez Autónoma de Tabasco. Físico, investigador y docente; elabora material didáctico de física y matemáticas y cultiva la literatura científica, la divulgación y el ensayo académico. Socio de LVT desde 2026.',
    obraRepresentativa: '«The free fall in three physics theories» (coautor; Revista Mexicana de Física E, 2024)',
    antologiasParticipadas: [],
    publicaciones: [
      {
        titulo: 'The free fall in three physics theories',
        referencia: 'Con J. A. Bernal Arroyo y L. E. Ramón Pedrero. Revista Mexicana de Física E, vol. 21, núm. 1, artículo 010214 (2024). En inglés.',
        resumen: 'Compara la caída libre de un cuerpo en tres teorías: la mecánica clásica, la relativista y la cuántica.',
        enlaces: [{ texto: 'Leer en la revista', url: 'https://rmf.smf.mx/ojs/index.php/rmf-e/article/view/6983' }],
      },
    ],
  },
  {
    id: 'natalia-morales-sosa',
    foto: '/assets/personas/natalia-morales-sosa.webp',
    nombre: 'Natalia Morales Sosa',
    tratamiento: 'Dra.',
    rolGremial: 'Socia Activa LVT · Narradora y docente',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Narrativa',
    semblanza: 'Originaria de Cárdenas, Tabasco. Licenciada en Idiomas por la Universidad Juárez Autónoma de Tabasco, con Maestría en Docencia y Educación en Valores y estudios de Doctorado en Educación. Trabaja en la Secretaría de Educación. Socia de LVT desde 2026.',
    obraRepresentativa: '«Mi dulce Caramelo» (cuento, en Animalia Literaria)',
    antologiasParticipadas: ['Animalia Literaria', 'Tardes Tabasqueñas de Ópalos y Topacios'],
  },
  {
    id: 'cecilia-lezama-sarmiento',
    foto: '/assets/personas/cecilia-lezama-sarmiento.webp',
    nombre: 'Cecilia Lezama Sarmiento',
    rolGremial: 'Socia Activa LVT · Escritora, comunicóloga e investigadora',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Poesía',
    semblanza: 'Escritora, comunicóloga e investigadora originaria de Villahermosa, Tabasco. Cultiva la poesía, la prosa lírica, el ensayo y la oratoria, con una mirada intimista sobre la memoria, lo cotidiano y la experiencia interior. Licenciada en Comunicación por la Universidad Juárez Autónoma de Tabasco y maestra en Administración Pública. Socia de LVT desde 2026.',
    obraRepresentativa: '',
    antologiasParticipadas: [],
  },
  {
    id: 'abigail-vazquez-rodriguez',
    nombre: 'Abigail Vázquez Rodríguez',
    rolGremial: 'Socia Activa LVT · Cuentista',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Narrativa',
    semblanza: 'Estudiante de la Licenciatura en Comunicación en la Universidad Juárez Autónoma de Tabasco. Concluyó el Diplomado en Escritura Literaria de Literaria Centro Mexicano de Escritores y cursa diplomados de las cátedras Carlos Fuentes y Rosario Castellanos de la UNAM. Publica en el suplemento cultural «Ventana Sur» del Diario Presente. Socia de LVT desde 2026.',
    obraRepresentativa: '«Instante de vuelo» (cuentos, 2026)',
    antologiasParticipadas: [],
  },
  {
    id: 'jose-luis-ramon-perez',
    nombre: 'José Luis Ramón Pérez',
    tratamiento: 'Prof.',
    rolGremial: 'Socio Activo LVT · Poeta decimista y docente',
    esMesaDirectiva: false,
    categoria: 'Socios Activos & Colaboradores',
    generoPrincipal: 'Poesía',
    semblanza: 'Profesor normalista y licenciado en Psicología Educativa por la Escuela Normal Superior de México; docente de primaria, bachillerato y educación superior, en retiro desde 2010. Fue jefe de redacción de la revista «Nexo Pedagógico» y colaborador de los diarios «Tabasco Hoy» y «Presente». Difunde contenidos literarios en su página «Nexos Literarios». Socio de LVT desde 2026.',
    obraRepresentativa: '',
    antologiasParticipadas: [],
    publicaciones: [
      {
        titulo: 'Nexos Literarios',
        referencia: 'Página personal de contenidos literarios.',
        enlaces: [{ texto: 'Visitar la página', url: 'https://sites.google.com/view/nexosliterios/inicio' }],
      },
    ],
  },

  // =========================================================================
  // 3. EXPRESIDENTES & REFERENTES HISTÓRICOS TUTELARES
  // =========================================================================
  {
    id: 'mario-de-lille',
    nombre: 'Mario de Lille Fuentes (†)',
    tratamiento: 'Arq.',
    rolGremial: 'Socio Fundador 1987 · Primer Presidente LVT · Fundador Escuela Gorostiza',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Ensayo',
    semblanza: 'Eminente arquitecto, catedrático, novelista, dramaturgo, poeta y pilar intelectual de Tabasco. Fundador y primer presidente de LVT en 1987, y creador de la Escuela de Escritores «José Gorostiza» en 2001.',
    obraRepresentativa: '«Nuestro mundo con Clau-dia»',
    antologiasParticipadas: ['Nuestro mundo con Clau-dia', 'Revista Letra Voz'],
    destacado: true
  },
  {
    id: 'guadalupe-azuara-forcelledo',
    nombre: 'Guadalupe Azuara Forcelledo',
    tratamiento: 'Mtra.',
    rolGremial: 'Expresidenta LVT (1994–2000) · Directora Histórica Escuela Gorostiza',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Narrativa',
    semblanza: 'Investigadora literaria, escritora y expresidenta de LVT. Impulsora de las magnas antologías estatales en coedición con la UJAT e ICT y figura tutelar de la formación docente.',
    obraRepresentativa: '«Antología de poesía contemporánea de Tabasco»',
    antologiasParticipadas: ['Primero la voz', 'Antología de poesía contemporánea de Tabasco'],
    destacado: true
  },
  {
    id: 'rebeca-diaz-suarez',
    foto: '/assets/personas/rebeca-diaz-suarez.webp',
    nombre: 'Rebeca Díaz Suárez',
    tratamiento: 'Dra.',
    rolGremial: 'Expresidenta LVT (2013–2016)',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Poesía',
    semblanza: 'Doctora, expresidenta de la Sociedad de Escritores Letras y Voces de Tabasco, A.C., Coordinadora de Admisiones de la Escuela de Escritores «José Gorostiza» (EEJG), catedrática y formadora de generaciones literarias en el Sureste de México.',
    obraRepresentativa: '«Mujer en 3D»',
    antologiasParticipadas: ['La Mujer en el Siglo XXI', 'Memorias Líricas LVT', 'Proyecto Babel'],
    destacado: true
  },
  {
    id: 'eli-manuel-austria-hernandez',
    nombre: 'Elí Manuel Austria Hernández',
    tratamiento: 'Lic.',
    rolGremial: 'Expresidente LVT · Autor y Compilador',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Narrativa',
    semblanza: 'Expresidente de la Sociedad de Escritores «Letras y Voces de Tabasco», A.C. Compilador de la antología «Tardes Tabasqueñas de Ópalos y Topacios» y colaborador editorial.',
    obraRepresentativa: '«Tardes Tabasqueñas de Ópalos y Topacios» (Compilador)',
    antologiasParticipadas: ['Tardes Tabasqueñas de Ópalos y Topacios', 'Amarellus'],
    destacado: true
  },
  {
    id: 'vicente-gomez-montero',
    nombre: 'Vicente Gómez Montero (†)',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Fundador 1987 · Dramaturgo y Narrador Emérito',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Dramaturgia',
    semblanza: 'Uno de los fundadores primordiales de la Sociedad de Escritores en 1987. Dramaturgo, cronista y narrador fundamental con amplia trayectoria escénica y editorial en el sureste mexicano.',
    obraRepresentativa: '«Las puertas del infierno»',
    antologiasParticipadas: ['Las puertas del infierno', 'Amarellus (Prólogo)', 'Primero la voz'],
    destacado: true
  },
  {
    id: 'teodosio-garcia-ruiz',
    nombre: 'Teodosio García Ruiz (†)',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Fundador 1987 · Poeta y Ensayista',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Poesía',
    semblanza: 'Pilar formativo del taller literario inicial y socio fundador de LVT. Autor de «Sin lugar a dudas», voz lírica emblemática de las letras tabasqueñas.',
    obraRepresentativa: '«Sin lugar a dudas»',
    antologiasParticipadas: ['Primero la voz', 'Antología de poesía contemporánea de Tabasco'],
    destacado: true
  },
  {
    id: 'ciprian-cabrera-jasso',
    nombre: 'Ciprián Cabrera Jasso (†)',
    tratamiento: 'Mtro.',
    rolGremial: 'Fundador Emérito · Compilador Histórico',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Poesía',
    semblanza: 'Poeta y compilador señero de la literatura tabasqueña contemporánea. Coordinó la emblemática antología de narrativa «Primero la voz» (1995) en coedición con la UJAT.',
    obraRepresentativa: '«Primero la voz» (Compilación)',
    antologiasParticipadas: ['Primero la voz', 'Antología de poesía contemporánea de Tabasco'],
    destacado: true
  },
  {
    id: 'jesus-de-dios',
    nombre: 'Jesús de Dios («Chucho de Dios») (†)',
    tratamiento: 'Don',
    rolGremial: 'Socio Fundador 1987 · Promotor Cívico-Cultural',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Poesía',
    semblanza: 'Poeta y promotor cultural de entrañable memoria cívica en el gremio literario del Sureste; impulsor del movimiento de talleres autónomos.',
    obraRepresentativa: '«Cantos del Usumacinta»',
    antologiasParticipadas: ['Primero la voz', 'Memorias Fundacionales LVT'],
    destacado: false
  },
  {
    id: 'jorge-priego-martinez',
    nombre: 'Jorge Priego Martínez',
    tratamiento: 'Mtro.',
    rolGremial: 'Socio Fundador 1987 · Cronista Emérito de Villahermosa',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Ensayo',
    semblanza: 'Historiador, folclorista y cronista emérito de la ciudad de Villahermosa. Figura intelectual indispensable en la preservación de la tradición y el habla tabasqueña.',
    obraRepresentativa: '«El habla popular de Tabasco»',
    antologiasParticipadas: ['Primero la voz', 'Antología de narrativa tabasqueña'],
    destacado: true
  },
  {
    id: 'maria-del-carmen-luna-perez',
    nombre: 'María del Carmen Luna Pérez',
    tratamiento: 'Mtra.',
    rolGremial: 'Socia Fundadora 1987 · Docente e Investigadora',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Ensayo',
    semblanza: 'Escritora, docente e investigadora, impulsora clave de la vinculación y proyección académica fundacional de la asociación civil.',
    obraRepresentativa: '«Ensayos del Sureste»',
    antologiasParticipadas: ['Primero la voz', 'Antología de poesía contemporánea de Tabasco'],
    destacado: false
  },
  {
    id: 'margarito-palacios-maldonado',
    nombre: 'Margarito Palacios Maldonado',
    tratamiento: 'Lic.',
    rolGremial: 'Pionero Fundador Escuela de Escritores «José Gorostiza»',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Ensayo',
    semblanza: 'Intelectual y promotor cultural, partícipe indispensable en la gestación y primeros ciclos formativos de la Escuela de Escritores «José Gorostiza» (EEJG).',
    obraRepresentativa: '«Crónicas de formación literaria»',
    antologiasParticipadas: ['Escuela con sus plumas de ceiba', 'Revista Letra Voz'],
    destacado: false
  },
  {
    id: 'fernando-nieto-cadena',
    nombre: 'Fernando Nieto Cadena (†)',
    tratamiento: 'Mtro.',
    rolGremial: 'Catedrático Emérito Histórico EEJG',
    esMesaDirectiva: false,
    categoria: 'Expresidentes & Fundadores Históricos',
    generoPrincipal: 'Poesía',
    semblanza: 'Poeta y psicólogo ecuatoriano-mexicano; formador fundamental de la Escuela de Escritores en las cátedras de Periodismo Cultural y Taller de Ensayo.',
    obraRepresentativa: '«A la orilla del tiempo»',
    antologiasParticipadas: ['Antologías y Cátedras EEJG'],
    destacado: false
  }
];
