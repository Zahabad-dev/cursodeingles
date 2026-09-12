/* Unidades 41–50 (Murphy). */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.u41 = {
  id: 'u41', murphy: 41, titulo: 'wish',
  sub: 'Todos los usos: wish somebody luck, wish + pasado, wish… would.',
  teoria: [
    { h: 'wish somebody something', p: 'Desear suerte, éxito, feliz cumpleaños…', ej: [["I wish you all the best in your new job.", ''], ["I saw Tim before the exam and he wished me luck.", '']] },
    { h: 'wish vs hope', tipo: 'ojo', p: 'No decimos *I wish you have…*. Para desear que algo pase se usa **hope**: *I hope you have a good time* (no *I wish*). *Wish* + oración siempre habla de algo **irreal o que lamentas**.' },
    { h: 'wish + pasado (presente irreal)', p: 'Unidad 39: *I wish I knew…*, *I wish I had…*, *I wish I could…*', ej: [["I wish I knew what to do about the problem.", ''], ["I wish I could see you tomorrow.", '']] },
    { h: 'wish + pasado perfecto (arrepentimiento)', p: 'Unidad 40: *I wish I\'d known…*', ej: [["I wish I'd known about the party. I would have gone.", ''], ["It was a stupid thing to say. I wish I hadn't said it.", '']] },
    { h: 'I wish … would …', p: 'Queja: quiero que algo **cambie** o que alguien **haga** algo (y no lo hace).',
      ej: [["It's been raining all day. I wish it would stop.", 'ojalá parara'], ["I wish you'd do something instead of just sitting there.", ''], ["I wish you wouldn't keep interrupting me.", '']] },
    { h: '¿Por qué "would" aquí y no "pasado"?', tipo: 'porque',
      p: '*I wish it would stop* pide una **acción o cambio** (algo que alguien o algo "haría"). *I wish + pasado* describe un **estado** que quieres distinto. Compara: *I wish Sarah were here* (estado: no está) vs *I wish Sarah would come* (acción: que venga). Por eso *would* no se usa con uno mismo ni con estados: *I wish I were rich* (no *I wish I would be rich*).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe wish(ed) o hope(d).', murphy: '41.1', items: [
      { q: "I ___ you a pleasant stay in this city.", a: 'wish' }, { q: "Enjoy your holiday. I ___ you have a great time.", a: 'hope' },
      { q: "Goodbye. I ___ you all the best for the future.", a: 'wish' }, { q: "We said goodbye and ___ each other luck in our exams.", a: 'wished' },
      { q: "Congratulations on your new job. I ___ you every success.", a: 'wish' }, { q: "I ___ you'll be able to come to the party.", a: 'hope' } ] },
    { t: 'write', i: 'Escribe oraciones con I wish … would …', murphy: '41.3', items: [
      { q: "It's raining. You want to go out but not in the rain. → I wish ___", a: 'it would stop raining|the rain would stop|it would stop' },
      { q: "You're waiting for Jane. She's late and you're getting impatient. → I wish ___", a: 'she would hurry up|jane would hurry up|she would come|she would arrive' },
      { q: "You're looking for a job, but nobody has offered you one. → I wish ___", a: 'somebody would give me a job|somebody would offer me a job|someone would give me a job' },
      { q: "Brian has been wearing the same clothes for years. → I wish ___", a: 'he would buy some new clothes|brian would buy some new clothes|he would buy new clothes' } ] },
    { t: 'fill', i: 'Pon el verbo en la forma correcta.', murphy: '41.4', items: [
      { q: "It was a stupid thing to say. I wish I ___ (not / say) it.", a: "hadn't said|had not said" }, { q: "I'm fed up with this rain. I wish it ___ (stop).", a: 'would stop' },
      { q: "It's a difficult question. I wish I ___ (know) the answer.", a: 'knew' }, { q: "I should have listened to you. I wish I ___ (take) your advice.", a: "had taken|'d taken" },
      { q: "You're lucky to be going away. I wish I ___ (can) come with you.", a: 'could' }, { q: "I wish you ___ (not / interrupt) me all the time.", a: "wouldn't interrupt|would not interrupt" },
      { q: "Aren't they ready yet? I wish they ___ (hurry up).", a: 'would hurry up' } ] }
  ]
};

