/* Unidades 1–10 (Murphy, English Grammar in Use 5.ª ed.). Explicaciones propias en español; ejercicios originales en el estilo del libro. */
window.CURSO = window.CURSO || { etapas: [], unidades: {} };
(function (U) {

U.u01 = {
  id: 'u01', murphy: 1, titulo: 'Presente continuo (I am doing)',
  sub: 'Lo que está pasando ahora, o alrededor de ahora.',
  teoria: [
    { h: 'Forma', p: '**am / is / are + verbo-ing**. Es el "estoy haciendo" del inglés.',
      tabla: { cab: ['Sujeto', 'be', '+ -ing'], filas: [['I', 'am (I\'m)', 'driving / working / doing'], ['he / she / it', 'is (he\'s)', 'driving / working / doing'], ['we / you / they', 'are (we\'re)', 'driving / working / doing']] } },
    { h: 'Uso 1: en este momento', p: 'La acción empezó, no ha terminado, y está ocurriendo mientras hablas.',
      ej: [["Please don't make so much noise. I'm trying to work.", 'Estoy intentando trabajar (ahora).'], ["'Where's Mark?' 'He's having a shower.'", 'Se está bañando.'], ["Let's go out now. It isn't raining any more.", 'Ya no está lloviendo.']] },
    { h: 'Uso 2: alrededor de ahora (no exactamente en este segundo)', p: 'La acción está "en marcha" en tu vida aunque no la estés haciendo en este instante.',
      ej: [["I'm reading a really good book at the moment.", 'Estoy leyendo un libro (esta semana, no en este segundo).'], ["Kate wants to work in Italy, so she's learning Italian.", 'Está aprendiendo italiano (estos meses).'], ["You're working hard today.", 'Hoy estás trabajando duro.']] },
    { h: 'Uso 3: cambios en proceso', p: 'Con verbos de cambio: *getting, becoming, changing, improving, starting, increasing, rising, falling, growing*.',
      ej: [['Is your English getting better?', '¿Está mejorando tu inglés?'], ['The population of the world is increasing very fast.', 'está aumentando'], ["At first I didn't like my job, but I'm starting to enjoy it now.", 'estoy empezando a disfrutarlo']] },
    { h: '¿Por qué el inglés tiene un tiempo especial para "ahora"?', tipo: 'porque',
      p: 'En español podemos decir *"leo un libro"* y puede significar ahora mismo o en general. El inglés es más estricto: el presente simple (*I read*) NUNCA significa "ahora mismo", solo hábito o verdad general. Por eso para lo que ocurre en este momento hay que usar obligatoriamente **be + -ing**. Si dices *"I read a book"* un inglés entiende "yo leo libros (como costumbre)", no "estoy leyendo".' },
    { h: 'Negativo y pregunta', tipo: 'tip', p: 'Como *be* es auxiliar, no hace falta *do*: **I\'m not listening. Is it raining? What are you doing?**' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con el presente continuo del verbo entre paréntesis (afirmativo o negativo según el sentido).', murphy: '1.4', items: [
      { q: 'Be quiet, please. ___ (I / study) for an exam.', a: 'i am studying|i\'m studying' },
      { q: 'You can turn off the TV. ___ (I / watch) it.', a: 'i am not watching|i\'m not watching' },
      { q: 'Laura is in Spain this month. ___ (she / learn) Spanish there.', a: 'she is learning|she\'s learning' },
      { q: 'Why ___ (you / run)? Are we late?', a: 'are you running' },
      { q: 'The economy ___ (get) better slowly.', a: 'is getting' },
      { q: 'Look! ___ (it / snow). It never snows here!', a: 'it is snowing|it\'s snowing' },
      { q: 'My brother ___ (work) this week. He is on holiday.', a: 'is not working|isn\'t working' },
      { q: '___ (they / build) a new school near my house. It will open next year.', a: 'they are building|they\'re building' },
      { q: 'Marta ___ (enjoy) her new job. She wants to leave.', a: 'is not enjoying|isn\'t enjoying' },
      { q: 'Hurry up! Everybody ___ (wait) for you.', a: 'is waiting' } ] },
    { t: 'write', i: 'Escribe la pregunta en presente continuo con las palabras entre paréntesis.', murphy: '1.3', items: [
      { q: "What's that smell? (what / you / cook?)", a: 'what are you cooking' },
      { q: "Where's Daniel? (he / work / today?)", a: 'is he working today' },
      { q: "You look tired. (why / you / not / sleep / well?)", a: "why aren't you sleeping well|why are you not sleeping well" },
      { q: "Ana is at university. (what / she / study?)", a: 'what is she studying|what\'s she studying' },
      { q: "I heard you moved. (where / you / live / now?)", a: 'where are you living now' },
      { q: "Slow down! (why / you / drive / so fast?)", a: 'why are you driving so fast' } ] },
    { t: 'match', i: 'Une cada situación con la oración en presente continuo que la explica.', murphy: '1.2', opts: ["I'm getting hungry.", "It's starting to rain.", "They're trying to sell it.", "I'm staying with my parents.", "She's looking for a job.", "It's getting late."],
      items: [
        { q: 'We need to leave soon.', a: 5 }, { q: 'I need to eat something.', a: 0 }, { q: "I don't have an apartment right now.", a: 3 },
        { q: "We're going to get wet.", a: 1 }, { q: "They don't need their old car.", a: 2 }, { q: 'Sofía lost her job last month.', a: 4 } ] },
    { t: 'choose', i: '¿Cuál es correcta?', items: [
      { q: 'Alguien te llama mientras cocinas.', o: ["Sorry, I cook right now.", "Sorry, I'm cooking right now."], a: 1 },
      { q: 'Tu inglés mejora cada semana.', o: ['My English is improving.', 'My English improves.'], a: 0 },
      { q: 'Preguntas por qué alguien llora.', o: ['Why do you cry?', 'Why are you crying?'], a: 1 } ] }
  ]
};

U.u02 = {
  id: 'u02', murphy: 2, titulo: 'Presente simple (I do)',
  sub: 'Cosas en general: hábitos, rutinas, verdades permanentes.',
  teoria: [
    { h: 'Uso', p: 'Para decir que algo pasa **siempre, repetidamente o es verdad en general**. No dice nada de "ahora mismo".',
      ej: [['Nurses look after patients in hospitals.', 'verdad general'], ['I usually go away at weekends.', 'hábito'], ['The earth goes round the sun.', 'ley de la naturaleza'], ['The cafe opens at 7.30 in the morning.', 'horario fijo']] },
    { h: 'Forma: la -s de he/she/it', p: 'I work / you go / they teach / I have → **he works / it goes / my sister teaches / he has**. Repasa Fundamentos 2 para la ortografía (-es, -ies).' },
    { h: 'Negativa y pregunta: do / does', p: 'Repasa Fundamentos 3. El verbo principal SIEMPRE queda en forma base.',
      ej: [['I come from Canada. Where do you come from?', ''], ["I don't go away very often.", ''], ['What does this word mean?', 'no *What means this word?*'], ["Rice doesn't grow in cold climates.", '']] },
    { h: '"do" también puede ser el verbo principal', tipo: 'tip', p: 'Entonces aparece dos veces: una como ayudante y otra con su significado "hacer": **What do you do?** (¿a qué te dedicas?), **He doesn\'t do anything to help.**' },
    { h: '¿Por qué se usa con "I promise", "I suggest"…?', tipo: 'porque',
      p: 'Hay verbos con los que **decir la frase ya es hacer la acción**: al decir *I promise* ya estás prometiendo; al decir *I apologise* ya te estás disculpando. Como la acción es instantánea y completa, no tiene sentido el "estoy haciendo" del continuo. Por eso: *I promise I won\'t be late* (no *I\'m promising*). Igual con *I apologise, I advise, I insist, I agree, I refuse, I suggest, I recommend*.' },
    { h: 'Frecuencia', p: 'El presente simple es el tiempo de *always, usually, often, sometimes, never, every day, twice a year, how often…?*',
      ej: [["I get up at 8 o'clock every morning.", ''], ['How often do you go to the dentist?', ''], ['Julie doesn\'t drink tea very often.', '']] }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con uno de estos verbos en presente simple: **cause, close, connect, go, live, speak, take, open**.', murphy: '2.1', items: [
      { q: 'My cousin ___ three languages.', a: 'speaks' }, { q: 'The shops ___ at 9 and ___ at 8. (dos respuestas separadas por coma)', a: 'open, close|open,close' },
      { q: 'Alcohol ___ many accidents.', a: 'causes' }, { q: 'My grandparents ___ in a small town.', a: 'live' },
      { q: 'The World Cup ___ place every four years.', a: 'takes' }, { q: 'This bridge ___ the two sides of the city.', a: 'connects' }, { q: 'Pedro and Ana ___ to the same gym.', a: 'go' } ] },
    { t: 'fill', i: 'Pon el verbo en la forma correcta (afirmativa, negativa o pregunta).', murphy: '2.2', items: [
      { q: 'Marta ___ (not / eat) meat.', a: "doesn't eat|does not eat" }, { q: 'What time ___ (the banks / close) here?', a: 'do the banks close' },
      { q: 'I have a bike, but I ___ (not / use) it much.', a: "don't use|do not use" }, { q: 'Where ___ (Sara / come) from? Is she Colombian?', a: 'does sara come' },
      { q: "'What ___ (you / do)?' 'I'm a designer.'", a: 'do you do' }, { q: 'What ___ (this word / mean)?', a: 'does this word mean' },
      { q: 'Luis isn\'t very fit. He ___ (not / do) any exercise.', a: "doesn't do|does not do" }, { q: 'It ___ (take) me 40 minutes to get to work. How long ___ (it / take) you? (separa con coma)', a: 'takes, does it take|takes,does it take' } ] },
    { t: 'write', i: 'Escribe la pregunta para Lisa (presente simple).', murphy: '2.4', items: [
      { q: 'Sabes que Lisa juega tenis. Quieres saber con qué frecuencia. (how often / you / play)', a: 'how often do you play tennis' },
      { q: 'Quizá el hermano de Lisa también juega. Pregúntale. (your brother / play / tennis)', a: 'does your brother play tennis' },
      { q: 'No sabes si Lisa habla francés. (you / speak / French)', a: 'do you speak french' },
      { q: 'No sabes dónde trabajan sus padres. (where / your parents / work)', a: 'where do your parents work' },
      { q: 'Quieres saber a qué se dedica su hermana. (what / your sister / do)', a: 'what does your sister do' } ] },
    { t: 'fill', i: 'Completa con: **I agree, I apologise, I insist, I promise, I recommend, I suggest**.', murphy: '2.5', items: [
      { q: 'The manager is not here today. ___ you come back tomorrow.', a: 'i suggest' }, { q: "I won't tell anyone your secret. ___.", a: 'i promise' },
      { q: 'Let me pay for dinner. ___.', a: 'i insist' }, { q: "___ for being late. It won't happen again.", a: 'i apologise|i apologize' },
      { q: "That hotel is excellent. ___ it.", a: 'i recommend' }, { q: "You're right. ___ with you.", a: 'i agree' } ] }
  ]
};

