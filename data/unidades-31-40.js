/* Unidades 31–40 (Murphy). */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.u31 = {
  id: 'u31', murphy: 31, titulo: 'have to y must',
  sub: 'Obligación: "tengo que" vs "debo".',
  teoria: [
    { h: 'have to', p: '**I have to do something** = es necesario, estoy obligado. Es un verbo normal: usa *do/does/did* y tiene todos los tiempos.',
      ej: [["You can't turn right here. You have to turn left.", ''], ["I have to wear glasses for reading.", ''], ["What time do you have to go?", ''], ["I had to work last Saturday.", 'pasado'], ["I might have to work tomorrow.", 'con otro modal']] },
    { h: 'must', p: 'También obligación, pero es un **modal**: sin -s, sin *to*, y solo presente/futuro.', ej: [["It's a fantastic film. You must see it.", 'recomendación fuerte'], ["The windows are dirty. I must clean them.", 'me lo impongo yo']] },
    { h: '¿Cuál es la diferencia real?', tipo: 'porque',
      p: '**must** = la obligación sale del **hablante** (es mi opinión, mi decisión, mi consejo fuerte). **have to** = la obligación viene de **fuera** (una regla, una ley, una situación). *I must study* = yo decido que debo. *I have to study* = hay un examen que me obliga. Al hablar de reglas ajenas o de hechos, *have to* es más natural: *You have to wear a uniform at that school.* Y en pasado o con otros modales, solo existe *have to*.' },
    { h: "mustn't vs don't have to", tipo: 'ojo', tabla: { cab: ["mustn't = PROHIBIDO", "don't have to = NO ES NECESARIO"], filas: [["You mustn't tell anyone. (no se lo digas a nadie)", "You don't have to tell him. (puedes, pero no hace falta)"], ["I mustn't forget my keys.", "I don't have to get up early on Sundays."]] } },
    { h: 'have got to', tipo: 'tip', p: 'Igual que *have to*, coloquial: *I\'ve got to go now.* Solo en presente.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con have to / has to / had to y el verbo entre paréntesis.', murphy: '31.1', items: [
      { q: "Bill starts work at 5 am. He ___ (get up) at 4.", a: 'has to get up' }, { q: "I broke my arm last week. I ___ (go) to hospital.", a: 'had to go' },
      { q: "We ___ (wait) a long time for the bus yesterday.", a: 'had to wait' }, { q: "Nora's eyes aren't good. She ___ (wear) glasses.", a: 'has to wear' },
      { q: "What time ___ (you / leave) tomorrow?", a: 'do you have to leave' }, { q: "How old ___ (you / be) to drive in Mexico?", a: 'do you have to be' } ] },
    { t: 'correct', i: '¿must está bien? Escribe OK o corrige con have to (en la forma adecuada).', murphy: '31.3', items: [
      { q: "It's a great film. You must see it.", a: 'ok' }, { q: "Last night we must leave early.", a: 'had to leave' },
      { q: "Julia wears glasses. She must wear them since she was a child.", a: 'has had to wear|has had to' }, { q: "I must go now. I promised to be home early.", a: 'ok' },
      { q: "You might must work tomorrow.", a: 'might have to work|have to' }, { q: "When you go to Rome, you must visit the Colosseum.", a: 'ok' } ] },
    { t: 'fill', i: "Escribe mustn't, don't have to o doesn't have to.", murphy: '31.4', items: [
      { q: "I don't want anyone to know. You ___ tell anyone.", a: "mustn't" }, { q: "He ___ wear a suit to work, but he usually does.", a: "doesn't have to" },
      { q: "I can stay in bed tomorrow because I ___ go to work.", a: "don't have to" }, { q: "Whatever you do, you ___ touch that switch. It's dangerous.", a: "mustn't" },
      { q: "There's a lift, so we ___ climb the stairs.", a: "don't have to" }, { q: "Sofía ___ be late for the interview. It's very important.", a: "mustn't" } ] }
  ]
};

