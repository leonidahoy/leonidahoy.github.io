// Minijuegos de GTA 6 (/minijuegos-gta-6/). Los usa scripts/build.mjs; el código que corre en el navegador está en assets/games.js y assets/games.css.
// Todo es dibujo y texto propio: nada del juego de Rockstar. Las palabras están en content/juegos.json; coches, precios de matrícula y trucos salen de sus archivos.
import { creditLine } from "./extras.mjs";
import { realName } from "./reales.mjs";

export const GAMES = ["fuga", "reparto", "pantano", "galeria", "saltos", "caja", "palabra", "doble", "precio", "parejas", "truco"];

export const JUEGOS_T = {
  es: {
    nav: "Juegos", title: "Minijuegos de GTA 6: 11 juegos gratis en el navegador", h1: "Minijuegos de GTA 6", eyebrow: "Gratis y sin descargar",
    desc: "Once minijuegos inspirados en GTA 6, gratis en el móvil o el ordenador: reparte por la ciudad, sobrevive en el pantano, huye de la policía y afina la puntería.",
    lead: "Partidas de un minuto para el móvil o el ordenador. Sube de rango, bate tu récord y vuelve mañana a por otra misión.",
    tile: "11 juegos rápidos y una misión nueva cada día", all: "Todos los juegos", homeH: "Juega un rato",
    more: "También para jugar", rand: ["Sorpréndeme", "Un juego al azar"], play: "Jugar", best: "Récord: {n}", solvedN: "Palabras acertadas: {n}", missionH: "Misión de hoy", missionDone: "¡Misión cumplida! Mañana hay otra.", missionGo: "Aceptar la misión",
    mission: { fuga: "Consigue 1.000 puntos en La fuga", reparto: "Haz 5 entregas en Reparto exprés", pantano: "Aguanta 90 segundos en Noche en el pantano", galeria: "Consigue 1.500 puntos en Galería de tiro", saltos: "Consigue 1.000 puntos en Salto mortal", caja: "Abre 2 cajas fuertes seguidas", palabra: "Acierta la palabra del día", doble: "Acierta 8 coches en ¿Qué coche es?", precio: "Encadena 6 aciertos en ¿Más o menos?", parejas: "Termina Parejas en 16 intentos o menos", truco: "Teclea 5 trucos sin quedarte sin vidas" },
    ranks: ["Turista", "Repartidor", "Conductor", "Piloto", "Contacto", "Jefe de zona", "Leyenda de Leónida"],
    rank: "Tu rango", next: "{n} puntos para {r}", top: "Has llegado a lo más alto", streak: "{n} días seguidos jugando", streak1: "Has jugado hoy", streak0: "Juega hoy y empieza tu racha",
    saved: "Tu rango, tus récords y tu racha se guardan solo en este dispositivo.",
    games: {
      fuga: ["La fuga", "Esquiva el tráfico y a la policía", "Arrastra el dedo o usa las flechas para mover el coche.", "puntos"],
      reparto: ["Reparto exprés", "La ciudad desde arriba, contra el reloj", "Arrastra el dedo o usa las flechas para conducir. Recoge el paquete, sigue la flecha y entrégalo antes de que se acabe el tiempo.", "entregas"],
      pantano: ["Noche en el pantano", "Supervivencia: aguanta hasta que puedas", "Muévete con el dedo o con las flechas. Disparas en automático al más cercano. Recoge las gemas para subir de nivel y elegir mejoras.", "segundos"],
      galeria: ["Galería de tiro", "45 segundos de puntería en la feria", "Toca los blancos para disparar. Encadena aciertos para multiplicar los puntos y no des a los flamencos.", "puntos"],
      saltos: ["Salto mortal", "En moto por las dunas", "Toca para saltar y mantén pulsado en el aire para dar la vuelta. Cae recto o te vas al suelo.", "puntos"],
      caja: ["Caja fuerte", "Para la aguja en el momento justo", "Toca la pantalla o pulsa espacio cuando la aguja pase por la zona marcada.", "cajas"],
      palabra: ["Palabra del día", "Cinco letras, seis intentos", "Adivina la palabra. Todas tienen que ver con GTA o con la vida en Leónida.", "aciertos"],
      doble: ["¿Qué coche es?", "Del coche real al de GTA 6", "Te damos el coche real. Elige cuál se inspira en él dentro del juego.", "aciertos"],
      precio: ["¿Más o menos?", "Qué coche cuesta más matricular", "Di si matricular el segundo coche en GTA 6 cuesta más o menos que el primero.", "aciertos"],
      parejas: ["Parejas", "Encuentra las ocho parejas", "Levanta dos cartas en cada intento. Gana quien necesite menos.", "intentos"],
      truco: ["Teclea el truco", "Practica los códigos de verdad", "Marca la secuencia en la cruceta antes de que se acabe el tiempo. Son trucos reales de GTA 6.", "trucos"],
    },
    one: { reparto: "entrega", pantano: "segundo", galeria: "punto", saltos: "punto", fuga: "punto", caja: "caja", palabra: "acierto", doble: "acierto", precio: "acierto", parejas: "intento", truco: "truco" },
    ui: {
      acc: { pickup: "Recoge el paquete", deliver: "¡Entrégalo!", wreck: "Coche destrozado", late: "Se acabó el tiempo", earned: "Has ganado {n} $", kills: "bichos", killed: "{n} bichos, nivel {l}", level: "Nivel {n}", choose: "Elige una mejora", boss: "¡Llega el gran caimán blanco!", auto: "Muévete: disparas en automático", closed: "Se cierra la caseta", acc: "Puntería: {n} %. Mejor cadena: {c}", bull: "¡Centro!", reload: "Recargar", loading: "Recargando…", nofla: "¡A los flamencos no!", fall: "¡Al suelo!", trip: "{m} metros. Vueltas en el aire: {n}", flip: "¡Mortal!", multi: "¡Mortal múltiple!", turbo: "Turbo",
        up: { rate: ["Gatillo rápido", "Disparas un 25 % más rápido"], dmg: ["Más potencia", "Cada disparo hace un 35 % más"], shots: ["Un cañón más", "Añade un disparo en abanico"], speed: ["Zapatillas nuevas", "Corres un 12 % más"], pull: ["Imán", "Atraes las gemas desde más lejos"], pierce: ["Atraviesa", "Los disparos siguen tras el primer golpe"], orbit: ["Flotador guardián", "Un flotador gira a tu alrededor y golpea"], boom: ["Fuegos artificiales", "Los disparos estallan al dar"], heal: ["Botiquín", "Recuperas vida y aguantas más"] } },
      start: "Empezar", again: "Otra vez", close: "Cerrar el juego", nextG: "Siguiente: {g}", share: "Compartir", copied: "Copiado", shareT: "He conseguido {n} {u} en «{g}». ¿Me superas?", soundOn: "Activar sonido", soundOff: "Quitar sonido",
      record: "¡Nuevo récord!", bestIs: "Tu récord: {n}", xp: "+{n} puntos de rango", up: "¡Subes a {r}!", missionOk: "¡Misión del día cumplida!", paused: "En pausa", resume: "Seguir", lives: "Vidas", score: "Puntos",
      over: "Fin de la partida", win: "¡Conseguido!", open: "¡Abierta!", locks: "Cierre {n} de 5", box: "Caja {n}", tapHere: "Parar la aguja",
      taller: "¡Pintura nueva! Sin estrellas", star: "La policía aprieta", cash: "+50",
      daily: "Palabra del día", free: "Otra palabra", hint: "Pista", hints: { v: "Pista: tiene que ver con vehículos", l: "Pista: es algo que encuentras por el mapa", g: "Pista: va de golpes y botines", p: "Pista: es de jugar la partida", s: "Pista: es de la vida en Leónida" }, short: "Faltan letras", was: "Era {w}", solved: "La has sacado en {n} de 6", tomorrow: "Mañana hay otra palabra.", enter: "Enviar", del: "Borrar", hit: "bien colocada", near: "está en otro sitio", miss: "no está", wshare: "Palabra del día de GTA 6: {n}/6",
      which: "¿Cuál se inspira en él?", right: "¡Eso es!", wrong: "Era {w}", costs: "Matricularlo cuesta", cmp: "Matricular el {b} cuesta…", hi: "Más", lo: "Menos", tries: "Intentos: {n}", pairs: "{n} de 8 parejas", card: "Carta {n}", cards: ["palmera", "coche", "lancha", "flamenco", "sol", "dinero", "caimán", "cinta"], typeIt: "Márcalo en la cruceta", dirs: { U: "Arriba", D: "Abajo", L: "Izquierda", R: "Derecha" }, inGame: "Ver todos los trucos",
    },
    howT: "Cómo se juega y cómo mejorar",
    how: {
      fuga: ["Mueves el coche entre cuatro carriles mientras te persiguen. Sumas por distancia, por los billetes y por pasar rozando otros coches. Cada poco sube una estrella y llegan más patrullas.", "Quédate en el centro para tener salida por los dos lados y guarda el taller para cuando tengas tres estrellas o más: te las quita todas. En el juego de verdad también funciona cambiar de aspecto; lo contamos en [[cómo perder a la policía|g:policia]]."],
      reparto: ["Conduces por una ciudad abierta vista desde arriba. Recoge el paquete, sigue la flecha y entrégalo. Cada entrega da dinero y segundos; cada dos, sube una estrella y sale otra patrulla.", "Suelta el dedo antes de las curvas: el coche derrapa. A la policía se la despista dando la vuelta a una manzana. Para moverte igual de bien por el juego de verdad, mira [[el viaje rápido|g:viajes]]."],
      pantano: ["Es de noche en los humedales y salen caimanes, mosquitos y jabalíes por todas partes. Disparas en automático; tú decides por dónde moverte y qué mejora coger. Cada minuto aparece un caimán gigante.", "Muévete en círculos amplios y recoge las gemas al volver. Coge pronto velocidad de disparo y un cañón más, y no dejes que te arrinconen. Sobre los animales del juego de verdad, tienes [[caza y pesca|g:caza]]."],
      galeria: ["Tienes 45 segundos y cargadores de ocho. Cuatro aciertos seguidos suben el multiplicador, hasta por cinco. La lata dorada vale 100 y cada flamenco te quita 50.", "Recarga cuando la caseta esté vacía, no cuando te quedes sin balas. Fallar corta la cadena, así que mejor un disparo seguro que tres a lo loco."],
      saltos: ["La moto va sola. Toca para saltar cajas y caimanes, y mantén pulsado en el aire para dar mortales. Cada vuelta suma 100 puntos y un turbo; dos en el mismo salto, 400.", "Salta en lo alto de una duna para volar más y suelta cuando la moto esté casi recta. Si buscas rampas en el juego de verdad, están en [[actividades secundarias|g:actividades]]."],
      caja: ["Cada caja tiene cinco cierres. La aguja gira, y tienes que pararla dentro de la zona marcada. Con cada acierto va más rápido y la zona se estrecha. Tienes tres fallos.", "No mires la aguja, mira la zona: es más fácil anticiparse. Si vas justo, deja pasar una vuelta entera, porque esperar no penaliza. Los golpes que más pagan en GTA 6 están en [[cómo ganar dinero|g:dinero]]."],
      palabra: ["Hay una palabra al día, la misma para todos, y todas las que quieras en el modo libre. Verde: letra en su sitio. Amarillo: está, pero en otro lugar. Gris: no está.", "Empieza con una palabra de muchas vocales y no repitas letras hasta el tercer intento. La pista te dice el tema, no la palabra, y no resta nada."],
      doble: ["Te enseñamos un coche o una moto de verdad y cuatro modelos de GTA 6. Tienes 15 segundos por pregunta y tres vidas.", "Los nombres del juego suelen dar pistas del original. Si quieres hacer trampas antes de empezar, tienes la lista completa en [[coches reales en GTA 6|reals]]."],
      precio: ["Ves lo que cuesta matricular un coche en GTA 6 y tienes que decir si el siguiente cuesta más o menos. Un fallo y se acaba.", "Los deportivos de marca italiana son caros casi siempre, pero hay clásicos que sorprenden. Todos los precios están en [[el buscador de vehículos|vehicles]]."],
      parejas: ["Dieciséis cartas boca abajo y ocho parejas de Leónida. Cuantos menos intentos, mejor marca.", "Levanta siempre primero una carta que no conozcas. Si ya has visto su pareja, la tienes; si no, has ganado información."],
      truco: ["Sale un truco real del juego con su secuencia y la marcas en la cruceta, con el dedo o con las flechas del teclado. Cada vez hay menos tiempo.", "Sirve para memorizar los que más usas antes de encender la consola. La lista completa, con lo que hace cada uno, está en [[trucos de GTA 6|cheats]]."],
    },
    faqT: "Preguntas frecuentes",
    faq: [
      ["¿Son gratis estos minijuegos?", "Sí. No hay registro, compras ni descargas: se juegan en el navegador del móvil o del ordenador."],
      ["¿Son juegos oficiales de GTA 6?", "No. Los hemos hecho nosotros, con dibujos propios, y no tienen relación con Rockstar Games. Tampoco son una versión de GTA 6: el juego completo solo está en PS5 y Xbox Series X|S."],
      ["¿Funcionan sin conexión?", "Sí, si ya has abierto la página una vez. Con la web instalada como app también puedes jugar sin cobertura."],
      ["¿Qué son la misión del día y la racha?", "Cada día proponemos un objetivo en uno de los juegos, igual para todos, que da 100 puntos de rango. La racha cuenta los días seguidos que has jugado."],
      ["¿Dónde se guardan mis récords?", "Solo en tu dispositivo. No se envían a ningún sitio, y si borras los datos del navegador se pierden."],
      ["¿Hay spoilers?", "No. Los juegos usan coches, lugares, animales y trucos, nada de la historia."],
    ],
    credit: "Coches y precios de matrícula: {a}, con licencia {b}. Son datos de la comunidad, no oficiales.",
    strip: ["Misión de hoy", "Once juegos rápidos de GTA 6"],
  },
  en: {
    nav: "Games", title: "GTA 6 mini-games: 11 free games to play in your browser", h1: "GTA 6 mini-games", eyebrow: "Free, nothing to download",
    desc: "Eleven free mini-games inspired by GTA 6 for your phone or computer: deliver across the city, survive the swamp, outrun the police and test your aim.",
    lead: "One-minute games for your phone or computer. Climb the ranks, beat your best and come back tomorrow for a new mission.",
    tile: "11 quick games and a new mission every day", all: "All games", homeH: "Play for a bit",
    more: "More ways to play", rand: ["Surprise me", "A random game"], play: "Play", best: "Best: {n}", solvedN: "Words solved: {n}", missionH: "Today's mission", missionDone: "Mission complete! There's another one tomorrow.", missionGo: "Accept the mission",
    mission: { fuga: "Score 1,000 points in The Getaway", reparto: "Make 5 deliveries in Express Delivery", pantano: "Last 90 seconds in Swamp Night", galeria: "Score 1,500 points in Shooting Gallery", saltos: "Score 1,000 points in Dune Flips", caja: "Crack 2 safes in a row", palabra: "Solve the word of the day", doble: "Get 8 cars right in Which car is it?", precio: "Get 6 in a row in Higher or lower", parejas: "Finish Pairs in 16 tries or fewer", truco: "Enter 5 cheats before you run out of lives" },
    ranks: ["Tourist", "Courier", "Driver", "Ace driver", "Fixer", "Local boss", "Leonida legend"],
    rank: "Your rank", next: "{n} points to {r}", top: "You've made it to the top", streak: "{n} days in a row", streak1: "You've played today", streak0: "Play today to start a streak",
    saved: "Your rank, best scores and streak are saved only on this device.",
    games: {
      fuga: ["The Getaway", "Dodge traffic and the police", "Drag your finger or use the arrow keys to move the car.", "points"],
      reparto: ["Express Delivery", "The city from above, against the clock", "Drag your finger or use the arrow keys to drive. Pick up the package, follow the arrow and deliver it before time runs out.", "deliveries"],
      pantano: ["Swamp Night", "Survival: last as long as you can", "Move with your finger or the arrow keys. You shoot the nearest one automatically. Collect gems to level up and choose upgrades.", "seconds"],
      galeria: ["Shooting Gallery", "45 seconds of aim at the fair", "Tap the targets to shoot. Chain hits to multiply your points, and leave the flamingos alone.", "points"],
      saltos: ["Dune Flips", "By motorbike over the dunes", "Tap to jump and hold in the air to flip. Land straight or you'll hit the ground.", "points"],
      caja: ["Safecracker", "Stop the needle at the right moment", "Tap the screen or press space when the needle passes over the marked zone.", "safes"],
      palabra: ["Word of the day", "Five letters, six tries", "Guess the word. They all have to do with GTA or life in Leonida.", "solved"],
      doble: ["Which car is it?", "From the real car to GTA 6", "We give you the real car. Pick the one it inspired in the game.", "right"],
      precio: ["Higher or lower", "Which car costs more to register", "Say whether registering the second car in GTA 6 costs more or less than the first.", "right"],
      parejas: ["Pairs", "Find all eight pairs", "Turn over two cards per try. The fewer tries, the better.", "tries"],
      truco: ["Cheat typer", "Practise the real codes", "Enter the sequence on the D-pad before time runs out. These are real GTA 6 cheats.", "cheats"],
    },
    one: { reparto: "delivery", pantano: "second", galeria: "point", saltos: "point", fuga: "point", caja: "safe", palabra: "solved", doble: "right", precio: "right", parejas: "try", truco: "cheat" },
    ui: {
      acc: { pickup: "Pick up the package", deliver: "Deliver it!", wreck: "Car wrecked", late: "Time's up", earned: "You earned ${n}", kills: "critters", killed: "{n} critters, level {l}", level: "Level {n}", choose: "Choose an upgrade", boss: "The great white gator is here!", auto: "Keep moving: you shoot automatically", closed: "The booth is closing", acc: "Accuracy: {n}%. Best chain: {c}", bull: "Bullseye!", reload: "Reload", loading: "Reloading…", nofla: "Not the flamingos!", fall: "Wipeout!", trip: "{m} metres. Flips: {n}", flip: "Flip!", multi: "Multi-flip!", turbo: "Turbo",
        up: { rate: ["Quick trigger", "You shoot 25% faster"], dmg: ["More power", "Each shot does 35% more"], shots: ["Extra barrel", "Adds one more shot to the spread"], speed: ["New trainers", "You run 12% faster"], pull: ["Magnet", "Pulls gems in from further away"], pierce: ["Pierce", "Shots keep going after the first hit"], orbit: ["Guardian float", "A pool float circles you and hits critters"], boom: ["Fireworks", "Shots burst on impact"], heal: ["First-aid kit", "Restores health and makes you tougher"] } },
      start: "Start", again: "Play again", close: "Close the game", nextG: "Next: {g}", share: "Share", copied: "Copied", shareT: "I got {n} {u} in \"{g}\". Can you beat me?", soundOn: "Turn sound on", soundOff: "Turn sound off",
      record: "New best!", bestIs: "Your best: {n}", xp: "+{n} rank points", up: "You're now {r}!", missionOk: "Today's mission complete!", paused: "Paused", resume: "Resume", lives: "Lives", score: "Points",
      over: "Game over", win: "Done!", open: "Open!", locks: "Lock {n} of 5", box: "Safe {n}", tapHere: "Stop the needle",
      taller: "Fresh paint! No stars", star: "The police step it up", cash: "+50",
      daily: "Word of the day", free: "Another word", hint: "Hint", hints: { v: "Hint: it's about vehicles", l: "Hint: it's something you find on the map", g: "Hint: it's about heists and loot", p: "Hint: it's about playing the game", s: "Hint: it's about life in Leonida" }, short: "Not enough letters", was: "It was {w}", solved: "Solved in {n} of 6", tomorrow: "There's a new word tomorrow.", enter: "Enter", del: "Delete", hit: "right spot", near: "wrong spot", miss: "not in the word", wshare: "GTA 6 word of the day: {n}/6",
      which: "Which one is inspired by it?", right: "That's it!", wrong: "It was {w}", costs: "Registering it costs", cmp: "Registering the {b} costs…", hi: "More", lo: "Less", tries: "Tries: {n}", pairs: "{n} of 8 pairs", card: "Card {n}", cards: ["palm tree", "car", "speedboat", "flamingo", "sun", "cash", "alligator", "cassette"], typeIt: "Enter it on the D-pad", dirs: { U: "Up", D: "Down", L: "Left", R: "Right" }, inGame: "See every cheat",
    },
    howT: "How to play and get better",
    how: {
      fuga: ["You weave through four lanes with the police behind you. You score for distance, cash and close passes. Every so often you gain a star and more patrol cars show up.", "Stay near the middle so you can escape either way, and save the paint shop for when you have three stars or more: it clears them all. Changing your look works in the real game too, as we explain in [[how to lose the police|g:policia]]."],
      reparto: ["You drive around an open city seen from above. Pick up the package, follow the arrow and deliver it. Each delivery gives you cash and seconds; every second one adds a star and another patrol car.", "Let go before corners, because the car slides. Lose the police by driving round a block. To get around the real game just as well, see [[fast travel|g:viajes]]."],
      pantano: ["It's night in the wetlands and alligators, mosquitoes and boars come from all sides. You shoot automatically; you decide where to move and which upgrade to take. A giant alligator turns up every minute.", "Move in wide circles and collect gems on the way back. Take fire rate and an extra barrel early, and don't get cornered. For the animals in the real game, see [[hunting and fishing|g:caza]]."],
      galeria: ["You have 45 seconds and eight shots per load. Four hits in a row raise the multiplier, up to five. The golden can is worth 100 and each flamingo costs you 50.", "Reload while the booth is empty, not when you run dry. A miss breaks the chain, so one sure shot beats three wild ones."],
      saltos: ["The bike rides by itself. Tap to jump over crates and alligators, and hold in the air to flip. Each flip is worth 100 points and a turbo; two in one jump, 400.", "Jump at the top of a dune to fly further and let go when the bike is nearly level. If you're after ramps in the real game, they're in [[side activities|g:actividades]]."],
      caja: ["Each safe has five locks. The needle spins and you have to stop it inside the marked zone. Every hit makes it faster and the zone narrower. You get three misses.", "Don't watch the needle, watch the zone: it's easier to anticipate. If it's tight, let it go round once more, because waiting costs nothing. The best-paying jobs in GTA 6 are in [[how to make money|g:dinero]]."],
      palabra: ["There's one word a day, the same for everyone, and as many as you like in free mode. Green: right letter, right spot. Yellow: it's in the word, but elsewhere. Grey: not in the word.", "Open with a word full of vowels and avoid repeating letters until your third try. The hint gives you the topic, not the word, and costs nothing."],
      doble: ["We show you a real car or bike and four GTA 6 models. You have 15 seconds per question and three lives.", "In-game names often hint at the original. If you want to study first, the full list is in [[real cars in GTA 6|reals]]."],
      precio: ["You see what it costs to register a car in GTA 6 and have to say whether the next one costs more or less. One miss and it's over.", "Italian-style sports cars are nearly always expensive, but some classics will surprise you. Every price is in [[the vehicle finder|vehicles]]."],
      parejas: ["Sixteen cards face down and eight Leonida pairs. The fewer tries, the better your score.", "Always turn over a card you haven't seen first. If you already know its match, you've got it; if not, you've learned something."],
      truco: ["You get a real cheat with its sequence and enter it on the D-pad, with your finger or the arrow keys. There's less time every round.", "It's a good way to memorise the ones you use most before you turn on the console. The full list, with what each one does, is in [[GTA 6 cheats|cheats]]."],
    },
    faqT: "Frequently asked questions",
    faq: [
      ["Are these mini-games free?", "Yes. No sign-up, purchases or downloads: they run in your phone's or computer's browser."],
      ["Are these official GTA 6 games?", "No. We made them ourselves, with our own artwork, and they have no connection with Rockstar Games. They aren't a version of GTA 6 either: the full game is only on PS5 and Xbox Series X|S."],
      ["Do they work offline?", "Yes, once you've opened the page. If you install the site as an app, you can also play without signal."],
      ["What are the daily mission and the streak?", "Every day we set a goal in one of the games, the same for everyone, worth 100 rank points. The streak counts how many days in a row you've played."],
      ["Where are my best scores saved?", "Only on your device. They aren't sent anywhere, and clearing your browser data erases them."],
      ["Are there spoilers?", "No. The games use cars, places, animals and cheats, nothing from the story."],
    ],
    credit: "Cars and registration prices: {a}, licensed under {b}. This is community data, not official.",
    strip: ["Today's mission", "Eleven quick GTA 6 games"],
  },
};