U.u03 = {
  id: 'u03', murphy: 3, titulo: 'Presente continuo y presente simple 1',
  sub: '¿"I am doing" o "I do"? La diferencia clave.',
  teoria: [
    { h: 'La regla de oro', tabla: { cab: ['Presente continuo (I am doing)', 'Presente simple (I do)'], filas: [
        ['Algo que ocurre **en este momento o alrededor de ahora**; no ha terminado.', 'Cosas **en general** o que ocurren **repetidamente**.'],
        ['The water **is boiling**. Be careful.', 'Water **boils** at 100 degrees.'],
        ['**I\'m getting** hungry. Let\'s eat.', '**I always get** hungry in the afternoon.'],
        ['Situaciones **temporales**: I\'m living with friends until I find a place.', 'Situaciones **permanentes**: My parents live in London.'] ] } },
    { h: '¿Por qué importa tanto la diferencia?', tipo: 'porque',
      p: 'Porque cambia el significado, no solo el estilo. *"She works in a hotel"* = es su trabajo, permanente. *"She is working in a hotel"* = ahora está ahí, pero es temporal (por ejemplo, este verano). *"He is being rude"* = hoy se está portando grosero; *"He is rude"* = es grosero como persona. Pregúntate siempre: ¿es **en general** (simple) o **ahora / temporal** (continuo)?' },
    { h: 'I always do vs I\'m always doing', p: '**I always do** = lo hago cada vez (hábito normal). **I\'m always doing** = lo hago demasiado, más de lo normal (tono de queja o exageración).',
      ej: [['I always go to work by car.', 'siempre voy en coche (dato)'], ["I'm always losing my keys.", 'siempre estoy perdiendo las llaves (¡qué fastidio!)'], ["You're always looking at your phone.", 'reproche']] }
  ],
  ejercicios: [
    { t: 'correct', i: '¿El verbo está bien? Escribe OK o solo la parte corregida.', murphy: '3.1', items: [
      { q: 'Water freezes at 0 degrees.', a: 'ok' }, { q: 'How often are you going to the gym?', a: 'do you go' },
      { q: 'Look, Marta tries to open the door but she can\'t.', a: 'is trying' }, { q: 'The moon goes round the earth.', a: 'ok' },
      { q: "Can you hear them? What do they talk about?", a: 'are they talking' }, { q: "I must go. It gets late.", a: "it's getting|it is getting" },
      { q: "'Come on, we're leaving!' 'OK, I come.'", a: "i'm coming|i am coming" }, { q: "Pablo is never late. He's always starting work on time.", a: 'he always starts' } ] },
    { t: 'fill', i: 'Presente continuo o presente simple.', murphy: '3.3', items: [
      { q: 'Why are all these people here? What ___ (happen)?', a: 'is happening|\'s happening' }, { q: 'Rosa is good at languages. She ___ (speak) four.', a: 'speaks' },
      { q: 'Are you ready? Everybody ___ (wait) for you.', a: 'is waiting' }, { q: 'How ___ (you / pronounce) this word?', a: 'do you pronounce' },
      { q: 'Diego ___ (not / work) this week. He is on holiday.', a: "isn't working|is not working" }, { q: 'I think my Spanish ___ (improve) slowly.', a: 'is improving' },
      { q: 'Nora ___ (live) in Mérida. She has always lived there.', a: 'lives' }, { q: 'Can we stop? I ___ (start) to get tired.', a: "am starting|'m starting" },
      { q: "'What ___ (your mother / do)?' 'She's a lawyer.'", a: 'does your mother do' }, { q: 'I ___ (learn) to drive. My test is next month.', a: "am learning|'m learning" } ] },
    { t: 'write', i: 'Termina la respuesta con "always + -ing" (queja).', murphy: '3.4', items: [
      { q: "A: I've lost my keys again. B: Not again! You ___ (lose / your keys)", a: 'are always losing your keys|\'re always losing your keys' },
      { q: "A: The car has broken down again. B: That car is useless. It ___ (break down)", a: 'is always breaking down|\'s always breaking down' },
      { q: "A: I've forgotten my phone again. B: Typical! You ___ (forget / your phone)", a: 'are always forgetting your phone|\'re always forgetting your phone' } ] }
  ]
};

