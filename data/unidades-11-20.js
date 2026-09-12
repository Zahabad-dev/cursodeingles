/* Unidades 11–20 (Murphy). */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.u11 = {
  id: 'u11', murphy: 11, titulo: 'How long have you (been)…?',
  sub: 'Algo que empezó en el pasado y sigue ahora: "¿cuánto tiempo llevas…?"',
  teoria: [
    { h: 'Presente vs present perfect', p: 'Para decir **cuánto tiempo** lleva pasando algo, el inglés NO usa el presente.',
      tabla: { cab: ['Presente (ahora)', 'Present perfect (desde cuándo)'], filas: [['Paul **is** in hospital.', "He **has been** in hospital since Monday."], ['We **know** each other very well.', "We **have known** each other for a long time."], ['Do they **have** a car?', 'How long **have they had** their car?'], ["She **is waiting** for somebody.", "She **hasn't been waiting** very long."]] } },
    { h: '¿Por qué no "Paul is in hospital since Monday"?', tipo: 'porque',
      p: 'En español es normal: "Paul está en el hospital desde el lunes". Pero para un inglés *since Monday* habla de un tramo de tiempo que **viene del pasado**, y el presente simple no puede "mirar hacia atrás". Necesita *has been*: "ha estado allí desde el lunes (y sigue)". Regla mental: si en la frase hay *how long, for, since, all day, always* + algo que continúa, usa present perfect.' },
    { h: 'Simple o continuo', p: 'Con *how long* lo normal es el continuo: *I\'ve been learning English since January.* Con verbos de estado, simple: *How long have you known Jane?* Con *live* y *work* valen los dos: *Julia has been living / has lived here for years.* Con **always** siempre simple: *I\'ve always lived in the country.*' },
    { h: "I haven't … since/for", p: 'Para decir cuánto tiempo hace que NO haces algo: **I haven\'t seen Tom since Monday.** **Sarah hasn\'t phoned for ages.**' }
  ],
  ejercicios: [
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '11.1', items: [
      { q: 'Ben is a friend of mine. ___ him very well.', o: ['I know', "I've known"], a: 0 }, { q: 'I like your house. How long ___ here?', o: ['do you live', 'have you lived'], a: 1 },
      { q: "You'll need an umbrella. ___", o: ["It's raining.", "It's been raining."], a: 0 }, { q: 'The weather ___ awful since I arrived.', o: ['is', 'has been'], a: 1 },
      { q: "I'm sorry I'm late. ___ long?", o: ['Are you waiting', 'Have you been waiting'], a: 1 }, { q: 'I met Maria only recently. ___ her very long.', o: ["I don't know", "I haven't known"], a: 1 },
      { q: "That's a very old bike. How long ___ it?", o: ['do you have', 'have you had'], a: 1 }, { q: "I'm not feeling good. ___ ill all day.", o: ["I'm feeling", "I've been feeling"], a: 1 } ] },
    { t: 'write', i: 'Escribe la pregunta.', murphy: '11.2', items: [
      { q: 'Te dicen que Paul está en el hospital. (how long / Paul / be / in hospital?)', a: 'how long has paul been in hospital' },
      { q: 'Jane es amiga de Katherine. (how long / you / know / Katherine?)', a: 'how long have you known katherine' },
      { q: 'La hermana de tu amigo sigue en Australia. (how long / your sister / be / in Australia?)', a: 'how long has your sister been in australia' },
      { q: 'Una mujer enseña inglés. (how long / you / teach / English?)', a: 'how long have you been teaching english|how long have you taught english' },
      { q: 'Tom siempre usa la misma chaqueta. (how long / you / have / that jacket?)', a: 'how long have you had that jacket' },
      { q: 'Ella vive en Chicago. (you / always / live / in Chicago?)', a: 'have you always lived in chicago' } ] },
    { t: 'fill', i: 'Completa las respuestas de B.', murphy: '11.3', items: [
      { q: "A: Paul is in hospital, isn't he? B: Yes, he ___ in hospital since Monday.", a: "has been|'s been" }, { q: 'A: Do you see Lisa often? B: No, I ___ her for three months.', a: "haven't seen|have not seen" },
      { q: 'A: Is Paul married? B: Yes, he ___ married for ten years.', a: "has been|'s been" }, { q: 'A: Do you still play tennis? B: No, I ___ tennis for years.', a: "haven't played|have not played" },
      { q: 'A: Are you waiting for the bus? B: Yes, I ___ for about 20 minutes.', a: "have been waiting|'ve been waiting" }, { q: "A: You know Mel, don't you? B: Yes, we ___ each other a long time.", a: "have known|'ve known" },
      { q: 'A: Do you have a headache? B: Yes, I ___ a headache all morning.', a: "have had|'ve had" }, { q: 'A: Would you like to go to New York one day? B: Yes, I ___ to go to New York. (always / want)', a: "have always wanted|'ve always wanted" } ] }
  ]
};

