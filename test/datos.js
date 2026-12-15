// Test "Tu carta lectora" de Astro Reader.
// Cuatro ejes, dos polos cada uno → 16 tipos (como una carta astral de lectura).
//   ritmo:    M = Maratón (sesiones largas)      · S = Sorbos (un poquito cada vez)
//   compania: C = Compartida (lee en compañía)   · R = Refugio (lee para sí)
//   brujula:  E = Emoción (busca sentir)         · I = Ideas (busca pensar)
//   orden:    P = Plan (metas, listas, rachas)   · L = Libre (por antojo)
// Cada opción suma puntos al primer polo (+) o al segundo (−). La opción del medio inclina poquito.

window.EJES = [
  {id: 'ritmo', a: 'M', b: 'S', nombreA: 'Maratón', nombreB: 'Sorbos', pregunta: 'Tu ritmo'},
  {id: 'compania', a: 'C', b: 'R', nombreA: 'Compartida', nombreB: 'Refugio', pregunta: 'Tu compañía'},
  {id: 'brujula', a: 'E', b: 'I', nombreA: 'Emoción', nombreB: 'Ideas', pregunta: 'Tu brújula'},
  {id: 'orden', a: 'P', b: 'L', nombreA: 'Plan', nombreB: 'Libre', pregunta: 'Tu orden'},
];

// eje, texto de la pregunta y opciones [texto, puntos]
window.PREGUNTAS = [
  {eje: 'ritmo', t: 'Es sábado y no tienes nada que hacer. ¿Cómo lees?', o: [
    ['Me encierro con el libro toda la tarde', 2],
    ['Leo un rato largo y luego salgo', 1],
    ['Un capítulo, y sigo con mi día', -2]]},
  {eje: 'compania', t: 'Terminas un libro que te encantó. ¿Qué haces?', o: [
    ['Se lo cuento a quien se deje', 2],
    ['Lo pienso unos días y luego lo comento', -1],
    ['Me lo quedo para mí, como un secreto', -2]]},
  {eje: 'brujula', t: '¿Qué te hace elegir un libro?', o: [
    ['Que prometa hacerme llorar', 2],
    ['Que tenga un buen misterio', -1],
    ['Que me enseñe algo nuevo del mundo', -2]]},
  {eje: 'orden', t: 'Tu lista de "quiero leer"…', o: [
    ['Está ordenada y la voy siguiendo', 2],
    ['Existe, pero casi nunca le hago caso', -1],
    ['¿Lista? Leo lo que me llama ese día', -2]]},
  {eje: 'ritmo', t: '¿Cuántas páginas lees de un jalón, normalmente?', o: [
    ['Más de cien, si me dejan', 2],
    ['Unas treinta o cuarenta', -1],
    ['Las que me alcancen en el camión o en la fila', -2]]},
  {eje: 'compania', t: 'Un club de lectura te invita a unirte. Tú:', o: [
    ['¡Claro que sí, me encanta la idea!', 2],
    ['Voy una vez a ver qué tal', 1],
    ['Gracias, pero prefiero leer a mi ritmo y a solas', -2]]},
  {eje: 'brujula', t: 'Subrayas una frase porque…', o: [
    ['Me movió algo por dentro', 2],
    ['Está bonita y bien escrita', 1],
    ['Me hizo pensar diferente', -2]]},
  {eje: 'orden', t: 'Empiezas un libro que no te engancha. ¿Qué haces?', o: [
    ['Lo termino: lo que se empieza se acaba', 2],
    ['Le doy cincuenta páginas más', 1],
    ['Lo dejo sin culpa y agarro otro', -2]]},
  {eje: 'ritmo', t: 'Son las 2 de la mañana y quedan 80 páginas.', o: [
    ['Ni modo, mañana me desvelo de más', 2],
    ['Leo un capítulo más y ahora sí me duermo', -1],
    ['Hace rato que me dormí', -2]]},
  {eje: 'compania', t: 'Lees en un lugar público. ¿Cómo te sientes?', o: [
    ['Feliz: ojalá alguien me pregunte qué leo', 2],
    ['Normal, ni me fijo', -1],
    ['Prefiero mi cuarto, mi cama y nadie alrededor', -2]]},
  {eje: 'brujula', t: '¿Qué final te gusta más?', o: [
    ['Uno que me rompa el corazón', 2],
    ['Uno abierto, para imaginar', -1],
    ['Uno que me deje dándole vueltas a una idea', -2]]},
  {eje: 'orden', t: 'Metas de lectura del año:', o: [
    ['Tengo número, fecha y la voy cumpliendo', 2],
    ['Me pongo una y a veces me acuerdo', 1],
    ['Las metas me quitan lo divertido', -2]]},
  {eje: 'ritmo', t: '¿Cuántos libros llevas a la vez?', o: [
    ['Uno, y no lo suelto hasta acabarlo', 2],
    ['Dos, uno largo y uno ligero', -1],
    ['Varios, voy picando de cada uno', -2]]},
  {eje: 'compania', t: 'Tus amistades saben qué estás leyendo:', o: [
    ['Siempre, les mando fotos y frases', 2],
    ['Si me preguntan, les cuento', -1],
    ['Casi nunca, es mi rincón', -2]]},
  {eje: 'brujula', t: '¿Qué personaje te llevarías a un viaje?', o: [
    ['El personaje que más me hizo sufrir y querer', 2],
    ['El personaje más divertido de la historia', 1],
    ['El personaje más inteligente, para platicar', -2]]},
  {eje: 'orden', t: 'Tu estante (o tu biblioteca del teléfono) está…', o: [
    ['Acomodado por color, autor o fecha', 2],
    ['Más o menos en orden', 1],
    ['Como se fue dando, y así me gusta', -2]]},
  {eje: 'ritmo', t: 'Tu forma ideal de leer es:', o: [
    ['Un día entero sin interrupciones', 2],
    ['Una hora tranquila en la noche', -1],
    ['Quince minutos aquí y allá', -2]]},
  {eje: 'compania', t: 'Una reseña tuya en internet sería:', o: [
    ['Larga, con fotos y muchos comentarios', 2],
    ['Cortita, nomás las estrellas', -1],
    ['No existe: lo que siento es mío', -2]]},
  {eje: 'brujula', t: 'Te recomiendan un libro con "te va a cambiar la vida". Tú esperas:', o: [
    ['Que me haga sentir algo enorme', 2],
    ['Que tenga una buena historia, nada más', 1],
    ['Que me dé una idea que no conocía', -2]]},
  {eje: 'orden', t: 'Antes de empezar un libro…', o: [
    ['Leo reseñas, la sinopsis y su número de páginas', 2],
    ['Veo la portada y la primera página', -1],
    ['Nada: lo abro y ya', -2]]},
  {eje: 'ritmo', t: 'Cuando un libro te atrapa…', o: [
    ['Desaparezco del mundo hasta terminarlo', 2],
    ['Lo leo más seguido, pero sin desvelarme', -1],
    ['Lo disfruto despacito para que no se acabe', -2]]},
  {eje: 'compania', t: '¿Qué te gusta más de leer?', o: [
    ['Platicarlo después con alguien', 2],
    ['Un poco de las dos cosas', 1],
    ['Que es un momento solo para mí', -2]]},
  {eje: 'brujula', t: 'Si un libro fuera comida, buscarías:', o: [
    ['Algo calientito que me apapache', 2],
    ['Algo picante que me sorprenda', -1],
    ['Un platillo raro que nunca he probado', -2]]},
  {eje: 'orden', t: 'Tu racha de lectura (si la tuvieras)…', o: [
    ['La cuidaría como a una plantita', 2],
    ['Me daría gusto, pero no me estresaría', -1],
    ['Se rompería a la semana y me daría igual', -2]]},
];

