/* Unidades 21–30 (Murphy). */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.u21 = {
  id: 'u21', murphy: 21, titulo: 'will y shall 1',
  sub: 'Decisiones en el momento, ofrecimientos, promesas, "Shall I…?"',
  teoria: [
    { h: 'I\'ll = decido AHORA', p: 'Usamos **I\'ll** (= I will) cuando **acabamos de decidir** algo mientras hablamos.',
      ej: [["Oh, I left the door open. I'll go and shut it.", 'lo decides al verlo'], ["'What would you like to drink?' 'I'll have orange juice, please.'", ''], ["I'm too tired to walk home. I think I'll get a taxi.", '']] },
    { h: '¿Por qué no se dice "I\'ll" para planes hechos?', tipo: 'porque',
      p: '*Will* nace **en el instante en que hablas**: es la reacción, la promesa, la decisión espontánea. Si dices *"I\'ll go to Cancún next month"* suena a que lo acabas de decidir; si ya tienes boleto, un inglés diría *I\'m going to Cancún* (Unidades 19-20). Por eso *will* NO se usa para lo que ya estaba decidido: *"I\'m working tomorrow"* (no *I\'ll work tomorrow*).' },
    { h: 'Otros usos de I\'ll', lista: ['Ofrecerse: *That bag looks heavy. **I\'ll help** you with it.*', 'Aceptar: *"Can you give Tim this book?" "Sure, **I\'ll give** it to him."*', 'Prometer: *I promise **I\'ll call** you as soon as I arrive.*', 'Negarse (won\'t): *The car **won\'t start**.* *I\'ve tried but she **won\'t listen**.*'] },
    { h: 'Shall I…? / Shall we…?', p: 'Para **preguntar la opinión** del otro: ¿quieres que…?', ej: [['Shall I open the window?', '¿abro la ventana?'], ['Shall we go out tonight?', '¿salimos?'], ['Where shall we go?', '¿adónde vamos?']] }
  ],
  ejercicios: [
    { t: 'fill', i: "Completa con I'll + un verbo adecuado.", murphy: '21.1', items: [
      { q: "I'm too tired to walk home. I think ___ a taxi.", a: "i'll get|i'll take|i will get|i will take" }, { q: "'It's a bit cold in here.' 'Is it? ___ the window then.'", a: "i'll close|i'll shut|i will close" },
      { q: "'We don't have any milk.' 'Oh, don't we? ___ and get some.'", a: "i'll go|i will go" }, { q: "'Shall I do the washing-up?' 'No, it's OK. ___ it later.'", a: "i'll do|i will do" },
      { q: "'I don't know how to use this phone.' 'OK, ___ you.'", a: "i'll show|i'll help|i will show" }, { q: "'Would you like tea or coffee?' '___ coffee, please.'", a: "i'll have|i will have" } ] },
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '21.3', items: [
      { q: "'Can you give Anna this letter?' '___'", o: ["OK, I'll give it to her.", 'OK, I give it to her.'], a: 0 }, { q: "'Are you doing anything tomorrow?' '___'", o: ["Yes, I'll meet my sister.", "Yes, I'm meeting my sister."], a: 1 },
      { q: 'Estás en un restaurante y decides qué pedir: ___', o: ["I'll have the fish.", 'I have the fish.'], a: 0 }, { q: 'Ya tienes cita con el dentista: ___', o: ["I'll go to the dentist on Friday.", "I'm going to the dentist on Friday."], a: 1 } ] },
    { t: 'write', i: '¿Qué dices? Escribe una oración con Shall I…? o Shall we…?', murphy: '21.4', items: [
      { q: 'Tú y un amigo quieren hacer algo esta noche pero no saben qué. (what / do?)', a: 'what shall we do' }, { q: 'Hace calor en el cuarto. Te ofreces a abrir la ventana. (open / the window?)', a: 'shall i open the window' },
      { q: 'Tu amiga no sabe qué comprarle a su madre. Le pides ideas. (what / buy?)', a: 'what shall i buy|what shall we buy' }, { q: 'Quieres ayudar a alguien con las bolsas. (carry / your bags?)', a: 'shall i carry your bags' } ] }
  ]
};