U.u32 = {
  id: 'u32', murphy: 32, titulo: "must · mustn't · needn't",
  sub: 'Obligación, prohibición y "no hace falta".',
  teoria: [
    { h: 'Tres ideas distintas', tabla: { cab: ['Forma', 'Significado', 'Ejemplo'], filas: [['must', 'es necesario', "We must go now."], ["mustn't", 'NO lo hagas (prohibición)', "You mustn't tell anyone."], ["needn't / don't need to", 'no es necesario', "You needn't hurry. There's plenty of time."]] } },
    { h: '¿Por qué "mustn\'t" no significa "no es necesario"?', tipo: 'porque',
      p: 'Porque en inglés el *not* niega el **verbo principal**, no la obligación. *You must not go* = "debes NO ir" = prohibido. Para negar la obligación misma ("no hay obligación de ir") el inglés usa otro verbo: **needn\'t** o **don\'t have to**. El error clásico del hispanohablante es traducir "no debes" como *mustn\'t* cuando en realidad quería decir "no tienes que" (*don\'t have to*).' },
    { h: "needn't have (done)", p: 'Hiciste algo que **no era necesario** (ya lo hiciste, pero fue en vano).',
      ej: [["It didn't rain. I needn't have brought an umbrella.", 'la traje sin necesidad'], ["Why did you get up so early? You needn't have got up so early.", '']] },
    { h: "needn't have vs didn't need to", tipo: 'ojo', p: '**needn\'t have done** = lo hice y no hacía falta. **didn\'t need to do** = no hacía falta (y normalmente no lo hice). *I didn\'t need to get up early, so I stayed in bed.*' }
  ],
  ejercicios: [
    { t: 'match', i: 'Une cada oración con la de significado parecido.', murphy: '32.1', opts: ["We don't have to hurry.", "It isn't necessary to book.", "It's important that you don't touch it.", "Attendance is compulsory.", "You aren't allowed to park here."],
      items: [
        { q: 'You must come to the meeting.', a: 3 }, { q: "You mustn't park here.", a: 4 }, { q: "We needn't hurry.", a: 0 }, { q: "You needn't book a table.", a: 1 }, { q: "You mustn't touch that.", a: 2 } ] },
    { t: 'choose', i: '¿Cuál es correcta?', murphy: '32.2', items: [
      { q: "The concert is free. You ___ pay.", o: ["mustn't", "needn't"], a: 1 }, { q: "You ___ forget to lock the door. It's very important.", o: ["mustn't", "needn't"], a: 0 },
      { q: "We have plenty of time. We ___ run.", o: ["mustn't", "needn't"], a: 1 }, { q: "This is a secret. You ___ tell anybody.", o: ["mustn't", "needn't"], a: 0 } ] },
    { t: 'write', i: "Escribe dos oraciones: una con needn't have y otra con could have.", murphy: '32.4', items: [
      { q: "Ana bought some eggs, but her flatmate had already bought some. (buy / eggs) → She ___", a: "needn't have bought eggs|needn't have bought any eggs|needn't have bought the eggs" },
      { q: "You walked home but there were buses. (walk) → You ___ You could have taken a bus.", a: "needn't have walked|needn't have walked home" },
      { q: "Tom took a taxi to the station, which is 5 minutes away on foot. (take / a taxi) → He ___", a: "needn't have taken a taxi" } ] }
  ]
};

U.u33 = {
  id: 'u33', murphy: 33, titulo: 'should 1',
  sub: 'Consejos y lo que "debería" pasar: "You should go", "You should have gone".',
  teoria: [
    { h: 'should = es buena idea, es lo correcto', p: 'Consejo u opinión. Más suave que *must*.',
      ej: [["You look tired. You should go to bed.", ''], ["The government should do more to reduce crime.", ''], ["'Should we invite Sue?' 'Yes, I think we should.'", ''], ["You shouldn't believe everything you read online.", '']] },
    { h: 'Con I think / I don\'t think / Do you think…?', ej: [["I think the government should do more.", ''], ["I don't think you should work so hard.", ''], ["'Do you think I should buy this hat?' 'Yes, I do.'", '']] },
    { h: 'should = lo esperado', p: 'Algo que no es como debería, o que esperas que pase.', ej: [["Where's Tina? She should be here by now.", 'ya debería estar'], ["The price on this packet is wrong. It should be $2.50, not $3.", ''], ["She's been studying hard, so she should pass.", 'lo esperable']] },
    { h: 'should have (done)', p: 'Deberías haberlo hecho y no lo hiciste (o lo contrario).',
      ej: [["You missed a great party. You should have come.", 'deberías haber venido'], ["I'm feeling sick. I shouldn't have eaten so much.", 'no debí comer tanto'], ["She shouldn't be here. She should have gone home an hour ago.", '']] },
    { h: '¿Por qué should es más suave que must?', tipo: 'porque',
      p: '*Should* era el pasado de *shall* y se convirtió en una forma "condicional", más hipotética, como el "debería" del español frente al "debo". *You must see a doctor* = no hay discusión. *You should see a doctor* = es mi consejo, tú decides. Igual que *would* frente a *will*: la forma en -ould suaviza.' }
  ],
  ejercicios: [
    { t: 'fill', i: "Escribe should o shouldn't + uno de: **go, look, stay, watch, worry, be**.", murphy: '33.1', items: [
      { q: "Lisa needs a change. She ___ away for a few days.", a: 'should go' }, { q: "Your salary is very low. You ___ for another job.", a: 'should look' },
      { q: "Tom ___ so much TV. It's not good for him.", a: "shouldn't watch" }, { q: "It's late and you're tired. You ___ up so late.", a: "shouldn't stay" },
      { q: "You ___ about it. It's not important.", a: "shouldn't worry" }, { q: "Where's Sara? She ___ here by now.", a: 'should be' } ] },
    { t: 'fill', i: 'Completa con should o should have + el verbo entre paréntesis.', murphy: '33.3', items: [
      { q: "Ana ___ (finish) the report by now. She's had all week.", a: 'should have finished' }, { q: "It's late. You ___ (go) to bed.", a: 'should go' },
      { q: "I'm feeling sick. I ___ (not / eat) so much.", a: "shouldn't have eaten" }, { q: "The bus ___ (be) here five minutes ago. Where is it?", a: 'should have been' },
      { q: "You ___ (not / drive) so fast. It's dangerous.", a: "shouldn't drive" }, { q: "Why did you leave so early? You ___ (stay) for the end.", a: 'should have stayed' } ] },
    { t: 'write', i: 'Lee la situación y escribe una oración con should / should have / shouldn\'t / shouldn\'t have.', murphy: '33.4', items: [
      { q: "Diego was driving very fast and had an accident. (drive / so fast) → He ___", a: "shouldn't have driven so fast|shouldn't have been driving so fast" },
      { q: "The shop is closed and you're standing outside. You didn't check the opening hours. (check) → I ___", a: 'should have checked the opening hours|should have checked' },
      { q: "Your friend is very stressed and works 12 hours a day. (work / so much) → You ___", a: "shouldn't work so much" },
      { q: "I bought a phone that broke after a week. (buy / that phone) → I ___", a: "shouldn't have bought that phone" } ] }
  ]
};