U.u12 = {
  id: 'u12', murphy: 12, titulo: 'for y since · when…? y how long…?',
  sub: '"for two hours" (periodo) vs "since 8 o\'clock" (punto de inicio).',
  teoria: [
    { h: 'for + periodo / since + inicio', tabla: { cab: ['for (durante / desde hace)', 'since (desde)'], filas: [['two hours, 20 minutes, five days, a long time, six months, ages, years', "8 o'clock, Monday, 12 May, April, 2001, Christmas, lunchtime, I got up, we arrived"], ["We've been waiting **for** two hours.", "We've been waiting **since** 8 o'clock."], ["Sally has been working here **for** six months.", 'Sally has been working here **since** April.']] } },
    { h: '¿Por qué el español confunde for y since?', tipo: 'porque',
      p: 'Porque en español usamos "desde" para los dos: "desde hace dos horas" y "desde las ocho". El inglés separa las ideas: **for** responde "¿cuánto tiempo?" (una cantidad: two hours), **since** responde "¿desde qué momento?" (un punto en el tiempo: 8 o\'clock). Truco: si puedes poner "hace" en español ("desde hace dos horas"), es **for**; si es una fecha/hora/evento, es **since**.' },
    { h: 'Detalles', lista: ['Se puede omitir *for* en afirmativas: *They\'ve been married (for) ten years.* Pero no en negativas: *They haven\'t had a holiday **for** ten years.*', 'En negativas también vale *in*: *They haven\'t had a holiday in ten years.*', 'No se usa *for* + *all…*: *I\'ve lived here all my life* (no *for all my life*).'] },
    { h: 'when…? (pasado) vs how long…? (present perfect)', ej: [["When did it start raining? — It started raining an hour ago.", 'momento'], ["How long has it been raining? — It's been raining for an hour.", 'duración'], ["When did Joe and Kate first meet? — When they were at school.", ''], ["How long have they known each other? — Since they were at school.", '']] },
    { h: "It's … since …", p: '**It\'s two years since I last saw Joe.** (= I haven\'t seen Joe for two years). **How long is it since Mrs Hill died?** (= when did she die?)' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe for o since.', murphy: '12.1', items: [
      { q: "It's been raining ___ lunchtime.", a: 'since' }, { q: 'Paul has lived in Brazil ___ ten years.', a: 'for' }, { q: "We've been sitting here ___ an hour.", a: 'for' },
      { q: 'Kevin has been looking for a job ___ he left school.', a: 'since' }, { q: "I haven't been to a party ___ ages.", a: 'for' }, { q: "I haven't seen him ___ last week.", a: 'since' },
      { q: "Jane's been away ___ Friday.", a: 'since' }, { q: "It hasn't rained ___ a few weeks.", a: 'for' } ] },
    { t: 'choose', i: 'Mira la respuesta y elige la pregunta correcta.', murphy: '12.2', items: [
      { q: '"Ten years ago."', o: ['How long have they been married?', 'When did they get married?'], a: 1 }, { q: '"About five years."', o: ['How long have you had this car?', 'When did you buy this car?'], a: 0 },
      { q: '"Only a few minutes."', o: ['How long have you been waiting?', 'When did you get here?'], a: 0 }, { q: '"September."', o: ['How long have you been doing your course?', 'When did your course start?'], a: 1 },
      { q: '"Last week."', o: ['How long has Anna been in London?', 'When did Anna arrive in London?'], a: 1 } ] },
    { t: 'write', i: 'Completa la segunda oración.', murphy: '12.3', items: [
      { q: "It's been raining since lunchtime. → It started raining ___", a: 'at lunchtime' }, { q: 'Ann and Jess first met years ago. → They\'ve known each other ___', a: 'for years' },
      { q: 'Mark became ill on Sunday. → He has ___ Sunday.', a: 'been ill since' }, { q: "Sarah's been married for a year. → She got ___", a: 'married a year ago' },
      { q: "Your headache started when you woke up. → I've ___ I woke up.", a: 'had a headache since' }, { q: "You started working in a hotel six months ago. → I've been ___", a: 'working in a hotel for six months|working in the hotel for six months' } ] },
    { t: 'write', i: 'Escribe la respuesta de B otra vez usando "It\'s … since …".', murphy: '12.4', items: [
      { q: "No, I haven't had a holiday for five years. → No, it's ___", a: 'five years since i last had a holiday|five years since i had a holiday|been five years since i last had a holiday' },
      { q: "No, I haven't seen Lisa for about a month. → No, it's ___", a: 'about a month since i last saw lisa|about a month since i saw lisa|been about a month since i last saw lisa' },
      { q: "No, I haven't been swimming for ages. → No, it's ___", a: 'ages since i last went swimming|ages since i went swimming|been ages since i last went swimming' } ] }
  ]
};