U.u04 = {
  id: 'u04', murphy: 4, titulo: 'Presente continuo y presente simple 2',
  sub: 'Verbos que no se usan en continuo (know, like, want…).',
  teoria: [
    { h: 'Verbos de "estado"', p: 'Hay verbos que describen **estados** (no acciones) y normalmente **no** se usan con -ing:',
      tabla: { cab: ['Grupo', 'Verbos'], filas: [['gustos / deseos', 'like, want, need, prefer, love, hate'], ['mente', 'know, realise, understand, recognise, believe, suppose, remember, mean'], ['posesión / cualidades', 'belong, fit, contain, consist, seem, own']] },
      ej: [["I'm hungry. I want something to eat.", 'no *I\'m wanting*'], ['Do you understand what I mean?', ''], ["Anna doesn't seem very happy right now.", '']] },
    { h: '¿Por qué no se pueden usar con -ing?', tipo: 'porque',
      p: 'El continuo significa "estoy en medio de una acción que empezó y no ha terminado". Pero *saber*, *querer* o *pertenecer* no son acciones que hagas: son **estados** que simplemente son verdad. No puedes estar "en medio de saber" algo: o lo sabes o no. Por eso suena absurdo *"I am knowing"*, igual que en español suena raro *"estoy sabiendo"*.' },
    { h: 'think', p: '*think* = "creer / opinar" → simple. *think* = "considerar, darle vueltas" → puede ser continuo.',
      ej: [['I think Mary is Canadian, but I\'m not sure.', 'creo'], ['What do you think of my idea?', 'tu opinión'], ["I'm thinking about what happened.", 'le estoy dando vueltas'], ['Nicky is thinking of giving up her job.', 'lo está considerando']] },
    { h: 'am/is/are being', p: '**He\'s being selfish** = se está portando egoísta AHORA (no es su forma de ser). **He is selfish** = es egoísta en general. Solo funciona con comportamientos que la persona controla: *Sam is ill* (no *is being ill*).' },
    { h: 'see, hear, smell, taste, look, feel', p: 'Con *see/hear/smell/taste* → simple: *Do you see that man?* *This soup doesn\'t taste good.* Con *look/feel* (aspecto o sensación de ahora) → cualquiera: *You look well* o *You\'re looking well*.' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Presente continuo o simple.', murphy: '4.1', items: [
      { q: 'Are you hungry? ___ (you / want) something to eat?', a: 'do you want' }, { q: 'Tom says he is 25, but nobody ___ (believe) him.', a: 'believes' },
      { q: "She told me her address, but ___ (I / not / remember) it now.", a: "i don't remember|i do not remember" }, { q: "Don't take the dictionary. ___ (I / use) it.", a: "i am using|i'm using" },
      { q: "Don't take the dictionary. ___ (I / need) it.", a: 'i need' }, { q: 'Air ___ (consist) mainly of nitrogen and oxygen.', a: 'consists' },
      { q: 'Who is that woman? Why ___ (she / look) at us?', a: 'is she looking' }, { q: 'Who is that woman? ___ (you / recognise) her?', a: 'do you recognise|do you recognize' },
      { q: '___ (I / think) of selling my bike. Are you interested?', a: "i am thinking|i'm thinking" }, { q: "What ___ (you / think) I should do?", a: 'do you think' },
      { q: 'Carla wasn\'t well earlier, but ___ (she / seem) OK now.', a: 'she seems' } ] },
    { t: 'correct', i: '¿Está bien el verbo subrayado? Escribe OK o la corrección.', murphy: '4.3', items: [
      { q: "It's not true. I'm not believing it.", a: "i don't believe it|i don't believe" }, { q: "I'm feeling tired. Let's stop.", a: 'ok' },
      { q: "I've never tried this fruit. What is it tasting like?", a: 'what does it taste like|does it taste' }, { q: "I'm not sure what she does. I think she works in a bank.", a: 'ok' },
      { q: 'Look over there. What are you seeing?', a: 'what do you see|do you see' }, { q: "You're very quiet. What are you thinking about?", a: 'ok' } ] },
    { t: 'fill', i: 'Completa con is/are being (continuo) o is/are (simple).', murphy: '4.4', items: [
      { q: "I can't understand why he ___ so selfish today. He isn't usually like that.", a: 'is being|\'s being' }, { q: "You'll like Elena. She ___ very nice.", a: 'is|\'s' },
      { q: 'Diego ___ very nice to me at the moment. I wonder why.', a: 'is being|\'s being' }, { q: 'They ___ very happy. They just got married.', a: 'are|\'re' },
      { q: "You're normally patient, so why ___ (you) so unreasonable now?", a: 'are you being' }, { q: 'Would you like some water? ___ (you) thirsty?', a: 'are you' } ] }
  ]
};