U.u42 = {
  id: 'u42', murphy: 42, titulo: 'Pasiva 1 (is done / was done)',
  sub: 'Cuando importa lo que pasa, no quién lo hace.',
  teoria: [
    { h: 'Activa vs pasiva', tabla: { cab: ['Activa (quién hace)', 'Pasiva (qué le pasa a algo)'], filas: [["Somebody **built** this house in 1981.", "This house **was built** in 1981."], ["Somebody **cleans** this room every day.", "This room **is cleaned** every day."]] } },
    { h: 'Forma', p: '**be (en el tiempo que toque) + participio pasado**. Presente: *is/are done*. Pasado: *was/were done*.',
      ej: [["Many accidents are caused by careless driving.", ''], ["I'm not invited to parties very often.", ''], ["How many languages are spoken in Switzerland?", ''], ["We were woken up by a loud noise during the night.", ''], ["'Did anybody call the police?' 'Yes, but nobody was arrested.'", '']] },
    { h: '¿Para qué sirve la pasiva?', tipo: 'porque',
      p: 'Para poner **al principio lo que te interesa**. En *This house was built in 1981* lo importante es la casa; quién la construyó no se sabe o no importa. El inglés usa la pasiva MUCHO más que el español, porque el español tiene otro recurso: el "se" impersonal ("se construyó en 1981", "se habla español"). Regla mental: cuando en español dirías "se + verbo" o "fue + participio", en inglés casi siempre toca pasiva.' },
    { h: 'by = quién lo hizo', p: 'Si quieres decir el autor: *This house was built **by** my grandfather.* *Hamlet was written **by** Shakespeare.*' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con la pasiva de: **cause, damage, hold, invite, make, overtake, show, surround, translate, write**. Presente o pasado.', murphy: '42.1', items: [
      { q: "Many accidents ___ by dangerous driving.", a: 'are caused' }, { q: "Cheese ___ from milk.", a: 'is made' },
      { q: "The roof of the building ___ in a storm a few days ago.", a: 'was damaged' }, { q: "You ___ to the wedding. Why didn't you go?", a: 'were invited' },
      { q: "A cinema is a place where films ___.", a: 'are shown' }, { q: "In the US, elections for president ___ every four years.", a: 'are held' },
      { q: "Originally the book ___ in Spanish, and a few years ago it ___ into English. (coma)", a: 'was written, was translated|was written,was translated' }, { q: "Although we were driving fast, we ___ by a lot of other cars.", a: 'were overtaken' } ] },
    { t: 'write', i: 'Escribe la pregunta en pasiva (presente o pasado).', murphy: '42.2', items: [
      { q: "Ask about glass. (how / make?)", a: 'how is glass made' }, { q: "Ask about television. (when / invent?)", a: 'when was television invented' },
      { q: "Ask about mountains. (how / form?)", a: 'how are mountains formed' }, { q: "Ask about the pyramids. (when / build?)", a: 'when were the pyramids built' },
      { q: "Ask about silver. (what / use for?)", a: 'what is silver used for' } ] },
    { t: 'write', i: 'En vez de somebody / they / people, escribe una oración en pasiva.', murphy: '42.4', items: [
      { q: "Somebody cleans the room every day. → The room ___", a: 'is cleaned every day' }, { q: "They cancelled all flights because of fog. → All flights ___", a: 'were cancelled because of fog|were canceled because of fog' },
      { q: "People don't use this road much. → This road ___", a: "isn't used much|is not used much" }, { q: "Somebody accused me of stealing money. → I ___", a: 'was accused of stealing money' },
      { q: "How do people learn languages? → How ___", a: 'are languages learnt|are languages learned' }, { q: "Somebody warned us not to go out alone. → We ___", a: 'were warned not to go out alone' } ] }
  ]
};

