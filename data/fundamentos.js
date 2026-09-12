/* Etapa 0 — Fundamentos A0. Explicaciones del "porqué" antes de entrar al libro. */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.f1 = {
  id: 'f1', tag: 'Fundamentos 1', titulo: 'Pronombres y el verbo "to be"',
  sub: 'I am, you are, he is… El verbo más importante y más irregular del inglés.',
  teoria: [
    { h: 'Los 7 pronombres personales', p: 'En inglés casi siempre hay que decir QUIÉN hace la acción. En español decimos "soy alto" y se entiende que es *yo*; en inglés hay que decir **I am tall**. El pronombre no se puede omitir.',
      tabla: { cab: ['Pronombre', 'Significado', 'Ejemplo'], filas: [
        ['I', 'yo (siempre con mayúscula)', 'I am Erik.'],
        ['you', 'tú / usted / ustedes', 'You are my friend.'],
        ['he', 'él', 'He is a doctor.'],
        ['she', 'ella', 'She is happy.'],
        ['it', 'eso / ello (cosas, animales, clima)', 'It is cold.'],
        ['we', 'nosotros/as', 'We are students.'],
        ['they', 'ellos / ellas', 'They are here.'] ] } },
    { h: '¿Por qué "to be" tiene tres formas (am / is / are)?', tipo: 'porque',
      p: 'Todos los verbos del inglés moderno son muy simples: casi no cambian. La única gran excepción es **be**, porque es el verbo más antiguo y más usado del idioma, y conservó formas viejas. En español pasa igual: *ser* es el verbo más irregular (soy, eres, es, somos…). Regla práctica: **am** solo con *I*, **is** con una sola persona o cosa (he/she/it), **are** con todo lo demás (you/we/they).' },
    { h: '"To be" = SER y también ESTAR', tipo: 'tip',
      p: 'El inglés no distingue entre ser y estar. **She is a teacher** (es) y **She is at home** (está) usan el mismo verbo. El contexto lo aclara.' },
    { h: 'Contracciones (la forma normal al hablar)', p: 'Los ingleses casi nunca dicen *I am*, dicen **I\'m**. La comita (apóstrofo) indica que se quitó una letra.',
      ej: [["I am → I'm", 'yo soy/estoy'], ["you are → you're", 'tú eres/estás'], ["he is → he's", 'él es/está'], ["she is → she's", 'ella es/está'], ["it is → it's", 'es/está (cosa)'], ["we are → we're", 'somos/estamos'], ["they are → they're", 'son/están']] },
    { h: 'Negativo y pregunta', p: 'Con *to be* no hace falta ningún ayudante: para negar se agrega **not** después del verbo, y para preguntar se pone el verbo **antes** del sujeto.',
      ej: [['I am not tired. / I\'m not tired.', 'No estoy cansado.'], ['She is not here. / She isn\'t here.', 'Ella no está aquí.'], ['Are you ready?', '¿Estás listo?'], ['Is he a student?', '¿Él es estudiante?']] }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe am, is o are.', items: [
      { q: 'I ___ from Mexico.', a: 'am' }, { q: 'She ___ a nurse.', a: 'is' }, { q: 'They ___ my brothers.', a: 'are' },
      { q: 'It ___ very hot today.', a: 'is' }, { q: 'You ___ late!', a: 'are' }, { q: 'We ___ in the classroom.', a: 'are' }, { q: 'He ___ my best friend.', a: 'is' } ] },
    { t: 'fill', i: 'Sustituye el nombre por el pronombre correcto (he, she, it, we, they).', items: [
      { q: 'Laura is a teacher. → ___ is a teacher.', a: 'she' }, { q: 'Pedro and I are tired. → ___ are tired.', a: 'we' },
      { q: 'The car is red. → ___ is red.', a: 'it' }, { q: 'My parents are at home. → ___ are at home.', a: 'they' }, { q: 'Carlos is tall. → ___ is tall.', a: 'he' } ] },
    { t: 'write', i: 'Escribe la contracción (ej.: "I am" → "I\'m").', items: [
      { q: 'she is', a: "she's" }, { q: 'we are', a: "we're" }, { q: 'it is', a: "it's" }, { q: 'they are not', a: "they aren't|they're not" }, { q: 'he is not', a: "he isn't|he's not" } ] },
    { t: 'write', i: 'Convierte en pregunta.', items: [
      { q: 'You are happy.', a: 'are you happy' }, { q: 'She is a doctor.', a: 'is she a doctor' }, { q: 'They are at school.', a: 'are they at school' }, { q: 'It is cold.', a: 'is it cold' } ] }
  ]
};