U.u22 = {
  id: 'u22', murphy: 22, titulo: 'will y shall 2',
  sub: 'Predicciones y hechos futuros: "You\'ll like it", "I don\'t think it\'ll rain".',
  teoria: [
    { h: 'will para hablar del futuro en general', p: 'Cuando no hablamos de planes ni decisiones, sino de **lo que creemos que pasará**.',
      ej: [["Kate has been away a long time. When she returns, she'll find a lot of changes.", ''], ["'Where will you be this time next year?' 'I'll be in Japan.'", ''], ["That plate is hot. If you touch it, you'll burn yourself.", ''], ["Anna looks completely different now. You won't recognise her.", '']] },
    { h: 'Expresiones típicas con will', p: '*I think / I don\'t think / I expect / I\'m sure / I wonder / probably*',
      ej: [["Don't ask Amanda for advice. She won't know what to do.", ''], ["I don't think the exam will be very difficult.", 'no *I think it won\'t be*'], ["I wonder what will happen.", ''], ["Diane will probably be here tomorrow.", '']] },
    { h: '¿Por qué "I don\'t think it will rain" y no "I think it won\'t rain"?', tipo: 'porque',
      p: 'El inglés prefiere **negar el verbo de opinión** (*think, expect, believe*) y no el de la predicción. Es una costumbre del idioma: *I don\'t think she\'ll come* suena natural; *I think she won\'t come* suena raro y brusco. Igual con *I don\'t expect…*, *I don\'t suppose…*.' },
    { h: 'Ojo con el presente continuo', tipo: 'ojo', p: 'No uses *will* para lo ya organizado: *"Ann is going away next week"* (no *will go away*).' },
    { h: 'shall', p: 'Solo con *I* y *we*, y hoy casi solo en preguntas (*Shall I…?*, *Shall we…?*). *I shall* = *I will* pero más formal.' }
  ],
  ejercicios: [
    { t: 'fill', i: "Escribe will ('ll) o won't.", murphy: '22.1', items: [
      { q: "Can you wait for me? I ___ be very long.", a: "won't" }, { q: "There's no need to take an umbrella. It ___ rain.", a: "won't" },
      { q: "If you don't eat now, you ___ be hungry later.", a: "will|'ll" }, { q: "I'm sorry about what happened yesterday. It ___ happen again.", a: "won't" },
      { q: "I've got some incredible news! You ___ never believe what happened.", a: "will|'ll" }, { q: "Don't ask Amanda for advice. She ___ know what to do.", a: "won't" } ] },
    { t: 'fill', i: 'Completa con will + uno de estos verbos: **be, get, like, live, look, meet, pass**.', murphy: '22.2', items: [
      { q: "Don't worry about the exam. I'm sure you ___.", a: "will pass|'ll pass" }, { q: "Why don't you try on this jacket? It ___ nice on you.", a: "will look|'ll look" },
      { q: "You must meet Marta. I think you ___ her.", a: "will like|'ll like" }, { q: "It's raining. Don't go out. You ___ wet.", a: "will get|'ll get" },
      { q: "They've invited me to their house. They ___ offended if I don't go.", a: "will be|'ll be" }, { q: "Goodbye. I expect we ___ again soon.", a: "will meet|'ll meet" } ] },
    { t: 'write', i: 'Escribe la pregunta con "Do you think … will …?"', murphy: '22.3', items: [
      { q: '(it / rain?)', a: 'do you think it will rain|do you think it\'ll rain' }, { q: '(what time / the film / end?)', a: 'what time do you think the film will end' },
      { q: '(Marta / pass / the exam?)', a: 'do you think marta will pass the exam' }, { q: '(how long / the meeting / last?)', a: 'how long do you think the meeting will last' } ] },
    { t: 'choose', i: '¿Cuál es mejor?', murphy: '22.5', items: [
      { q: "Diane isn't free on Saturday. ___", o: ["She'll work.", "She's working."], a: 1 }, { q: "I'll go to a party tomorrow night. Would you like to come?", o: ["I'll go", "I'm going"], a: 1 },
      { q: 'I think Jess ___ the exam. She has studied a lot.', o: ['will pass', 'is passing'], a: 0 }, { q: "'I've decided to stop smoking.' '___'", o: ["You'll get ill if you don't.", "You're getting ill if you don't."], a: 0 } ] }
  ]
};