U.u43 = {
  id: 'u43', murphy: 43, titulo: 'Pasiva 2 (be done / been done / being done)',
  sub: 'La pasiva con modales, present perfect y continuos.',
  teoria: [
    { h: 'Infinitivo: be done', p: 'Después de modales y de *going to, have to, want to*: **be + participio**.',
      ej: [["Somebody will clean the room later. → The room will be cleaned later.", ''], ["This room must be cleaned every day.", ''], ["The music was very loud and could be heard from a long way away.", ''], ["A mystery is something that can't be explained.", '']] },
    { h: 'Perfecto: have been done', p: 'Present perfect, pasado perfecto y modales en pasado.',
      ej: [["The room looks nice. It has been cleaned.", ''], ["The room looked nice. It had been cleaned.", ''], ["Have you heard? Two men have been arrested.", ''], ["The car should have been repaired by now.", '']] },
    { h: 'Continuo: being done', p: 'Presente y pasado continuo.',
      ej: [["Somebody is cleaning the room right now. → The room is being cleaned right now.", ''], ["There's somebody walking behind us. I think we're being followed.", ''], ["When I was here a few years ago, a new road was being built.", '']] },
    { h: '¿Por qué la pasiva se ve tan larga?', tipo: 'porque',
      p: 'Porque la pasiva es siempre **el verbo be + participio**, y *be* toma la forma de cualquier tiempo: *is/was/will be/has been/is being*. Truco para no perderse: primero conjuga *be* en el tiempo que quieres, y luego pega el participio. Activa *is cleaning* → *is being cleaned*. Activa *has cleaned* → *has been cleaned*. Activa *will clean* → *will be cleaned*. El participio nunca cambia; lo único que se mueve es *be*.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con la pasiva de: **carry, cause, do, make, repair, send, spend, wake up**. Usa be done / been done / being done según toque.', murphy: '43.1', items: [
      { q: "The situation is serious. Something must ___ before it's too late.", a: 'be done' }, { q: "I haven't received the letter. It might ___ to the wrong address.", a: 'have been sent' },
      { q: "A decision will not ___ until the next meeting.", a: 'be made' }, { q: "Do you think that less money should ___ on weapons?", a: 'be spent' },
      { q: "This road is in very bad condition. It should ___ a long time ago.", a: 'have been repaired' }, { q: "The injured man couldn't walk and had to ___.", a: 'be carried' },
      { q: "I don't mind driving, but I prefer to ___ by other people.", a: 'be driven' }, { q: "Please be quiet. The baby is asleep and doesn't want to ___.", a: 'be woken up' } ] },
    { t: 'write', i: 'Escribe la oración con las palabras entre paréntesis. A veces activa, a veces pasiva.', murphy: '43.2', items: [
      { q: "There's somebody behind us. (I think / we / follow) → I think ___", a: "we're being followed|we are being followed" },
      { q: "This room looks different. (you / paint / the walls?) → Have ___", a: 'you painted the walls' },
      { q: "My car has gone. (it / steal!) → It ___", a: "has been stolen|'s been stolen" },
      { q: "The man next door disappeared six months ago. (nobody / see / since then) → Nobody ___", a: 'has seen him since then' },
      { q: "I was surprised to see her. (I / not / expect / her) → I ___", a: "wasn't expecting her" },
      { q: "The lights were off. (the electricity / cut off) → The electricity ___", a: 'had been cut off|was cut off' } ] },
    { t: 'write', i: 'Escribe la oración en pasiva.', murphy: '43.3', items: [
      { q: "Somebody has cleaned the room. → The room ___", a: 'has been cleaned' }, { q: "They are building a new ring road round the city. → A new ring road ___", a: 'is being built round the city|is being built around the city' },
      { q: "They have built a new hospital near the airport. → A new hospital ___", a: 'has been built near the airport' }, { q: "Somebody is using the computer at the moment. → The computer ___", a: 'is being used at the moment' },
      { q: "They had cancelled the meeting when I arrived. → The meeting ___", a: 'had been cancelled when i arrived|had been canceled when i arrived' } ] }
  ]
};

U.u44 = {
  id: 'u44', murphy: 44, titulo: 'Pasiva 3',
  sub: '"I was given…", "It is said that…", "get" en pasiva, "born".',
  teoria: [
    { h: 'Verbos con dos objetos (give, send, offer, pay, show, teach, tell)', p: 'Se pueden hacer dos pasivas; la más común empieza con **la persona**.',
      ej: [["Somebody gave the police the information. → The police were given the information. / The information was given to the police.", ''], ["I was offered the job, but I refused it.", ''], ["You will be given plenty of time to decide.", ''], ["Have you been shown the new machine?", '']] },
    { h: '¿Por qué "I was given" si en español "me dieron"?', tipo: 'porque',
      p: 'En español no puedes decir "yo fui dado un libro"; el objeto indirecto (me) no puede ser sujeto. En inglés SÍ: cualquier objeto puede ser sujeto de la pasiva, incluida la persona que recibe. Y como el inglés prefiere empezar por la persona, *I was given / I was told / I was asked / I was paid* son muy frecuentes. Traduce mentalmente "me dieron / me dijeron / me pagaron" → *I was given / I was told / I was paid*.' },
    { h: 'being done (-ing pasivo)', p: 'Después de verbos y preposiciones que llevan -ing.', ej: [["I don't like being told what to do.", 'que me digan'], ["I remember being taken to the zoo when I was a child.", ''], ["Steve hates being kept waiting.", '']] },
    { h: 'get + participio', p: 'Coloquial, para cosas que **pasan**, sobre todo accidentes o cambios.', ej: [["There was a fight, but nobody got hurt.", '= was hurt'], ["I don't get invited to many parties.", ''], ["I'm surprised Liz didn't get offered the job.", '']] },
    { h: 'Expresiones con get', tipo: 'tip', p: '*get married, get divorced, get dressed, get changed, get lost* (perderse), *get bored*.' },
    { h: 'born', tipo: 'ojo', p: '**I was born** (pasiva, en pasado). *Where were you born?* (no *Where are you born?*).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con la forma correcta del verbo.', murphy: '44.1', items: [
      { q: "The room ___ (clean) every day.", a: 'is cleaned' }, { q: "I ___ (offer) a job in Monterrey last month.", a: 'was offered' },
      { q: "Where ___ (you / born)?", a: 'were you born' }, { q: "How much ___ (you / pay) for that job?", a: 'were you paid|are you paid' },
      { q: "We ___ (tell) to wait here.", a: 'were told|have been told' }, { q: "Nobody ___ (hurt) in the accident.", a: 'was hurt|got hurt' } ] },
    { t: 'fill', i: 'Completa con being + verbo: **give, invite, keep, knock, stick, treat**.', murphy: '44.2', items: [
      { q: "Steve hates ___ waiting.", a: 'being kept' }, { q: "We went to the party without ___.", a: 'being invited' },
      { q: "I like giving presents and I also like ___ them.", a: 'being given' }, { q: "It's a busy road and I don't like crossing it. I'm afraid of ___ down.", a: 'being knocked' },
      { q: "I'm an adult. I don't like ___ like a child.", a: 'being treated' }, { q: "You can't do anything about ___ in a traffic jam.", a: 'being stuck' } ] },
    { t: 'fill', i: 'Completa con get/got + verbo: **ask, damage, hurt, pay, steal, sting, stop, use**.', murphy: '44.3', items: [
      { q: "There was a fight at the party, but nobody ___.", a: 'got hurt' }, { q: "Alex ___ by a bee while he was sitting in the garden.", a: 'got stung' },
      { q: "How did that window ___?", a: 'get damaged|get broken' }, { q: "My bike ___ last week. I left it outside.", a: 'got stolen' },
      { q: "I ___ by the police on my way home. I was driving too fast.", a: 'got stopped' }, { q: "How often do you ___ in your job?", a: 'get paid' } ] }
  ]
};