U.f2 = {
  id: 'f2', tag: 'Fundamentos 2', titulo: 'La -s de tercera persona',
  sub: '¿Por qué "I work" pero "he works"? La regla más importante del presente simple.',
  teoria: [
    { h: 'La regla', p: 'En presente simple el verbo es igual para todos… **excepto con he, she, it**, que le agregan una **-s** al final.',
      tabla: { cab: ['Sujeto', 'work', 'eat', 'live'], filas: [['I / you / we / they', 'work', 'eat', 'live'], ['he / she / it', 'work**s**', 'eat**s**', 'live**s**']] } },
    { h: '¿Por qué existe esa -s?', tipo: 'porque',
      p: 'Hace mil años el inglés tenía terminaciones para todas las personas, como el español (trabaj**o**, trabaj**as**, trabaj**a**, trabaj**amos**…). Con el tiempo las fue perdiendo TODAS menos una: la de tercera persona singular. Esa **-s** es el último "resto" de aquel sistema. Piénsalo así: en español el verbo cambia 6 veces; en inglés solo cambia 1 vez, y esa vez es con he/she/it. Es la marca que dice "hablo de OTRA persona o cosa, no de mí ni de ti".' },
    { h: 'Ortografía: cuándo es -es o -ies', p: 'La -s se agrega directamente, salvo tres casos:',
      lista: ['Si el verbo termina en **-s, -sh, -ch, -x, -o** → se agrega **-es** (para poder pronunciarlo): pass → pass**es**, wash → wash**es**, watch → watch**es**, fix → fix**es**, go → go**es**, do → do**es**.',
              'Si termina en **consonante + y** → cambia a **-ies**: study → stud**ies**, try → tr**ies**, fly → fl**ies**.',
              'Si termina en **vocal + y** → solo -s: play → play**s**, enjoy → enjoy**s**.',
              'Irregular: **have → has**.'] },
    { h: 'Pronunciación de la -s', tipo: 'tip', p: 'Suena /s/ después de sonidos "secos" (work**s**, eat**s**), /z/ después de sonidos "con voz" (live**s**, play**s**) y /iz/ cuando se agrega -es (watch**es**, pass**es**). No te preocupes por perfeccionarlo ahora; lo importante es escribirla.' },
    { h: 'Error típico del hispanohablante', tipo: 'ojo', p: 'Olvidar la -s: *"She work in a bank"* ✗ → **She works in a bank** ✓. Y ponerla donde no va: *"They works"* ✗ → **They work** ✓. Solo he/she/it (o cualquier nombre que puedas reemplazar por he/she/it: *my mother*, *the dog*, *Carlos*).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe el verbo con o sin -s según el sujeto.', items: [
      { q: 'My sister ___ (live) in Monterrey.', a: 'lives' }, { q: 'I ___ (like) coffee.', a: 'like' }, { q: 'The bus ___ (stop) here.', a: 'stops' },
      { q: 'We ___ (speak) Spanish.', a: 'speak' }, { q: 'Carlos ___ (work) at night.', a: 'works' }, { q: 'They ___ (eat) tacos on Fridays.', a: 'eat' }, { q: 'It ___ (rain) a lot here.', a: 'rains' } ] },
    { t: 'fill', i: 'Ortografía: escribe la forma para he/she/it.', items: [
      { q: 'watch → he ___', a: 'watches' }, { q: 'study → she ___', a: 'studies' }, { q: 'go → it ___', a: 'goes' }, { q: 'play → he ___', a: 'plays' },
      { q: 'have → she ___', a: 'has' }, { q: 'fix → he ___', a: 'fixes' }, { q: 'try → she ___', a: 'tries' }, { q: 'do → he ___', a: 'does' } ] },
    { t: 'choose', i: '¿Cuál es correcta?', items: [
      { q: 'Mi mamá cocina muy bien.', o: ['My mother cook very well.', 'My mother cooks very well.'], a: 1 },
      { q: 'Ellos viven en Puebla.', o: ['They lives in Puebla.', 'They live in Puebla.'], a: 1 },
      { q: 'El perro duerme mucho.', o: ['The dog sleeps a lot.', 'The dog sleep a lot.'], a: 0 },
      { q: 'Yo estudio inglés.', o: ['I studies English.', 'I study English.'], a: 1 } ] }
  ]
};