U.u13 = {
  id: 'u13', murphy: 13, titulo: 'Present perfect y pasado 1',
  sub: '"I have done" (conexión con ahora) vs "I did" (tiempo terminado).',
  teoria: [
    { h: 'La clave: ¿el tiempo está terminado?', p: 'Con un tiempo **terminado** (*yesterday, ten minutes ago, in 1999, when I was a child, last week*) → pasado simple. Sin momento concreto, con resultado ahora → present perfect.',
      ej: [["Tom has lost his key. He can't get in.", 'resultado ahora'], ['Tom lost his key yesterday.', 'momento terminado'], ["It's stopped raining, so we can go out.", ''], ['It stopped raining for a while, but now it\'s raining again.', 'ya no es verdad ahora']] },
    { h: '¿Por qué "I have seen him yesterday" está mal?', tipo: 'porque',
      p: 'El present perfect vive en el **presente**: dice "hasta ahora, esto es así". *Yesterday* vive en el pasado, cerrado. Juntarlos es una contradicción: es como decir "hasta ahora, ayer". Regla infalible: si la frase lleva una palabra de **tiempo pasado concreto** (*ago, yesterday, last…, in 2005, when…*), el verbo va en pasado simple, sin excepción.' },
    { h: 'Comparación', tabla: { cab: ['Present perfect', 'Pasado simple'], filas: [["I've done a lot of work today.", 'I did a lot of work yesterday.'], ["It hasn't rained this week.", "It didn't rain last week."], ['Have you seen Anna this morning? (todavía es la mañana)', 'Did you see Anna this morning? (ya es tarde)'], ["We've been waiting for an hour. (seguimos)", 'We waited (for) an hour. (ya no)']] } },
    { h: 'Preguntas', p: '**When…?** y **What time…?** siempre pasado simple: *When did they arrive?* (no *have they arrived*). Y el present perfect no sirve para contar una historia paso a paso: ahí se usa pasado.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Present perfect si es posible; si no, pasado simple.', murphy: '13.1', items: [
      { q: 'I ___ (play) tennis yesterday afternoon.', a: 'played' }, { q: 'What time ___ (you / go) to bed last night?', a: 'did you go' },
      { q: "___ (you / ever / meet) a famous person?", a: 'have you ever met' }, { q: 'Sofía ___ (buy) a new phone last week.', a: 'bought' },
      { q: "I'm tired. I ___ (not / sleep) well recently.", a: "haven't slept|have not slept" }, { q: 'The Chinese ___ (invent) paper.', a: 'invented' },
      { q: "Where's your key? ___ (you / lose) it?", a: 'have you lost' }, { q: 'When ___ (your parents / get) married?', a: 'did your parents get' } ] },
    { t: 'correct', i: '¿La parte subrayada está bien? Escribe OK o la corrección.', murphy: '13.2', items: [
      { q: "I've lost my key. I can't find it anywhere.", a: 'ok' }, { q: 'Have you seen the news yesterday?', a: 'did you see' },
      { q: 'Shakespeare has written many plays.', a: 'wrote' }, { q: "The weather has been very bad this week.", a: 'ok' },
      { q: 'When has your sister arrived?', a: 'did your sister arrive' }, { q: 'I have finished my homework two hours ago.', a: 'finished|i finished' } ] },
    { t: 'fill', i: 'Present perfect o pasado simple.', murphy: '13.3', items: [
      { q: 'It ___ (stop) raining for a while, but now it\'s raining again.', a: 'stopped' }, { q: "The town is very different now. It ___ (change) a lot.", a: "has changed|'s changed" },
      { q: 'I did German at school, but I ___ (forget) most of it.', a: "have forgotten|'ve forgotten" }, { q: 'The police ___ (arrest) three men, but later they ___ (let) them go. (coma)', a: 'arrested, let|arrested,let' },
      { q: "Where's my bike? It ___ (be) outside, but it's gone now.", a: 'was' }, { q: "'Do you know about Sue?' 'Yes, she ___ (just / get) a new job.'", a: "has just got|'s just got|has just gotten" } ] }
  ]
};