U.u45 = {
  id: 'u45', murphy: 45, titulo: 'It is said that… · he is said to… · supposed to',
  sub: '"Se dice que…", "dicen que…", "se supone que…".',
  teoria: [
    { h: 'It is said that… / He is said to…', p: 'Para contar rumores o información general sin decir quién lo dice. Dos formas equivalentes.',
      ej: [["It is said that Henry eats ten eggs a day. / Henry is said to eat ten eggs a day.", 'se dice que'], ["It is believed that the thieves got in through a window. / The thieves are believed to have got in through a window.", '']] },
    { h: 'Verbos que aceptan esta estructura', p: '*alleged, believed, considered, expected, known, reported, said, thought, understood*.', ej: [["The police are looking for a missing boy. He is believed to be wearing a white jacket.", ''], ["The strike started three weeks ago and is expected to end soon.", ''], ["Two people are reported to have been injured.", 'infinitivo perfecto = ya pasó']] },
    { h: '¿Por qué esta estructura tan rara?', tipo: 'porque',
      p: 'Es la pasiva de *people say that he eats…*. El inglés no tiene un "se dice" cómodo como el español, así que convierte *say* en pasiva: *it is said*. Y como al inglés le gusta empezar por la persona (Unidad 44), mueve a *Henry* al principio y el verbo se vuelve infinitivo: *Henry is said to eat*. Cuando lo dicho ya pasó, el infinitivo es perfecto: *is said to have eaten*. Traduce siempre "se dice / dicen / se cree que" → *it is said / he is said to*.' },
    { h: '(be) supposed to', p: 'Dos significados: (1) "dicen que" (*it is said*), (2) "se supone que debe" (lo esperado o planeado, y a veces no ocurre).',
      ej: [["I want to see that film. It's supposed to be good.", 'dicen que es buena'], ["The plan is supposed to be a secret, but everybody knows about it.", 'se supone que'], ["You were supposed to be here at 10. Why are you late?", 'debías'], ["You're not supposed to park here. It's private.", 'no está permitido']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Reescribe la oración empezando como se indica.', murphy: '45.1', items: [
      { q: "It is said that he is 108 years old. → He is said ___", a: 'to be 108 years old' }, { q: "It is expected that the strike will end soon. → The strike is expected ___", a: 'to end soon' },
      { q: "It is reported that two people were injured. → Two people are reported ___", a: 'to have been injured' }, { q: "It is thought that the prisoner escaped by climbing over a wall. → The prisoner is thought ___", a: 'to have escaped by climbing over a wall' },
      { q: "It is alleged that the man drove at 110 miles an hour. → The man is alleged ___", a: 'to have driven at 110 miles an hour' }, { q: "It is believed that the missing man is in Brazil. → The missing man is believed ___", a: 'to be in brazil' } ] },
    { t: 'write', i: 'Escribe oraciones con supposed to be + : **a flower, a secret, a good film, on a diet, very rich**.', murphy: '45.3', items: [
      { q: "I want to see that film. It ___", a: "is supposed to be a good film|'s supposed to be a good film|is supposed to be good" }, { q: "Don't tell anyone about the plan. It ___", a: "is supposed to be a secret|'s supposed to be a secret" },
      { q: "What's that? It ___, but it doesn't look like one.", a: "is supposed to be a flower|'s supposed to be a flower" }, { q: "Sara has three cars and a yacht. She ___", a: "is supposed to be very rich|'s supposed to be very rich" },
      { q: "Should you be eating that cake? I thought you ___", a: 'were supposed to be on a diet' } ] },
    { t: 'fill', i: "Completa con (be) supposed to o (be) not supposed to + : **arrive, block, park, phone, start, work**.", murphy: '45.4', items: [
      { q: "You ___ here. It's private parking.", a: "aren't supposed to park|are not supposed to park" }, { q: "The train ___ at 11.30, but it was an hour late.", a: 'was supposed to arrive' },
      { q: "You ___ this door. It's the emergency exit.", a: "aren't supposed to block|are not supposed to block" }, { q: "Ana ___ me last night, but she didn't.", a: 'was supposed to phone' },
      { q: "What are you doing at work? You ___ today. It's Sunday.", a: "aren't supposed to work|are not supposed to work" }, { q: "The meeting ___ at 9, but nobody was ready.", a: 'was supposed to start' } ] }
  ]
};