U.u05 = {
  id: 'u05', murphy: 5, titulo: 'Pasado simple (I did)',
  sub: 'Acciones terminadas en un momento del pasado.',
  teoria: [
    { h: 'Forma', p: 'Regulares: **-ed** (worked, invited, stopped, studied). Irregulares: hay que aprenderlos (write → wrote, see → saw, go → went, shut → shut). Repasa Fundamentos 5.',
      ej: [['Mozart wrote more than 600 pieces of music.', ''], ['We saw Alice in town a few days ago.', ''], ['I went to the cinema three times last week.', '']] },
    { h: 'Negativa y pregunta: did + verbo base', p: 'Igual que *do/does* en presente, pero con **did** para TODAS las personas.',
      ej: [['I enjoyed the party. Did you enjoy it?', ''], ['How many people did they invite?', ''], ["I didn't buy anything because I didn't have any money.", ''], ['What did you do at the weekend?', 'no *What did you at the weekend?*']] },
    { h: '¿Por qué "didn\'t went" está mal?', tipo: 'porque',
      p: 'El inglés marca el tiempo pasado **una sola vez** por verbo. Si ya pusiste *did* (que es el pasado de *do*), el pasado ya está dicho; el verbo principal no puede volver a marcarlo. *did* + *went* sería como decir "fui-fui". Por eso: *didn\'t go*, *did you see?*, *did she come?*. Es la misma lógica que *doesn\'t work* (la -s ya va en *does*).' },
    { h: 'El pasado de "be": was / were', p: '**I / he / she / it was** — **we / you / they were**. Sin *did*: *I wasn\'t hungry. Was the weather good? Were you tired?*',
      ej: [['I was annoyed because they were late.', ''], ['Was the weather good when you were on holiday?', ''], ["They weren't able to come because they were so busy.", '']] }
  ],
  ejercicios: [
    { t: 'fill', i: 'Ayer fue un día típico para Lucía. Escribe lo que hizo (o no hizo). Ella cuenta: "I usually get up at 7. I have coffee. I drive to work. I start at 9. I never have lunch. I finish at 6. I cook dinner. I don\'t go out. I go to bed at 11."', murphy: '5.1', items: [
      { q: 'She ___ at 7.', a: 'got up' }, { q: 'She ___ coffee.', a: 'had' }, { q: 'She ___ to work.', a: 'drove' }, { q: 'She ___ work at 9.', a: 'started' },
      { q: 'She ___ lunch.', a: "didn't have|did not have" }, { q: 'She ___ at 6.', a: 'finished' }, { q: 'She ___ dinner.', a: 'cooked' }, { q: 'She ___ out.', a: "didn't go|did not go" }, { q: 'She ___ to bed at 11.', a: 'went' } ] },
    { t: 'fill', i: 'Completa con el pasado de: **buy, catch, cost, fall, hurt, sell, spend, teach, throw, write**.', murphy: '5.2', items: [
      { q: 'Cervantes ___ Don Quijote.', a: 'wrote' }, { q: "'How did you learn to cook?' 'My grandmother ___ me.'", a: 'taught' },
      { q: "We couldn't afford our car, so we ___ it.", a: 'sold' }, { q: 'Marco ___ down the stairs and ___ his arm. (separa con coma)', a: 'fell, hurt|fell,hurt' },
      { q: 'Ana ___ the ball to Luis, who ___ it. (separa con coma)', a: 'threw, caught|threw,caught' }, { q: 'I ___ a lot of money yesterday. I ___ a jacket which ___ $200. (tres, separa con coma)', a: 'spent, bought, cost|spent,bought,cost' } ] },
    { t: 'write', i: 'Pregunta a Daniel sobre su viaje a Argentina.', murphy: '5.3', items: [
      { q: '(where / you / go?) — "To Buenos Aires and Mendoza."', a: 'where did you go' }, { q: '(how / you / travel?) — "By bus."', a: 'how did you travel' },
      { q: '(how long / you / stay?) — "Ten days."', a: 'how long did you stay' }, { q: '(where / you / sleep?) — "In small hotels."', a: 'where did you sleep' },
      { q: '(the weather / be / good?) — "Yes, but cold."', a: 'was the weather good' }, { q: '(you / see / the Andes?) — "Of course!"', a: 'did you see the andes' } ] },
    { t: 'fill', i: 'Pon el verbo en pasado, afirmativo o negativo según el sentido.', murphy: '5.4', items: [
      { q: 'It was warm, so I ___ off my coat. (take)', a: 'took' }, { q: "The film wasn't good. I ___ it much. (enjoy)", a: "didn't enjoy" },
      { q: 'I knew Sara was busy, so I ___ her. (disturb)', a: "didn't disturb" }, { q: 'The bed was uncomfortable. I ___ well. (sleep)', a: "didn't sleep" },
      { q: "This watch wasn't expensive. It ___ much. (cost)", a: "didn't cost" }, { q: 'The window was open and a bird ___ into the room. (fly)', a: 'flew' },
      { q: 'I was in a hurry, so I ___ time to call you. (have)', a: "didn't have" }, { q: "I didn't like the hotel. The room ___ very clean. (be)", a: "wasn't" } ] }
  ]
};