U.f3 = {
  id: 'f3', tag: 'Fundamentos 3', titulo: 'do / does: negaciones y preguntas',
  sub: '¿Por qué el inglés necesita un "ayudante" para negar y preguntar?',
  teoria: [
    { h: 'El problema', p: 'En español negamos poniendo "no" delante: *no trabajo*. En inglés NO se puede decir *"I not work"*. Y para preguntar, en español basta con la entonación: *¿trabajas?*. En inglés tampoco se puede decir *"Work you?"*.' },
    { h: '¿Por qué hace falta "do"?', tipo: 'porque',
      p: 'El inglés tiene una regla oculta: en negativas y preguntas hay que "mover" un verbo auxiliar (be, have, can, will…) antes del sujeto o pegarle el *not*. Pero el presente simple (work, eat, live) **no tiene auxiliar**. Solución: el inglés inventó un ayudante vacío, **do**, que no significa nada; solo existe para cargar el *not* y para ponerse delante en las preguntas. Por eso *do* aparece en negativas y preguntas, pero NO en afirmativas.' },
    { h: 'Y "does" = do + la -s de tercera persona', tipo: 'porque',
      p: 'Recuerda que con he/she/it el verbo lleva -s. En negativas y preguntas la -s **se la queda el ayudante** (do → do**es**) y el verbo principal vuelve a su forma base. La -s solo puede aparecer UNA vez en la frase: *She works* → *She does**n\'t** work* (la -s está en does, ya no en work).',
      ej: [['She works here.', 'Ella trabaja aquí.'], ["She doesn't work here.", 'Ella no trabaja aquí.'], ['Does she work here?', '¿Ella trabaja aquí?'], ['I work here. → I don\'t work here. → Do you work here?', 'sin -s en ningún lado']] },
    { h: 'Estructura', tabla: { cab: ['', 'Afirmativo', 'Negativo', 'Pregunta'], filas: [
        ['I / you / we / they', 'work', "don't work", 'Do you work?'], ['he / she / it', 'work**s**', "doesn't work", 'Does she work?'] ] } },
    { h: 'Respuestas cortas', tipo: 'tip', p: 'Se responde con el mismo ayudante: *Do you like pizza?* → **Yes, I do. / No, I don\'t.** *Does he smoke?* → **Yes, he does. / No, he doesn\'t.**' },
    { h: 'Con "to be" NO se usa do', tipo: 'ojo', p: '*Be* ya es auxiliar por sí mismo: **Are you tired?** (no *Do you are tired?*), **She isn\'t here** (no *She doesn\'t is here*).' }
  ],
  ejercicios: [
    { t: 'fill', i: "Escribe don't o doesn't.", items: [
      { q: 'I ___ like fish.', a: "don't" }, { q: 'She ___ live here.', a: "doesn't" }, { q: 'We ___ have a car.', a: "don't" },
      { q: 'It ___ work.', a: "doesn't" }, { q: 'My father ___ speak English.', a: "doesn't" }, { q: 'They ___ study on Sundays.', a: "don't" } ] },
    { t: 'write', i: 'Haz la pregunta con do o does.', items: [
      { q: 'you / like / coffee', a: 'do you like coffee' }, { q: 'she / work / here', a: 'does she work here' }, { q: 'they / live / in Mexico', a: 'do they live in mexico' },
      { q: 'he / play / football', a: 'does he play football' }, { q: 'the shop / open / at 9', a: 'does the shop open at 9' } ] },
    { t: 'correct', i: '¿Está bien? Escribe OK o la frase corregida.', items: [
      { q: 'She doesn\'t works here.', a: "she doesn't work here" }, { q: 'Do you speak English?', a: 'ok' }, { q: 'I not like tea.', a: "i don't like tea" },
      { q: 'Does he lives in Cancún?', a: 'does he live in cancun' }, { q: 'They don\'t have a dog.', a: 'ok' }, { q: 'Do she likes music?', a: 'does she like music' } ] }
  ]
};