U.u34 = {
  id: 'u34', murphy: 34, titulo: 'should 2',
  sub: '"I suggest that you should…", "If you should…", "I should think…".',
  teoria: [
    { h: 'should después de ciertos verbos y adjetivos', p: 'Con *insist, demand, recommend, suggest, propose* y con *it\'s essential / important / vital / necessary that…*',
      ej: [["I insisted that he should apologise.", ''], ["The doctor recommended that I should rest for a few days.", ''], ["It's essential that everyone should be here on time.", '']] },
    { h: 'Sin should también vale', tipo: 'tip', p: '*I insisted that he apologise.* (subjuntivo, más americano) o *It\'s essential that everyone be here.* Y en pasado: *I insisted that he apologised* (británico informal).' },
    { h: '¿Por qué no "suggest me to go"?', tipo: 'ojo', p: 'Después de *suggest* NO va *to*: *She suggested that I (should) buy a car* o *She suggested buying a car* (no *suggested me to buy*).' },
    { h: 'If … should … / Should … ', p: 'Para una condición **poco probable**: *If you should see Tom, can you tell him…?* = *Should you see Tom, …* (formal).' },
    { h: 'I should … / I shouldn\'t … (consejo)', p: '= I would / I wouldn\'t (si fuera tú): *"Shall I leave now?" "No, I should wait a bit."* *I shouldn\'t stay up too late. You have to be up early tomorrow.*' },
    { h: '¿De dónde sale este "should" tan raro?', tipo: 'porque',
      p: 'Es el rastro del **subjuntivo** inglés, un modo que el inglés casi perdió pero el español conserva vivo: "insisto en que **se disculpe**", "es esencial que **estés** a tiempo". Cuando el español usa subjuntivo después de *insistir, recomendar, es importante que…*, el inglés pone *should* (o el verbo en forma base). Si ves subjuntivo en español, sospecha *should* en inglés.' }
  ],
  ejercicios: [
    { t: 'write', i: 'Reescribe la segunda oración con should para que signifique lo mismo.', murphy: '34.1', items: [
      { q: "'I think it would be a good idea to see a specialist,' the doctor said to me. → The doctor recommended that I ___", a: 'should see a specialist' },
      { q: "'You really must stay a little longer,' she said to me. → She insisted that I ___", a: 'should stay a little longer' },
      { q: "'Why don't you visit the museum after lunch?' I said to them. → I suggested that they ___", a: 'should visit the museum after lunch' },
      { q: "'Everybody must be at the meeting,' the manager said. → The manager said it was essential that everybody ___", a: 'should be at the meeting' } ] },
    { t: 'correct', i: 'Dos oraciones están mal. Escribe OK o la corrección.', murphy: '34.2', items: [
      { q: 'Tom suggested that I should look for another job.', a: 'ok' }, { q: 'Tom suggested me to look for another job.', a: 'tom suggested that i should look for another job|tom suggested that i look for another job|suggested that i should look for another job' },
      { q: "Tom suggested looking for another job.", a: 'ok' }, { q: 'Tom suggested to look for another job.', a: 'tom suggested looking for another job|suggested looking for another job' } ] },
    { t: 'fill', i: 'Completa con If … should … usando: **be, need, see, want**.', murphy: '34.4', items: [
      { q: "I've hidden the key under the mat, in case you ___ it.", a: 'should need' }, { q: "If you ___ Ana, can you tell her to call me?", a: 'should see' },
      { q: "I've made a list of numbers in case you ___ to contact me.", a: 'should want|should need' }, { q: "If there ___ any problems, let me know.", a: 'should be' } ] }
  ]
};