U.u06 = {
  id: 'u06', murphy: 6, titulo: 'Pasado continuo (I was doing)',
  sub: 'Estaba haciendo algo cuando pasó otra cosa.',
  teoria: [
    { h: 'Forma y significado', p: '**was / were + -ing**. "Yo estaba en medio de hacer algo" en un momento del pasado: la acción había empezado pero no había terminado.',
      ej: [['This time last year I was living in Hong Kong.', ''], ["What were you doing at 10 o'clock last night?", ''], ["I waved to Helen, but she wasn't looking.", '']] },
    { h: 'Pasado continuo vs pasado simple', tabla: { cab: ['I was doing (en medio de)', 'I did (acción completa)'], filas: [
        ['We **were walking** home when I met Dan.', 'We **walked** home after the party. (todo el camino)'],
        ['Kate **was watching** TV when we arrived.', 'Kate **watched** TV a lot when she was ill.'] ] } },
    { h: 'La combinación típica: algo pasó EN MEDIO de otra cosa', p: 'La acción larga va en continuo; la corta que la interrumpe, en simple.',
      ej: [['Matt phoned while we were having dinner.', 'llamó (corto) mientras cenábamos (largo)'], ['It was raining when I got up.', ''], ['I hurt my back while I was working in the garden.', '']] },
    { h: '¿Por qué "when Karen arrived, we were having dinner" ≠ "we had dinner"?', tipo: 'porque',
      p: 'El continuo dice que la cena **ya estaba en marcha** cuando Karen llegó (llegó en medio). El simple dice que **primero llegó y después cenamos** (una cosa tras otra). El inglés usa el tiempo verbal para contar el orden de los hechos, así que elegir mal cambia la historia.' },
    { h: 'Ojo', tipo: 'ojo', p: 'Los verbos de estado (know, want, like…) tampoco van en pasado continuo: *We knew each other well* (no *were knowing*).' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con: **was looking, was wearing, wasn\'t listening, weren\'t looking, was snowing, was working, were sitting, were you going**.', murphy: '6.1', items: [
      { q: 'Today Helen is wearing jeans. Yesterday she ___ a dress.', a: 'was wearing' }, { q: "'What did he say?' 'I don't know. I ___.'", a: "wasn't listening" },
      { q: "We ___ at the back, so we couldn't hear.", a: 'were sitting' }, { q: 'This time last year Pablo ___ in Canada.', a: 'was working' },
      { q: "They didn't see me. They ___ in my direction.", a: "weren't looking" }, { q: 'It was very cold and it ___.', a: 'was snowing' },
      { q: 'I saw you in your car. Where ___?', a: 'were you going' }, { q: 'I saw Kate a minute ago. She ___ for you.', a: 'was looking' } ] },
    { t: 'match', i: 'Une cada inicio con su final.', murphy: '6.2', opts: ['when she was living in Rome.', 'she was working in a bookshop.', 'when I was driving home.', 'but nobody was watching it.', 'while we were watching a film.', 'my friends were waiting for me.', "because he wasn't feeling well."],
      items: [
        { q: 'When I got to the cafe,', a: 5 }, { q: 'We fell asleep', a: 4 }, { q: 'Amy learnt Italian', a: 0 }, { q: "Tom didn't come out with us", a: 6 },
        { q: 'The car started making a noise', a: 2 }, { q: 'The TV was on,', a: 3 }, { q: 'When I first met Jessica,', a: 1 } ] },
    { t: 'fill', i: 'Pasado continuo o pasado simple.', murphy: '6.4', items: [
      { q: 'Jenny ___ (wait) for me when I ___ (arrive). (separa con coma)', a: 'was waiting, arrived|was waiting,arrived' },
      { q: "'What ___ (you / do) at this time yesterday?' 'I was asleep.'", a: 'were you doing' },
      { q: "'___ (you / go) out last night?' 'No, I was too tired.'", a: 'did you go' },
      { q: 'How fast ___ (you / drive) when the accident ___ (happen)? (coma)', a: 'were you driving, happened|were you driving,happened' },
      { q: 'Sam ___ (take) a picture of me while I ___ (not / look). (coma)', a: "took, wasn't looking|took,wasn't looking" },
      { q: "We ___ (not / know) what to do, so we ___ (do) nothing. (coma)", a: "didn't know, did|didn't know,did" },
      { q: 'I ___ (walk) along the street when suddenly I ___ (hear) something. (coma)', a: 'was walking, heard|was walking,heard' },
      { q: 'When I was young, I ___ (want) to be a pilot.', a: 'wanted' },
      { q: 'I ___ (drop) a plate when I ___ (do) the washing-up. (coma)', a: 'dropped, was doing|dropped,was doing' } ] }
  ]
};