U.u14 = {
  id: 'u14', murphy: 14, titulo: 'Present perfect y pasado 2',
  sub: 'Periodo abierto (present perfect) vs periodo cerrado (pasado).',
  teoria: [
    { h: 'Periodo que sigue vs periodo que terminó', tabla: { cab: ['Present perfect (hasta ahora)', 'Pasado simple (cerrado)'], filas: [
        ["I've done a lot of work **today**.", 'I did a lot of work **yesterday**.'], ["Have you had a holiday **this year**?", 'Did you have a holiday **last year**?'],
        ["Joe **has lived** in Lima for 5 years. (sigue allí)", 'Joe **lived** in Lima for 5 years. (ya no)'], ["I haven't seen Tom **since** Monday.", 'I saw Tom **on** Monday.']] } },
    { h: '¿Por qué "this morning" puede ir con los dos?', tipo: 'porque',
      p: 'Depende de la hora en que hablas. Si son las 11 de la mañana, *this morning* sigue abierto → **Have you seen Anna this morning?** Si son las 5 de la tarde, la mañana ya cerró → **Did you see Anna this morning?** Lo mismo con *today* justo antes de dormir. El tiempo verbal te dice si el hablante siente el periodo como todavía vivo.' },
    { h: 'Personas que ya murieron', tipo: 'tip', p: 'La vida de una persona muerta es un periodo cerrado → pasado simple: *Frida Kahlo painted…* (no *has painted*). Con alguien vivo puede ser present perfect: *My aunt has painted many pictures.*' }
  ],
  ejercicios: [
    { t: 'correct', i: '¿Está bien? Escribe OK o la corrección.', murphy: '14.1', items: [
      { q: "Did you hear the news? Mark has had an accident. (son las 10 pm)", a: 'ok' }, { q: 'My grandfather has died in 2010.', a: 'died' },
      { q: "I have seen Pablo this morning. (son las 8 pm)", a: 'saw|i saw' }, { q: "We've been very busy this week.", a: 'ok' },
      { q: 'Cervantes has written many books.', a: 'wrote' }, { q: "I haven't had breakfast today. (son las 9 am)", a: 'ok' } ] },
    { t: 'write', i: 'Escribe la oración en present perfect o pasado simple.', murphy: '14.2', items: [
      { q: '(it / not / rain / this week)', a: "it hasn't rained this week|it has not rained this week" }, { q: '(the weather / be / cold / recently)', a: 'the weather has been cold recently' },
      { q: '(it / be / cold / last week)', a: 'it was cold last week' }, { q: '(I / not / read / a newspaper / yesterday)', a: "i didn't read a newspaper yesterday" },
      { q: '(I / not / read / a newspaper / today)', a: "i haven't read a newspaper today" }, { q: '(Ana / earn / a lot of money / this year)', a: 'ana has earned a lot of money this year' },
      { q: '(she / not / earn / much / last year)', a: "she didn't earn much last year" } ] },
    { t: 'fill', i: 'Present perfect o pasado simple.', murphy: '14.3', items: [
      { q: "'What's Peru like?' 'I don't know. I ___ (never / be) there.'", a: "have never been|'ve never been" }, { q: 'Mr Clark ___ (work) in a bank for 15 years. Then he gave it up.', a: 'worked' },
      { q: 'Molly lives in Dublin. She ___ (live) there all her life.', a: "has lived|'s lived" }, { q: "'___ (you / go) to the cinema last night?' 'Yes, but it was a mistake. The film was awful.'", a: 'did you go' },
      { q: 'My grandfather ___ (die) before I was born. I ___ (never / meet) him. (coma)', a: 'died, never met|died,never met' }, { q: "I don't know Karen's husband. I ___ (never / meet) him.", a: "have never met|'ve never met" } ] }
  ]
};

U.u15 = {
  id: 'u15', murphy: 15, titulo: 'Pasado perfecto (I had done)',
  sub: 'Lo que ya había pasado ANTES de otro momento del pasado.',
  teoria: [
    { h: 'Situación', p: 'Sarah fue a una fiesta la semana pasada. Paul también fue, pero no se vieron. Paul se fue a las 10.30 y Sarah llegó a las 11. Entonces: **When Sarah arrived at the party, Paul had already gone home.**' },
    { h: 'Forma', p: '**had + participio** (I\'d gone, she\'d finished). Igual para todas las personas. Negativa: *hadn\'t*; pregunta: *Had you…?*' },
    { h: '¿Para qué sirve si ya tengo el pasado simple?', tipo: 'porque',
      p: 'Cuando cuentas una historia en pasado, a veces necesitas **retroceder un paso más**: "cuando llegué, él **ya se había ido**". El pasado perfecto es "el pasado del pasado". Compara: *When Sarah arrived, Paul **went** home* (llegó y ENTONCES él se fue) vs *Paul **had gone** home* (ya no estaba). Sin el pasado perfecto no podrías distinguir esas dos historias.' },
    { h: 'Present perfect vs pasado perfecto', tabla: { cab: ['Present perfect (ahora)', 'Pasado perfecto (entonces)'], filas: [["Who is that woman? I've never seen her before.", "I didn't know who she was. I'd never seen her before."], ["We aren't hungry. We've just had lunch.", "We weren't hungry. We'd just had lunch."], ["The house is dirty. They haven't cleaned it for weeks.", "The house was dirty. They hadn't cleaned it for weeks."]] } }
  ],
  ejercicios: [
    { t: 'write', i: 'Escribe una oración con pasado perfecto usando las palabras.', murphy: '15.1', items: [
      { q: "You went to Sue's house, but she wasn't there. (she / go / out) → She ___", a: 'had gone out|\'d gone out' },
      { q: "You went back to your home town after many years. It wasn't the same. (it / change / a lot) → It ___", a: 'had changed a lot|\'d changed a lot' },
      { q: "I invited Rachel to the party, but she couldn't come. (she / arrange / to do something else) → She ___", a: 'had arranged to do something else|\'d arranged to do something else' },
      { q: "You went to the cinema last night. You got to the cinema late. (the film / already / start) → The film ___", a: 'had already started|\'d already started' },
      { q: "I offered Sue something to eat, but she wasn't hungry. (she / just / have / lunch) → She ___", a: 'had just had lunch|\'d just had lunch' } ] },
    { t: 'fill', i: 'Pasado perfecto o pasado simple.', murphy: '15.3', items: [
      { q: "'Was Paul at the party?' 'No, he ___ (already / leave).'", a: 'had already left|\'d already left' }, { q: "I felt very tired when I got home, so I ___ (go) straight to bed.", a: 'went' },
      { q: "The house was very quiet when I got home. Everybody ___ (go) to bed.", a: 'had gone|\'d gone' }, { q: "Sorry I'm late. The car ___ (break) down on my way here.", a: 'broke' },
      { q: "We were driving along the road when we ___ (see) a car which ___ (break) down, so we ___ (stop) to help. (tres, coma)", a: 'saw, had broken, stopped|saw,had broken,stopped' } ] },
    { t: 'choose', i: 'Elige la oración correcta para la historia.', items: [
      { q: 'Llegué a la estación a las 9.05. El tren salió a las 9.00.', o: ['When I arrived, the train left.', 'When I arrived, the train had left.'], a: 1 },
      { q: 'Sonó el timbre y entonces abrí la puerta.', o: ['When the bell rang, I opened the door.', 'When the bell rang, I had opened the door.'], a: 0 },
      { q: 'No reconocí a Ana: hacía diez años que no la veía.', o: ["I didn't recognise Ana. I didn't see her for ten years.", "I didn't recognise Ana. I hadn't seen her for ten years."], a: 1 } ] }
  ]
};

