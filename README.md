# Curso de Inglés Desde Cero

Sitio estático (HTML + CSS + JS, sin build) para dar clases de inglés a hispanohablantes desde nivel A0. Cada unidad explica en español **el porqué** de la regla (por ejemplo, por qué el verbo lleva -s con he/she/it) y trae ejercicios interactivos con corrección automática.

## Estructura del curso

- **Etapa 0 — Fundamentos**: `clase1.html` (presentación carrusel de la primera clase) + 5 mini-lecciones A0 (pronombres y *to be*, la -s de tercera persona, *do/does*, la forma *-ing*, el pasado).
- **Etapas 1–7 — Unidades 1 a 50** siguiendo el orden de *English Grammar in Use* (Murphy, 5.ª ed., págs. 1–100): presente y pasado, present perfect, futuro, modales, condicionales y *wish*, voz pasiva, reported speech y preguntas.

Los ejercicios son originales, escritos en el mismo formato que los del libro (cada ejercicio indica a qué ejercicio de Murphy corresponde en estilo).

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Portada: etapas, unidades y progreso |
| `unidad.html?u=u02` | Página de una unidad (teoría + ejercicios). Ids: `f1`–`f5`, `u01`–`u50` |
| `clase1.html` | Presentación original de la Clase 1 (carrusel) |
| `teacher.html` | Vista del profesor: respuestas guardadas en este navegador |
| `engine.js` | Motor: renderiza unidades, corrige y guarda progreso en `localStorage` |
| `data/etapas.js` | Orden de etapas y unidades |
| `data/fundamentos.js`, `data/unidades-XX-YY.js` | Contenido de cada unidad |
| `styles.css` | Estilos (compartidos con la Clase 1) |
| `Lista-verbos.pdf` | Lista de verbos irregulares |

## Cómo añadir o editar una unidad

Cada unidad es un objeto en `data/`:

```js
U.u02 = {
  id: 'u02', murphy: 2, titulo: 'Presente simple (I do)', sub: '…',
  teoria: [
    { h: 'Título', p: 'Texto con **negrita**, *cursiva* y `código`.', ej: [['English', 'traducción']] },
    { h: '¿Por qué…?', tipo: 'porque', p: '…' },           // tipos: porque | tip | ojo
    { h: 'Tabla', tabla: { cab: ['A', 'B'], filas: [['1', '2']] } }
  ],
  ejercicios: [
    { t: 'fill',    i: 'Instrucción', items: [{ q: 'She ___ (work) here.', a: 'works' }] },
    { t: 'write',   i: '…', items: [{ q: '(what / you / do?)', a: 'what do you do' }] },
    { t: 'correct', i: '…', items: [{ q: "She don't work.", a: "she doesn't work" }] },   // 'ok' si está bien
    { t: 'choose',  i: '…', items: [{ q: 'Water ___ at 100°.', o: ['boils', 'is boiling'], a: 0 }] },
    { t: 'match',   i: '…', opts: ['final a', 'final b'], items: [{ q: 'inicio', a: 1 }] }
  ]
};
```

Las respuestas de texto aceptan varias alternativas separadas por `|`. La comparación ignora mayúsculas, acentos, puntuación final y expande contracciones comunes (*I'm* = *I am*, *don't* = *do not*).

## Correr localmente

```bash
python -m http.server 8123
# abrir http://localhost:8123
```

## Deploy

Vercel, framework "Other", raíz del repo. Cada push a `main` despliega.