U.u23 = {
  id: 'u23', murphy: 23, titulo: 'I will y I\'m going to',
  sub: 'La diferencia: decidir ahora (will) vs ya decidido (going to).',
  teoria: [
    { h: 'Decisiones', tabla: { cab: ['will (decido ahora)', 'going to (ya lo había decidido)'], filas: [
        ["Sarah: 'Let's have a party.' Helen: 'That's a great idea. We'll invite lots of people.'", "Later, Helen meets Max: 'Sarah and I are going to have a party. We're going to invite lots of people.'"],
        ["'Anna is in hospital.' 'Oh really? I didn't know. I'll go and visit her.'", "'Anna is in hospital.' 'Yes, I know. I'm going to visit her this evening.'"] ] } },
    { h: 'Predicciones', tabla: { cab: ['will (lo que creo)', 'going to (lo que veo venir)'], filas: [["I think Kelly will pass the exam.", "Look at those black clouds. It's going to rain."], ["Where will you be this time next year?", "I feel terrible. I think I'm going to be sick."]] } },
    { h: '¿Por qué cambia la forma si el futuro es el mismo?', tipo: 'porque',
      p: 'Porque el inglés no marca solo el tiempo, marca **de dónde sale la información**. *Will* = sale de tu cabeza en este momento (opinión, reacción, decisión nueva). *Going to* = sale de algo que **ya existe**: una decisión previa o una evidencia visible. Es como la diferencia en español entre "¡voy!" (respondo ahora) y "voy a ir" (ya lo tenía pensado).' }
  ],
  ejercicios: [
    { t: 'fill', i: "Completa con will ('ll) o going to.", murphy: '23.1', items: [
      { q: "A: Why are you turning on the TV? B: I ___ (watch) the news.", a: "am going to watch|'m going to watch" }, { q: "A: I've got a headache. B: Have you? Wait a moment and I ___ (get) you an aspirin.", a: "will get|'ll get" },
      { q: "A: Shall I make dinner? B: No, it's OK. I ___ (do) it.", a: "will do|'ll do" }, { q: "A: Why are you filling that bucket with water? B: I ___ (wash) the car.", a: "am going to wash|'m going to wash" },
      { q: "A: This letter is for Sara. B: OK, I ___ (give) it to her.", a: "will give|'ll give" }, { q: "A: Has George decided what to do? B: Yes, he ___ (buy) a motorbike.", a: "is going to buy|'s going to buy" },
      { q: "A: Look at the sky! B: Yes, it ___ (rain).", a: "is going to rain|'s going to rain" }, { q: "A: Would you like tea or coffee? B: I ___ (have) tea, please.", a: "will have|'ll have" } ] },
    { t: 'write', i: 'Lee la situación y completa con will o going to.', murphy: '23.2', items: [
      { q: "The phone rings and you answer. Somebody wants to speak to Jim. You say: Hold on. ___ (I / get) him.", a: "i'll get|i will get" },
      { q: "It's a nice day. You've decided to sit in the garden. Before going out you tell your friend: ___ (I / sit) in the garden.", a: "i'm going to sit|i am going to sit" },
      { q: "You and a friend want to go out but it's raining. You say: ___ (it / stop) soon, I think.", a: "it'll stop|it will stop" },
      { q: "Your friend is worried because she hasn't studied. You say: Don't worry, ___ (you / pass).", a: "you'll pass|you will pass" },
      { q: "Your friend doesn't know how to use the coffee machine. You say: OK, ___ (I / show) you.", a: "i'll show|i will show" } ] },
    { t: 'match', i: 'Une cada situación con la oración adecuada.', murphy: '23.3', opts: ["I'll answer it.", "I'm going to answer it.", "It's going to fall.", "I think it'll be a good film.", "We're going to have a baby.", "I'll have the chicken."],
      items: [
        { q: 'Suena el teléfono y reaccionas.', a: 0 }, { q: 'Ves un jarrón al borde de la mesa.', a: 2 }, { q: 'En el restaurante, decides qué pedir.', a: 5 }, { q: 'Anuncias una noticia ya conocida por ti.', a: 4 }, { q: 'Das tu opinión sobre una película que no has visto.', a: 3 } ] }
  ]
};

U.u24 = {
  id: 'u24', murphy: 24, titulo: 'will be doing y will have done',
  sub: '"Estaré trabajando" y "habré terminado".',
  teoria: [
    { h: 'will be doing (futuro continuo)', p: 'Estaré **en medio de** hacer algo en un momento futuro.',
      ej: [["This time next week I'll be on holiday. I'll be lying on the beach.", ''], ["Don't phone between 7 and 8. We'll be having dinner.", ''], ["What will you be doing this time tomorrow?", '']] },
    { h: 'will have done (futuro perfecto)', p: 'Algo **ya habrá terminado** antes de un momento futuro.',
      ej: [["We're late. The film will already have started by the time we get there.", ''], ["Sally always leaves work at 5. By 6 she'll have gone home.", ''], ["Next year they'll have been married for 25 years.", '']] },
    { h: '¿Por qué el inglés tiene tantos futuros?', tipo: 'porque',
      p: 'En realidad son las mismas tres "capas" que ya conoces, aplicadas al futuro: simple (*I\'ll work*), continuo (*I\'ll be working* = en medio de) y perfecto (*I\'ll have worked* = ya terminado). Es el mismo sistema que en presente (*I work / I am working / I have worked*) y en pasado (*I worked / I was working / I had worked*). Si entendiste las capas una vez, las entiendes en cualquier tiempo.' },
    { h: 'will be doing también para lo que ya está planeado', tipo: 'tip', p: 'Como *going to* o el presente continuo: *I\'ll be going shopping later. Do you need anything?* Y para preguntar sin sonar exigente: *Will you be using your bike this evening?*' }
  ],
  ejercicios: [
    { t: 'choose', i: 'Andy trabaja de 9 a 5 y llega a casa a las 6. Elige la oración correcta para cada hora.', murphy: '24.1', items: [
      { q: 'A las 7.30 de la mañana (viaja al trabajo de 7 a 8.30):', o: ["He'll be travelling to work.", "He'll have arrived at work."], a: 0 },
      { q: 'A las 12 (está en la oficina):', o: ["He'll be working.", "He'll have finished work."], a: 0 },
      { q: 'A las 5.30:', o: ["He'll be working.", "He'll have finished work."], a: 1 },
      { q: 'A las 6.30:', o: ["He'll be going home.", "He'll have got home."], a: 1 } ] },
    { t: 'fill', i: 'Completa con will be (do)ing o will have (done).', murphy: '24.3', items: [
      { q: "Don't phone between 7 and 8. We ___ (have) dinner then.", a: "will be having|'ll be having" }, { q: "Phone me after 8. We ___ (finish) dinner by then.", a: "will have finished|'ll have finished" },
      { q: "Tomorrow afternoon we ___ (play) tennis from 3 until 4.30.", a: "will be playing|'ll be playing" }, { q: "Ben is on holiday and is spending his money quickly. Before the end of his holiday, he ___ (spend) all his money.", a: "will have spent|'ll have spent" },
      { q: "Do you think you ___ (still / do) the same job in ten years' time?", a: "will still be doing|'ll still be doing" }, { q: "Lisa is travelling in Europe. So far she has visited six countries. By the end of the trip, she ___ (visit) more than ten.", a: "will have visited|'ll have visited" },
      { q: "If you need to contact me, I ___ (stay) at the Lion Hotel until Friday.", a: "will be staying|'ll be staying" }, { q: "Ben and Ana got married in 2000. By 2025, they ___ (be) married for 25 years.", a: "will have been|'ll have been" } ] }
  ]
};