U.u35 = {
  id: 'u35', murphy: 35, titulo: "I'd better · it's time…",
  sub: '"Más vale que…" y "ya es hora de que…".',
  teoria: [
    { h: "I'd better = had better", p: '"Más vale que", "sería mejor que". Es para **una situación concreta**, con algo de aviso o urgencia. Va con verbo base (sin *to*), y el negativo es **had better not**.',
      ej: [["I have to meet Amy in ten minutes. I'd better go now or I'll be late.", ''], ["'Shall I take an umbrella?' 'Yes, you'd better. It might rain.'", ''], ["You don't look well. You'd better not go to work today.", '']] },
    { h: "had better vs should", tabla: { cab: ["had better (situación concreta, aviso)", "should (opinión general)"], filas: [["It's late. You'd better go.", "It's a great film. You should see it."], ["We'd better not drink the water here.", 'People should drink more water.']] } },
    { h: "¿Por qué se dice 'had' si es presente?", tipo: 'porque',
      p: '*Had better* viene de una expresión antigua ("it would have been better") que se fosilizó. Aunque lleva *had*, siempre habla de **ahora o del futuro inmediato**, nunca del pasado. Por eso la forma contraída es *I\'d* (= I had), y el verbo que sigue va en base, como con los modales. No lo confundas con *I\'d* = *I would*: *I\'d better go* (más vale que vaya) / *I\'d like to go* (me gustaría ir).' },
    { h: "It's time (somebody did something)", p: 'Se usa **pasado** aunque hablemos del presente: sirve para quejarse de que algo ya debería haber pasado.',
      ej: [["It's late. It's time we went home.", '= ya es hora de irnos'], ["It's time the children were in bed.", ''], ["It's time you got up. It's 11 o'clock.", '']] },
    { h: "It's time to do", tipo: 'tip', p: "Con *to* + verbo es neutro, sin queja: *It's time to go home.* Con *for*: *It's time for lunch.*" }
  ],
  ejercicios: [
    { t: 'write', i: "Escribe una oración con 'd better o 'd better not usando: **go, hurry, phone, take, wait**.", murphy: '35.1', items: [
      { q: "You're going out for a walk. It might rain. (take / an umbrella) → I ___", a: "'d better take an umbrella|had better take an umbrella" },
      { q: "Jim has just cut himself. It's a bad cut. (go / to the hospital) → You ___", a: "'d better go to the hospital|had better go to the hospital" },
      { q: "You and Kate plan to go to a restaurant. It's very popular. (phone / to book a table) → We ___", a: "'d better phone to book a table|had better phone to book a table" },
      { q: "You and Ana are late for the train. (hurry) → We ___", a: "'d better hurry|had better hurry" },
      { q: "You are in a hurry and can't wait for your friend. (wait) → I ___", a: "'d better not wait|had better not wait" } ] },
    { t: 'choose', i: '¿had better o should?', murphy: '35.2', items: [
      { q: "I have an appointment in ten minutes. I ___ go now or I'll be late.", o: ["'d better", 'should'], a: 0 }, { q: "It's a great film. You ___ see it.", o: ["'d better", 'should'], a: 1 },
      { q: "When people are driving, they ___ keep their eyes on the road.", o: ["'d better", 'should'], a: 1 }, { q: "Thanks for coming. You ___ take a taxi home. It's late.", o: ["'d better", 'should'], a: 0 } ] },
    { t: 'write', i: "Escribe una oración con It's time (somebody did something).", murphy: '35.4', items: [
      { q: "You think the children should be in bed. It's late. (the children / be / in bed) → It's time ___", a: 'the children were in bed' },
      { q: "You haven't had a holiday for a long time. (I / have / a holiday) → It's time ___", a: 'i had a holiday' },
      { q: "The company is still using old software. (the company / update / it) → It's time ___", a: 'the company updated it|the company updated its software' },
      { q: "Your friend still lives with his parents at 35. (he / find / his own place) → It's time ___", a: 'he found his own place' } ] }
  ]
};