U.u46 = {
  id: 'u46', murphy: 46, titulo: 'have something done',
  sub: '"Mandar hacer algo": no lo haces tú, contratas a alguien.',
  teoria: [
    { h: 'La estructura', p: '**have + objeto + participio**: *Lisa had the roof repaired* = Lisa mandó reparar el techo (lo hizo un profesional).',
      tabla: { cab: ['Lo hice yo', 'Lo mandé hacer'], filas: [['Lisa repaired the roof.', 'Lisa had the roof repaired.'], ["I'm going to cut my hair.", "I'm going to have my hair cut."], ['Did you fix the car?', 'Did you have the car fixed?']] } },
    { h: '¿Por qué el orden es "have the roof repaired" y no "have repaired the roof"?', tipo: 'porque',
      p: 'El orden es lo que cambia el significado. *I have repaired the roof* = present perfect: YO lo reparé. *I have the roof repaired* = el techo "queda reparado" por alguien más. La lógica: **have + cosa + estado final**. Es como en español "tengo el coche arreglado" (alguien lo arregló). Si el participio va justo después de *have*, es tiempo verbal; si va después del objeto, es "mandar hacer".' },
    { h: 'get something done', tipo: 'tip', p: 'Más coloquial, mismo significado: *When are you going to get the roof repaired?* *I think you should get your hair cut.*' },
    { h: 'have something done = algo malo te pasó', p: 'También para cosas que **te hicieron** sin que lo pidieras.', ej: [["Paul had his bag stolen on the train.", 'le robaron'], ["Gary had his nose broken in a fight.", 'le rompieron la nariz']] }
  ],
  ejercicios: [
    { t: 'choose', i: '¿Cuál oración describe la imagen?', murphy: '46.1', items: [
      { q: 'Sarah está en la peluquería; una estilista le corta el pelo.', o: ['Sarah is cutting her hair.', 'Sarah is having her hair cut.'], a: 1 },
      { q: 'Bill está arreglando su propia bici en el garaje.', o: ['Bill is repairing his bike.', 'Bill is having his bike repaired.'], a: 0 },
      { q: 'Unos obreros pintan la casa de Ana; ella los mira.', o: ['Ana is painting her house.', 'Ana is having her house painted.'], a: 1 } ] },
    { t: 'write', i: 'Pon las palabras en orden.', murphy: '46.2', items: [
      { q: "We (the house / had / painted) last year.", a: 'had the house painted' }, { q: "Where did you (your hair / have / cut)?", a: 'have your hair cut' },
      { q: "I need to (my eyes / have / tested).", a: 'have my eyes tested' }, { q: "Are you going to (repaired / the roof / have)?", a: 'have the roof repaired' } ] },
    { t: 'write', i: 'Escribe la oración con have something done.', murphy: '46.3', items: [
      { q: "Lisa didn't repair the roof herself. She ___", a: 'had the roof repaired|had it repaired' }, { q: "I didn't cut my hair myself. I ___", a: 'had my hair cut' },
      { q: "They didn't paint the house themselves. They ___", a: 'had the house painted|had it painted' }, { q: "Sue didn't fix her computer herself. She ___", a: 'had her computer fixed|had it fixed' },
      { q: "Somebody stole Paul's bag on the train. Paul ___", a: 'had his bag stolen on the train|had his bag stolen' } ] }
  ]
};