// Los 16 tipos. Imagen de cada uno: img/tipos/<CÓDIGO>.png (Fluent Emoji 3D, ver img/tipos/CREDITOS.txt).
// "adorno" ya no se usa en la página (antes era el dibujo de la app). "afin": el tipo con el que mejor te llevas para platicar de libros.
// Libros: de cualquier época (solo se menciona el título). Portada propia solo para los de dominio público que ya tenemos. Funciones: todas existen en Astro Reader (las Pro van marcadas).
window.TIPOS = {
  MCEP: {
    nombre: 'La Fogata', adorno: 'velas', color: '#E4623F', claro: '#FCE3D8',
    lema: 'Donde tú lees, todo mundo se acerca a escuchar.',
    texto: 'Lees con todo el cuerpo y luego necesitas contarlo. Eres la persona que arma el club de lectura, pone fecha y lleva galletas. Te tragas los libros en sesiones largas y cada final que te dolió lo conviertes en una plática de dos horas.',
    fuerzas: ['Contagias las ganas de leer', 'Cumples lo que te propones', 'Recuerdas cada escena que te hizo llorar'],
    reto: 'A veces lees más para comentar que para ti.',
    funcion: 'La Comunidad: sigue a tu gente, reacciona a lo que terminan y compite en el ranking semanal.',
    afin: 'SREP',
  },
  MCEL: {
    nombre: 'El Cometa', adorno: 'telefono', color: '#F2A93B', claro: '#FFF0D6',
    lema: 'Pasas rápido, brillas mucho y todo mundo te ve.',
    texto: 'Cuando algo te atrapa, desapareces un fin de semana y regresas con mil cosas que contar. No planeas nada: un libro te encuentra y lo devoras. Tus amistades ya saben que si no contestas es porque vas en el capítulo bueno.',
    fuerzas: ['Te entregas por completo a cada historia', 'Recomiendas con una emoción imposible de ignorar', 'Te atreves con cualquier género'],
    reto: 'Los spoilers se te escapan solitos.',
    funcion: 'Las reacciones y comentarios de la Comunidad, para gritar con alguien cuando terminas.',
    afin: 'SRIP',
  },
  MCIP: {
    nombre: 'La Brújula', adorno: 'globo', color: '#2F80C8', claro: '#DDEEFB',
    lema: 'Señalas el norte para que más gente llegue a buenos libros.',
    texto: 'Lees mucho, con método, y te gusta que los libros te expliquen el mundo. Tienes la recomendación justa para cada persona y una lista de pendientes que da miedo. Te encanta discutir un libro con alguien que lo haya pensado tanto como tú.',
    fuerzas: ['Recomiendas con puntería', 'Terminas lo que empiezas', 'Conectas ideas de libros muy distintos'],
    reto: 'Te cuesta leer algo "solo porque sí".',
    funcion: 'Quiero leer en tu perfil, para que vean tu lista y te pidan recomendaciones.',
    afin: 'SRIL',
  },
  MCIL: {
    nombre: 'El Volcán', adorno: 'cafe', color: '#B8452A', claro: '#F8DCD2',
    lema: 'Tranquilidad aparente, debate a punto de estallar.',
    texto: 'Lees por rachas intensas y siempre terminas con una opinión fuerte. No sigues listas: un tema te pica y lees todo lo que encuentras sobre él. Lo mejor de un libro, para ti, es la discusión de sobremesa con un café.',
    fuerzas: ['Defiendes tus lecturas con argumentos', 'Te apasionas por temas nuevos', 'Haces preguntas que nadie se había hecho'],
    reto: 'A veces discutes un libro antes de terminarlo.',
    funcion: 'Los subrayados, para llegar al debate con tus citas listas.',
    afin: 'SREL',
  },
  MREP: {
    nombre: 'La Luna Llena', adorno: 'buho', color: '#7B6CF6', claro: '#E9E5FF',
    lema: 'Tus mejores capítulos pasan cuando el mundo duerme.',
    texto: 'Tienes un ritual: la misma hora, la misma cobija, un libro largo y nadie alrededor. Lees despacio por dentro aunque rápido por fuera, porque sientes cada página. No necesitas contárselo a nadie: el libro y tú ya se entendieron.',
    fuerzas: ['Constancia de reloj', 'Te sumerges como nadie', 'Sabes elegir libros que te acompañan años'],
    reto: 'Las desveladas se te acumulan.',
    funcion: 'El modo Dormir y la luz cálida de lectura, para tus noches largas.',
    afin: 'SCEL',
  },
  MREL: {
    nombre: 'La Tormenta', adorno: 'pocion', color: '#4B3F9E', claro: '#E2DEF7',
    lema: 'Cuando llegas a un libro, lo arrasas.',
    texto: 'No lees: te mudas al libro. Te pierdes en mundos enteros, sin plan ni horario, y regresas con el corazón despeinado. Puedes pasar semanas sin leer y luego terminar tres libros en un fin de semana.',
    fuerzas: ['Imaginación sin límite', 'Vives las historias como propias', 'Encuentras joyas que nadie conoce'],
    reto: 'Después de un gran libro, te cuesta empezar otro.',
    funcion: 'Los temas de biblioteca (hay varios gratis), para que tu estante se vea como los mundos que visitas.',
    afin: 'SCIP',
  },
  MRIP: {
    nombre: 'El Observatorio', adorno: 'maquina', color: '#2B2D5B', claro: '#E1E2F2',
    lema: 'Miras los libros de cerca, con calma y con lupa.',
    texto: 'Lees en silencio, con lápiz en mano y un plan claro. Te gustan los libros que se estudian: subrayas, anotas y vuelves a leer el párrafo difícil. Tu biblioteca es un mapa de todo lo que has aprendido.',
    fuerzas: ['Paciencia para los libros difíciles', 'Notas que valen oro', 'Disciplina envidiable'],
    reto: 'Te olvidas de que leer también es para divertirse.',
    funcion: 'Las estadísticas detalladas: tu ritmo, tus récords y cuánto tardas en cada libro.',
    afin: 'SCEL',
  },
  MRIL: {
    nombre: 'El Rompecabezas', adorno: 'bola', color: '#3FB894', claro: '#DDF5EC',
    lema: 'Cada libro es una pieza, y tú vas armando el dibujo completo.',
    texto: 'Tu curiosidad no tiene mapa. Un dato te lleva a un libro, ese libro a otro y de ahí a una madrugada leyendo sobre algo que no tenía nada que ver. Lees a solas porque nadie aguanta tu ritmo de saltos.',
    fuerzas: ['Sabes un poco de todo', 'Nunca te aburres', 'Lees lo que nadie se atreve'],
    reto: 'Tu lista de pendientes crece más rápido de lo que lees.',
    funcion: 'Libros gratis de dominio público para entrar a la siguiente madriguera.',
    afin: 'SCEP',
  },
  SCEP: {
    nombre: 'El Jardín', adorno: 'plantita', color: '#5E9B4F', claro: '#E3F1DD',
    lema: 'Un poquito cada día, y mira todo lo que ha crecido.',
    texto: 'Lees de a poquito, pero nunca fallas. Tienes tu racha, tu meta y tus quince minutos sagrados. Te encanta compartir lo que lees con tu gente y celebrar cuando alguien más termina un libro.',
    fuerzas: ['Constancia de hierro', 'Celebras las lecturas de tu gente', 'Tus hábitos inspiran'],
    reto: 'Te estresas si se rompe tu racha.',
    funcion: 'La racha y las metas diarias, semanales o mensuales.',
    afin: 'MRIL',
  },
  SCEL: {
    nombre: 'La Mariposa', adorno: 'camara', color: '#F07FB0', claro: '#FDE3EE',
    lema: 'Te posas en muchos libros y todos se quedan contigo.',
    texto: 'Lees varios libros a la vez, un capítulo de aquí y otro de allá, según tu ánimo. Tomas fotos a las frases bonitas y las mandas a quien las necesite. Para ti leer es un ratito de gusto que se comparte.',
    fuerzas: ['Encuentras la frase perfecta para cada momento', 'Lees sin presión', 'Haces que más gente quiera leer'],
    reto: 'Tienes cinco libros empezados y ninguno terminado.',
    funcion: 'Subrayar y guardar tus frases favoritas.',
    afin: 'MRIP',
  },
  SCIP: {
    nombre: 'El Reloj de Arena', adorno: 'reloj', color: '#C9993A', claro: '#F7EBD2',
    lema: 'Grano a grano, página a página, sin prisa y sin pausa.',
    texto: 'Lees a ratitos, con orden y con la cabeza. Te gusta saber cuánto llevas y cuánto falta. Comentas tus lecturas con calma y con buenos argumentos, y la gente confía en tus reseñas porque se nota que las pensaste.',
    fuerzas: ['Reseñas claras y justas', 'Avanzas aunque tengas poco tiempo', 'Organización impecable'],
    reto: 'Te cuesta dejar un libro aunque no te guste.',
    funcion: 'El progreso de cada libro y el calendario de lectura del mes.',
    afin: 'MREL',
  },
  SCIL: {
    nombre: 'La Chispa', adorno: 'tocadiscos', color: '#E8B300', claro: '#FFF4C7',
    lema: 'Una idea tuya basta para prender una plática.',
    texto: 'Lees por antojo y a ratos, pero siempre sales con un dato curioso. Saltas de un ensayo a una novela corta y de ahí a un poema. Te encanta mandar a tu grupo eso que acabas de leer con un "¿sabían que…?".',
    fuerzas: ['Datos curiosos infinitos', 'Lectura variada', 'Haces que leer suene divertido'],
    reto: 'Lees muchos inicios y pocos finales.',
    funcion: 'El modo texto, para leer un capítulo cortito donde estés.',
    afin: 'MREP',
  },
  SREP: {
    nombre: 'La Lámpara de Noche', adorno: 'osito', color: '#D98A5B', claro: '#FBE6D9',
    lema: 'Tu luz es pequeña, cálida y siempre está encendida.',
    texto: 'Lees un ratito antes de dormir, todos los días, sin falta. Es tu momento y no lo compartes con nadie. Prefieres los libros que te abrazan y vuelves a tus favoritos cuando el día estuvo pesado.',
    fuerzas: ['Hábito tranquilo y constante', 'Sabes qué libro necesitas cada día', 'Lees para cuidarte'],
    reto: 'Te cuesta salir de tus géneros de siempre.',
    funcion: 'La luz cálida de lectura y el modo Dormir.',
    afin: 'MCEP',
  },
  SREL: {
    nombre: 'El Cactus', adorno: 'cactus', color: '#2E8B6E', claro: '#DAF0E7',
    lema: 'Aguantas las sequías lectoras y de pronto, floreces.',
    texto: 'Lees cuando el ánimo te lo pide, en silencio y a tu manera. Puedes pasar semanas sin abrir un libro y luego uno te encuentra justo cuando lo necesitabas. Lo que lees se te queda guardado muy adentro.',
    fuerzas: ['Lees con el corazón abierto', 'No te presionas', 'Tus lecturas te marcan de verdad'],
    reto: 'Las sequías a veces duran más de la cuenta.',
    funcion: 'Tu estante con adornos, para que siempre te dé gusto volver.',
    afin: 'MCIL',
  },
  SRIP: {
    nombre: 'El Amanecer', adorno: 'despertador', color: '#F28C5B', claro: '#FDE6DA',
    lema: 'Lees cuando el mundo todavía no despierta.',
    texto: 'Tienes una hora fija, un café y un plan. Lees poquito pero con mucha concentración, y te gustan los libros que te dejan pensando el resto del día. No lo presumes: simplemente lo haces, todos los días.',
    fuerzas: ['Disciplina tranquila', 'Lees libros que mucha gente abandona', 'Aprovechas cada minuto'],
    reto: 'Si se rompe tu rutina, se rompe tu lectura.',
    funcion: '"¿A qué hora lees?" en tus estadísticas, para cuidar tu mejor momento.',
    afin: 'MCEL',
  },
  SRIL: {
    nombre: 'El Gato', adorno: 'gato', color: '#6E5D52', claro: '#EEE6DF',
    lema: 'Lees lo que quieres, cuando quieres, donde quieres.',
    texto: 'Curiosidad pura e independencia total. Lees a ratos y sin plan, pero siempre algo interesante. No sigues modas ni listas: si un tema te llama, lo investigas en silencio y te lo guardas. Tu biblioteca es tan única como tú.',
    fuerzas: ['Criterio propio', 'Curiosidad que no se apaga', 'Disfrutas leer sin presiones'],
    reto: 'Nadie sabe lo mucho que sabes.',
    funcion: 'Importar tus propios PDF y EPUB y leerlos a tu manera.',
    afin: 'MCIP',
  },
};

