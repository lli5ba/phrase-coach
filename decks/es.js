// Spanish deck for Phrase Coach: advanced, for someone with years of classroom Spanish
// who wants to sound natural. Neutral Latin American Spanish; regional variants are
// accepted as alternatives and pointed out in the note.
// S(english, note, spanish, [other accepted answers])
// The first word or two of the answer is the spoken hint.
(function () {
  const phrases = [];
  const ids = new Set();
  let cat = '';
  const C = (c) => { cat = c; };

  // Lowercase, no accents (ñ counts as n), no punctuation, single spaces, small numbers as words.
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
  function normalize(s) {
    return (s || '')
      .normalize('NFKC')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:"'«»…()\-–—]/g, ' ')
      .replace(/\b(10|[0-9])\b/g, (d) => NUM[+d])
      .replace(/\s+/g, ' ')
      .trim();
  }
  // Graded word by word: at this level a wrong ending (llueve for llueva) is a wrong answer.
  // Each wrong, missing or extra word costs 2/len, so one slip passes "Normal" only in long
  // sentences, "Lenient" forgives one slip in most, and "Strict" wants it exact.
  // Filler at the start ("este", "pues", "bueno") is ignored.
  const FILLER = new Set(['este', 'pues', 'bueno', 'eh', 'em', 'mm', 'mmm', 'ah']);
  function match(h, t) {
    let hw = h.split(' ').filter(Boolean);
    const tw = t.split(' ').filter(Boolean);
    while (hw.length > tw.length && FILLER.has(hw[0])) hw = hw.slice(1);
    if (hw.join(' ') === tw.join(' ')) return 1;
    let prev = Array.from({ length: tw.length + 1 }, (_, j) => j);
    for (let i = 1; i <= hw.length; i++) {
      const cur = [i];
      for (let j = 1; j <= tw.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (hw[i - 1] === tw[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    const d = prev[tw.length];
    return Math.max(0, 1 - (2 * d) / Math.max(hw.length, tw.length));
  }
  // Put a "|" after the first word(s), so the hint is at least 4 letters long.
  function chunk(es) {
    const words = es.split(' ');
    let n = 0, letters = 0;
    while (n < words.length && letters < 4) letters += normalize(words[n++]).length;
    return n < words.length ? `${words.slice(0, n).join(" ")}| ${words.slice(n).join(" ")}` : es;
  }
  const S = (en, note, es, alts = [], ctx = null) => {
    let id = normalize(es);
    while (ids.has(id)) id += '+';
    ids.add(id);
    const t = chunk(es);
    // ja/kana/romaji are the app's generic field names for the answer text
    phrases.push({ id, cat, en, note, ja: t, kana: t, romaji: '', alts, ctx });
  };
  // Q: someone says something to you in Spanish first (played aloud), then you answer.
  const Q = (ctxEs, ctxEn, en, note, es, alts = []) => S(en, note, es, alts, { ja: ctxEs, en: ctxEn });

  C('Sounding natural');
  S('Actually, …', 'in fact', 'De hecho', ['En realidad']);
  S('Anyway, …', 'moving on', 'En fin', ['De todos modos', 'De todas formas', 'Bueno, en fin']);
  S('However', 'formal', 'Sin embargo', ['No obstante']);
  S('Even so', '', 'Aun así');
  S('On the other hand', '', 'Por otro lado', ['En cambio', 'Por otra parte']);
  S('I mean…', 'very common filler', 'O sea', ['Es decir']);
  S('By the way', '', 'Por cierto', ['A propósito']);
  S('As far as I know', 'subjunctive', 'Que yo sepa');
  S('Let me think', '', 'Déjame pensar', ['Déjame pensarlo', 'A ver, déjame pensar']);
  S('How should I put it?', '', '¿Cómo te lo digo?', ['¿Cómo te diría?', '¿Cómo lo digo?']);
  S("The thing is, I don't have time", '', 'Lo que pasa es que no tengo tiempo');
  S('Speaking of which', '', 'Hablando de eso', ['Hablando del tema', 'Ya que hablamos de eso']);
  S('After all', '', 'Al fin y al cabo', ['Después de todo']);
  S('Sooner or later', '', 'Tarde o temprano');
  S('So far', 'up to now', 'Hasta ahora', ['Hasta el momento']);
  S('Just in case', '', 'Por si acaso', ['Por las dudas']);
  S('Whatever you say', '', 'Lo que tú digas', ['Lo que digas']);
  S('Meanwhile', '', 'Mientras tanto');
  S('To make a long story short', '', 'En resumidas cuentas', ['Para no hacer el cuento largo', 'Total, que']);
  S('Otherwise', '', 'Si no', ['De lo contrario', 'Si no, no']);

  C('Subjunctive in real life');
  S('I hope you have a great trip', 'ojalá', 'Ojalá que tengas un buen viaje', ['Ojalá tengas un buen viaje', 'Espero que tengas un buen viaje', 'Que tengas un buen viaje']);
  S('Have a good time!', '', 'Que lo pases bien', ['Que la pases bien', 'Que te diviertas']);
  S('Get well soon', '', 'Que te mejores pronto', ['Que te mejores']);
  S('I want you to come with me', '', 'Quiero que vengas conmigo');
  S('Let me know when you get there', '', 'Avísame cuando llegues', ['Dime cuando llegues']);
  S("As soon as I find out, I'll tell you", '', 'En cuanto lo sepa, te aviso', ['En cuanto lo sepa, te digo', 'Cuando lo sepa, te aviso', 'Apenas sepa, te aviso']);
  S("I don't think it's a good idea", '', 'No creo que sea buena idea', ['No creo que sea una buena idea']);
  S("It's weird that he hasn't called", '', 'Es raro que no haya llamado', ['Qué raro que no haya llamado']);
  S("I'm glad you came", '', 'Me alegra que hayas venido', ['Me alegro de que hayas venido', 'Qué bueno que viniste', 'Qué bueno que hayas venido']);
  S("Even if it rains, we're going", 'it might rain: subjunctive', 'Aunque llueva, vamos a ir', ['Aunque llueva, vamos', 'Aunque llueva, igual vamos']);
  S("Even though it's raining, we're going", 'it is raining: indicative', 'Aunque está lloviendo, vamos a ir', ['Aunque está lloviendo, vamos', 'Aunque está lloviendo, igual vamos']);
  S('Whatever happens', '', 'Pase lo que pase');
  S('No matter what you say', '', 'Digas lo que digas');
  S('Do whatever you want', '', 'Haz lo que quieras');
  S("Unless it's too expensive", '', 'A menos que sea muy caro', ['A no ser que sea muy caro', 'Salvo que sea muy caro']);
  S('Call me before you leave', '', 'Llámame antes de que te vayas');
  S("I'm looking for someone who speaks English", 'unknown person: subjunctive', 'Busco a alguien que hable inglés', ['Estoy buscando a alguien que hable inglés']);
  S('Is there anyone who can help me?', '', '¿Hay alguien que me pueda ayudar?', ['¿Hay alguien que pueda ayudarme?']);
  S("It's not that I don't want to, it's that I can't", '', 'No es que no quiera, es que no puedo');
  S("I doubt they're open now", '', 'Dudo que estén abiertos ahora', ['Dudo que esté abierto ahora']);
  S('In case you need anything', 'trick: por si takes the indicative', 'Por si necesitas algo', ['En caso de que necesites algo']);
  S('So that you understand', '', 'Para que entiendas', ['Para que lo entiendas', 'Para que me entiendas']);

  C('Hypotheticals & regrets');
  S("If I had more time, I'd travel more", '', 'Si tuviera más tiempo, viajaría más', ['Si tuviese más tiempo, viajaría más']);
  S("If I were you, I wouldn't do it", '', 'Yo que tú, no lo haría', ['Si yo fuera tú, no lo haría', 'Yo en tu lugar, no lo haría']);
  S('If I had known, I would have come earlier', '', 'Si lo hubiera sabido, habría venido antes', ['Si lo hubiera sabido, hubiera venido antes', 'Si hubiera sabido, habría venido antes']);
  S('I should have told you', '', 'Debería habértelo dicho', ['Te lo debería haber dicho', 'Debí decírtelo']);
  S('I would have liked to see it', '', 'Me habría gustado verlo', ['Me hubiera gustado verlo']);
  S('I wish I spoke better Spanish', '', 'Ojalá hablara mejor español', ['Ojalá hablase mejor español', 'Ojalá pudiera hablar mejor español']);
  S('I wish I had come sooner', '', 'Ojalá hubiera venido antes', ['Ojalá hubiese venido antes']);
  S('As if nothing had happened', '', 'Como si nada hubiera pasado', ['Como si no hubiera pasado nada', 'Como si nada']);
  S('It would be great to see each other', '', 'Sería genial vernos', ['Sería genial que nos viéramos', 'Estaría genial vernos']);
  S('What would you do if you won the lottery?', '', '¿Qué harías si ganaras la lotería?', ['¿Qué harías si te ganaras la lotería?']);
  S('I could have missed the flight', '', 'Podría haber perdido el vuelo', ['Pude haber perdido el vuelo', 'Casi pierdo el vuelo']);
  S("If it weren't for you, I'd be lost", '', 'Si no fuera por ti, estaría perdido', ['Si no fuera por ti, estaría perdida']);

  C('Idioms');
  S('I really messed up', 'lit. I put my foot (paw) in it', 'Metí la pata', ['Metí la pata hasta el fondo', 'La regué']);
  S('Get your act together!', 'lit. put your batteries in', 'Ponte las pilas', ['Ponte las pilas ya']);
  S("I'm fed up", '', 'Estoy harto', ['Estoy harta', 'Estoy hasta las narices', 'Ya me cansé']);
  S("You're pulling my leg", 'lit. pulling my hair', 'Me estás tomando el pelo', ['Me tomas el pelo']);
  S("She doesn't mince words", 'lit. has no hairs on her tongue', 'No tiene pelos en la lengua');
  S('It cost an arm and a leg', 'lit. an eye of the face', 'Costó un ojo de la cara', ['Me costó un ojo de la cara', 'Cuesta un ojo de la cara']);
  S("It's a piece of cake", 'lit. eaten bread', 'Es pan comido');
  S('To kill two birds with one stone', '', 'Matar dos pájaros de un tiro', ['Matar 2 pájaros de un tiro']);
  S('Speak of the devil', 'lit. speaking of the king of Rome', 'Hablando del rey de Roma', ['Hablando del diablo']);
  S('Better late than never', '', 'Más vale tarde que nunca');
  S('Every cloud has a silver lining', 'lit. no bad that doesn’t bring good', 'No hay mal que por bien no venga');
  S("I'm all ears", '', 'Soy todo oídos', ['Soy toda oídos']);
  S("Let's call it a day", '', 'Lo dejamos por hoy', ['Dejémoslo por hoy', 'Ya está por hoy']);
  S("It's not my thing", '', 'No es lo mío');
  S("It's all the same to me", '', 'Me da igual', ['Me da lo mismo']);
  S("No way! You don't say!", 'surprise', '¡No me digas!', ['¡No manches!', '¡En serio!']);
  S('Nah, not at all', 'denying', 'Qué va', ['Para nada', 'Qué va, para nada']);
  S('I was daydreaming', 'lit. in the clouds', 'Estaba en las nubes', ['Estaba en la luna']);
  S("I'm totally broke", 'Spain: estoy sin blanca', 'No tengo ni un peso', ['Estoy sin un peso', 'Estoy sin blanca', 'No tengo un duro', 'Estoy quebrado', 'Estoy quebrada']);
  S('I slept like a log', '', 'Dormí como un tronco', ['Dormí como un bebé']);
  S("That's the last straw", 'lit. the drop that overflowed the glass', 'Es la gota que colmó el vaso', ['Fue la gota que colmó el vaso', 'Es la gota que rebalsó el vaso']);
  S("I've got a lot on my plate", '', 'Tengo muchas cosas encima', ['Tengo mucho encima', 'Tengo mucho entre manos']);
  S("It's pouring", 'lit. by the pitcherful', 'Está lloviendo a cántaros', ['Llueve a cántaros']);
  S("It's on the tip of my tongue", '', 'Lo tengo en la punta de la lengua');
  S("Out of the blue", '', 'De la nada', ['De repente', 'De buenas a primeras']);

  C('Opinions & debate');
  S('In my opinion', '', 'En mi opinión', ['Para mí', 'A mi parecer', 'Desde mi punto de vista']);
  S("I get what you're saying, but I don't agree", '', 'Entiendo lo que dices, pero no estoy de acuerdo', ['Te entiendo, pero no estoy de acuerdo']);
  S('It depends on how you look at it', '', 'Depende de cómo lo mires', ['Depende de cómo lo veas']);
  S("I couldn't agree more", '', 'Estoy totalmente de acuerdo', ['No podría estar más de acuerdo', 'Estoy completamente de acuerdo']);
  S("That's not what I meant", '', 'No es lo que quise decir', ['Eso no es lo que quise decir', 'No quise decir eso']);
  S("You're right about that", '', 'En eso tienes razón', ['Tienes razón en eso']);
  S("It's not that simple", '', 'No es tan sencillo', ['No es tan simple', 'No es tan fácil']);
  S('What makes you think that?', '', '¿Qué te hace pensar eso?', ['¿Por qué piensas eso?']);
  S("To be honest, I didn't like it", '', 'La verdad es que no me gustó', ['Para ser sincero, no me gustó', 'Para ser sincera, no me gustó', 'Si te soy sincero, no me gustó', 'Si te soy sincera, no me gustó']);
  S("It's worth it", '', 'Vale la pena', ['Merece la pena']);
  S("It's not worth it", '', 'No vale la pena', ['No merece la pena']);
  S('I changed my mind', '', 'Cambié de opinión', ['He cambiado de opinión', 'Cambié de idea']);
  S('That makes sense', 'not: hace sentido', 'Tiene sentido', ['Eso tiene sentido']);
  S("I'm on the fence", '', 'No me decido', ['Estoy indeciso', 'Estoy indecisa', 'No lo tengo claro']);
  S("It doesn't matter who's right", '', 'No importa quién tenga razón');

  C('Handling problems');
  S("There's been a mistake with my reservation", '', 'Hubo un error con mi reserva', ['Ha habido un error con mi reserva', 'Hay un error con mi reservación', 'Hubo un error con mi reservación']);
  S('I was charged twice', '', 'Me cobraron dos veces', ['Me han cobrado dos veces', 'Me cobraron 2 veces']);
  S("The air conditioning isn't working", '', 'El aire acondicionado no funciona', ['No funciona el aire acondicionado']);
  S('Could you give me a discount?', 'haggling', '¿Me puede hacer un descuento?', ['¿Me hace un descuento?', '¿Me lo deja más barato?']);
  S("That's more than you told me", '', 'Eso es más de lo que me dijo', ['Es más de lo que me dijo', 'Es más de lo que me dijiste']);
  S('My flight got cancelled', '', 'Me cancelaron el vuelo', ['Cancelaron mi vuelo', 'Se canceló mi vuelo']);
  S('I missed my connecting flight', '', 'Perdí mi conexión', ['Perdí la conexión', 'Perdí el vuelo de conexión', 'Perdí mi vuelo de conexión']);
  S("My bag didn't arrive", '', 'Mi maleta no llegó', ['No llegó mi maleta', 'Mi equipaje no llegó']);
  S('I left my phone in the taxi', 'Spain: el móvil', 'Dejé el celular en el taxi', ['Se me quedó el celular en el taxi', 'Me dejé el móvil en el taxi', 'Dejé mi teléfono en el taxi', 'Dejé mi celular en el taxi']);
  S('I lost my wallet', 'accidental se: it got lost on me', 'Se me perdió la cartera', ['Se me perdió la billetera', 'Perdí mi cartera', 'Perdí la billetera']);
  S('It slipped my mind', 'accidental se', 'Se me olvidó', ['Se me pasó']);
  S('My phone died', '', 'Me quedé sin batería', ['Se me acabó la batería', 'Se me descargó el celular', 'Se me murió el teléfono']);
  S('Would you mind if I sat here?', '', '¿Le importa si me siento aquí?', ['¿Te importa si me siento aquí?', '¿Le molesta si me siento aquí?']);
  S('Would you mind speaking a little slower?', '', '¿Le importaría hablar un poco más despacio?', ['¿Podría hablar un poco más despacio?', '¿Puede hablar más despacio?']);
  S("I'd like to make a complaint", '', 'Quisiera poner una queja', ['Quiero poner una queja', 'Quisiera hacer una reclamación']);
  S("This isn't what I ordered", '', 'Esto no es lo que pedí', ['No es lo que pedí']);
  S('Could you hold my bags until the afternoon?', '', '¿Me puede guardar las maletas hasta la tarde?', ['¿Puede guardarme las maletas hasta la tarde?', '¿Me guarda las maletas hasta la tarde?']);
  S('Is the tip included?', '', '¿Está incluida la propina?', ['¿La propina está incluida?', '¿Incluye la propina?']);
  Q('¿Se lo envuelvo para regalo?', 'Shall I gift-wrap it?', "Yes please, it's a gift", '', 'Sí, por favor, es un regalo', ['Sí, es para regalo', 'Sí, es un regalo']);
  Q('¿Algo más?', 'Anything else?', "That's all, thanks", '', 'Eso es todo, gracias', ['Nada más, gracias', 'Es todo, gracias']);

  C('Social');
  S("It's been ages!", '', '¡Cuánto tiempo!', ['¡Tanto tiempo!', '¡Cuánto tiempo sin verte!']);
  S('What have you been up to?', '', '¿Qué es de tu vida?', ['¿En qué andas?', '¿Qué has hecho últimamente?', '¿Qué cuentas?']);
  S("I'm dying to try it", '', 'Me muero de ganas de probarlo', ['Me muero por probarlo', 'Tengo muchas ganas de probarlo']);
  S('I feel like going out tonight', 'Spain: me apetece', 'Tengo ganas de salir esta noche', ['Me apetece salir esta noche']);
  S('It was great talking with you', 'Mexico: platicar', 'Fue un gusto hablar contigo', ['Fue un placer hablar contigo', 'Fue un gusto platicar contigo', 'Me encantó charlar contigo']);
  S("Let's keep in touch", '', 'Seguimos en contacto', ['Estamos en contacto', 'Mantengámonos en contacto']);
  S("It's on me", 'paying for someone', 'Yo invito', ['Te invito', 'Invito yo']);
  S("Let's split the bill", '', 'Pagamos a medias', ['Vamos a medias', 'Dividimos la cuenta', 'Pagamos mitad y mitad']);
  S('Sounds good to me', '', 'Me parece bien', ['Me parece perfecto', 'Me parece buena idea']);
  S('What do you recommend I see?', 'subjunctive', '¿Qué me recomiendas que vea?', ['¿Qué me recomiendas ver?']);
  S('How long have you lived here?', 'llevar + -ndo', '¿Cuánto tiempo llevas viviendo aquí?', ['¿Hace cuánto vives aquí?', '¿Cuánto tiempo hace que vives aquí?']);
  S("I've been learning Spanish for years", 'llevar + -ndo', 'Llevo años estudiando español', ['Llevo años aprendiendo español', 'Hace años que estudio español']);
  S('You talk so fast I can barely keep up', '', 'Hablas tan rápido que apenas te sigo', ['Hablas tan rápido que casi no te entiendo']);
  S("Excuse my Spanish, I'm a bit rusty", '', 'Perdona mi español, estoy un poco oxidado', ['Perdona mi español, estoy un poco oxidada', 'Perdón por mi español, estoy un poco oxidado', 'Perdón por mi español, estoy un poco oxidada']);
  S('Cheers! To us!', '', '¡Salud! Por nosotros', ['Salud, por nosotros']);

  C('False friends & tricky words');
  S("I'm so embarrassed", 'not embarazada (pregnant)', 'Qué vergüenza', ['Me da vergüenza', 'Me da mucha vergüenza', 'Estoy avergonzado', 'Estoy avergonzada']);
  S('I have a cold', 'in Spain, constipado means a cold', 'Estoy resfriado', ['Estoy resfriada', 'Tengo un resfriado', 'Tengo gripa', 'Tengo catarro']);
  S("I'm traveling at the moment", 'actualmente = currently, not actually', 'Actualmente estoy viajando', ['Ahora mismo estoy viajando', 'En este momento estoy viajando']);
  S('I realized I was lost', 'realizar = carry out; realize = darse cuenta', 'Me di cuenta de que estaba perdido', ['Me di cuenta de que estaba perdida', 'Me di cuenta que estaba perdido', 'Me di cuenta que estaba perdida']);
  S("I'm excited about the trip", 'excitado is sexual: use emocionado', 'Estoy emocionado por el viaje', ['Estoy emocionada por el viaje', 'Me emociona el viaje', 'Tengo muchas ganas del viaje']);
  S('The show was a huge success', 'éxito = success; exit = salida', 'Fue todo un éxito', ['El espectáculo fue todo un éxito', 'Fue un gran éxito']);
  S('He pretended not to know me', 'pretender = to aim; pretend = fingir', 'Fingió no conocerme', ['Hizo como que no me conocía']);
  S('I attended the meeting', 'atender = to serve or look after', 'Asistí a la reunión', ['Fui a la reunión']);
  S("I can't stand the heat", 'soportar = put up with; support = apoyar', 'No soporto el calor', ['No aguanto el calor']);
  S("I'm bored", 'estar aburrido = bored; ser aburrido = boring', 'Estoy aburrido', ['Estoy aburrida', 'Me aburro']);
  S('The food is ready', 'estar listo = ready', 'La comida está lista', ['Ya está lista la comida']);
  S("She's really clever", 'ser listo = clever', 'Es muy lista', ['Ella es muy lista']);
  S("It's due tomorrow", 'para: deadline', 'Es para mañana');
  S('Thanks for everything', 'por: reason', 'Gracias por todo');
  S("Let's walk through the park", 'por: through', 'Vamos por el parque', ['Pasemos por el parque', 'Caminemos por el parque']);
  S("I'm leaving for Mexico tomorrow", 'para: destination', 'Salgo para México mañana', ['Mañana salgo para México', 'Me voy a México mañana', 'Mañana me voy a México']);

  C('About me');
  S('I make travel videos', '', 'Hago videos de viajes', ['Hago vídeos de viajes']);
  S('Do you mind if I film for a moment?', '', '¿Le molesta si grabo un momento?', ['¿Te molesta si grabo un momento?', '¿Le importa si grabo un momento?', '¿Puedo grabar un momento?']);
  S("I love trying things I've never done", '', 'Me encanta probar cosas que nunca he hecho', ['Me encanta probar cosas nuevas']);
  S("I'm learning to snowboard", '', 'Estoy aprendiendo a hacer snowboard', ['Estoy aprendiendo snowboard']);
  S('I work out almost every day', '', 'Hago ejercicio casi todos los días', ['Entreno casi todos los días', 'Voy al gimnasio casi todos los días']);
  S('I have two cats who run the house', '', 'Tengo dos gatos que mandan en la casa', ['Tengo 2 gatos que mandan en la casa', 'Tengo dos gatos']);
  S('Is there a good place to climb around here?', '', '¿Hay algún buen lugar para escalar por aquí?', ['¿Hay un buen sitio para escalar por aquí?', '¿Dónde se puede escalar por aquí?']);
  S('I studied Spanish for years, but I need speaking practice', '', 'Estudié español durante años, pero me falta práctica hablando', ['Estudié español por años, pero necesito practicar hablando', 'Estudié español muchos años, pero me falta práctica']);
  S("What's something I shouldn't miss here?", '', '¿Qué no me debo perder aquí?', ['¿Qué no me puedo perder aquí?', '¿Qué es algo que no me debo perder aquí?']);
  S('Can you recommend a place only locals know?', 'subjunctive', '¿Me recomiendas algún lugar que solo conozcan los locales?', ['¿Conoces algún lugar que solo conozcan los locales?', '¿Me puedes recomendar un lugar que solo conozca la gente de aquí?']);
  S("I'd love to learn how to make this dish", '', 'Me encantaría aprender a hacer este plato', ['Me encantaría aprender a preparar este plato', 'Me gustaría aprender a hacer este platillo']);

  const DECK_ES = {
    code: 'es',
    name: 'Spanish',
    speechLang: 'es-MX',
    romanized: false,
    testPhrase: 'Hola, ¿qué tal?',
    commandHelp: {
      repeat: ['otra vez', ''], giveup: ['no sé', ''],
      skip: ['siguiente', ''], stop: ['pausa', ''],
    },
    phrases,
    normalize,
    match,
    // Hands-free commands, matched only when the whole utterance is the command.
    commands: {
      repeat: ['otra vez', 'repite', 'repítelo', 'de nuevo', 'otra vez por favor'],
      giveup: ['no sé', 'no lo sé', 'me rindo', 'ni idea', 'paso'],
      skip: ['siguiente', 'salta', 'sáltalo', 'la siguiente'],
      stop: ['pausa', 'para', 'detente', 'alto'],
    },
  };
  window.DECK_ES = DECK_ES;
  (window.PHRASE_DECKS = window.PHRASE_DECKS || []).push(DECK_ES);
})();