U.u36 = {
  id: 'u36', murphy: 36, titulo: 'would',
  sub: '"Me gustaría", "lo haría", situaciones imaginarias y hábitos del pasado.',
  teoria: [
    { h: 'would para situaciones imaginarias', p: 'Lo que **harías** (pero no es real). Con *would like, would love, would hate, would prefer*.',
      ej: [["It would be nice to buy a new car, but we can't afford it.", ''], ["I'd love to live by the sea.", 'me encantaría'], ["A: Shall I tell Chris what happened? B: No, I wouldn't say anything.", 'yo no diría nada']] },
    { h: 'would have (done): imaginario en el pasado', ej: [["They helped us a lot. I don't know what we'd have done without their help.", ''], ["I didn't tell Sam what happened. He wouldn't have been pleased.", '']] },
    { h: 'would vs will', tabla: { cab: ['will (real)', 'would (imaginario / hipotético)'], filas: [["I'll stay a little longer. I've got plenty of time.", "I'd stay a little longer, but I really have to go now."], ["I'll phone Sue. I've got her number.", "I'd phone Sue, but I don't have her number."]] } },
    { h: '¿Por qué would = "-ría" del español?', tipo: 'porque',
      p: '*Would* era el pasado de *will*, y las lenguas suelen usar formas de pasado para lo **hipotético** ("si tuviera dinero, compraría"). El español lo hace con la terminación *-ría*; el inglés lo hace con *would*. Por eso casi todo *would* se traduce con "-ría": *I would go* = iría, *it would be* = sería, *I\'d like* = me gustaría. Y para el pasado, como siempre con modales: *would have gone* = habría ido.' },
    { h: 'Otros usos', lista: ['**Rechazo en pasado** (wouldn\'t): *I tried to warn him, but he wouldn\'t listen.* *The car wouldn\'t start.*', '**Hábitos del pasado** (como *used to*, solo acciones repetidas): *When we were children, we would go to the beach every summer.* (no para estados: *used to be*, no *would be*).', '**Promesas en pasado**: *She promised she would call me.*'] }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con would + uno de: **be, be, do, enjoy, enjoy, phone, stop**.', murphy: '36.2', items: [
      { q: "They helped us a lot. I don't know what we ___ without their help.", a: 'would have done|\'d have done' }, { q: "You should go and see the film. You ___ it.", a: "would enjoy|'d enjoy" },
      { q: "It's a pity you couldn't come to the party. You ___ it.", a: "would have enjoyed|'d have enjoyed" }, { q: "Shall I apply for the job or not? What ___ you ___ in my position? (dos, separa con coma)", a: 'would, do|would,do' },
      { q: "I was in a hurry. Otherwise I ___ and said hello.", a: 'would have stopped|\'d have stopped' }, { q: "It ___ nice to see you again. Are you free next week?", a: "would be|'d be" },
      { q: "I ___ Ana, but I don't have her number.", a: "would phone|'d phone" } ] },
    { t: 'write', i: 'Escribe oraciones con promised + would / wouldn\'t.', murphy: '36.4', items: [
      { q: "I was worried about your trip, but you said you'd send me a message. You didn't. → You promised ___", a: "you would send me a message|you'd send me a message" },
      { q: "Why did you tell Jane? You said you wouldn't tell anybody. → You promised ___", a: "you wouldn't tell anybody" },
      { q: "You said you'd be here by 8. It's 8.30. → You promised ___", a: "you would be here by 8|you'd be here by 8" } ] },
    { t: 'fill', i: "Completa con wouldn't + verbo: **listen, open, start, stop**.", murphy: '36.5', items: [
      { q: "I tried to warn him, but he ___ to me.", a: "wouldn't listen" }, { q: "I had to walk. The car ___.", a: "wouldn't start" },
      { q: "I asked her to be quiet, but she ___ talking.", a: "wouldn't stop" }, { q: "The door was stuck. It ___.", a: "wouldn't open" } ] },
    { t: 'choose', i: '¿would (hábito de acción) o used to (estado)?', murphy: '36.6', items: [
      { q: "Whenever Arthur was angry, he ___ walk out of the room.", o: ['would', 'used to be'], a: 0 }, { q: "We ___ live in a small village.", o: ['would', 'used to'], a: 1 },
      { q: "I ___ have a dog when I was young.", o: ['would', 'used to'], a: 1 }, { q: "Every Sunday my grandmother ___ make a huge lunch.", o: ['would', 'used to be'], a: 0 } ] }
  ]
};