U.f4 = {
  id: 'f4', tag: 'Fundamentos 4', titulo: 'La forma -ing',
  sub: 'Cómo se escribe (make → making, run → running) y para qué sirve.',
  teoria: [
    { h: '¿Qué es -ing?', p: 'Es la terminación que equivale a **-ando / -iendo** en español: work**ing** = trabaj**ando**, eat**ing** = com**iendo**. Se usa con *am/is/are* para decir lo que está pasando ahora: **I am working** = estoy trabajando.' },
    { h: '¿Por qué se necesita "am/is/are" + -ing?', tipo: 'porque',
      p: 'La palabra *working* sola es como *trabajando* sola: no dice quién ni cuándo. Necesita un verbo que "sostenga" el tiempo: en español *estoy* trabajando, en inglés *I am* working. Por eso el presente continuo siempre son DOS piezas: **be + -ing**. Si olvidas el *be*, la frase queda coja: *"I working"* ✗.' },
    { h: 'Reglas de ortografía', lista: [
      'Normal: agrega -ing → work**ing**, play**ing**, read**ing**.',
      'Termina en **-e** muda: quita la e → mak**ing**, com**ing**, writ**ing**, danc**ing**. (Excepción: be → be**ing**, see → see**ing**.)',
      'Palabra corta de **1 sílaba** que termina en consonante-vocal-consonante: **dobla** la última letra → ru**nn**ing, si**tt**ing, sto**pp**ing, swi**mm**ing, ge**tt**ing. (No se doblan w, x, y: play**ing**, fix**ing**.)',
      'Termina en **-ie**: cambia a **-ying** → lie → l**ying**, die → d**ying**.'] },
    { h: '¿Por qué se dobla la consonante?', tipo: 'porque', p: 'Para proteger el sonido de la vocal. *Hoping* (con una p) viene de *hope* y la o suena larga "hóup"; *hopping* (con dos p) viene de *hop* y la o suena corta "hop". La doble consonante avisa: "la vocal anterior es corta".' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe la forma -ing.', items: [
      { q: 'make → ___', a: 'making' }, { q: 'run → ___', a: 'running' }, { q: 'study → ___', a: 'studying' }, { q: 'sit → ___', a: 'sitting' },
      { q: 'write → ___', a: 'writing' }, { q: 'play → ___', a: 'playing' }, { q: 'lie → ___', a: 'lying' }, { q: 'swim → ___', a: 'swimming' }, { q: 'come → ___', a: 'coming' }, { q: 'open → ___', a: 'opening' } ] },
    { t: 'fill', i: 'Completa con am / is / are + -ing.', items: [
      { q: 'I ___ (eat) breakfast.', a: 'am eating' }, { q: 'She ___ (sleep).', a: 'is sleeping' }, { q: 'They ___ (play) football.', a: 'are playing' },
      { q: 'We ___ (watch) TV.', a: 'are watching' }, { q: 'It ___ (rain).', a: 'is raining' }, { q: 'You ___ (read) a book.', a: 'are reading' } ] },
    { t: 'correct', i: '¿Está bien? Escribe OK o corrige.', items: [
      { q: 'I working now.', a: 'i am working now' }, { q: 'She is runing.', a: 'she is running' }, { q: 'They are making dinner.', a: 'ok' }, { q: 'He is writeing a letter.', a: 'he is writing a letter' } ] }
  ]
};