// Comprueba los datos antes de publicar: un error aquí detiene la publicación.
export const checkJuegos = (data) => {
  for (const code of ["es", "en"]) {
    const all = Object.entries(data.words[code] || {}).flatMap(([g, list]) => {
      if (!JUEGOS_T[code].ui.hints[g]) throw new Error(`content/juegos.json: el grupo «${g}» no existe`);
      return list;
    });
    const bad = all.find((w, i) => !/^[A-ZÑ]{5}$/.test(w) || all.indexOf(w) !== i);
    if (bad) throw new Error(`content/juegos.json: revisa «${bad}» en ${code} (5 letras mayúsculas, sin tildes ni repetir)`);
    if (all.length < 60) throw new Error(`content/juegos.json: ${code} necesita al menos 60 palabras`);
  }
};

// ---------- portadas de cada juego (dibujo propio, 320 × 180) ----------
const car = (x, y, c, s = 1, extra = "") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-13" y="-24" width="26" height="48" rx="8" fill="${c}"/><rect x="-9.500" y="-11" width="19" height="9" rx="3" fill="#0b1226"/><rect x="-9.500" y="9" width="19" height="7" rx="3" fill="#0b1226"/>${extra}</g>`;
const side = (c) => `<path fill="${c}" d="M-58 12c0-9 5-13 16-15l12-2c9-9 19-14 33-14 15 0 25 5 35 14l12 3c7 2 10 6 10 14v5h-14a13 13 0 0 0-26 0h-39a13 13 0 0 0-26 0h-13z"/><path fill="#0b1226" d="M-22-5c6-6 13-9 22-9v9zM5-14c10 0 17 3 24 9H5z"/><circle cx="-32" cy="18" r="9" fill="#111a33" stroke="#cfd9f2" stroke-width="3"/><circle cx="33" cy="18" r="9" fill="#111a33" stroke="#cfd9f2" stroke-width="3"/>`;
const pal = (x, y, s, c = "#12203f") => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-2 0c3 18 4 36 3 70h6C7 36 5 16 3 0z"/><path d="M0 0c-9-8-20-8-28 2 10-4 19-3 28 1zM0 0c-6-11-15-16-25-14 9 3 17 8 25 15zM1 0C2-12 9-19 19-20 11-14 6-7 2 1zM1 0c9-8 20-7 27 3C19-1 10-1 1 2zM1 0c10 0 18 6 20 15C15 8 8 4 0 3z"/></g>`;
const cover = (a, b, inner) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="${a}"/><rect width="320" height="180" y="112" fill="${b}"/>${inner}</svg>`;
const arrow = (x, y, r, c = "#e9f0ff") => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0-11 11 3H4v9h-8V3h-7z" fill="${c}"/>`;
export const COVERS = {
  fuga: `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#123c4a"/><path d="M70 0h180v180H70z" fill="#1b2440"/><path d="M130 0v180M190 0v180" stroke="#56648d" stroke-width="4" stroke-dasharray="22 20"/><path d="M72 0v180M248 0v180" stroke="#ffd27a" stroke-width="4"/>${pal(38, 52, 1, "#0b2a35")}${pal(284, 96, 1.1, "#0b2a35")}${car(160, 66, "#ff5c9a", 1.25)}${car(218, 44, "#ffb84d")}${car(118, 138, "#eef3ff", 1.05, '<rect x="-9" y="0" width="9" height="6" rx="2" fill="#ff3b5c"/><rect x="0" y="0" width="9" height="6" rx="2" fill="#3b8bff"/>')}${car(206, 146, "#eef3ff", 1.05, '<rect x="-9" y="0" width="9" height="6" rx="2" fill="#ff3b5c"/><rect x="0" y="0" width="9" height="6" rx="2" fill="#3b8bff"/>')}</svg>`,
  reparto: `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#28314f"/>${[[-20, -30, 104, 82], [-20, 112, 104, 90], [136, -30, 104, 82], [136, 112, 104, 90], [292, -30, 80, 82], [292, 112, 80, 90]].map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#59648a"/><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" fill="${["#e59a7f", "#2f7d5b", "#7fb8c9", "#d9c48f", "#b99bd6", "#d98aa8"][i]}"/>`).join("")}<path d="M0 82h76M144 82h84M300 82h20" stroke="#6876a0" stroke-width="4" stroke-dasharray="14 12"/><path d="M110 40v52h146v40" fill="none" stroke="#3ee0a1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 13"/><circle cx="266" cy="146" r="19" fill="none" stroke="#3ee0a1" stroke-width="5"/><rect x="258" y="138" width="16" height="16" rx="3" fill="#c98a4b"/>${car(110, 38, "#ff5c9a", 0.9)}<g transform="translate(184 92) rotate(90)">${car(0, 0, "#eef3ff", 0.85, '<rect x="-9" y="0" width="9" height="6" rx="2" fill="#ff3b5c"/><rect x="0" y="0" width="9" height="6" rx="2" fill="#3b8bff"/>')}</g></svg>`,
  pantano: cover("#123c3a", "#0f3433", `<ellipse cx="76" cy="132" rx="60" ry="26" fill="#1b5a63"/><ellipse cx="262" cy="52" rx="52" ry="24" fill="#1b5a63"/><circle cx="60" cy="130" r="9" fill="#2f8f62"/><circle cx="276" cy="50" r="9" fill="#2f8f62"/>${[[70, 56, 25], [252, 128, 205], [180, 22, 100]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.500)" fill="#5fb45a"><path d="M-8-7Q-20-6-33 3-20 5-8 7z"/><ellipse rx="14" ry="9"/><rect x="9" y="-5.500" width="19" height="11" rx="5"/><circle cx="11" cy="-5" r="3" fill="#ffe066"/><circle cx="11" cy="5" r="3" fill="#ffe066"/></g>`).join("")}<g stroke="#ffe9a8" stroke-width="5" stroke-linecap="round"><path d="M132 82l-16-8M192 110l16 6"/></g><g transform="translate(160 96) rotate(205)"><ellipse rx="13" ry="19" fill="#ff5c9a"/><rect x="14" y="-3" width="22" height="7" rx="2" fill="#cfd8ee"/><circle r="11" fill="#ffd27a"/><rect x="3" y="-8" width="13" height="16" rx="5" fill="#ffd27a"/></g>`),
  galeria: cover("#3a1f57", "#442663", `${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 40} 0h40v16a20 20 0 0 1-40 0z" fill="${i % 2 ? "#fff1e2" : "#ff5c7a"}"/>`).join("")}${[[88, 90], [236, 90]].map(([x, y]) => [["#f6f2ea", 34], ["#ff5c7a", 27], ["#f6f2ea", 19], ["#ff5c7a", 11]].map(([c, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("")).join("")}<rect x="149" y="86" width="26" height="38" rx="6" fill="#2fae7a"/><rect x="156" y="66" width="12" height="24" rx="3" fill="#2fae7a"/><rect x="149" y="98" width="26" height="13" fill="#f6f2ea"/><rect y="124" width="320" height="14" fill="#c98a4b"/><rect y="138" width="320" height="8" fill="#8a5a34"/><g fill="none" stroke="#fff" stroke-width="4"><circle cx="236" cy="90" r="24"/><path d="M236 56v18M236 106v18M202 90h18M252 90h18"/></g>`),
  saltos: `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="180" fill="#8c2f78"/><rect y="70" width="320" height="110" fill="#ff9a5c"/><circle cx="226" cy="76" r="40" fill="#ffd27a"/>${pal(48, 62, 1.1, "#5e2a55")}<path d="M0 150Q60 90 130 132T260 150T320 128V180H0z" fill="#e8b878"/><path d="M96 118Q150 20 216 104" fill="none" stroke="#fff1e2" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/><g transform="translate(152 66) rotate(-38) scale(1.500)"><circle cx="-14" r="9" fill="#101828"/><circle cx="15" r="9" fill="#101828"/><circle cx="-14" r="4" fill="#cfd8ee"/><circle cx="15" r="4" fill="#cfd8ee"/><path d="M-18-10-4-13 9-14 5-4-10-3z" fill="#31d0e0"/><path d="M-6-16-1-27" stroke="#ff5c9a" stroke-width="9" stroke-linecap="round"/><path d="M0-26 7-18" stroke="#ff5c9a" stroke-width="4.500" stroke-linecap="round"/><circle cx="2" cy="-35" r="7" fill="#fff"/><rect x="3" y="-38" width="7" height="5" rx="2" fill="#101828"/></g></svg>`,
  caja: cover("#1a2447", "#141c39", `<rect x="86" y="18" width="148" height="144" rx="16" fill="#33416f"/><rect x="98" y="30" width="124" height="120" rx="10" fill="#26325a"/><circle cx="160" cy="90" r="44" fill="#141c39"/><circle cx="160" cy="90" r="36" fill="none" stroke="#56659a" stroke-width="7"/><path d="M160 54a36 36 0 0 1 31.200 18" fill="none" stroke="#3ee0a1" stroke-width="7"/><path d="M160 90 184 66" stroke="#ff5c9a" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="90" r="8" fill="#eef3ff"/><rect x="80" y="44" width="10" height="26" rx="4" fill="#56659a"/><rect x="80" y="110" width="10" height="26" rx="4" fill="#56659a"/>`),
  palabra: cover("#2a2155", "#231b49", [["G", "#2bbd7e"], ["O", "#3a3270"], ["L", "#e0a52e"], ["P", "#3a3270"], ["E", "#2bbd7e"]].map(([l, c], i) => `<rect x="${34 + i * 52}" y="40" width="46" height="46" rx="10" fill="${c}"/><text x="${57 + i * 52}" y="73" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="27" fill="#fff">${l}</text><rect x="${34 + i * 52}" y="94" width="46" height="46" rx="10" fill="none" stroke="#51489a" stroke-width="3"/>`).join("")),
  doble: cover("#4b2a63", "#33204f", `<circle cx="160" cy="92" r="52" fill="#ff9a5c"/><rect y="112" width="320" height="68" fill="#33204f"/>${pal(36, 46, 1.1, "#24163c")}${pal(290, 60, 0.95, "#24163c")}<g transform="translate(160 118) scale(1.35)">${side("#31d0e0")}</g>`),
  precio: cover("#123f45", "#0e3237", `<rect x="28" y="38" width="118" height="104" rx="14" fill="#1b565d"/><rect x="174" y="38" width="118" height="104" rx="14" fill="#1b565d"/><g transform="translate(87 82) scale(.8)">${side("#ffb84d")}</g><g transform="translate(233 82) scale(.8)">${side("#ff5c9a")}</g><rect x="52" y="112" width="70" height="16" rx="8" fill="#eef3ff"/><rect x="198" y="112" width="70" height="16" rx="8" fill="#0e3237"/><circle cx="160" cy="90" r="22" fill="#eef3ff"/><path d="m153 86 7-9 7 9zM153 94l7 9 7-9z" fill="#123f45"/>`),
  parejas: cover("#5a2546", "#471c38", `${[0, 1, 2, 3].map((i) => `<rect x="${32 + i * 66}" y="46" width="58" height="88" rx="10" fill="${i === 1 || i === 2 ? "#fff1e2" : "#8a3b6a"}"/>`).join("")}${[127, 193].map((x) => `<circle cx="${x}" cy="82" r="17" fill="#ffb84d"/>${pal(x - 2, 76, 0.55, "#5a2546")}`).join("")}${[61, 259].map((x) => `<path d="M${x} 74l14 16-14 16-14-16z" fill="none" stroke="#c76a9f" stroke-width="4"/>`).join("")}`),
  azar: cover("#2b3157", "#232848", `<g transform="translate(118 92) rotate(-12)"><rect x="-38" y="-38" width="76" height="76" rx="16" fill="#eef3ff"/>${[[-18, -18], [18, 18], [0, 0], [18, -18], [-18, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2b3157"/>`).join("")}</g><g transform="translate(208 88) rotate(14)"><rect x="-38" y="-38" width="76" height="76" rx="16" fill="#ff5c9a"/>${[[-18, -18], [18, 18], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join("")}</g>`),
  truco: cover("#1c2b52", "#172344", `<path d="M138 50h44v28h28v44h-28v28h-44v-28h-28V78h28z" fill="#33457c"/>${arrow(160, 68, 0, "#3ee0a1")}${arrow(192, 100, 90)}${arrow(160, 132, 180)}${arrow(128, 100, 270)}${[0, 90, 90, 180, 0].map((r, i) => `<rect x="${66 + i * 40}" y="12" width="28" height="28" rx="8" fill="#25356a"/><g transform="translate(${80 + i * 40} 26) scale(.75)">${arrow(0, 0, r, i < 2 ? "#3ee0a1" : "#9fb0dd")}</g>`).join("")}`),
};

// ---------- datos para el navegador ----------
const carsFor = (code, vehicles) => {
  const kinds = { sport: 1, muscle: 1, suv: 1, sedan: 1, offroad: 1, moto: 1 };
  const seen = new Set();
  return vehicles.items.flatMap((v) => {
    const real = realName(code, v);
    // Solo parecidos claros: un único modelo real y sin repetir
    if (!real || !kinds[v.cls] || real.length > 34 || /[,;/&]| y | and |gen[eé]ric|concept|motocross/i.test(real) || seen.has(real.toLowerCase())) return [];
    seen.add(real.toLowerCase());
    return [[v.name, real, v.cls === "moto" ? "m" : v.cls === "sport" ? "s" : "c"]];
  });
};
export const gamesData = ({ L, juegos, vehicles, cheats, urls }) => {
  const T = JUEGOS_T[L.code];
  const prices = vehicles.items.filter((v) => v.price).map((v) => [v.maker && !v.name.startsWith(v.maker) ? `${v.maker} ${v.name}` : v.name, v.price]);
  // Practicar trucos: ni armas ni combate, por las normas de anuncios que sigue la web
  const codes = cheats.filter((c) => c.seq && !["ammo", "combat"].includes(c.cat)).map((c) => [c.name[L.code] || c.name.es, Array.isArray(c.seq) ? c.seq.join("") : c.seq]);
  return {
    ids: GAMES, names: Object.fromEntries(GAMES.map((g) => [g, T.games[g][0]])), how: Object.fromEntries(GAMES.map((g) => [g, T.games[g][2]])), units: Object.fromEntries(GAMES.map((g) => [g, T.games[g][3]])), one: T.one,
    ui: T.ui, ranks: T.ranks, words: juegos.words[L.code], keys: L.code === "es" ? ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"] : ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
    cars: carsFor(L.code, vehicles), prices, codes, loc: L.intl, cheats: urls.cheats, url: urls.self,
  };
};

const js = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
// Lo que necesita la portada y las tiras de otras páginas para pintar la misión de hoy (lo lee app.js)
export const missionData = (code) => js({ m: GAMES.map((g) => [g, JUEGOS_T[code].mission[g]]), done: JUEGOS_T[code].missionDone });

export const gameCard = ({ L, esc, id, href, tag = "h3" }) => {
  const [name, sub] = JUEGOS_T[L.code].games[id];
  return `<a class="gm-card" href="${esc(href)}#${id}" data-gm-open="${id}"><span class="gm-card__pic">${COVERS[id]}</span><span class="gm-card__txt"><${tag}>${esc(name)}</${tag}><small>${esc(sub)}</small><small class="gm-card__best" data-gm-best="${id}" hidden></small></span></a>`;
};

export const gamesApp = ({ L, data, esc, I, icons, rich, more, credit }) => {
  const T = JUEGOS_T[L.code];
  return `<div class="gm-app" data-games>
        <section class="gm-me" aria-labelledby="gm-mis"><div class="gm-mis" data-gm-mission><p class="gm-k">${esc(T.missionH)}</p><h2 id="gm-mis" data-gm-mt>${esc(T.tile)}</h2><a class="btn btn--primary" href="#fuga" data-gm-mgo>${esc(T.missionGo)}</a></div>
        <div class="gm-rank"><p class="gm-k">${esc(T.rank)}</p><p class="gm-rank__n" data-gm-rank>${esc(T.ranks[0])}</p><div class="gm-bar" aria-hidden="true"><i data-gm-bar></i></div><p class="muted small" data-gm-next>&nbsp;</p><p class="gm-streak small" data-gm-streak>${esc(T.streak0)}</p></div></section>
        <h2 class="sr-only">${esc(T.all)}</h2>
        <ul class="gm-grid">${GAMES.map((id) => `<li id="${id}">${gameCard({ L, esc, id, href: "" })}</li>`).join("")}<li><button type="button" class="gm-card" data-gm-rand><span class="gm-card__pic">${COVERS.azar}</span><span class="gm-card__txt"><b>${esc(T.rand[0])}</b><small>${esc(T.rand[1])}</small></span></button></li></ul>
        <p class="muted small">${esc(T.saved)}</p>
        <script type="application/json" data-gm-x>${js({ ...data, t: { best: T.best, solvedN: T.solvedN, next: T.next, top: T.top, streak: T.streak, streak1: T.streak1, streak0: T.streak0, mission: T.mission, missionDone: T.missionDone } })}</script>
      </div>
      <section class="block"><div class="block__head"><h2>${esc(T.more)}</h2></div><div class="gcards">${more}</div></section>
      <section class="block"><div class="block__head"><h2>${esc(T.howT)}</h2></div><div class="gm-how">${GAMES.map((g) => `<div><h3>${esc(T.games[g][0])}</h3>${T.how[g].map((p) => `<p>${rich(p)}</p>`).join("")}</div>`).join("")}</div></section>
      <section class="block" id="faq"><div class="block__head"><h2>${esc(T.faqT)}</h2></div><div class="faq">${T.faq.map(([q, a], i) => `<details${i < 1 ? " open" : ""}><summary>${esc(q)}</summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join("")}</div></section>
      <p class="muted small">${creditLine(esc, T.credit, credit)}</p>`;
};