U.u16 = {
  id: 'u16', murphy: 16, titulo: 'Pasado perfecto continuo (I had been doing)',
  sub: '"Llevábamos media hora jugando cuando empezó a llover."',
  teoria: [
    { h: 'Forma y uso', p: '**had been + -ing**. Una actividad que venía ocurriendo ANTES de un momento del pasado.',
      ej: [["We'd been playing tennis for about half an hour when it started to rain.", ''], ['Ken gave up smoking two years ago. He\'d been smoking for 30 years.', ''], ['I was very tired. I\'d been working hard all day.', 'huella de la actividad']] },
    { h: 'Es el "pasado" del present perfect continuo', tipo: 'porque',
      p: 'Todo lo que aprendiste en la Unidad 9 (*I have been doing*) se mueve un paso hacia atrás: *have* → *had*. Present perfect continuo: **I hope the bus comes soon. I\'ve been waiting for 20 minutes** (ahora). Pasado perfecto continuo: **At last the bus came. I\'d been waiting for 20 minutes** (entonces). Misma idea, otro punto de referencia.' },
    { h: 'Pasado continuo vs pasado perfecto continuo', tabla: { cab: ['was doing (en ese momento)', 'had been doing (antes de ese momento)'], filas: [["It wasn't raining when we went out. The sun was shining. But it **had been raining**, so the ground was wet.", ''], ["Katherine **was sitting** in an armchair resting. She was tired because she **had been working** very hard.", '']] } },
    { h: 'Verbos de estado', tipo: 'ojo', p: 'Sin continuo: *We were good friends. We **had known** each other for years* (no *had been knowing*).' }
  ],
  ejercicios: [
    { t: 'write', i: 'Lee la situación y escribe la oración con pasado perfecto continuo.', murphy: '16.1', items: [
      { q: "I was very tired when I got home. (I / work / hard all day) → I ___", a: "had been working hard all day|'d been working hard all day" },
      { q: "The two boys came into the house. They had a football and they were both very tired. (they / play / football) → They ___", a: "had been playing football|'d been playing football" },
      { q: "I was disappointed when I had to cancel my holiday. (I / look / forward to it) → I ___", a: "had been looking forward to it|'d been looking forward to it" },
      { q: "Ann woke up in the middle of the night. She was frightened. (she / have / a bad dream) → She ___", a: "had been having a bad dream|'d been having a bad dream" } ] },
    { t: 'write', i: 'Completa.', murphy: '16.2', items: [
      { q: 'We played tennis yesterday. We started at 10 and it started raining at 10.30. → We ___ for half an hour when it started to rain. (play)', a: "had been playing|'d been playing" },
      { q: 'I had arranged to meet Tom. I arrived at 10.20 and he arrived at 10.40. → When Tom arrived, I ___ for 20 minutes. (wait)', a: "had been waiting|'d been waiting" },
      { q: 'Sarah started working at a company in 2015 and lost her job in 2020. → When she lost her job, she ___ there for five years. (work)', a: "had been working|'d been working" } ] },
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '16.3', items: [
      { q: "It was very noisy next door. Our neighbours ___ a party.", o: ['were having', 'had been having'], a: 0 }, { q: 'We were good friends. We ___ each other for years.', o: ['had been knowing', 'had known'], a: 1 },
      { q: 'John was on his hands and knees on the floor. He ___ for his contact lens.', o: ['was looking', 'had been looking'], a: 0 }, { q: "When I arrived, everybody was sitting round the table with their mouths full. They ___.", o: ['were eating', 'had been eating'], a: 0 },
      { q: "When I arrived, everybody was sitting round the table and talking. Their mouths were empty, but their stomachs were full. They ___.", o: ['were eating', 'had been eating'], a: 1 }, { q: 'Jim was on the ground. He ___ a football match. He ___ his leg.', o: ['was playing / had broken', 'had been playing / had broken'], a: 1 } ] }
  ]
};