U.u25 = {
  id: 'u25', murphy: 25, titulo: 'when I do / when I\'ve done · if y when',
  sub: 'Después de when, if, before, after, until… se usa PRESENTE, no will.',
  teoria: [
    { h: 'La regla', p: 'Aunque hablemos del futuro, después de **when, while, before, after, as soon as, until, if, unless** se usa el **presente**.',
      ej: [["I'll phone you when I get home.", 'no *when I will get*'], ["We'll go out when it stops raining.", ''], ["Don't drive until you feel better.", ''], ["I'll come tomorrow if I can.", '']] },
    { h: '¿Por qué no se dice "when I will get home"?', tipo: 'porque',
      p: 'Porque en inglés *will* marca la **predicción o decisión** de la frase principal. La parte con *when/if* no es una predicción: es la **condición o el momento**, algo que se da por hecho. El inglés considera que ahí ya no hace falta volver a marcar el futuro; con uno por oración basta. En español pasa algo parecido: decimos "cuando **llegue** a casa" (subjuntivo), no "cuando llegaré". Es la misma idea: la parte del *when* no lleva futuro.' },
    { h: 'when I\'ve done', p: 'Se puede usar present perfect para subrayar que una cosa termina antes de la otra: *When I\'ve phoned Kate, we can have dinner.* Pero no si las dos ocurren a la vez: *You must give me the keys when you go* (no *when you\'ve gone*).' },
    { h: 'if vs when', tabla: { cab: ['if (quizá pase)', 'when (seguro pasará)'], filas: [["I'll be surprised **if** it rains tomorrow.", "We'll go home **when** the film ends."], ["**If** I'm late this evening, don't wait for me.", "**When** I get home this evening, I'm going to have a shower."]] } }
  ],
  ejercicios: [
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '25.1', items: [
      { q: "I'll phone you ___ home.", o: ['when I get', 'when I will get'], a: 0 }, { q: "We'll go out ___ raining.", o: ['when it stops', 'when it will stop'], a: 0 },
      { q: "I'll be surprised ___ the exam.", o: ['if she passes', 'if she will pass'], a: 0 }, { q: "Please don't go ___ you.", o: ['until I speak to', 'until I will speak to'], a: 0 } ] },
    { t: 'fill', i: "Completa con will/won't o con presente simple.", murphy: '25.2', items: [
      { q: "I ___ (call) you when I ___ (arrive). (coma)", a: "will call, arrive|'ll call, arrive|will call,arrive" }, { q: "We ___ (not / start) dinner until Ana ___ (get) here. (coma)", a: "won't start, gets|won't start,gets|will not start, gets" },
      { q: "I'm going out now. If anybody ___ (phone) while I ___ (be) out, can you take a message? (coma)", a: 'phones, am|phones,am' }, { q: "Everybody ___ (be) very surprised if he ___ (pass) the exam. (coma)", a: "will be, passes|'ll be, passes|will be,passes" },
      { q: "I ___ (give) you my address when I ___ (find) somewhere to live. (coma)", a: "will give, find|'ll give, find|will give,find" } ] },
    { t: 'fill', i: 'Escribe when o if.', murphy: '25.4', items: [
      { q: "I'm going shopping. ___ you want anything, I can get it for you.", a: 'if' }, { q: "I'm going away for a few days. I'll call you ___ I get back.", a: 'when' },
      { q: "Don't worry ___ I'm late tonight.", a: 'if' }, { q: "Tom might phone this evening. ___ he does, can you take a message?", a: 'if' },
      { q: "___ I get home this evening, I'm going to have a shower.", a: 'when' }, { q: "We're going to Cancún on Saturday. I'll send you a photo ___ we arrive.", a: 'when' } ] }
  ]
};