U.u47 = {
  id: 'u47', murphy: 47, titulo: 'Reported speech 1 (he said that…)',
  sub: 'Contar lo que alguien dijo: los verbos "retroceden" un tiempo.',
  teoria: [
    { h: 'Directo vs indirecto', tabla: { cab: ['Estilo directo (palabras exactas)', 'Estilo indirecto (lo cuentas)'], filas: [["Paul said: 'I'm feeling ill.'", 'Paul said (that) he **was** feeling ill.'], ["'I have a new job.'", 'She said she **had** a new job.'], ["'I'll be late.'", 'He said he **would** be late.']] } },
    { h: 'Los cambios', tabla: { cab: ['Directo', 'Indirecto'], filas: [['am / is → ', 'was'], ['are →', 'were'], ['have / has →', 'had'], ['will →', 'would'], ['can →', 'could'], ['do / want / know (presente) →', 'did / wanted / knew (pasado)'], ['did / had (pasado) →', 'did o had done']] } },
    { h: '¿Por qué los verbos retroceden un tiempo?', tipo: 'porque',
      p: 'Porque cuando cuentas lo que alguien dijo, **el momento de decirlo ya pasó**, y el inglés ajusta todos los verbos a esa perspectiva: lo que era presente para él es pasado para ti ahora. El verbo principal *said* está en pasado, y "arrastra" al resto. El español hace lo mismo: "dijo que **estaba** enfermo" (no "dijo que está"). Piensa en ello como mover toda la frase un paso hacia atrás en el tiempo.' },
    { h: 'Cuando no hace falta cambiar', tipo: 'tip', p: 'Si lo que dijo **sigue siendo verdad**, puedes dejar el presente: *Paul said that he\'s feeling ill* (sigue enfermo). Pero si ya no es verdad o pasó tiempo, es obligatorio el pasado: *Sonia said that Joe and Tina were getting married next month* (y se casaron hace tiempo).' },
    { h: 'Pronombres y expresiones de tiempo', p: '*I → he/she*, *my → his/her*, *here → there*, *today → that day*, *tomorrow → the next day*, *now → then*.' }
  ],
  ejercicios: [
    { t: 'write', i: 'Hablaste con unos amigos. Escribe lo que dijeron en estilo indirecto.', murphy: '47.1', items: [
      { q: "Paul: 'I'm feeling ill.' → Paul said that ___", a: 'he was feeling ill' }, { q: "Ana: 'I don't like my job.' → Ana said that ___", a: "she didn't like her job" },
      { q: "Tom: 'I can't come to the party.' → Tom said that ___", a: "he couldn't come to the party" }, { q: "Sara: 'I'll be late.' → Sara said that ___", a: 'she would be late|she\'d be late' },
      { q: "Diego: 'I've bought a new car.' → Diego said that ___", a: 'he had bought a new car|he\'d bought a new car' }, { q: "Marta: 'We're going to Spain in June.' → Marta said that ___", a: 'they were going to spain in june' },
      { q: "Luis: 'I don't have any money.' → Luis said that ___", a: "he didn't have any money" }, { q: "Nora: 'I want to be a doctor.' → Nora said that ___", a: 'she wanted to be a doctor' } ] },
    { t: 'write', i: 'Alguien te dice algo que no esperabas. Completa con "But you said…".', murphy: '47.2', items: [
      { q: "A: That restaurant is expensive. B: Is it? But you said ___ (cheap)", a: 'it was cheap' }, { q: "A: Ana is coming to the party. B: Is she? But you said ___ (not / coming)", a: "she wasn't coming" },
      { q: "A: I'm leaving tomorrow. B: Tomorrow? But you said ___ (next week)", a: 'you were leaving next week' }, { q: "A: Sue likes Tom. B: Does she? But you said ___ (not / like)", a: "she didn't like him" } ] }
  ]
};

U.u48 = {
  id: 'u48', murphy: 48, titulo: 'Reported speech 2',
  sub: 'say vs tell, y cómo reportar preguntas, órdenes y peticiones.',
  teoria: [
    { h: 'say vs tell', p: '**tell** siempre lleva la persona: *tell somebody*. **say** no: *say (that)…* o *say to somebody*.',
      ej: [["Sonia told me that you were in hospital.", 'no *said me*'], ["What did you tell the police?", ''], ["Sonia said that you were in hospital.", 'no *told that*'], ["What did you say to the police?", '']] },
    { h: '¿Por qué "said me" está mal?', tipo: 'porque',
      p: '*Say* enfoca **las palabras** ("decir algo"); *tell* enfoca **al oyente** ("contarle a alguien"). Por eso *tell* exige la persona (*tell me, tell John*) y *say* la rechaza (si quieres añadirla, necesitas *to*: *say to me*). Regla rápida: si después viene una persona → *tell*; si viene directamente lo dicho → *say*.' },
    { h: 'tell / ask somebody to do', p: 'Para órdenes y peticiones: *tell / ask + persona + to + verbo*.',
      ej: [["'Drink plenty of water,' the doctor said to me. → The doctor told me to drink plenty of water.", ''], ["'Can you help me?' → I asked Tom to help me.", ''], ["'Don't be late.' → She told me not to be late.", 'negativo: not to']] },
    { h: 'Otros verbos de reporte', tipo: 'tip', p: '*He advised me to see a doctor. She invited us to stay. They warned me not to touch it. I offered to help. He refused to answer. She promised to call.*' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con say o tell (en la forma correcta).', murphy: '48.2', items: [
      { q: "Ann ___ goodbye to me and left.", a: 'said' }, { q: "___ us about your holiday. Did you have a nice time?", a: 'tell' },
      { q: "Don't just stand there! ___ something!", a: 'say' }, { q: "I wonder where Sue is. She ___ she would be here at 8.", a: 'said' },
      { q: "Dan ___ me that he was bored with his job.", a: 'told' }, { q: "The doctor ___ that I should rest for at least a week.", a: 'said' },
      { q: "Don't ___ anybody what I ___. It's a secret. (dos, coma)", a: 'tell, said|tell,said' }, { q: "'Did she ___ you what happened?' 'No, she didn't ___ anything.' (dos, coma)", a: 'tell, say|tell,say' } ] },
    { t: 'write', i: 'Reporta lo que se dijo usando tell / ask + to.', murphy: '48.3', items: [
      { q: "'Drink plenty of water,' the doctor said to me. → The doctor told ___", a: 'me to drink plenty of water' }, { q: "'Don't wait for me,' Sara said to us. → Sara told ___", a: 'us not to wait for her' },
      { q: "'Can you open the window?' Tom said to me. → Tom asked ___", a: 'me to open the window' }, { q: "'Please don't tell anyone,' Ana said to Luis. → Ana asked ___", a: 'luis not to tell anyone|luis not to tell anybody' },
      { q: "'Come in and sit down,' she said to us. → She told ___", a: 'us to come in and sit down' } ] },
    { t: 'choose', i: '¿Cuál es correcta?', items: [
      { q: 'Me dijo que estaba cansado.', o: ['He said me he was tired.', 'He told me he was tired.'], a: 1 }, { q: 'Dijo que estaba cansado.', o: ['He said he was tired.', 'He told he was tired.'], a: 0 },
      { q: 'Me pidió que la ayudara.', o: ['She asked me to help her.', 'She asked me that I help her.'], a: 0 } ] }
  ]
};