// ---------- Más preguntas (9 dic 2026): ahora son 8 por eje, 32 en total ----------
window.PREGUNTAS.push(
  {eje: 'ritmo', t: 'Te quedan 20 minutos antes de salir. ¿Lees?', o: [
    ['No vale la pena, mejor espero a tener tiempo de sobra', 2],
    ['Leo un poquito, aunque me quede con ganas', -1],
    ['¡Claro! Veinte minutos son un capítulo', -2]]},
  {eje: 'compania', t: 'Te enteras de que alguien está leyendo tu libro favorito.', o: [
    ['¡Le escribo de inmediato para comentarlo!', 2],
    ['Le pregunto cómo va cuando coincidamos', 1],
    ['Me da gusto en silencio', -2]]},
  {eje: 'brujula', t: 'Un libro te parece bueno cuando…', o: [
    ['Extraño a sus personajes al terminarlo', 2],
    ['Me sorprende con un giro que no vi venir', -1],
    ['Me cambia la forma de ver algo', -2]]},
  {eje: 'orden', t: 'Se te acaba el libro que estás leyendo. ¿Cuál sigue?', o: [
    ['El siguiente de mi lista, ya lo tenía decidido', 2],
    ['Elijo entre dos o tres que tengo apartados', 1],
    ['El que me llame desde el estante ese día', -2]]},
  {eje: 'ritmo', t: '¿Cómo terminas la mayoría de tus libros?', o: [
    ['En una última sesión larguísima', 2],
    ['Poco a poco, pero el final lo leo de corrido', 1],
    ['Igual que los empecé: de a poquito', -2]]},
  {eje: 'compania', t: '¿Dónde prefieres descubrir libros nuevos?', o: [
    ['En recomendaciones de mi gente o de redes', 2],
    ['En listas y reseñas que leo por mi cuenta', -1],
    ['Recorriendo una librería sin prisa y sin compañía', -2]]},
  {eje: 'brujula', t: '¿Qué sección de la librería visitas primero?', o: [
    ['Novela romántica o drama', 2],
    ['Misterio y suspenso', -1],
    ['Ensayo, historia o ciencia', -2]]},
  {eje: 'orden', t: '¿Llevas registro de lo que lees?', o: [
    ['Sí: fechas, calificación y hasta notas', 2],
    ['Solo apunto los que me gustaron', -1],
    ['No, para mí leer no es tarea', -2]]},
);