U.u26 = {
  id: 'u26', murphy: 26, titulo: 'can, could y (be) able to',
  sub: 'Habilidad y posibilidad, en presente y pasado.',
  teoria: [
    { h: 'can', p: 'Algo es posible, está permitido, o alguien sabe hacerlo. Siempre **can + verbo base** (sin *to*). Negativa: *can\'t / cannot*.',
      ej: [['We can see the lake from our window.', ''], ["'I don't have a pen.' 'You can use mine.'", ''], ['I can speak three languages.', ''], ["I'm afraid I can't come to the party.", '']] },
    { h: '¿Por qué "can" no lleva -s ni "to"?', tipo: 'porque',
      p: '*Can* es un **verbo modal**: un tipo de verbo antiguo que solo tiene una forma (nunca *cans*, *canning*, *to can*). Los modales (*can, could, will, would, must, may, might, shall, should*) son "verbos ayudantes de actitud": dicen si algo es posible, obligatorio, probable… y dejan el verbo principal en forma base. Al ser auxiliares, niegan con *not* y preguntan invirtiendo, sin *do*: *Can you swim? I can\'t swim.*' },
    { h: '(be) able to', p: '*Can* solo tiene presente (*can*) y pasado (*could*). Para los demás tiempos se usa **be able to**.',
      ej: [["I haven't been able to sleep recently.", 'present perfect'], ["Tom might not be able to come tomorrow.", 'después de otro modal'], ["It's nice to be able to relax.", 'infinitivo']] },
    { h: 'could (pasado de can)', p: 'Habilidad general en el pasado: *My grandfather could speak five languages.* *We were totally free. We could do what we wanted.*' },
    { h: 'could vs was able to / managed to', tipo: 'ojo', p: 'Para **una situación concreta** en que alguien logró hacer algo, NO se usa *could*: *The fire spread quickly, but everybody **was able to** escape / **managed to** escape* (no *could escape*). En negativa sí vale: *We **couldn\'t** find the way.*' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con can o (be) able to. Si can no es posible, usa be able to.', murphy: '26.1', items: [
      { q: "Ana ___ drive, but she doesn't have a car.", a: 'can' }, { q: "I haven't ___ sleep well recently.", a: 'been able to' },
      { q: "Sorry, I ___ come to your party next week.", a: "can't|cannot|won't be able to" }, { q: "I'd love to ___ play the piano.", a: 'be able to' },
      { q: "___ you speak any foreign languages?", a: 'can' }, { q: "Tom might not ___ come tonight.", a: 'be able to' } ] },
    { t: 'fill', i: "Completa con can / can't / could / couldn't + uno de: **come, eat, hear, run, sleep, wait**.", murphy: '26.3', items: [
      { q: "I'm afraid I ___ to your party next week.", a: "can't come" }, { q: "When Tim was 16, he was a fast runner. He ___ 100 metres in 11 seconds.", a: 'could run' },
      { q: "'Are you in a hurry?' 'No, I've got plenty of time. I ___.'", a: 'can wait' }, { q: "I was feeling sick yesterday. I ___ anything.", a: "couldn't eat" },
      { q: "Can you speak a little louder? I ___ you very well.", a: "can't hear" }, { q: "'You look tired.' 'Yes, I ___ last night.'", a: "couldn't sleep" } ] },
    { t: 'choose', i: 'could, couldn\'t o managed to.', murphy: '26.5', items: [
      { q: 'My grandfather travelled a lot. He ___ speak five languages.', o: ['could', 'managed to'], a: 0 }, { q: "I looked everywhere for the book, but I ___ find it.", o: ["couldn't", "didn't manage to"], a: 0 },
      { q: "They didn't want to come with us at first, but we ___ persuade them.", o: ['could', 'managed to'], a: 1 }, { q: "Laura had hurt her leg and ___ walk very well.", o: ["couldn't", "didn't manage to"], a: 0 },
      { q: 'The fire spread quickly, but everybody ___ escape.', o: ['could', 'managed to'], a: 1 } ] }
  ]
};