U.u07 = {
  id: 'u07', murphy: 7, titulo: 'Present perfect 1 (I have done)',
  sub: 'Algo pasó y tiene un resultado AHORA.',
  teoria: [
    { h: 'Forma', p: '**have / has + participio pasado**. El participio de los regulares es igual al pasado (-ed); los irregulares tienen su forma propia (lost, done, written, been, gone).',
      tabla: { cab: ['Sujeto', 'have', '+ participio'], filas: [["I / we / you / they", "have (I've)", 'finished / lost / done / been'], ['he / she / it', "has (he's)", 'finished / lost / done / been']] } },
    { h: 'Uso: pasado con conexión con el presente', p: 'Cuando decimos "something **has happened**" solemos dar información nueva y el resultado se ve ahora.',
      ej: [["Tom has lost his key.", 'la perdió y AHORA no la tiene'], ["He told me his name, but I've forgotten it.", 'ahora no lo recuerdo'], ["Sally is still here. She hasn't gone out.", 'está aquí ahora'], ["Ow! I've cut my finger.", 'información nueva']] },
    { h: '¿Por qué existe este tiempo si el español tiene "he hecho"?', tipo: 'porque',
      p: 'El español de México usa muy poco "he perdido": decimos "perdí mi llave". El inglés, en cambio, usa el present perfect muchísimo para señalar que **lo importante es la situación de ahora**, no el momento en que pasó. *I lost my key* = cuenta un hecho del pasado. *I\'ve lost my key* = ¡y ahora no puedo entrar! Piensa en el present perfect como un pasado que "sigue vivo" en el presente.' },
    { h: 'gone vs been', p: '**has gone to** = fue y está allí (o en camino). **has been to** = fue y ya regresó.',
      ej: [['James is on holiday. He has gone to Italy.', 'está allá'], ['Amy is back home. She has been to Italy.', 'ya volvió']] },
    { h: 'just / already / yet', p: '**just** = hace un momento. **already** = antes de lo esperado. **yet** = hasta ahora (solo en preguntas y negativas, al final).',
      ej: [["'Are you hungry?' 'No, I've just had lunch.'", ''], ["'Don't forget to pay.' 'I've already paid.'", ''], ['Has it stopped raining yet?', ''], ["I've written the email, but I haven't sent it yet.", '']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Lee la situación y escribe una oración en present perfect con: **break, disappear, go up, grow, improve, lose, shrink, stop**.', murphy: '7.1', items: [
      { q: "Tom is looking for his key. He can't find it. → Tom ___", a: 'has lost his key' }, { q: "Maria's English wasn't good. Now it's better. → Her English ___", a: 'has improved' },
      { q: "My bag was here, but it isn't here now. → My bag ___", a: 'has disappeared' }, { q: "Lisa can't walk. Her leg is in plaster. → Lisa ___", a: 'has broken her leg' },
      { q: 'Last week the ticket cost $2. Now it costs $3. → The price ___', a: 'has gone up' }, { q: "Dan didn't have a beard before. Now he has one. → Dan ___", a: 'has grown a beard' },
      { q: "It was raining ten minutes ago. It isn't raining now. → It ___", a: 'has stopped raining' }, { q: "I washed my sweater and now it's too small. → My sweater ___", a: 'has shrunk' } ] },
    { t: 'fill', i: 'Escribe been o gone.', murphy: '7.2', items: [
      { q: "My parents are on holiday. They've ___ to Italy.", a: 'gone' }, { q: "Hello! I've just ___ to the shops. I bought lots of things.", a: 'been' },
      { q: "Tom has just ___ out. He'll be back in an hour.", a: 'gone' }, { q: "Alice isn't here. I don't know where she's ___.", a: 'gone' }, { q: "You're very late. Where have you ___?", a: 'been' } ] },
    { t: 'fill', i: 'Completa en present perfect.', murphy: '7.3', items: [
      { q: "I can't log in. ___ (I / forget) my password.", a: "i have forgotten|i've forgotten" }, { q: 'I sent Joe an email, but ___ (he / not / reply).', a: "he hasn't replied|he has not replied" },
      { q: 'Is the meeting still going on, or ___ (it / finish)?', a: 'has it finished' }, { q: "___ (the weather / change). It's colder now.", a: "the weather has changed|the weather's changed" },
      { q: "___ (you / not / sign) the form. Could you sign it now?", a: "you haven't signed|you have not signed" }, { q: "Paul doesn't know what to do. ___ (he / not / decide / yet).", a: "he hasn't decided yet|he has not decided yet" },
      { q: "'Do you know where Julia is?' 'Yes, ___ (I / just / see / her).'", a: "i have just seen her|i've just seen her" }, { q: "'When is David leaving?' '___ (he / already / go).'", a: "he has already gone|he's already gone" } ] },
    { t: 'write', i: 'Escribe la respuesta con just, already o yet.', murphy: '7.4', items: [
      { q: "Después de comer visitas a una amiga. Te ofrece comida. Dices: No thanks. ___ (have lunch)", a: "i have just had lunch|i've just had lunch" },
      { q: 'Joe salió hace 5 minutos. Llaman por teléfono preguntando por él. Dices: I\'m afraid ___ (go out)', a: "he has just gone out|he's just gone out" },
      { q: 'En un restaurante el mesero quiere llevarse tu plato. Dices: Wait! ___ (not / finish)', a: "i haven't finished yet|i have not finished yet" },
      { q: 'Ya reservaste mesa. Tu amigo pregunta si reserva. Dices: No, ___ (do it)', a: "i have already done it|i've already done it" },
      { q: 'Lisa busca departamento. Le preguntas si ya encontró: ___ (find)', a: 'have you found one yet|have you found a place yet|have you found an apartment yet' } ] }
  ]
};