U.u17 = {
  id: 'u17', murphy: 17, titulo: 'have y have got',
  sub: 'Tener: dos formas, y expresiones con "have" (have breakfast, have a shower…).',
  teoria: [
    { h: 'have = have got (posesión, relaciones, enfermedades)', p: 'Las dos significan lo mismo. *have got* es más británico y coloquial.',
      ej: [["They have a new car. / They've got a new car.", ''], ["Lisa has two brothers. / Lisa has got two brothers.", ''], ["I have a headache. / I've got a headache.", '']] },
    { h: 'Negativa y pregunta', tabla: { cab: ['have (con do)', 'have got (sin do)'], filas: [["I don't have a car.", "I haven't got a car."], ['Do you have any children?', 'Have you got any children?'], ["Does she have a laptop?", 'Has she got a laptop?']] } },
    { h: '¿Por qué "have got" no usa do y "have" sí?', tipo: 'porque',
      p: 'En *have got*, el *have* es un **auxiliar** (como en *I have done*), y los auxiliares no necesitan *do*: se les pega el *not* y se invierten solos. En *I have a car*, *have* es un **verbo normal** que significa "tener", y los verbos normales necesitan el ayudante *do*. Lo que NO puedes hacer es mezclar: *"I haven\'t a car"* suena antiguo y *"Do you have got?"* es incorrecto.' },
    { h: 'have got solo en presente', tipo: 'ojo', p: 'En pasado no existe *had got*: *I **had** a car* (no *I had got*), *Did you have…?*, *I didn\'t have…*' },
    { h: 'have para acciones (nunca have got)', p: '*have breakfast / lunch / dinner / a meal / a coffee*, *have a shower / a bath / a rest / a break*, *have a party / a good time / a nice day*, *have an accident / a baby / a look*, *have a dream*. Aquí *have* es acción, así que sí acepta continuo y necesita *do*.',
      ej: [["I'm having a shower.", "no *I've got a shower*"], ["What time do you have lunch?", ''], ["We had a great time.", '']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Escribe la negativa o la pregunta de dos formas (have / have got). Escribe la versión con have got.', murphy: '17.2', items: [
      { q: 'Negativa: Marta / a car', a: "marta hasn't got a car" }, { q: 'Pregunta: you / any brothers', a: 'have you got any brothers' },
      { q: 'Negativa: they / much money', a: "they haven't got much money" }, { q: 'Pregunta: he / a driving licence', a: 'has he got a driving licence|has he got a driving license' } ] },
    { t: 'fill', i: 'Completa con la forma correcta de have (presente o pasado; con o sin do/did).', murphy: '17.3', items: [
      { q: 'Sorry, I ___ (not) time to talk now.', a: "don't have|haven't got" }, { q: "___ (you) a good holiday last summer?", a: 'did you have' },
      { q: 'Luis ___ (not) a phone when he was a child.', a: "didn't have" }, { q: "I'm tired. I ___ (not) a rest all day.", a: "haven't had" },
      { q: 'What time ___ (you) breakfast usually?', a: 'do you have' }, { q: 'Ana can\'t come out tonight. She ___ a headache.', a: 'has|has got|\'s got' } ] },
    { t: 'fill', i: 'Completa con una expresión con have: **have a look, have a break, have a baby, have a party, have a dream, have a good time, have an accident**.', murphy: '17.4', items: [
      { q: "I don't usually remember my dreams, but last night I ___ about you.", a: 'had a dream' }, { q: "Some friends are ___ on Saturday. Are you going?", a: 'having a party' },
      { q: "'Did you enjoy the concert?' 'Yes, we ___.'", a: 'had a good time' }, { q: "We've been working for four hours. Let's ___.", a: 'have a break' },
      { q: 'Sandra is pregnant. She is ___ in March.', a: 'having a baby' }, { q: 'Can I ___ at your newspaper?', a: 'have a look' } ] }
  ]
};