U.u49 = {
  id: 'u49', murphy: 49, titulo: 'Preguntas 1',
  sub: 'Cómo se forman: auxiliar antes del sujeto, preguntas con who/what, negativas.',
  teoria: [
    { h: 'El orden: auxiliar + sujeto', p: 'En las preguntas, el **auxiliar** (be, have, will, can, do…) se pone **antes** del sujeto.',
      tabla: { cab: ['Afirmativa', 'Pregunta'], filas: [['Tom **will** be here.', '**Will** Tom be here?'], ['You **have** finished.', '**Have** you finished?'], ['She **is** working.', '**Is** she working?'], ['Karen **works** here. (sin auxiliar → do)', '**Does** Karen work here?']] } },
    { h: '¿Por qué el inglés invierte y el español no?', tipo: 'porque',
      p: 'El español pregunta con la **entonación** y los signos "¿?": "¿Karen trabaja aquí?". El inglés perdió esa libertad y marca la pregunta con el **orden de palabras**: algo tiene que ir delante del sujeto. Si ya hay auxiliar (*is, have, will, can*), se mueve él. Si no hay ninguno (presente y pasado simples), se inventa uno: *do/does/did*. Por eso *do* solo aparece en preguntas y negativas (Fundamentos 3).' },
    { h: 'Preguntas con who / what como SUJETO', p: 'Si *who/what* es el sujeto de la pregunta, **no hay inversión ni do**.',
      tabla: { cab: ['who/what = sujeto (sin do)', 'who/what = objeto (con do)'], filas: [['**Who** wants something to eat?', '**What** do you want to eat?'], ['**What** happened?', '**What** did you do?'], ['**Who** phoned you?', '**Who** did you phone?']] } },
    { h: 'Preposición al final', p: 'En preguntas con preposición, esta va al final.', ej: [['Who do you want to speak to?', ''], ['What was the film about?', ''], ['Which job did she apply for?', '']] },
    { h: 'Preguntas negativas (Isn\'t it…? Why don\'t…?)', p: 'Para mostrar sorpresa, o para sugerir. Ojo con las respuestas: *Don\'t you want to go?* → **Yes** (= I want to go) / **No** (= I don\'t want to go).', ej: [["Didn't you hear the bell? I rang it three times.", 'sorpresa'], ["Why don't we go out for a meal?", 'sugerencia']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Haz preguntas a Joe.', murphy: '49.1', items: [
      { q: '(where / live?)', a: 'where do you live' }, { q: '(born in London?)', a: 'were you born in london' }, { q: '(married?)', a: 'are you married' },
      { q: '(how long / married?)', a: 'how long have you been married' }, { q: '(children?)', a: 'do you have any children|have you got any children|do you have children' },
      { q: '(what / do?)', a: 'what do you do' }, { q: '(how long / work / there?)', a: 'how long have you been working there|how long have you worked there' } ] },
    { t: 'write', i: 'Haz la pregunta con who o what.', murphy: '49.2', items: [
      { q: "Somebody hit me. → Who ___", a: 'hit you' }, { q: "I hit somebody. → Who ___", a: 'did you hit' },
      { q: "Something happened. → What ___", a: 'happened' }, { q: "Somebody phoned Diane. → Who ___", a: 'phoned diane' },
      { q: "Diane phoned somebody. → Who ___", a: 'did diane phone' }, { q: "This word means something. → What ___", a: 'does this word mean' } ] },
    { t: 'write', i: 'Pon las palabras en orden para formar la pregunta.', murphy: '49.3', items: [
      { q: "(when / invented / was / the telephone?)", a: 'when was the telephone invented' }, { q: "(why / Sue / working / isn't / today?)", a: "why isn't sue working today" },
      { q: "(what time / coming / your friends / are?)", a: 'what time are your friends coming' }, { q: "(what / you / doing / were / at 10 last night?)", a: 'what were you doing at 10 last night' },
      { q: "(who / talking / to / were / you?)", a: 'who were you talking to' } ] },
    { t: 'write', i: 'Escribe la pregunta negativa. En cada situación estás sorprendido.', murphy: '49.4', items: [
      { q: "A: We won't see Anna this evening. B: Why not? (she / not / come / to the party?)", a: "isn't she coming to the party" },
      { q: "A: I hope we don't meet David tonight. B: Why? (you / not / like / him?)", a: "don't you like him" },
      { q: "A: Don't go and see that film. B: Why not? (it / not / good?)", a: "isn't it good" },
      { q: "A: I'll have to borrow some money. B: Why? (you / not / have / any?)", a: "don't you have any|haven't you got any" } ] }
  ]
};