U.u37 = {
  id: 'u37', murphy: 37, titulo: 'can / could / would you…? (pedir, ofrecer, invitar)',
  sub: 'Fórmulas de cortesía para pedir cosas, permiso y ofrecer.',
  teoria: [
    { h: 'Pedir que alguien haga algo', ej: [['Can you do me a favour?', 'informal'], ['Could you open the window, please?', 'más cortés'], ['Do you think you could lend me some money?', 'muy cortés']] },
    { h: 'Pedir algo', ej: [['Can I have these postcards, please?', ''], ['Could I have the bill, please?', ''], ['Can I get a coffee, please?', 'americano']] },
    { h: 'Pedir permiso', ej: [['Can I use your phone?', ''], ['Could I use your phone?', ''], ['May I use your phone?', 'formal'], ['Do you mind if I use your phone?', ''], ['Is it OK if I use your phone?', '']] },
    { h: 'Ofrecer e invitar', ej: [["'Can I get you a coffee?' 'That's very nice of you.'", 'ofrecer'], ["'Would you like a coffee?' 'Yes, please.'", 'ofrecer / invitar'], ["Would you like to come to dinner tomorrow?", 'invitar'], ["I'd like a coffee, please.", '= quiero, cortés']] },
    { h: '¿Por qué "could" y "would" son más corteses que "can" y "will"?', tipo: 'porque',
      p: 'Porque las formas en pasado/condicional ponen **distancia**: en vez de dar por hecho que la persona puede o quiere, lo planteas como hipótesis ("¿podrías…?" en lugar de "¿puedes…?"). Es exactamente el mismo mecanismo del español: "¿me pasas la sal?" vs "¿me pasarías la sal?". Cuanto más hipotética la forma, más suave la petición. Por eso *Do you think you could…?* es el nivel máximo de cortesía.' },
    { h: 'Ojo con "Would you like"', tipo: 'ojo', p: "*Would you like…?* = ¿quieres…? (ofrecimiento). *Do you like…?* = ¿te gusta…? (en general). *'Would you like to go for a walk?' 'Yes, I'd love to.'*" }
  ],
  ejercicios: [
    { t: 'match', i: 'Une cada situación con lo que dirías.', murphy: '37.1', opts: ['Could you open the window, please?', 'Can I have a glass of water, please?', 'Would you like a coffee?', "Would you like to come to the cinema with us?", 'Do you think I could borrow your car?', 'Is it OK if I sit here?'],
      items: [
        { q: 'Hace calor en el cuarto y hay alguien junto a la ventana.', a: 0 }, { q: 'Tienes sed en casa de un amigo.', a: 1 }, { q: 'Quieres invitar a alguien al cine.', a: 3 },
        { q: 'Necesitas un coche prestado (petición grande).', a: 4 }, { q: 'Ofreces café a una visita.', a: 2 }, { q: 'Quieres sentarte en un lugar que parece ocupado.', a: 5 } ] },
    { t: 'fill', i: "Completa con: **Can I have, Could you, Would you like, Do you mind if, I'd like**.", murphy: '37.2', items: [
      { q: "___ tell me the time, please?", a: 'could you' }, { q: "___ the bill, please?", a: 'can i have' },
      { q: "___ something to drink?", a: 'would you like' }, { q: "___ I open the window?", a: 'do you mind if' },
      { q: "___ to speak to the manager, please.", a: "i'd like" } ] },
    { t: 'write', i: '¿Qué dirías? Escribe la petición o el ofrecimiento.', murphy: '37.3', items: [
      { q: "Estás en un café y quieres un té. (can / have)", a: 'can i have a tea please|can i have a tea|can i have a cup of tea please|can i have a cup of tea' },
      { q: "Necesitas que alguien te diga cómo llegar a la estación. (could / tell me)", a: 'could you tell me how to get to the station|could you tell me the way to the station' },
      { q: "Ofreces ayuda a alguien con muchas bolsas. (can / help)", a: 'can i help you with your bags|can i help you|can i help you with those bags' },
      { q: "Invitas a un amigo a cenar el sábado. (would / like / come)", a: 'would you like to come to dinner on saturday|would you like to come for dinner on saturday' } ] }
  ]
};

U.u38 = {
  id: 'u38', murphy: 38, titulo: 'if I do… y if I did…',
  sub: 'Condición real (presente) vs condición imaginaria (pasado + would).',
  teoria: [
    { h: 'if I do (real, posible)', p: 'Cuando la situación es **posible** ahora o en el futuro. Después de *if* va presente; en la otra parte, *will*.',
      ej: [["If you're late this evening, don't wait for me.", 'es posible'], ["If I find your wallet, I'll give it to you.", '']] },
    { h: 'if I did (imaginario, poco probable)', p: 'Cuando la situación es **hipotética** o poco probable. Después de *if* va **pasado**; en la otra parte, **would**.',
      ej: [["If I found a wallet in the street, I'd take it to the police.", 'no lo he encontrado, imagino'], ["I'd be very frightened if somebody pointed a gun at me.", ''], ["What would you do if you won the lottery?", '']] },
    { h: '¿Por qué se usa PASADO si hablo de ahora o del futuro?', tipo: 'porque',
      p: 'Ese pasado **no es tiempo, es distancia**. Al decir *if I had* (en vez de *if I have*) alejas la situación de la realidad: "no lo tengo, pero imagina que…". El español hace lo mismo con el subjuntivo imperfecto: "si **tuviera** dinero" (tuviera es una forma de pasado que usamos para lo irreal). Así que *if I had* = si tuviera, *if I were* = si fuera, *if I won* = si ganara. Y en la otra mitad, *would* = "-ría".' },
    { h: 'Compara', tabla: { cab: ['Real: if + presente, will', 'Imaginario: if + pasado, would'], filas: [["If I win, I'll buy a house. (creo que puedo ganar)", "If I won, I'd buy a house. (no creo, pero imagino)"], ["I'll be surprised if he passes.", "I'd be surprised if he passed."]] } },
    { h: 'Después de if NO va would', tipo: 'ojo', p: '*I\'d be very happy if you came* (no *if you would come*). El *would* se queda en la parte principal.' },
    { h: 'if I were', tipo: 'tip', p: 'Con *be* en hipótesis se puede usar *were* con todas las personas: *If I were you, I wouldn\'t buy it.* *It would be nice if the weather were better.* (*was* también se acepta, salvo en *If I were you*).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Pon el verbo en la forma correcta.', murphy: '38.1', items: [
      { q: "If you ___ (find) a wallet in the street, what would you do?", a: 'found' }, { q: "I must hurry. My friend will be annoyed if I ___ (not / be) on time.", a: "am not|'m not" },
      { q: "I don't want them to be annoyed if I ___ (not / come) to the party.", a: "don't come|do not come" }, { q: "If I ___ (be) you, I'd take the job.", a: 'were|was' },
      { q: "What would you do if you ___ (win) a lot of money?", a: 'won' }, { q: "If you ___ (be) late tonight, call me.", a: 'are|\'re' } ] },
    { t: 'write', i: '¿Qué dices? Usa if + pasado y would.', murphy: '38.2', items: [
      { q: "Somebody is planning to buy a very old car. You don't think it's a good idea. → If I were you, I ___ (not / buy)", a: "wouldn't buy it" },
      { q: "A friend says 'I'm going to take a taxi. It's only 500 metres.' → If I were you, I ___ (walk)", a: 'would walk|\'d walk' },
      { q: "Someone asks what you'd do with a year off work. (travel / around the world) → I ___", a: 'would travel around the world|\'d travel around the world' } ] },
    { t: 'write', i: 'Escribe la oración completa con If…', murphy: '38.4', items: [
      { q: "We don't see you very often because you live so far away. → If you ___ (not / live / so far away), we ___ (see / you more often)", a: "didn't live so far away, we'd see you more often|didn't live so far away, we would see you more often" },
      { q: "I don't have a car, so I can't drive to work. → If I ___ (have / a car), I ___ (drive / to work)", a: "had a car, i'd drive to work|had a car, i would drive to work" },
      { q: "It's raining, so we can't have lunch outside. → If it ___ (not / rain), we ___ (have / lunch outside)", a: "weren't raining, we'd have lunch outside|wasn't raining, we'd have lunch outside|weren't raining, we would have lunch outside|wasn't raining, we would have lunch outside" } ] }
  ]
};

