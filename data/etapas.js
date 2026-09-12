/* Orden del curso. Cada etapa lista los ids de sus unidades (definidas en los otros archivos de data/). */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };

window.CURSO.etapas = [
  {
    num: 0, titulo: 'Fundamentos (desde cero)',
    desc: 'Lo que necesitas ANTES de abrir el libro: pronombres, el verbo *to be*, por qué el verbo lleva **-s** con he/she/it, para qué sirve *do/does* y cómo se forman el **-ing** y el pasado. Empieza por la presentación de la Clase 1 y sigue con estas mini-lecciones.',
    extra: [{ href: 'clase1.html', tag: 'Clase 1', titulo: 'Presentación: tipos de palabras, To Be y Presente Simple', sub: 'Carrusel interactivo de la primera clase' }],
    unidades: ['f1', 'f2', 'f3', 'f4', 'f5']
  },
  {
    num: 1, titulo: 'Presente y pasado',
    desc: 'Unidades 1–6 de Murphy: presente continuo, presente simple, cuándo usar cada uno, pasado simple y pasado continuo.',
    unidades: ['u01', 'u02', 'u03', 'u04', 'u05', 'u06']
  },
  {
    num: 2, titulo: 'Present perfect y pasado',
    desc: 'Unidades 7–16: *I have done*, *I have been doing*, *for/since*, la diferencia con el pasado simple, y el pasado perfecto.',
    unidades: ['u07', 'u08', 'u09', 'u10', 'u11', 'u12', 'u13', 'u14', 'u15', 'u16']
  },
  {
    num: 3, titulo: 'have, used to y el futuro',
    desc: 'Unidades 17–25: *have / have got*, *used to*, y todas las formas de hablar del futuro: presente para el futuro, *going to*, *will*, *will be doing / will have done*, *when / if*.',
    unidades: ['u17', 'u18', 'u19', 'u20', 'u21', 'u22', 'u23', 'u24', 'u25']
  },
  {
    num: 4, titulo: 'Verbos modales',
    desc: 'Unidades 26–37: *can, could, must, may, might, have to, should, had better, would* y cómo pedir, ofrecer e invitar.',
    unidades: ['u26', 'u27', 'u28', 'u29', 'u30', 'u31', 'u32', 'u33', 'u34', 'u35', 'u36', 'u37']
  },
  {
    num: 5, titulo: 'Condicionales y wish',
    desc: 'Unidades 38–41: *if I do / if I did / if I had known* y todos los usos de *wish*.',
    unidades: ['u38', 'u39', 'u40', 'u41']
  },
  {
    num: 6, titulo: 'Voz pasiva',
    desc: 'Unidades 42–46: *is done / was done*, *be done / been done / being done*, *it is said that…*, *have something done*.',
    unidades: ['u42', 'u43', 'u44', 'u45', 'u46']
  },
  {
    num: 7, titulo: 'Reported speech y preguntas',
    desc: 'Unidades 47–50: *he said that…*, *say / tell*, cómo se forman las preguntas y las preguntas indirectas (*do you know where…?*).',
    unidades: ['u47', 'u48', 'u49', 'u50']
  }
];