U.u27 = {
  id: 'u27', murphy: 27, titulo: 'could (do) y could have (done)',
  sub: 'Posibilidad ahora ("podríamos") y posibilidad perdida ("podríamos haber").',
  teoria: [
    { h: 'could para el presente/futuro', p: 'Además del pasado de *can*, *could* sirve para posibilidades y sugerencias **ahora** (más suave que *can*).',
      ej: [["What shall we do tonight? We could go to the cinema.", 'sugerencia'], ["'When you go to Paris, you could stay with Sarah.'", ''], ["The phone is ringing. It could be Tim.", '= podría ser']] },
    { h: 'could vs can', p: '*Can* = posible realmente. *Could* = posible pero menos seguro, más hipotético o más cortés.', ej: [["We can go to the cinema.", 'es una opción real'], ["We could go to the cinema.", 'sugerencia suave'], ["I'm so tired I could sleep for a week.", 'exageración irreal']] },
    { h: 'could have (done)', p: '**Podría haber** hecho algo, pero no lo hizo. También: algo pudo haber pasado y no pasó.',
      ej: [["I was so tired, I could have slept for a week.", 'pero no lo hice'], ["Why did you stay at a hotel? You could have stayed with me.", 'reproche suave'], ["The situation was bad, but it could have been worse.", '']] },
    { h: '¿Por qué "could have + participio"?', tipo: 'porque',
      p: 'Los modales no tienen pasado propio para estas ideas (no existe *"coulded"*). Para mandar un modal al pasado, el inglés le pega **have + participio**: *could have done, should have done, must have done, might have done*. Es un patrón único que vas a ver en todas las unidades de modales: **modal + have + participio = ese modal, pero mirando al pasado**.' },
    { h: "couldn't have", p: 'No habría sido posible: *We had a nice holiday. It couldn\'t have been better.* *The trip was cancelled last week. Paul couldn\'t have gone anyway because he was ill.*' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Escribe can o could.', murphy: '27.2', items: [
      { q: "'What shall we do this evening?' 'We ___ go to the cinema.'", a: 'could|can' }, { q: "'I'm hungry.' 'I ___ make you a sandwich if you like.'", a: 'can|could' },
      { q: "I'm so angry with him. I ___ kill him!", a: 'could' }, { q: "If you're free tomorrow, you ___ come with us.", a: 'can|could' },
      { q: "'What's this bird?' 'I don't know. It ___ be a hawk.'", a: 'could' } ] },
    { t: 'fill', i: "Completa con could o could have + uno de: **be, come, go, help, stay, wait**.", murphy: '27.3', items: [
      { q: "A: What shall we do this evening? B: I don't mind. We ___ to the cinema.", a: 'could go' }, { q: "A: I spent a very boring evening at home. B: Why did you stay at home? You ___ with us.", a: 'could have come|could have gone' },
      { q: "A: Where shall we go for our holidays? B: We ___ to Oaxaca.", a: 'could go' }, { q: "A: I'm sorry I didn't help you yesterday. B: That's OK. I ___ it alone.", a: 'could have done it|could do it', h: 'aquí vale cualquier verbo con sentido; la respuesta modelo es "could have done it"' },
      { q: "A: Was it a good hotel? B: It ___ better, but it was OK.", a: 'could have been' }, { q: "A: Why did you leave so early? B: I ___ longer, but I was tired.", a: 'could have stayed|could have waited' } ] },
    { t: 'write', i: "Completa con couldn't o couldn't have + verbo: **be, find, get, live, sleep**.", murphy: '27.4', items: [
      { q: "I ___ the letter anywhere. (find, pasado)", a: "couldn't find" }, { q: "We had a really good holiday. It ___ better. (be)", a: "couldn't have been" },
      { q: "I ___ last night. The bed was uncomfortable. (sleep)", a: "couldn't sleep" }, { q: "Sara gets married next week. She ___ a better husband. (find)", a: "couldn't have found|couldn't find" },
      { q: "The place I stayed in was awful. I ___ there for long. (live)", a: "couldn't have lived|couldn't live" } ] }
  ]
};