U.u08 = {
  id: 'u08', murphy: 8, titulo: 'Present perfect 2 (I have done)',
  sub: 'Experiencias en un periodo que llega hasta ahora: ever, never, so far, this week…',
  teoria: [
    { h: 'Uso: un periodo que continúa hasta ahora', p: 'Cuando hablamos de la vida de alguien "hasta hoy", o de *recently, in the last few days, so far, since I arrived, today, this week, this year*…',
      ej: [["'Have you ever been to China?' 'Yes, I've been to China twice.'", 'en tu vida hasta ahora'], ["We've never had a car.", ''], ["I've met a lot of people in the last few days.", ''], ["I've drunk four cups of coffee today.", 'hoy no ha terminado'], ["Have you had a holiday this year?", '']] },
    { h: '¿Por qué "this year" va con present perfect pero "last year" con pasado?', tipo: 'porque',
      p: 'Todo depende de si el periodo **está cerrado o sigue abierto**. *Last year*, *yesterday*, *in 2010* son periodos terminados → pasado simple (*I went*). *This year*, *today*, *in my life*, *so far* siguen abiertos, todavía estás dentro de ellos → present perfect (*I have been*). La pregunta que debes hacerte no es "¿cuándo pasó?" sino "¿el periodo del que hablo ya se cerró?".' },
    { h: 'been to = visitado', ej: [["I've never been to Canada. Have you been there?", ''], ["It's the most boring film I've ever seen.", 'superlativo + ever']] },
    { h: "It's the first time…", p: 'Después de *It\'s the first / second time…* se usa present perfect (no presente).',
      ej: [["It's the first time he has driven a car.", 'no *drives*'], ['He has never driven a car before.', 'mismo significado'], ["Sarah has lost her passport again. It's the second time this has happened.", '']] }
  ],
  ejercicios: [
    { t: 'write', i: 'Escribe la pregunta con ever.', murphy: '8.1', items: [
      { q: '(ride / a horse?)', a: 'have you ever ridden a horse' }, { q: '(be / Argentina?)', a: 'have you ever been to argentina' },
      { q: '(run / a marathon?)', a: 'have you ever run a marathon' }, { q: '(meet / a famous person?)', a: 'have you ever met a famous person' },
      { q: "(most beautiful place / visit?) → What's ___", a: "the most beautiful place you have ever visited|the most beautiful place you've ever visited" } ] },
    { t: 'fill', i: 'Completa las respuestas de B (afirmativas o negativas) con: **be, eat, happen, have, meet, play, read, see, try**.', murphy: '8.2', items: [
      { q: "A: What's Mark's sister like? B: I've no idea. I ___ her.", a: "have never met|'ve never met" }, { q: 'A: Is everything going well? B: Yes, we ___ any problems so far.', a: "haven't had|have not had" },
      { q: "A: Are you hungry? B: Yes. I ___ much today.", a: "haven't eaten|have not eaten" }, { q: 'A: Can you play chess? B: Yes, but I ___ for ages.', a: "haven't played|have not played" },
      { q: "A: What's that book about? B: I don't know. I ___ it.", a: "haven't read|have not read" }, { q: 'A: Is Brussels interesting? B: No idea. I ___ there.', a: "have never been|'ve never been" },
      { q: 'A: Your car broke down again? B: Yes, it\'s the second time it ___ this month.', a: 'has happened|\'s happened' }, { q: "A: Do you like sushi? B: I don't know. I ___ it.", a: "have never tried|'ve never tried|haven't tried" } ] },
    { t: 'write', i: 'Completa las oraciones (present perfect).', murphy: '8.4', items: [
      { q: "Jack is driving a car for the first time. → It's the first time he ___ a car.", a: 'has driven|\'s driven' },
      { q: "Some children are looking at a giraffe. They've never seen one before. → It's the first time they ___ a giraffe.", a: 'have seen|\'ve seen' },
      { q: "Sue is riding a horse. She doesn't look confident. → She ___ a horse before.", a: "has never ridden|hasn't ridden|has not ridden" },
      { q: "Joe and Lisa are in Japan. They've been once before. → This is the second time they ___ Japan.", a: 'have been to|\'ve been to|have visited' } ] }
  ]
};

U.u09 = {
  id: 'u09', murphy: 9, titulo: 'Present perfect continuo (I have been doing)',
  sub: 'Una actividad que acaba de terminar o que sigue: "llevo dos horas esperando".',
  teoria: [
    { h: 'Forma', p: '**have / has been + -ing**.', ej: [["It's been raining. (= It has been raining)", 'ha estado lloviendo'], ["I've been working hard.", '']] },
    { h: 'Uso 1: actividad reciente, que acaba de parar', p: 'Se ve el resultado o la huella de la actividad.',
      ej: [['Why are you out of breath? Have you been running?', ''], ["Paul is very tired. He's been working hard.", ''], ["The ground is wet. It's been raining.", '']] },
    { h: 'Uso 2: cuánto tiempo (how long / for / since)', p: 'Actividad que empezó en el pasado y **sigue** (o acaba de terminar).',
      ej: [["It's been raining for two hours.", 'lleva dos horas lloviendo'], ['How long have you been learning English?', 'sigues aprendiendo'], ["I've been looking for you for the last half hour.", '']] },
    { h: '¿Por qué el inglés no dice "I am waiting for an hour"?', tipo: 'porque',
      p: 'En español decimos "**llevo** una hora esperando" o "**estoy** esperando desde las 5", con presente. El inglés no permite el presente para decir cuánto tiempo lleva algo, porque parte de esa espera ya es pasado. Necesita un tiempo que conecte pasado y presente: el present perfect continuo. *I\'ve been waiting for an hour* = empecé hace una hora Y sigo esperando. *I\'m waiting* solo dice "ahora espero", sin duración.' },
    { h: 'I am doing vs I have been doing', tabla: { cab: ['Present continuo (ahora)', 'Present perfect continuo (desde hace / hasta ahora)'], filas: [["Don't disturb me now. I'm working.", "I've been working hard. Now I'm going to have a break."], ["Hurry up! We're waiting.", "We've been waiting for an hour."]] } }
  ],
  ejercicios: [
    { t: 'write', i: 'Escribe la pregunta con present perfect continuo.', murphy: '9.2', items: [
      { q: 'Kate sale de la alberca. Le dices: Hi, Kate. (you / swim?)', a: 'have you been swimming' },
      { q: 'Llegas tarde y Ben te esperaba. (you / wait / long?)', a: 'have you been waiting long' },
      { q: 'Un niño entra con la cara sucia. (what / you / do?)', a: 'what have you been doing' },
      { q: 'Ves a Anna trabajando en una tienda. (how long / you / work / here?)', a: 'how long have you been working here' },
      { q: 'Un amigo vende teléfonos. (how long / you / do / that?)', a: 'how long have you been doing that' } ] },
    { t: 'write', i: 'Lee la situación y completa.', murphy: '9.3', items: [
      { q: "It's raining. It started two hours ago. → It ___ for two hours.", a: 'has been raining|\'s been raining' },
      { q: 'We are waiting for the bus. We started 20 minutes ago. → We ___ for 20 minutes.', a: "have been waiting|'ve been waiting" },
      { q: "I'm learning Japanese. I started in December. → I ___ since December.", a: "have been learning japanese|'ve been learning japanese|have been learning|'ve been learning" },
      { q: 'Jessica works in a hotel. She started on 18 January. → She ___ since 18 January.', a: 'has been working there|\'s been working there|has been working in a hotel|has been working' } ] },
    { t: 'fill', i: 'Presente continuo (am/is/are + -ing) o present perfect continuo (have/has been + -ing).', murphy: '9.4', items: [
      { q: '___ (Maria / learn) English for two years.', a: 'maria has been learning|maria\'s been learning' }, { q: 'Hi, Tom. ___ (I / look) for you. I need to ask you something.', a: "i have been looking|i've been looking" },
      { q: 'Why ___ (you / look) at me like that? Stop it!', a: 'are you looking' }, { q: 'Rachel is a teacher. ___ (she / teach) for ten years.', a: "she has been teaching|she's been teaching" },
      { q: "'Is Paul on holiday?' 'No, ___ (he / work).'", a: "he is working|he's working" }, { q: 'Sarah is very tired. ___ (she / work) very hard recently.', a: "she has been working|she's been working" },
      { q: "It's dangerous to use your phone when ___ (you / drive).", a: "you are driving|you're driving" } ] }
  ]
};