U.f5 = {
  id: 'f5', tag: 'Fundamentos 5', titulo: 'El pasado: -ed, irregulares y was/were',
  sub: 'Cómo se forma el pasado y por qué hay verbos "rebeldes".',
  teoria: [
    { h: 'Verbos regulares: -ed', p: 'La mayoría de los verbos forman el pasado agregando **-ed**, y es la MISMA forma para todas las personas (aquí no hay -s de tercera persona).',
      ej: [['I worked / she worked / they worked', 'trabajé / trabajó / trabajaron'], ['play → played', 'jugar'], ['want → wanted', 'querer']] },
    { h: 'Ortografía del -ed', lista: ['Termina en -e: solo agrega -d → liv**ed**, danc**ed**.', 'Consonante + y → -ied: stud**ied**, tr**ied**. (vocal + y: play**ed**)', '1 sílaba consonante-vocal-consonante: dobla → sto**pp**ed, pla**nn**ed.'] },
    { h: '¿Por qué hay verbos irregulares?', tipo: 'porque',
      p: 'Los verbos irregulares (go → went, eat → ate, see → saw) son los verbos **más antiguos y más usados**. Cuando una palabra se usa millones de veces al día, la gente la memoriza tal cual y no la "regulariza". Por eso los irregulares son casi todos verbos básicos: ser, ir, tener, hacer, decir, ver, comer… En español pasa lo mismo: *fui, tuve, hice, dije, vi*. La buena noticia: son unos 100 de uso frecuente y se aprenden con la práctica. Tienes la lista completa en el PDF del curso.' },
    { h: 'Los 15 irregulares que más vas a usar', tabla: { cab: ['Base', 'Pasado', 'Significado'], filas: [
        ['go', 'went', 'ir'], ['have', 'had', 'tener'], ['do', 'did', 'hacer'], ['say', 'said', 'decir'], ['make', 'made', 'hacer/fabricar'],
        ['get', 'got', 'obtener/conseguir'], ['see', 'saw', 'ver'], ['come', 'came', 'venir'], ['take', 'took', 'tomar'], ['know', 'knew', 'saber'],
        ['think', 'thought', 'pensar'], ['give', 'gave', 'dar'], ['eat', 'ate', 'comer'], ['buy', 'bought', 'comprar'], ['write', 'wrote', 'escribir'] ] } },
    { h: 'El pasado de "to be": was / were', p: '**was** con I/he/she/it, **were** con you/we/they. Como *be* es auxiliar, niega con *not* y pregunta invirtiendo: *She wasn\'t here. Were you tired?*' },
    { h: 'Negativas y preguntas: did', tipo: 'porque', p: 'Igual que *do/does* en presente, el pasado usa el ayudante **did** (= do en pasado). Y como *did* ya lleva el pasado, el verbo principal **vuelve a su forma base**: *I went* → *I did**n\'t** go* (no *didn\'t went*). El tiempo solo se marca UNA vez en la frase.',
      ej: [['She went to Cancún.', 'Fue a Cancún.'], ["She didn't go to Cancún.", 'No fue a Cancún.'], ['Did she go to Cancún?', '¿Fue a Cancún?']] }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe el pasado del verbo.', items: [
      { q: 'work → ___', a: 'worked' }, { q: 'go → ___', a: 'went' }, { q: 'study → ___', a: 'studied' }, { q: 'stop → ___', a: 'stopped' }, { q: 'have → ___', a: 'had' },
      { q: 'see → ___', a: 'saw' }, { q: 'live → ___', a: 'lived' }, { q: 'buy → ___', a: 'bought' }, { q: 'eat → ___', a: 'ate' }, { q: 'play → ___', a: 'played' } ] },
    { t: 'fill', i: 'Escribe was o were.', items: [
      { q: 'I ___ at home yesterday.', a: 'was' }, { q: 'They ___ very tired.', a: 'were' }, { q: 'She ___ happy.', a: 'was' }, { q: 'We ___ in Guadalajara last week.', a: 'were' }, { q: '___ you at the party?', a: 'were' } ] },
    { t: 'write', i: 'Escribe la negativa (usa didn\'t).', items: [
      { q: 'I saw the film.', a: "i didn't see the film" }, { q: 'She bought a car.', a: "she didn't buy a car" }, { q: 'They went to school.', a: "they didn't go to school" }, { q: 'He worked on Sunday.', a: "he didn't work on sunday" } ] },
    { t: 'write', i: 'Haz la pregunta.', items: [
      { q: 'you / go / to the cinema / yesterday', a: 'did you go to the cinema yesterday' }, { q: 'she / call / you', a: 'did she call you' }, { q: 'they / eat / pizza', a: 'did they eat pizza' } ] }
  ]
};

})(window.CURSO.unidades);