U.u18 = {
  id: 'u18', murphy: 18, titulo: 'used to (do)',
  sub: 'Cosas que hacías o eras antes, y ya no: "antes fumaba".',
  teoria: [
    { h: 'Significado', p: '**I used to do something** = lo hacía habitualmente en el pasado, pero ya no. Sirve para hábitos y también para estados (*used to be, used to have, used to live*).',
      ej: [['I used to play tennis a lot, but I don\'t play much now.', 'antes jugaba mucho'], ['Diane used to travel a lot. These days she doesn\'t go away so often.', ''], ["We used to live in a small village, but now we live in the city.", ''], ["Nicola used to have long hair, but she cut it a while ago.", '']] },
    { h: 'Solo existe en pasado', tipo: 'ojo', p: 'No hay presente *"I use to do"*. Para el presente se usa el presente simple con *usually*: *I usually play tennis* (no *I use to play*).' },
    { h: 'Negativa y pregunta', p: '**didn\'t use to** y **Did you use to…?** (sin la -d, porque *did* ya lleva el pasado, como en Fundamentos 5).',
      ej: [["I didn't use to like him.", '(también: I never used to like him)'], ['Did you use to eat a lot of sweets when you were a child?', '']] },
    { h: '¿Por qué "used to" no es lo mismo que "be used to"?', tipo: 'porque',
      p: 'Son dos expresiones distintas que se parecen por casualidad. **I used to live alone** = antes vivía solo (ya no). **I am used to living alone** = estoy acostumbrado a vivir solo (ahora). La segunda lleva *be* + *-ing*. Fíjate en el verbo *am/is/are*: si está, es "estar acostumbrado"; si no está, es "antes hacía".' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con used to + un verbo adecuado.', murphy: '18.1', items: [
      { q: "Diego ___ a lot of coffee, but he stopped because it was bad for him.", a: 'used to drink' }, { q: "Tania ___ a motorbike, but last year she sold it and bought a car.", a: 'used to have|used to ride' },
      { q: 'We came to live in Monterrey a few years ago. We ___ in Puebla.', a: 'used to live' }, { q: "I rarely eat ice cream now, but I ___ it when I was a child.", a: 'used to eat|used to love|used to like' },
      { q: "Now there's only one shop in the village, but there ___ three.", a: 'used to be' }, { q: "When you lived in New York, ___ to the theatre a lot? (you / go)", a: 'did you use to go' } ] },
    { t: 'write', i: 'Karen hace diez años y hoy. Escribe una oración con used to o didn\'t use to.', murphy: '18.3', items: [
      { q: 'Hace 10 años: "I play the piano." Hoy: "I don\'t play any more." → She ___', a: 'used to play the piano' },
      { q: 'Hace 10 años: "I don\'t like cheese." Hoy: "I love cheese." → She ___', a: "didn't use to like cheese" },
      { q: 'Hace 10 años: "I work in a hotel." Hoy: "I\'m a teacher." → She ___', a: 'used to work in a hotel' },
      { q: 'Hace 10 años: "I have a dog." Hoy: "I don\'t have any pets." → She ___', a: 'used to have a dog' } ] },
    { t: 'choose', i: '¿used to o be used to?', items: [
      { q: 'Antes vivía en Cancún.', o: ['I used to live in Cancún.', 'I am used to living in Cancún.'], a: 0 }, { q: 'Estoy acostumbrado al calor.', o: ['I used to the heat.', "I'm used to the heat."], a: 1 },
      { q: 'Ahora normalmente me levanto temprano.', o: ['I use to get up early.', 'I usually get up early.'], a: 1 } ] }
  ]
};

U.u19 = {
  id: 'u19', murphy: 19, titulo: 'Presente para el futuro (I am doing / I do)',
  sub: 'Planes ya acordados ("I\'m meeting Chris tomorrow") y horarios ("The train leaves at 8").',
  teoria: [
    { h: 'Presente continuo para planes fijos', p: 'Cuando ya **acordaste** hacer algo (tienes cita, boleto, plan con alguien), se usa *I\'m doing* + momento futuro.',
      ej: [["I'm meeting Chris tomorrow. What are you doing on Saturday evening?", 'ya está arreglado'], ["Alex is getting married next month.", ''], ["I'm not working tomorrow, so we can go out.", '']] },
    { h: '¿Por qué un tiempo de "ahora" sirve para el futuro?', tipo: 'porque',
      p: 'Porque para un inglés un plan fijo **ya existe ahora**: la cita está en tu agenda, el boleto está en tu bolsillo. Lo que "está pasando" es el arreglo, no la acción. Por eso el continuo (*I\'m leaving on Friday*) suena a "ya está decidido y organizado", mientras que *I will leave* suena a algo que acabas de decidir o que solo predices. Cuanto más concreto el plan, más natural el presente continuo.' },
    { h: 'Presente simple para horarios y programas', p: 'Trenes, vuelos, cines, clases: cosas con **calendario oficial**.',
      ej: [['My train leaves at 11.30, so I need to be at the station by 11.15.', ''], ['What time does the film start tonight?', ''], ['Tomorrow is Wednesday.', '']] },
    { h: 'Compara', tabla: { cab: ['Continuo (plan personal)', 'Simple (horario)'], filas: [["What time **are you leaving** tomorrow?", "What time **does the train leave** tomorrow?"], ["I'm going to the cinema this evening.", 'The film starts at 8.15.']] } }
  ],
  ejercicios: [
    { t: 'write', i: 'Pregunta a Anna sobre sus planes de vacaciones (presente continuo).', murphy: '19.1', items: [
      { q: '(where / go?)', a: 'where are you going' }, { q: '(how long / stay?)', a: 'how long are you staying' }, { q: '(when / leave?)', a: 'when are you leaving' },
      { q: '(go / alone?)', a: 'are you going alone' }, { q: '(travel / by car?)', a: 'are you travelling by car|are you traveling by car' }, { q: '(where / stay?)', a: 'where are you staying' } ] },
    { t: 'fill', i: 'Presente continuo o presente simple.', murphy: '19.4', items: [
      { q: 'I ___ (go) to the cinema this evening.', a: "am going|'m going" }, { q: 'The film ___ (start) at 8.15.', a: 'starts' },
      { q: 'We ___ (have) a party next Saturday. Would you like to come?', a: "are having|'re having" }, { q: 'The train ___ (not / stop) at Toluca.', a: "doesn't stop|does not stop" },
      { q: 'Lisa ___ (not / come) to the party. She is busy.', a: "isn't coming|is not coming" }, { q: 'What time ___ (the next bus / leave)?', a: 'does the next bus leave' },
      { q: "'What ___ (you / do) tomorrow?' 'I'm meeting some friends.'", a: 'are you doing' }, { q: 'Tomorrow ___ (be) Friday.', a: 'is' } ] }
  ]
};