U.u39 = {
  id: 'u39', murphy: 39, titulo: 'if I knew… · I wish I knew…',
  sub: 'Situaciones irreales en el presente y deseos de que las cosas fueran distintas.',
  teoria: [
    { h: 'if I knew (la realidad es otra)', p: 'Cuando imaginas una situación **contraria a la realidad actual**: if + pasado, would.',
      ej: [["Sarah wants to phone Paul, but she doesn't know his number. She says: If I knew his number, I would phone him.", 'no lo sé'], ["We'd buy a bigger house if we had more money.", 'no tenemos'], ["I wouldn't go out if it were raining.", '']] },
    { h: 'I wish + pasado', p: '"Ojalá" para el presente: quiero que algo sea diferente de como es.',
      ej: [["I wish I knew Paul's phone number.", 'no lo sé, y me gustaría'], ["Do you ever wish you could fly?", ''], ["It's crowded here. I wish there weren't so many people.", ''], ["I wish I didn't have to work tomorrow, but unfortunately I do.", '']] },
    { h: '¿Por qué "I wish I knew" y no "I wish I know"?', tipo: 'porque',
      p: 'La misma "distancia" que en los condicionales: el pasado marca que la situación **no es real**. *I wish I knew* = ojalá supiera (no sé). Fíjate que el español también usa subjuntivo imperfecto: "ojalá **supiera**", "ojalá **tuviera**". Cada vez que en español dices "ojalá + -ra", en inglés es *I wish + pasado*. Para el presente, nunca *I wish I know* ni *I wish I have*.' },
    { h: 'could / would en la parte de would', p: '*I\'d like to live by the sea.* *I could help you if I had time.* *It would be nice to…*' },
    { h: 'if I were / I wish I were', tipo: 'tip', p: '*If I were you… / I wish it were warmer / I wish I were taller.* (*was* también se oye).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Pon el verbo en la forma correcta.', murphy: '39.1', items: [
      { q: "If I ___ (know) his number, I would phone him.", a: 'knew' }, { q: "I ___ (not / buy) that coat if I were you.", a: "wouldn't buy|would not buy" },
      { q: "I wish I ___ (have) more time.", a: 'had' }, { q: "We would need a car if we ___ (live) in the country.", a: 'lived' },
      { q: "If we had the choice, we ___ (live) in the country.", a: "would live|'d live" }, { q: "I wish I ___ (can) speak Italian.", a: 'could' },
      { q: "If I ___ (be) you, I wouldn't do that.", a: 'were|was' }, { q: "I wish it ___ (not / be) so cold.", a: "weren't|wasn't|were not|was not" } ] },
    { t: 'write', i: 'Escribe una oración con if… para cada situación.', murphy: '39.2', items: [
      { q: "We don't see you very often because you live so far away. → If you ___", a: "didn't live so far away, we'd see you more often|didn't live so far away, we would see you more often" },
      { q: "This book is too expensive, so I'm not going to buy it. → I ___ if it ___", a: "'d buy this book, weren't so expensive|would buy this book, weren't so expensive|would buy it, weren't so expensive|'d buy it, wasn't so expensive|would buy it, wasn't so expensive" },
      { q: "I don't know anything about cars, so I can't help you. → If I ___", a: 'knew something about cars, i could help you|knew about cars, i could help you|knew something about cars, i would help you' },
      { q: "I'm not going to buy the tickets because they're too expensive. → If the tickets ___", a: "weren't so expensive, i'd buy them|weren't so expensive, i would buy them|weren't too expensive, i'd buy them" } ] },
    { t: 'write', i: 'Escribe oraciones con I wish…', murphy: '39.3', items: [
      { q: "I don't know many people (and I'm lonely). → I wish ___", a: 'i knew more people' }, { q: "I don't have a car (and I need one). → I wish ___", a: 'i had a car' },
      { q: "I can't sing. → I wish ___", a: 'i could sing' }, { q: "It's very cold today. → I wish ___", a: "it weren't so cold|it wasn't so cold|it were warmer|it was warmer" },
      { q: "I live in a big city (and I don't like it). → I wish ___", a: "i didn't live in a big city|i lived in a small town|i didn't live in a city" } ] }
  ]
};