U.u28 = {
  id: 'u28', murphy: 28, titulo: "must y can't (deducción)",
  sub: '"Debe de ser" (seguro que sí) y "no puede ser" (seguro que no).',
  teoria: [
    { h: 'must = estoy seguro de que SÍ', ej: [["You've been travelling all day. You must be tired.", 'debes de estar cansado'], ["'Joe is a hard worker.' 'Joe? You must be joking. He's very lazy.'", ''], ["Louise must get very bored in her job. She does the same thing every day.", '']] },
    { h: "can't = estoy seguro de que NO", ej: [["You've just had lunch. You can't be hungry already.", 'no puedes tener hambre'], ["They haven't lived here for long. They can't know many people.", '']] },
    { h: '¿Por qué "must" sirve para obligar Y para deducir?', tipo: 'porque',
      p: 'En muchos idiomas pasa igual: en español "debe" es obligación ("debes estudiar") y también deducción ("debe de estar en casa"). La lógica es la misma: la evidencia "obliga" a la conclusión. Lo raro para el hispanohablante es el negativo: para "no debe de ser" el inglés NO usa *mustn\'t* (eso es prohibición), sino **can\'t** = "no es posible que". Recuérdalo así: la certeza negativa se expresa con *can\'t*.' },
    { h: 'Pasado: must have / can\'t have', p: '**must have + participio** = seguro que pasó. **can\'t have + participio** = seguro que no pasó.',
      ej: [["'We used to live very near the motorway.' 'Did you? It must have been noisy.'", ''], ["Sarah hasn't contacted me. She can't have got my message.", ''], ["Tom walked into a wall. He can't have been looking where he was going.", '']] }
  ],
  ejercicios: [
    { t: 'fill', i: "Escribe must o can't.", murphy: '28.1', items: [
      { q: "You've been travelling all day. You ___ be very tired.", a: 'must' }, { q: "That restaurant ___ be very good. It's always full.", a: 'must' },
      { q: "That restaurant ___ be very good. It's always empty.", a: "can't" }, { q: "I'm sure I gave you the key. You ___ have it.", a: 'must' },
      { q: "You ___ be serious! You're not going to buy that car.", a: "can't" }, { q: "Congratulations on your new job. You ___ be very pleased.", a: 'must' } ] },
    { t: 'fill', i: 'Completa cada oración con un verbo (una o dos palabras).', murphy: '28.2', items: [
      { q: "I've lost one of my gloves. I must ___ it somewhere.", a: 'have dropped|have left|have lost' }, { q: "They haven't lived here long. They can't ___ many people.", a: 'know' },
      { q: "Ted isn't at work today. He must ___ ill.", a: 'be' }, { q: "The phone rang, but I didn't hear it. I must ___ asleep.", a: 'have been' },
      { q: "Sue passed the exam without studying. It can't ___ very difficult.", a: 'have been' }, { q: "Ana walked straight into a wall. She can't ___ looking where she was going.", a: 'have been' } ] },
    { t: 'write', i: 'Escribe la oración con must have o can\'t have.', murphy: '28.3', items: [
      { q: "The phone rang, but I didn't hear it. (I / be / asleep) → I ___", a: 'must have been asleep' },
      { q: "Sue hasn't contacted me. (she / get / my message) → She ___", a: "can't have got my message|can't have gotten my message" },
      { q: "The jacket you bought is very good quality. (it / be / very expensive) → It ___", a: 'must have been very expensive' },
      { q: "Dan passed the exam without studying. (the exam / be / very difficult) → The exam ___", a: "can't have been very difficult" },
      { q: "I haven't seen the neighbours for ages. (they / go / away) → They ___", a: 'must have gone away' } ] }
  ]
};

U.u29 = {
  id: 'u29', murphy: 29, titulo: 'may y might 1',
  sub: '"Puede que" / "quizá": posibilidad sin certeza.',
  teoria: [
    { h: 'may / might = es posible', p: 'Los dos significan lo mismo: "quizá". Negativo: *may not / might not*.',
      ej: [["'Where's Bob?' 'I'm not sure. He may be in his office.'", 'puede que esté'], ["Take an umbrella. It might rain later.", ''], ["'I can't find my bag.' 'It might be in the car.'", ''], ["Ann may not come to the party. She isn't well.", '']] },
    { h: 'La escala de certeza', tipo: 'tip', tabla: { cab: ['Certeza', 'Forma', 'Ejemplo'], filas: [['Seguro que sí', 'must', 'He must be at home.'], ['Quizá', 'may / might / could', 'He might be at home.'], ['Seguro que no', "can't", "He can't be at home."]] } },
    { h: 'Pasado: may have / might have', p: 'Quizá pasó (no lo sé).', ej: [["'I wonder why Kate didn't answer.' 'She may have been asleep.'", ''], ["'I can't find my phone.' 'You might have left it at work.'", ''], ["'Why wasn't he at the meeting?' 'He might not have known about it.'", '']] },
    { h: "¿Por qué existen may Y might si significan lo mismo?", tipo: 'porque',
      p: 'Históricamente *might* era el pasado de *may*, igual que *could* es el pasado de *can*. Con el tiempo los dos se quedaron como formas de decir "quizá" en presente. Diferencia de matiz: *might* suena un poco menos probable y es más común al hablar; *may* es algo más formal. Para lo cotidiano, usa *might* y no te equivocarás.' },
    { h: 'could vs may/might', tipo: 'ojo', p: '*Could* también significa "quizá", pero **couldn\'t** es distinto de *might not*: *She might not have known* = quizá no lo sabía. *She couldn\'t have known* = es imposible que lo supiera.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con may/might + uno de: **be, be, have, go, know, want**.', murphy: '29.1', items: [
      { q: "'Where's Ana?' 'I don't know. She ___ in the garden.'", a: 'may be|might be' }, { q: "'Do you know if Pedro is married?' 'He ___ a wife, I'm not sure.'", a: 'may have|might have' },
      { q: "Don't throw that box away. Somebody ___ it.", a: 'may want|might want' }, { q: "'What are you doing this weekend?' 'I ___ to the beach.'", a: 'may go|might go' },
      { q: "'Where's the key?' 'Ask Sara. She ___.'", a: 'may know|might know' }, { q: "The phone is ringing. It ___ for you.", a: 'may be|might be' } ] },
    { t: 'fill', i: 'Completa con may/might have + el verbo entre paréntesis.', murphy: '29.2', items: [
      { q: "'I wonder why Kate didn't answer the phone.' 'She ___ (be) asleep.'", a: 'may have been|might have been' }, { q: "'I can't find my umbrella.' 'You ___ (leave) it in the restaurant.'", a: 'may have left|might have left' },
      { q: "'Why didn't Tom say hello?' 'He ___ (not / see) you.'", a: "may not have seen|might not have seen" }, { q: "'Why wasn't Amy at the meeting?' 'She ___ (not / know) about it.'", a: 'may not have known|might not have known' },
      { q: "'What happened to the money?' 'Somebody ___ (take) it.'", a: 'may have taken|might have taken' } ] },
    { t: 'choose', i: "might not have o couldn't have.", murphy: '29.3', items: [
      { q: "A: Do you think Jill got my message? B: She ___ got it. I didn't see her.", o: ['might not have', "couldn't have"], a: 0 },
      { q: "A: I was surprised Kate wasn't at the meeting. B: She ___ known about it. Nobody told her.", o: ['might not have', "couldn't have"], a: 1 },
      { q: "A: Why didn't Dan answer? B: He ___ heard the phone.", o: ['might not have', "couldn't have"], a: 0 },
      { q: "A: Did Sam pass? B: He ___ passed. He didn't take the exam!", o: ['might not have', "couldn't have"], a: 1 } ] }
  ]
};