U.u20 = {
  id: 'u20', murphy: 20, titulo: "I'm going to (do)",
  sub: 'Intenciones ya decididas y cosas que "van a pasar" porque se ve venir.',
  teoria: [
    { h: 'Uso 1: intención decidida', p: '**I am going to do something** = ya decidí hacerlo (tengo la intención).',
      ej: [["'Are you going to eat anything?' 'No, I'm not hungry.'", ''], ["This food looks horrible. I'm not going to eat it.", ''], ["I'm going to buy a new phone next week.", 'ya lo decidí']] },
    { h: 'Uso 2: algo va a pasar (hay señales)', p: 'Cuando la situación actual **anuncia** lo que viene.',
      ej: [['The sky is black. It\'s going to rain.', 'lo ves venir'], ["Look at him! He's going to fall.", ''], ["I feel terrible. I think I'm going to be sick.", '']] },
    { h: '¿Por qué "going to" y no "will" aquí?', tipo: 'porque',
      p: 'Literalmente *going to* = "yendo hacia". Cuando dices *It\'s going to rain* estás diciendo "la situación ya va camino de la lluvia": tienes **evidencia presente**. Y *I\'m going to buy* = "ya voy camino de comprarlo", la decisión ya está tomada. *Will*, en cambio, es una decisión o predicción que nace **en el momento de hablar** (Unidad 23). Regla: ¿lo decidiste antes o lo ves venir? → *going to*.' },
    { h: 'was going to', p: 'Iba a hacerlo, pero no lo hice.', ej: [['We were going to travel by train, but then we decided to drive.', ''], ['I was just going to cross the road when somebody shouted "Stop!"', ''], ['I thought it was going to rain, but it didn\'t.', '']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Escribe la pregunta con going to.', murphy: '20.1', items: [
      { q: 'Tu amigo dice: "I\'ve won some money." (what / do / with it?)', a: 'what are you going to do with it' },
      { q: '"I\'m going to a party tonight." (what / wear?)', a: 'what are you going to wear' },
      { q: '"I\'ve just bought a new phone." (when / use it?)', a: 'when are you going to use it' },
      { q: '"I\'m moving to a new flat." (when / move?)', a: 'when are you going to move' } ] },
    { t: 'fill', i: 'Completa con going to (afirmativo o negativo) y uno de estos verbos: **be, eat, give, lie, rain, wash, watch**.', murphy: '20.2', items: [
      { q: "My hands are dirty. I ___ them.", a: "am going to wash|'m going to wash" }, { q: "What ___ tonight? (you) — Nothing special, just TV.", a: 'are you going to watch|are you going to do' },
      { q: "Look at the sky! It ___.", a: "is going to rain|'s going to rain" }, { q: "I feel very tired. I ___ down for a while.", a: "am going to lie|'m going to lie" },
      { q: "This food smells strange. I ___ it.", a: "am not going to eat|'m not going to eat" }, { q: "Carla is 80 next week. We ___ her a party.", a: "are going to give|'re going to give" } ] },
    { t: 'fill', i: 'Completa con was/were going to y: **buy, call, play, say, travel**.', murphy: '20.4', items: [
      { q: 'We ___ by train, but then we decided to drive.', a: 'were going to travel' }, { q: "I ___ you last night, but I forgot.", a: 'was going to call' },
      { q: "We ___ tennis, but it started raining.", a: 'were going to play' }, { q: "I ___ a new jacket, but it was too expensive.", a: 'was going to buy' },
      { q: "'You interrupted me. What ___?' 'Nothing important.' (you)", a: 'were you going to say' } ] }
  ]
};

})(window.CURSO.unidades);