U.u50 = {
  id: 'u50', murphy: 50, titulo: 'Preguntas 2 (Do you know where…? / He asked me where…)',
  sub: 'Preguntas indirectas: cuando la pregunta va dentro de otra frase, se deshace la inversión.',
  teoria: [
    { h: 'Do you know where…?', p: 'Cuando la pregunta va **dentro** de otra oración (*Do you know…?*, *I don\'t know…*, *Could you tell me…?*), el orden vuelve a ser el de una afirmación: **sujeto + verbo**.',
      tabla: { cab: ['Pregunta directa (inversión)', 'Pregunta indirecta (sin inversión)'], filas: [['Where **has Tom** gone?', 'Do you know where **Tom has** gone?'], ['What time **is** it?', 'Do you know what time **it is**?'], ['What **does** this word mean?', "I don't know what this word **means**."], ['How much **is** it?', 'Could you tell me how much **it is**?']] } },
    { h: '¿Por qué desaparece la inversión?', tipo: 'porque',
      p: 'La inversión sirve para marcar "esto es una pregunta". En *Do you know where Tom has gone?* la pregunta real ya es *Do you know…?* (ahí sí hay inversión: *do you*). La parte *where Tom has gone* no es una pregunta, es **un pedazo de información** dentro de la frase, así que se comporta como una afirmación. Marcar dos preguntas en una frase sería redundante. Y si desaparece la inversión, también desaparece el *do* (que solo existía para invertir): *what this word **means*** (no *does mean*).' },
    { h: 'Preguntas de sí/no: if / whether', p: 'Si la pregunta original no tiene *who/what/where*, se introduce con **if** o **whether**.',
      ej: [["Did anybody see you? → Do you know if anybody saw you?", ''], ["Is the shop open? → I don't know whether the shop is open.", '']] },
    { h: 'He asked me where… (reported questions)', p: 'Al reportar una pregunta: mismo orden de afirmación **y** los verbos retroceden (Unidad 47).',
      ej: [["'Where do you live?' → She asked me where I lived.", ''], ["'Are you married?' → He asked if I was married.", ''], ["'What time did you arrive?' → She asked what time I had arrived.", '']] }
  ],
  ejercicios: [
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '50.1', items: [
      { q: 'Do you know what time ___?', o: ['is it', 'it is'], a: 1 }, { q: 'Why ___ so late?', o: ['are you', 'you are'], a: 0 },
      { q: "I don't know what ___.", o: ['does this word mean', 'this word means'], a: 1 }, { q: 'Could you tell me where ___?', o: ['is the station', 'the station is'], a: 1 },
      { q: 'Where ___ last night?', o: ['did you go', 'you went'], a: 0 }, { q: "I wonder how much ___.", o: ['does it cost', 'it costs'], a: 1 } ] },
    { t: 'write', i: 'Pon las palabras en orden.', murphy: '50.2', items: [
      { q: "(what / know / do / you / time / it / is?)", a: 'do you know what time it is' }, { q: "(where / tell / could / you / me / the bank / is?)", a: 'could you tell me where the bank is' },
      { q: "(if / know / you / do / Sara / is / here?)", a: 'do you know if sara is here' }, { q: "(I / where / wonder / went / they)", a: 'i wonder where they went' },
      { q: "(how / know / you / do / old / is / he?)", a: 'do you know how old he is' } ] },
    { t: 'write', i: 'Estuviste en Londres y te hicieron muchas preguntas. Repórtalas: "She asked me…".', murphy: '50.3', items: [
      { q: "'Where are you from?' → She asked me ___", a: 'where i was from' }, { q: "'How long have you been here?' → She asked me ___", a: 'how long i had been there|how long i\'d been there' },
      { q: "'Do you like London?' → She asked me ___", a: 'if i liked london|whether i liked london' }, { q: "'What do you do?' → She asked me ___", a: 'what i did' },
      { q: "'Are you staying long?' → She asked me ___", a: 'if i was staying long|whether i was staying long' }, { q: "'Where did you learn English?' → She asked me ___", a: 'where i had learnt english|where i had learned english|where i\'d learnt english' } ] }
  ]
};

})(window.CURSO.unidades);