U.u40 = {
  id: 'u40', murphy: 40, titulo: 'if I had known… · I wish I had known…',
  sub: 'Lo que habría pasado si el pasado hubiera sido distinto.',
  teoria: [
    { h: 'if + pasado perfecto, would have', p: 'Para hablar del **pasado que no fue**: la situación ya ocurrió y no se puede cambiar.',
      ej: [["Last month Gary was in hospital. Rachel didn't know, so she didn't visit him. She says: If I had known he was in hospital, I would have gone to see him.", ''], ["I didn't see you when you passed me. If I'd seen you, I would have said hello.", ''], ["The view was wonderful. If I'd had a camera, I would have taken some pictures.", '']] },
    { h: 'Compara', tabla: { cab: ['Presente (Unidad 39)', 'Pasado'], filas: [["I'm not hungry. If I **was** hungry, I **would eat** something.", "I wasn't hungry. If I **had been** hungry, I **would have eaten** something."], ["If I **knew** his number, I **would call** him.", "If I **had known** his number, I **would have called** him."]] } },
    { h: '¿Por qué cada tiempo retrocede un paso?', tipo: 'porque',
      p: 'Es la misma "distancia" de siempre, aplicada dos veces. Para hablar del presente irreal, el inglés retrocede de presente a pasado (*if I knew*). Para hablar del pasado irreal, retrocede de pasado a **pasado perfecto** (*if I had known*), y *would* se convierte en *would have*. En español ocurre exactamente igual: "si supiera → si **hubiera sabido**", "compraría → **habría comprado**". Si dominas el español, ya tienes el mapa.' },
    { h: 'I wish + pasado perfecto', p: 'Arrepentimiento: ojalá hubiera / no hubiera…', ej: [["I wish I'd known that Gary was ill. I would have gone to see him.", 'ojalá lo hubiera sabido'], ["I feel sick. I wish I hadn't eaten so much cake.", ''], ["Do you wish you'd studied science instead of languages?", '']] },
    { h: "'d = had o would", tipo: 'ojo', p: 'Después de *if* y *wish*, **\'d = had**: *If I\'d known* = if I had known. En la parte principal, **\'d = would**: *I\'d have gone* = I would have gone.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Pon el verbo en la forma correcta.', murphy: '40.1', items: [
      { q: "I didn't know you were in hospital. If I ___ (know), I would have gone to visit you.", a: 'had known|\'d known' }, { q: "Sam got to the station in time. If he ___ (miss) the train, he would have been late for his interview.", a: "had missed|'d missed" },
      { q: "I'm glad you reminded me. I ___ (forget) otherwise.", a: "would have forgotten|'d have forgotten" }, { q: "Unfortunately, I didn't have my phone with me. If I ___ (have) it, I ___ (call) you. (coma)", a: "had had, would have called|'d had, would have called|had had, 'd have called" },
      { q: "You should have listened. Why ___ (you / not / listen)?", a: "didn't you listen" }, { q: "I wish I ___ (not / eat) so much.", a: "hadn't eaten|had not eaten" } ] },
    { t: 'write', i: 'Escribe una oración que empiece con If.', murphy: '40.2', items: [
      { q: "I wasn't hungry, so I didn't eat anything. → If I ___", a: "had been hungry, i would have eaten something|'d been hungry, i would have eaten something|had been hungry, i'd have eaten something" },
      { q: "The accident happened because the road was icy. → If the road ___", a: "hadn't been icy, the accident wouldn't have happened|had not been icy, the accident wouldn't have happened" },
      { q: "I didn't know that Sofía had to get up early, so I didn't wake her. → If I ___", a: "had known that sofia had to get up early, i would have woken her|'d known that sofia had to get up early, i would have woken her|had known, i would have woken her" },
      { q: "I was able to buy the car only because Jim lent me the money. → If Jim ___", a: "hadn't lent me the money, i wouldn't have been able to buy the car|hadn't lent me the money, i couldn't have bought the car" } ] },
    { t: 'write', i: 'Escribe una oración con I wish para cada situación.', murphy: '40.3', items: [
      { q: "You've eaten too much and now you feel sick. → I wish ___", a: "i hadn't eaten so much" }, { q: "You didn't take a map and you got lost. → I wish ___", a: 'i had taken a map|i\'d taken a map' },
      { q: "You didn't study for the exam and you failed. → I wish ___", a: 'i had studied for the exam|i\'d studied for the exam|i had studied' }, { q: "You spent all your money and now you're broke. → I wish ___", a: "i hadn't spent all my money" } ] }
  ]
};

})(window.CURSO.unidades);