U.u30 = {
  id: 'u30', murphy: 30, titulo: 'may y might 2',
  sub: 'Posibilidad futura, "might be doing", "might as well".',
  teoria: [
    { h: 'may / might para el futuro', p: 'Cuando NO estás seguro de lo que vas a hacer o de lo que va a pasar.',
      ej: [["I haven't decided yet where to go. I may go to Ireland.", 'quizá vaya'], ["Take an umbrella. It might rain later.", ''], ["I might not go to the party. I'm not sure.", '']] },
    { h: 'Compara con will', tabla: { cab: ['will (seguro)', 'may / might (quizá)'], filas: [["I'll be late this evening.", 'I might be late this evening.'], ["Ann will come to the party.", 'Ann may not come to the party.']] } },
    { h: 'may be doing / might be doing', p: 'Quizá esté haciendo algo (en un momento futuro).', ej: [["Don't phone at 8.30. I might be watching the football on TV.", ''], ["Sara might be working late tomorrow.", '']] },
    { h: 'might as well', p: '"Ya de paso…", "no hay nada mejor que hacer, así que…".', ej: [["Buses are so expensive these days, you might as well get a taxi.", 'da igual, mejor un taxi'], ["'What shall we do?' 'We might as well go home. There's nothing else to do.'", '']] },
    { h: '¿Por qué "might" cubre presente Y futuro?', tipo: 'porque',
      p: 'Los modales no tienen "tiempo" propio: expresan la **actitud** del hablante (posibilidad, deber, certeza), y el momento lo da el contexto o el verbo. *He might be at home* (ahora) y *He might be at home tomorrow* (futuro) usan la misma forma. Para el pasado, como siempre con modales, se añade *have + participio*: *He might have been at home yesterday.*' }
  ],
  ejercicios: [
    { t: 'choose', i: '¿Cuál tiene sentido?', murphy: '30.1', items: [
      { q: "'Where are you going for your holidays?' '___ to Ireland.'", o: ["I might go", "I'll go"], a: 0 }, { q: "'What's Ana doing?' '___ TV. I'm not sure.'", o: ['She might be watching', "She's watching"], a: 0 },
      { q: "'Are you coming tonight?' '___ I'm too tired.'", o: ["I might not.", "I won't."], a: 0 }, { q: "'When will you be back?' '___ 6 o'clock. I'm always back by then.'", o: ["I might be back by", "I'll be back by"], a: 1 } ] },
    { t: 'fill', i: 'Completa con might + uno de: **bite, break, need, rain, slip, wake**.', murphy: '30.2', items: [
      { q: "Take an umbrella with you when you go out. It ___ later.", a: 'might rain' }, { q: "Don't make too much noise. You ___ the baby.", a: 'might wake' },
      { q: "Be careful of that dog. It ___ you.", a: 'might bite' }, { q: "Don't throw that away. We ___ it later.", a: 'might need' },
      { q: "Be careful. The floor is wet. You ___.", a: 'might slip' }, { q: "Don't put that glass there. Somebody ___ it.", a: 'might break' } ] },
    { t: 'write', i: 'Escribe la oración con might as well.', murphy: '30.5', items: [
      { q: "You and a friend have missed the bus. The next one is in an hour. You suggest walking. (walk) → We ___", a: 'might as well walk' },
      { q: "You've painted the kitchen. Your friend suggests painting the bathroom too. (paint the bathroom too) → We ___", a: 'might as well paint the bathroom too' },
      { q: "You're at a party but it's boring and everybody's leaving. (go home) → We ___", a: 'might as well go home' } ] }
  ]
};

})(window.CURSO.unidades);