U.u10 = {
  id: 'u10', murphy: 10, titulo: 'Present perfect continuo y simple',
  sub: '"I have been doing" (actividad) vs "I have done" (resultado terminado).',
  teoria: [
    { h: 'La diferencia', tabla: { cab: ['I have been doing (continuo)', 'I have done (simple)'], filas: [
        ['Pensamos en la **actividad**; no importa si terminó.', 'Pensamos en el **resultado**, algo **completado**.'],
        ["There's paint on Kate's clothes. She **has been painting** her bedroom.", 'The bedroom was green. Now it\'s yellow. She **has painted** her bedroom.'],
        ["My hands are dirty. I've been repairing my bike.", "My bike is OK now. I've repaired it."],
        ['**How long** (sigue): How long have you been reading that book?', '**How much / how many** (completado): How many pages have you read?'] ] } },
    { h: '¿Por qué "cuánto tiempo" va en continuo y "cuántos" en simple?', tipo: 'porque',
      p: 'El continuo mira el **proceso** (la duración, el esfuerzo, lo que sigue en marcha). El simple mira el **resultado contable** (lo que ya quedó hecho). "Llevo tres horas leyendo" = proceso → *I\'ve been reading for three hours*. "He leído 50 páginas" = resultado → *I\'ve read 50 pages*. Ambas pueden ser verdad al mismo tiempo; eliges según lo que quieres destacar.' },
    { h: 'Verbos de estado', tipo: 'ojo', p: 'Con *know, have (tener), like, be…* no hay continuo: **I\'ve known about it for a long time** (no *I\'ve been knowing*). **How long have you had that camera?** Excepción: *want* y *mean* sí aceptan continuo: *I\'ve been meaning to phone Anna.*' }
  ],
  ejercicios: [
    { t: 'fill', i: 'Completa con present perfect simple o continuo.', murphy: '10.1', items: [
      { q: 'Tom started reading two hours ago and is on page 53. He ___ (read) for two hours.', a: "has been reading|'s been reading" }, { q: 'He ___ (read) 53 pages so far.', a: "has read|'s read" },
      { q: 'Rachel began her trip three months ago. She ___ (travel) for three months.', a: "has been travelling|'s been travelling|has been traveling" }, { q: 'She ___ (visit) six countries so far.', a: "has visited|'s visited" },
      { q: 'Patrick began playing tennis at 10. He ___ (win) the championship four times.', a: "has won|'s won" }, { q: 'He ___ (play) since he was ten.', a: "has been playing|'s been playing" } ] },
    { t: 'write', i: 'Haz la pregunta con present perfect simple o continuo.', murphy: '10.2', items: [
      { q: 'Un amigo aprende árabe. (how long / learn / Arabic?)', a: 'how long have you been learning arabic' },
      { q: 'Ves a alguien pescando. (catch / any fish?)', a: 'have you caught any fish' },
      { q: 'Unos amigos hacen una fiesta. (how many people / invite?)', a: 'how many people have you invited' },
      { q: 'Un amigo es escritor. (how many books / write?)', a: 'how many books have you written' },
      { q: 'El mismo escritor. (how long / write / books?)', a: 'how long have you been writing books' },
      { q: 'Un amigo ahorra para un viaje. (how much money / save?)', a: 'how much money have you saved' } ] },
    { t: 'fill', i: 'Present perfect simple o continuo.', murphy: '10.3', items: [
      { q: 'Where have you been? ___ (you / play) tennis?', a: 'have you been playing' }, { q: 'Look! ___ (somebody / break) that window.', a: "somebody has broken|somebody's broken" },
      { q: 'You look tired. ___ (you / work) hard?', a: 'have you been working' }, { q: "'___ (you / ever / work) in a factory?' 'No, never.'", a: 'have you ever worked' },
      { q: 'This is a very old book. ___ (I / have) it since I was a child.', a: "i have had|i've had" }, { q: "'Sorry I'm late.' 'That's OK. ___ (I / not / wait) long.'", a: "i haven't been waiting|i have not been waiting" },
      { q: "'Is it still raining?' 'No, ___ (it / stop).'", a: "it has stopped|it's stopped" }, { q: '___ (I / read) the book you lent me, but ___ (I / not / finish) it yet. (coma)', a: "i've been reading, i haven't finished|i have been reading, i haven't finished" },
      { q: '___ (I / read) the book you lent me, so you can have it back now.', a: "i have read|i've read" } ] }
  ]
};

})(window.CURSO.unidades);