// ---------- Por qué el nombre y por qué el libro ----------
const EXPLICACIONES = {
  MCEP: [
    'Eres como una fogata: ardes fuerte y por mucho rato, y reúnes a todo mundo a tu alrededor. Donde tú lees, todo mundo se acerca a escuchar.',
    'Una historia que se lee de un jalón, te rompe el corazón y luego necesitas comentarla con alguien. Justo lo tuyo.'],
  MCEL: [
    'Eres como un cometa: llegas de repente, cruzas un libro a toda velocidad y dejas una estela brillante que todo mundo alcanza a ver.',
    'Romance, dragones y capítulos que terminan en suspenso: imposible leerlo despacio, y más imposible no contárselo a alguien.'],
  MCIP: [
    'Eres como una brújula: siempre sabes hacia dónde ir. Tus lecturas tienen rumbo y le señalas el norte a quien busca un buen libro.',
    'Un libro que explica cómo llegamos hasta aquí y da para mil pláticas. Perfecto para recomendarlo con argumentos.'],
  MCIL: [
    'Eres como un volcán: parece que estás en calma, pero por dentro hierve una opinión. Cuando un libro te mueve, haces erupción y no hay quien te pare.',
    'Un libro que se discute desde 1949 y sigue encendiendo debates. Ideal para quien lee con fuego.'],
  MREP: [
    'Eres como la luna llena: brillas de noche, con calma y siempre a la misma hora. Tus lecturas son largas, silenciosas y muy tuyas.',
    'Una novela larga para leer noche tras noche y perderte en Macondo, sin prisa y sin nadie alrededor.'],
  MREL: [
    'Eres como una tormenta: no avisas, llegas con todo y arrasas un libro entero. Cuando pasas, nada queda igual.',
    'Un mundo enorme y lleno de magia en el que se desaparece por días. Ideal para quien se muda a los libros.'],
  MRIP: [
    'Eres como un observatorio: miras de cerca, con paciencia y en silencio, lo que casi nadie se detiene a ver.',
    'Un libro denso y profundo que se disfruta con lápiz en mano. Hecho para leerse con lupa.'],
  MRIL: [
    'Eres como un rompecabezas: cada libro te da una pieza, y vas uniendo datos, temas y épocas hasta ver el dibujo completo.',
    'Un misterio que gira alrededor de un libro olvidado y que se va armando pieza por pieza.'],
  SCEP: [
    'Eres como un jardín: creces de a poquito, con cuidado diario, y lo que siembras florece. Además, te encanta compartir lo que cosechas.',
    'Un libro sobre cómo los pequeños hábitos de todos los días lo cambian todo. Es tu forma de leer hecha libro.'],
  SCEL: [
    'Eres como una mariposa: vuelas de libro en libro, te posas en las frases más bonitas y las llevas a quien las necesita.',
    'Una novela que puedes leer en el orden que quieras, saltando capítulos. Como tú.'],
  SCIP: [
    'Eres como un reloj de arena: avanzas grano a grano, sin prisa pero sin pausa, y siempre sabes cuánto llevas.',
    'Más de mil páginas que se conquistan capítulo a capítulo, con paciencia y constancia.'],
  SCIL: [
    'Eres como una chispa: pequeña, rápida y capaz de encender cualquier plática con un dato que nadie sabía.',
    'Un libro lleno de datos curiosos sobre el universo, perfecto para leer a ratos y presumir lo aprendido.'],
  SREP: [
    'Eres como una lámpara de noche: tu luz es pequeña y cálida, y se enciende cada noche antes de dormir.',
    'Historias tiernas en un café donde se puede viajar en el tiempo. Se leen como un apapacho antes de dormir.'],
  SREL: [
    'Eres como un cactus: aguantas largas temporadas sin leer y, cuando menos se espera, floreces con un libro que te llega al alma.',
    'Un libro pequeño que se lee en un rato y se queda contigo toda la vida.'],
  SRIP: [
    'Eres como un amanecer: llegas puntual, en silencio, y aprovechas las primeras horas del día para leer algo que te deje pensando.',
    'Un libro corto y profundo para leer de a poco por las mañanas y pensarlo el resto del día.'],
  SRIL: [
    'Eres como un gato: curiosidad pura, independencia total y tus propias reglas. Lees lo que quieres, cuando quieres y donde quieres.',
    'Una novela extraña y fascinante donde hay quien platica con los gatos. Para quien lee a su manera.'],
};
for (const k in EXPLICACIONES) {
  window.TIPOS[k].porque = EXPLICACIONES[k][0];
  // (El 2.º texto de cada tipo ya no se usa: ahora cada libro trae su propio porqué en LIBROS.)
}

// ---------- Tu carta en detalle: una frase por eje según qué tan fuerte saliste ----------
// [primer polo fuerte, primer polo medio, equilibrio, segundo polo medio, segundo polo fuerte]
window.MATICES = {
  ritmo: [
    'Maratón total: cuando empiezas un libro, el mundo puede esperar.',
    'Prefieres sesiones largas, aunque a veces también lees a ratitos.',
    'Te adaptas: hay días de maratón y días de sorbos, según cómo venga la semana.',
    'Lees a ratitos casi siempre, pero de vez en cuando te regalas una tarde completa.',
    'Sorbos puros: quince minutos aquí y allá, y así avanzas sin falta.'],
  compania: [
    'Para ti, leer es en grupo: lo que lees, se comparte.',
    'Te gusta platicar tus lecturas, pero también guardas algunas solo para ti.',
    'Tienes un equilibrio: hay libros que compartes y libros que son solo tuyos.',
    'Lees más para ti, aunque cuando un libro te encanta, sí lo cuentas.',
    'Tu lectura es tu refugio: un espacio tuyo que no necesita público.'],
  brujula: [
    'Buscas sentir: un buen libro es el que te deja el corazón apachurrado.',
    'Te guías por la emoción, aunque también te gusta que un libro te haga pensar.',
    'Corazón y cabeza van a la par: te gustan los libros que te hacen sentir y pensar.',
    'Te gustan las ideas, aunque una buena historia también te atrapa.',
    'Buscas pensar: un buen libro es el que te cambia la forma de ver algo.'],
  orden: [
    'Tus lecturas tienen agenda: listas, metas y rachas bien cuidadas.',
    'Te gusta tener un plan, pero de vez en cuando te das permiso de improvisar.',
    'Mitad plan, mitad antojo: tienes lista, pero no te casas con ella.',
    'Lees por antojo casi siempre, aunque a veces te pones una meta.',
    'Libertad total: lees lo que te llama, cuando te llama, sin reglas.'],
};

// ---------- Libros (14 dic 2026): 10 por tipo, de cualquier época ----------
// [título, autor, por qué te va, portada, perfil]. El perfil son los % de Maratón, Compartida, Emoción y Plan
// que mejor le quedan al libro: el test elige el libro más cercano a tus porcentajes y recomienda los 3 siguientes. La portada es el número de Open Library
// (https://covers.openlibrary.org/b/id/<número>-M.jpg) o una portada propia ('local:archivo.jpg').
// El libro principal cambia según tus respuestas; los otros 3 salen como "También te pueden gustar".
window.LIBROS = {
  MCEP: [
    ['Los siete maridos de Evelyn Hugo', 'Taylor Jenkins Reid', 'Una historia que se lee de un jalón, te rompe el corazón y luego necesitas comentarla con alguien.', 8354226, [85, 75, 90, 55]],
    ['Mujercitas', 'Louisa May Alcott', 'Cuatro hermanas, mucho cariño y escenas que dan ganas de leer en voz alta con tu gente.', 8775559, [60, 80, 85, 75]],
    ['La sociedad literaria y del pastel de piel de patata Guernsey', 'Mary Ann Shaffer', 'Un club de lectura que se vuelve familia. Prácticamente es tu biografía.', 14859218, [55, 95, 80, 70]],
    ['Bajo la misma estrella', 'John Green', 'Para llorar a mares y luego armar una plática de dos horas sobre el final.', 14853661, [80, 80, 95, 50]],
    ['Yo antes de ti', 'Jojo Moyes', 'Una historia que te hace llorar y que todo mundo quiere comentar al terminarla.', 14419339, [75, 65, 95, 60]],
    ['Orgullo y prejuicio', 'Jane Austen', 'Un clásico romántico perfecto para leer con tu club y discutir cada escena.', 13148521, [60, 75, 70, 85]],
    ['Donde los árboles cantan', 'Laura Gallego', 'Aventura y emoción para leer de corrido y recomendar sin parar.', 13326918, [85, 60, 80, 60]],
    ['La ladrona de libros', 'Markus Zusak', 'Una historia sobre el poder de los libros que te rompe el corazón.', 15267110, [65, 70, 92, 70]],
    ['Lo que el viento se llevó', 'Margaret Mitchell', 'Una novela enorme y apasionada para muchas tardes seguidas.', 14817133, [95, 60, 85, 70]],
    ['Los puentes de Madison', 'Robert James Waller', 'Un amor breve e intenso que pide platicarse después.', 490280, [55, 60, 95, 55]]],
  MCEL: [
    ['Alas de sangre', 'Rebecca Yarros', 'Romance, dragones y capítulos que terminan en suspenso: imposible leerlo despacio.', 15227502, [95, 75, 75, 20]],
    ['Los juegos del hambre', 'Suzanne Collins', 'Acción sin pausa para devorar en un fin de semana y luego hablar solo de eso.', 12646537, [90, 70, 60, 35]],
    ['Romper el círculo', 'Colleen Hoover', 'Un libro que te sacude y que todo mundo quiere comentar en cuanto lo termina.', 10473609, [85, 85, 90, 40]],
    ['Una corte de rosas y espinas', 'Sarah J. Maas', 'Hadas, romance y giros que se leen a toda velocidad.', 15254465, [90, 65, 80, 25]],
    ['Divergente', 'Veronica Roth', 'Acción, decisiones y giros para devorar en un fin de semana.', 13274634, [85, 70, 60, 30]],
    ['Crepúsculo', 'Stephenie Meyer', 'El romance que todo mundo leyó de un jalón y comentó sin parar.', 12641977, [80, 75, 90, 35]],
    ['Cazadores de sombras: Ciudad de hueso', 'Cassandra Clare', 'Un mundo oculto lleno de romance y suspenso para leer a toda velocidad.', 15541837, [85, 65, 75, 25]],
    ['Heartstopper', 'Alice Oseman', 'Ternura pura que se lee en una sentada y se recomienda a todo mundo.', 9020805, [65, 85, 92, 40]],
    ['Boulevard', 'Flor M. Salvador', 'La historia de amor que se volvió fenómeno en redes y hace llorar a mares.', 12657274, [75, 90, 95, 30]],
    ['Culpa mía', 'Mercedes Ron', 'Romance intenso y adictivo para leer sin soltarlo.', 10512957, [90, 75, 85, 20]]],
  MCIP: [
    ['Sapiens', 'Yuval Noah Harari', 'Explica cómo llegamos hasta aquí y da para mil pláticas.', 8634250, [80, 80, 20, 75]],
    ['Factfulness', 'Hans Rosling', 'Datos que cambian la forma de ver el mundo, perfectos para recomendar con argumentos.', 8186237, [65, 85, 10, 85]],
    ['El mundo de Sofía', 'Jostein Gaarder', 'Un recorrido por la historia de la filosofía disfrazado de novela.', 1048142, [70, 70, 35, 90]],
    ['Cosmos', 'Carl Sagan', 'El universo explicado con tanta pasión que vas a querer contárselo a todo mundo.', 8283901, [70, 85, 25, 70]],
    ['Homo Deus', 'Yuval Noah Harari', 'Ideas sobre el futuro de la humanidad para debatir con calma y método.', 13696637, [75, 75, 15, 80]],
    ['Armas, gérmenes y acero', 'Jared Diamond', 'Explica por qué el mundo es como es: un libro para recomendar con argumentos.', 7884018, [85, 65, 10, 85]],
    ['Pensar rápido, pensar despacio', 'Daniel Kahneman', 'Cómo decide tu mente, explicado con experimentos que querrás contar.', 13290711, [70, 80, 15, 75]],
    ['El gen egoísta', 'Richard Dawkins', 'Una idea poderosa sobre la evolución que provoca mil pláticas.', 133936, [70, 70, 10, 80]],
    ['El origen de las especies', 'Charles Darwin', 'El clásico que cambió la ciencia, para leer con lápiz y paciencia.', 7153600, [85, 55, 5, 90]],
    ['Breves respuestas a las grandes preguntas', 'Stephen Hawking', 'Las grandes preguntas del universo, contestadas para compartirlas.', 15125030, [60, 80, 20, 70]]],
  MCIL: [
    ['1984', 'George Orwell', 'Se discute desde 1949 y sigue encendiendo debates.', 10524365, [75, 75, 20, 40]],
    ['Fahrenheit 451', 'Ray Bradbury', 'Un mundo donde queman libros. Imposible leerlo sin indignarse.', 12993656, [65, 80, 30, 30]],
    ['El cuento de la criada', 'Margaret Atwood', 'Una distopía que provoca discusiones intensas en cada club de lectura.', 8231851, [80, 85, 40, 35]],
    ['Un mundo feliz', 'Aldous Huxley', '¿Felicidad a cambio de libertad? Tema perfecto para una buena discusión.', 14022039, [70, 70, 15, 30]],
    ['Rebelión en la granja', 'George Orwell', 'Una fábula corta que siempre termina en discusión política.', 11261770, [60, 80, 20, 25]],
    ['El señor de las moscas', 'William Golding', '¿Qué pasa cuando no hay reglas? Para leerlo de un jalón y debatirlo.', 8684447, [80, 70, 25, 20]],
    ['La naranja mecánica', 'Anthony Burgess', 'Provocadora e incómoda: imposible leerla sin opinar.', 14430663, [75, 75, 15, 15]],
    ['Ensayo sobre la ceguera', 'José Saramago', 'Una epidemia de ceguera que te sacude y te hace discutir sobre la humanidad.', 7453701, [90, 65, 30, 25]],
    ['El extranjero', 'Albert Camus', 'Corto, extraño y lleno de ideas que encienden cualquier sobremesa.', 13151269, [55, 75, 10, 30]],
    ['Matar a un ruiseñor', 'Harper Lee', 'Justicia, prejuicios y una historia que pide debate.', 14351077, [70, 80, 40, 35]]],
  MREP: [
    ['Cien años de soledad', 'Gabriel García Márquez', 'Una novela larga para perderte en Macondo noche tras noche.', 12627383, [90, 25, 80, 65]],
    ['Jane Eyre', 'Charlotte Brontë', 'Una historia intensa y profunda para leer a solas, con una cobija.', 8235363, [75, 15, 85, 70]],
    ['Los pilares de la Tierra', 'Ken Follett', 'Más de mil páginas de historia y emoción para muchas noches de lectura.', 9269909, [95, 30, 65, 85]],
    ['Rebeca', 'Daphne du Maurier', 'Misterio, nostalgia y una casa enorme que se disfruta de noche y sin interrupciones.', 8238729, [70, 20, 80, 60]],
    ['Anna Karénina', 'León Tolstói', 'Una novela larga y apasionada para muchas noches de lectura a solas.', 12327215, [90, 20, 85, 75]],
    ['Expiación', 'Ian McEwan', 'Una historia intensa sobre la culpa que se lee despacio y en silencio.', 8381043, [70, 25, 90, 65]],
    ['La casa de los espíritus', 'Isabel Allende', 'Una saga familiar mágica para perderte noche tras noche.', 15442842, [85, 30, 85, 70]],
    ['El amor en los tiempos del cólera', 'Gabriel García Márquez', 'Un amor que espera toda una vida, perfecto para tu ritual nocturno.', 15632362, [80, 20, 90, 80]],
    ['Los miserables', 'Victor Hugo', 'Un clásico enorme y conmovedor para leer con constancia.', 15588124, [95, 15, 80, 90]],
    ['Grandes esperanzas', 'Charles Dickens', 'Una novela larga llena de secretos para tu ritual de cada noche.', 15331268, [85, 20, 75, 85]]],
  MREL: [
    ['El nombre del viento', 'Patrick Rothfuss', 'Un mundo lleno de magia en el que se desaparece por días.', 11480483, [95, 20, 75, 30]],
    ['Harry Potter y la piedra filosofal', 'J. K. Rowling', 'La puerta de entrada a un mundo del que no vas a querer salir.', 15155833, [85, 35, 80, 40]],
    ['La comunidad del anillo', 'J. R. R. Tolkien', 'Un viaje enorme para mudarte a la Tierra Media.', 15270264, [95, 25, 65, 35]],
    ['Cumbres borrascosas', 'Emily Brontë', 'Pasiones tan fuertes como una tormenta en los páramos.', 15235867, [70, 15, 95, 25]],
    ['Las crónicas de Narnia', 'C. S. Lewis', 'Un armario que te lleva a otro mundo del que no querrás salir.', 8441376, [85, 30, 75, 30]],
    ['La historia interminable', 'Michael Ende', 'Un libro que te traga literalmente: ideal para quien se muda a las historias.', 7383413, [80, 15, 85, 20]],
    ['Juego de tronos', 'George R. R. Martin', 'Un mundo enorme para desaparecer semanas enteras.', 9269962, [95, 25, 70, 25]],
    ['El hobbit', 'J. R. R. Tolkien', 'La aventura perfecta para empezar a vivir en la Tierra Media.', 8406766, [75, 30, 70, 35]],
    ['Circe', 'Madeline Miller', 'Mitología, magia y una voz que te atrapa de principio a fin.', 8739376, [80, 15, 90, 30]],
    ['La canción de Aquiles', 'Madeline Miller', 'Un amor épico que se lee sin poder parar y te deja en ruinas.', 7098465, [85, 20, 95, 25]]],
  MRIP: [
    ['Crimen y castigo', 'Fiódor Dostoyevski', 'Denso y profundo, para leer con lápiz en mano.', 12328823, [85, 20, 45, 80]],
    ['El nombre de la rosa', 'Umberto Eco', 'Un misterio en una abadía medieval, lleno de detalles para estudiar.', 15329484, [85, 25, 20, 85]],
    ['Los hermanos Karamázov', 'Fiódor Dostoyevski', 'Un clásico enorme lleno de ideas para subrayar y pensar despacio.', 11609759, [95, 15, 35, 85]],
    ['Pedro Páramo', 'Juan Rulfo', 'Corto pero lleno de capas: cada vez que lo relees descubres algo nuevo.', 5419076, [55, 20, 40, 75]],
    ['Guerra y paz', 'León Tolstói', 'Un gigante de la literatura para estudiar con paciencia y método.', 12621906, [95, 15, 35, 90]],
    ['La montaña mágica', 'Thomas Mann', 'Una novela de ideas para leer con calma y subrayar mucho.', 2056242, [90, 10, 20, 85]],
    ['El proceso', 'Franz Kafka', 'Un laberinto de ideas que se analiza línea por línea.', 997423, [70, 15, 15, 75]],
    ['Moby Dick', 'Herman Melville', 'Una obsesión en alta mar llena de capas para descubrir.', 10544254, [90, 20, 30, 80]],
    ['Por el camino de Swann', 'Marcel Proust', 'Para leer despacio, con lupa, y quedarte con cada frase.', 11967344, [80, 10, 40, 85]],
    ['El retrato de Dorian Gray', 'Oscar Wilde', 'Belleza, culpa e ideas afiladas para subrayar.', 295544, [65, 25, 30, 70]]],
  MRIL: [
    ['La sombra del viento', 'Carlos Ruiz Zafón', 'Un misterio que gira alrededor de un libro olvidado y que se arma pieza por pieza.', 10107644, [85, 25, 45, 35]],
    ['El código Da Vinci', 'Dan Brown', 'Pistas, códigos y datos curiosos para armar el rompecabezas.', 9255229, [90, 35, 20, 30]],
    ['Y no quedó ninguno', 'Agatha Christie', 'Diez personas en una isla y un misterio que vas resolviendo hasta la última página.', 11172294, [75, 30, 30, 30]],
    ['El problema de los tres cuerpos', 'Liu Cixin', 'Ciencia, misterio y una idea enorme que se va revelando de a poco.', 9157544, [80, 20, 10, 40]],
    ['Estudio en escarlata', 'Arthur Conan Doyle', 'El primer caso de Sherlock Holmes: pistas para armar a tu ritmo.', 13405534, [65, 25, 20, 30]],
    ['Asesinato en el Orient Express', 'Agatha Christie', 'Un misterio cerrado que se resuelve pieza por pieza.', 11100465, [75, 20, 25, 35]],
    ['La chica del tren', 'Paula Hawkins', 'Un thriller lleno de huecos que vas llenando sin parar.', 15351616, [85, 30, 40, 25]],
    ['Perdida', 'Gillian Flynn', 'Giros que te obligan a reacomodar todas las piezas.', 12272568, [90, 25, 35, 20]],
    ['Los hombres que no amaban a las mujeres', 'Stieg Larsson', 'Una investigación enorme con datos, archivos y secretos.', 9274740, [90, 15, 20, 30]],
    ['El péndulo de Foucault', 'Umberto Eco', 'Conspiraciones, códigos y erudición para curiosidad sin límite.', 1002977, [85, 10, 5, 25]]],
  SCEP: [
    ['Hábitos atómicos', 'James Clear', 'Cómo los pequeños hábitos diarios lo cambian todo. Tu forma de leer hecha libro.', 12539702, [20, 70, 55, 95]],
    ['La biblioteca de la medianoche', 'Matt Haig', 'Una biblioteca con todas las vidas posibles. Tierno y para compartir.', 10701377, [40, 75, 80, 70]],
    ['Ikigai', 'Héctor García y Francesc Miralles', 'Sobre encontrar sentido en las pequeñas rutinas de cada día.', 11300391, [25, 70, 60, 80]],
    ['El jardín secreto', 'Frances Hodgson Burnett', 'Un jardín que florece con cuidado diario, igual que tu racha.', 13573582, [35, 65, 85, 70]],
    ['Ana de las Tejas Verdes', 'L. M. Montgomery', 'Ternura y constancia: una historia que florece capítulo a capítulo.', 14891873, [35, 70, 85, 75]],
    ['Martes con mi viejo profesor', 'Mitch Albom', 'Lecciones de vida en capítulos cortos, una por semana.', 12560417, [20, 75, 90, 80]],
    ['El alquimista', 'Paulo Coelho', 'Un viaje corto para leer de a poco y compartir sus frases.', 7414780, [30, 80, 75, 60]],
    ['Wonder', 'R. J. Palacio', 'Capítulos cortitos que te llenan el corazón y se recomiendan solos.', 8223160, [35, 85, 92, 65]],
    ['El poder de los hábitos', 'Charles Duhigg', 'Por qué hacemos lo que hacemos y cómo cambiarlo, poco a poco.', 9078085, [25, 65, 55, 95]],
    ['La telaraña de Carlota', 'E. B. White', 'Un clásico tierno sobre la amistad para leer a ratitos.', 8461797, [20, 70, 90, 70]]],
  SCEL: [
    ['Rayuela', 'Julio Cortázar', 'Una novela que se lee en el orden que quieras, saltando capítulos. Como tú.', 1047466, [45, 60, 70, 5]],
    ['Leche y miel', 'Rupi Kaur', 'Poemas cortos llenos de frases para subrayar y compartir.', 8743595, [15, 85, 90, 30]],
    ['Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'Versos para mandarle a quien los necesite.', 747596, [15, 80, 95, 30]],
    ['Rimas y leyendas', 'Gustavo Adolfo Bécquer', 'Rimas cortas para leer a ratitos y frases que se quedan para siempre.', 'local:rimas-y-leyendas.jpg', [20, 65, 90, 35]],
    ['Las ventajas de ser invisible', 'Stephen Chbosky', 'Cartas cortas llenas de frases para subrayar y compartir.', 14315052, [35, 75, 92, 25]],
    ['La tregua', 'Mario Benedetti', 'Un diario breve y tierno para leer a sorbos.', 15611770, [30, 65, 90, 35]],
    ['Cien sonetos de amor', 'Pablo Neruda', 'Un poema por día para mandárselo a quien quieras.', 13916767, [10, 80, 95, 20]],
    ['Persépolis', 'Marjane Satrapi', 'Una novela gráfica que se lee en ratitos y se comenta mucho.', 12648921, [40, 75, 75, 30]],
    ['Desayuno en Tiffany\'s', 'Truman Capote', 'Corta, encantadora y llena de frases memorables.', 100108, [30, 70, 80, 15]],
    ['Corazón de tinta', 'Cornelia Funke', 'Una historia sobre el poder de leer en voz alta.', 3330314, [45, 65, 80, 30]]],
  SCIP: [
    ['Don Quijote de la Mancha', 'Miguel de Cervantes', 'Más de mil páginas que se conquistan capítulo a capítulo, con paciencia.', 'local:don-quijote.jpg', [45, 65, 40, 90]],
    ['El conde de Montecristo', 'Alejandro Dumas', 'Una venganza planeada al detalle, contada en muchos capítulos.', 10412262, [45, 70, 40, 80]],
    ['Ficciones', 'Jorge Luis Borges', 'Cuentos cortos y precisos para leer de uno en uno y pensarlos con calma.', 10832290, [25, 60, 15, 75]],
    ['El arte de la guerra', 'Sun Tzu', 'Capítulos breves y ordenados para leer a ratitos y aplicar con método.', 13723515, [15, 70, 10, 85]],
    ['Los tres mosqueteros', 'Alejandro Dumas', 'Aventura en capítulos cortos para avanzar con constancia.', 14564477, [40, 75, 35, 80]],
    ['El príncipe', 'Nicolás Maquiavelo', 'Capítulos breves de estrategia para leer y comentar con método.', 6600736, [20, 70, 10, 85]],
    ['La isla del tesoro', 'Robert Louis Stevenson', 'Un mapa, piratas y capítulos que se leen uno a uno.', 13859660, [35, 65, 40, 75]],
    ['Veinte mil leguas de viaje submarino', 'Julio Verne', 'Ciencia y aventura organizadas como una bitácora de viaje.', 6573517, [40, 60, 20, 85]],
    ['La odisea', 'Homero', 'Un viaje épico que se conquista canto por canto.', 12474938, [30, 70, 35, 90]],
    ['El conde Lucanor', 'Don Juan Manuel', 'Cuentos breves con moraleja, uno a la vez.', 2270370, [15, 70, 20, 80]]],
  SCIL: [
    ['Breve historia de casi todo', 'Bill Bryson', 'Datos curiosos sobre el universo para leer a ratos y presumir lo aprendido.', 12725620, [35, 75, 15, 30]],
    ['El infinito en un junco', 'Irene Vallejo', 'La historia de los libros contada con mil anécdotas para compartir.', 9689877, [40, 80, 30, 35]],
    ['Freakonomics', 'Steven D. Levitt y Stephen J. Dubner', 'Preguntas raras con respuestas sorprendentes, perfectas para la sobremesa.', 11172914, [30, 85, 10, 25]],
    ['Breve historia del tiempo', 'Stephen Hawking', 'Agujeros negros y el origen del universo, en capítulos para leer a ratos.', 14817169, [30, 70, 5, 35]],
    ['El hombre que confundió a su mujer con un sombrero', 'Oliver Sacks', 'Casos reales del cerebro, uno por capítulo, para contarlos en la sobremesa.', 6986188, [25, 80, 15, 25]],
    ['El arte de pensar', 'Rolf Dobelli', 'Errores de la mente explicados en capítulos de dos páginas.', 8390203, [10, 75, 10, 30]],
    ['Momo', 'Michael Ende', 'Una fábula sobre el tiempo llena de ideas para compartir.', 8574580, [40, 70, 45, 25]],
    ['El mundo y sus demonios', 'Carl Sagan', 'Ciencia contra mitos, para soltar datos en cualquier plática.', 13129044, [30, 75, 5, 35]],
    ['El universo en una cáscara de nuez', 'Stephen Hawking', 'El cosmos en capítulos ilustrados para leer a ratos.', 15460211, [20, 65, 10, 30]],
    ['El hombre que calculaba', 'Malba Tahan', 'Acertijos y curiosidades matemáticas para presumir con tus amistades.', 6828127, [30, 85, 20, 15]]],
  SREP: [
    ['Antes de que se enfríe el café', 'Toshikazu Kawaguchi', 'Historias tiernas en un café donde se puede viajar en el tiempo. Un apapacho antes de dormir.', 10138333, [30, 25, 85, 70]],
    ['La casa en el mar más azul', 'TJ Klune', 'Una historia cálida y tierna, ideal para cerrar el día con una sonrisa.', 9312772, [40, 30, 90, 65]],
    ['El niño, el topo, el zorro y el caballo', 'Charlie Mackesy', 'Dibujos y frases cortas que se leen como un abrazo.', 10523448, [10, 30, 95, 60]],
    ['Matilda', 'Roald Dahl', 'Un clásico para volver a leer cuando el día estuvo pesado.', 12889769, [30, 35, 80, 70]],
    ['Heidi', 'Johanna Spyri', 'Montañas, abuelito y ternura para leer antes de dormir.', 2668686, [25, 20, 85, 75]],
    ['Winnie the Pooh', 'A. A. Milne', 'Historias cortitas y tiernas que se leen como un abrazo.', 8612607, [10, 25, 90, 70]],
    ['El viento en los sauces', 'Kenneth Grahame', 'Un clásico cálido sobre la amistad junto al río.', 13335427, [30, 15, 80, 70]],
    ['La vida secreta de las abejas', 'Sue Monk Kidd', 'Una historia dulce y sanadora para tus noches tranquilas.', 402759, [40, 25, 90, 65]],
    ['Kafka y la muñeca viajera', 'Jordi Sierra i Fabra', 'Un cuento breve y tierno que te deja con una sonrisa.', 9264364, [15, 30, 92, 60]],
    ['El cartero de Neruda', 'Antonio Skármeta', 'Poesía y ternura en una novela corta para cerrar el día.', 4965736, [25, 20, 85, 60]]],
  SREL: [
    ['El principito', 'Antoine de Saint-Exupéry', 'Pequeño, se lee en un rato y se queda contigo toda la vida.', 13499066, [20, 25, 85, 35]],
    ['Siddhartha', 'Hermann Hesse', 'Un viaje tranquilo hacia adentro, para leer cuando el ánimo lo pide.', 6562535, [30, 15, 70, 30]],
    ['Tokio blues', 'Haruki Murakami', 'Melancólico y profundo, de esos libros que te encuentran en el momento justo.', 13589200, [45, 15, 85, 25]],
    ['El viejo y el mar', 'Ernest Hemingway', 'Corto, sencillo y muy hondo. Para leerlo de una sentada después de una sequía.', 14289984, [30, 20, 75, 40]],
    ['El guardián entre el centeno', 'J. D. Salinger', 'Para esos días en que necesitas un libro que te entienda.', 9273490, [35, 15, 85, 20]],
    ['Nada', 'Carmen Laforet', 'Melancólica y profunda, se queda contigo mucho tiempo.', 15444094, [40, 10, 90, 30]],
    ['La campana de cristal', 'Sylvia Plath', 'Una lectura honda para cuando el ánimo la pide.', 15567127, [30, 10, 95, 25]],
    ['El túnel', 'Ernesto Sabato', 'Corta, intensa y para leer de una sentada.', 5517733, [45, 15, 85, 15]],
    ['Seda', 'Alessandro Baricco', 'Casi un poema: se lee en una tarde y no se olvida.', 8345075, [20, 20, 90, 25]],
    ['Crónica de una muerte anunciada', 'Gabriel García Márquez', 'Breve y deslumbrante, perfecta para salir de una sequía.', 15185868, [40, 25, 75, 30]]],
  SRIP: [
    ['El hombre en busca de sentido', 'Viktor Frankl', 'Corto y profundo para leer de a poco por las mañanas y pensarlo todo el día.', 15353380, [30, 20, 40, 80]],
    ['Meditaciones', 'Marco Aurelio', 'Reflexiones breves para leer una cada mañana con el café.', 10469464, [10, 15, 20, 90]],
    ['El poder del ahora', 'Eckhart Tolle', 'Para empezar el día con calma y la cabeza en su lugar.', 12335770, [25, 20, 45, 80]],
    ['Cartas a un joven poeta', 'Rainer Maria Rilke', 'Diez cartas breves para leer una a la vez y pensarlas con calma.', 11246482, [15, 15, 45, 75]],
    ['Walden', 'Henry David Thoreau', 'Reflexiones de una vida sencilla para leer al amanecer.', 11248037, [25, 10, 20, 85]],
    ['Sobre la brevedad de la vida', 'Séneca', 'Un texto corto para aprovechar cada minuto del día.', 3245164, [10, 15, 10, 90]],
    ['Ensayos', 'Michel de Montaigne', 'Un ensayo por mañana para pensar el resto del día.', 2182640, [20, 10, 15, 80]],
    ['Los cuatro acuerdos', 'Miguel Ruiz', 'Cuatro ideas claras para empezar el día con calma.', 924521, [10, 25, 35, 85]],
    ['El profeta', 'Khalil Gibran', 'Textos breves y profundos, uno cada mañana.', 418324, [15, 20, 40, 75]],
    ['Tao Te Ching', 'Lao-Tse', 'Versos cortos para meditar con el primer café.', 12336362, [10, 10, 20, 70]]],
  SRIL: [
    ['Kafka en la orilla', 'Haruki Murakami', 'Una novela extraña donde hay quien platica con los gatos. Para quien lee a su manera.', 4982600, [45, 15, 30, 15]],
    ['Soy un gato', 'Natsume Sōseki', 'Narrada por un gato que observa a los humanos con curiosidad y algo de desdén.', 7298644, [30, 20, 25, 20]],
    ['Drácula', 'Bram Stoker', 'Un clásico misterioso para leer de noche, a solas y a tu ritmo.', 'local:dracula.jpg', [40, 15, 40, 25]],
    ['La metamorfosis', 'Franz Kafka', 'Corta, rara y fascinante, para quien no le teme a lo extraño.', 14073660, [20, 15, 30, 20]],
    ['El maestro y Margarita', 'Mijaíl Bulgákov', 'Un clásico extraño donde un gato enorme se roba la historia.', 15013644, [45, 15, 25, 15]],
    ['El gato negro y otros cuentos', 'Edgar Allan Poe', 'Cuentos misteriosos para leer de noche, uno a la vez.', 11799093, [20, 10, 30, 20]],
    ['Alicia en el país de las maravillas', 'Lewis Carroll', 'Curiosidad pura: sigue al conejo blanco a tu ritmo.', 10527372, [30, 20, 30, 10]],
    ['Frankenstein', 'Mary Shelley', 'Un clásico raro y brillante para quien lee sin seguir modas.', 'local:frankenstein.jpg', [35, 15, 20, 25]],
    ['El extraño caso del Dr. Jekyll y Mr. Hyde', 'Robert Louis Stevenson', 'Corto, misterioso y perfecto para una noche a solas.', 103084, [25, 10, 25, 20]],
    ['Las ciudades invisibles', 'Italo Calvino', 'Ciudades imaginarias para leer en desorden y a tu manera.', 10706013, [15, 10, 15, 10]]],
};
