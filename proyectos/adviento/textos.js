/* TEXTOS DEL CALENDARIO: todo lo que se lee está acá */
const DIAS = [
 {fecha:[2026,11,24], icono:'cereza', juego:'atrapar', titulo:'Lluvia de cosas que te gustan',
  intro:'Moveme con el dedo y juntá 20 cerezas, helados, rosas y esponjas. Ojo con la paloma: te resta uno.',
  premio:{foto:'raton.jpg', titulo:'Me enamoré de un ratón', texto:['Nuestra última jornada deportiva. Había mil personas y yo fui directo a abrazar al ratón, porque adentro estabas vos.','Feliz Nochebuena, enanita. Mañana se abre otra ventana.']}},
 {fecha:[2026,11,25], icono:'galleta', juego:'pepito', titulo:'Pepito y los Pepitos',
  intro:'Tocá la pantalla para que Pepito salte. Tiene que comer 12 galletitas y esquivar las crocs.',
  premio:{foto:'pepitos.jpg', titulo:'¡Feliz Navidad!', texto:['Es como si Pepe tuviera hijos y se llamaran Pepitos.','Él te hizo compañía hoy, pero el abrazo de Navidad te lo quiero dar yo.']}},
 {fecha:[2026,11,26], icono:'corazon', juego:'memotest', titulo:'Memotest nuestro',
  intro:'Encontrá los 6 pares de fotos.',
  premio:{foto:'helado.jpg', titulo:'El helado de la salida', texto:['Creo que fue nuestro último helado en el shopping al salir del cole.','La primera vez que fuimos al shopping todavía éramos mejores amigos, y yo estaba re nervioso. Para vos era una salida. Para mí era una cita.']}},
 {fecha:[2026,11,27], icono:'esponja', juego:'crucigrama', titulo:'El crucigrama de nosotros',
  intro:'Son 11 palabras y todas tienen que ver con nosotros. Tocá una casilla para ver la pista. Si te trabás, pedí una letra.',
  premio:{foto:'plaza.jpg', titulo:'Esto sos vos', texto:['Estábamos yendo a sacarnos una foto y vos ibas haciendo tus boludeces. Mirá cómo te voy mirando.','Así te miro siempre, aunque no te des cuenta.']}},
 {fecha:[2026,11,28], icono:'paloma', juego:'trivia', titulo:'¿Cuánto sabés de nosotros?',
  intro:'Ocho preguntas. Hoy es el Día de los Inocentes, así que no confíes en todas.',
  premio:{foto:'beso.jpg', titulo:'El de la camiseta de Boca', texto:['Era un cumple y yo caí con la camiseta de Boca. Y vos igual me diste un beso.'], vale:'Un partido de Boca en el que te contesto también durante el primer tiempo'}},
 {fecha:[2026,11,29], icono:'helado', juego:'rompecabezas', titulo:'Foto desarmada',
  intro:'Tocá dos piezas para cambiarlas de lugar hasta armar la foto.',
  premio:{foto:'cena.jpg', titulo:'Nuestra cena', texto:['Terminamos la secundaria y esa noche estabas hermosa, con ese vestido azul, tu color favorito.','Empezamos el colegio sin saber lo que venía, y lo terminamos así, juntos.']}},
 {fecha:[2026,11,30], icono:'rosa', juego:'laberinto', titulo:'Vení a buscarme',
  intro:'Juntá las 3 rosas y llegá hasta donde estoy yo. Deslizá el dedo o usá las flechas.',
  premio:{foto:'pedida.jpg', titulo:'La única foto de ese día', texto:['Una plaza chiquita, una caja con golosinas, cartas y una esponja, y vos leyendo mientras yo me moría de nervios.','Dijiste que sí, y que el año ya contaba desde antes.'], vale:'Un helado de cereza en el shopping, como a la salida del cole'}},
 {fecha:[2026,11,31], icono:'croc', juego:'historia', titulo:'Nuestra historia',
  intro:'Caminá y saltá desde 2024 hasta 2027, y juntá los corazones que puedas.',
  premio:{foto:'colacion.jpg', titulo:'Gracias por este año', texto:['Este año terminamos el colegio, nos dieron el diploma, tuvimos la cena y te pedí que seas mi novia. No me lo olvido más.','Primero fuiste mi mejor amiga. Después nos peleamos, y te extrañé. Y un 28 de septiembre me dijiste que gustabas de mí, sin saber que yo gustaba de vos desde 2024.','Hoy a las 12, cuando todos pidan deseos, yo voy a pedir seguir con vos.']}},
 {fecha:[2027,0,1], icono:'estrella', juego:'deseos', titulo:'Feliz 2027',
  intro:'Tocá el cielo para tirar los fuegos. Cada uno trae un deseo para nosotros.',
  premio:{foto:'boca.jpg', titulo:'Carta de presentación', carta:true, texto:[]}}
];

const PISTAS = { // palabra, fila, columna, vertical(1)/horizontal(0)
 lista:[["ESPONJA",4,1,1],["ENANITA",8,0,0],["ENTRETIEMPO",2,4,1],["CASAMIENTO",10,0,0],["JOSEFINA",2,1,0],["PEPITO",4,0,0],["WORT",12,3,0],["PALOMA",7,9,1],["CEREZA",6,3,0],["LLAMADA",0,8,1],["FUNCIONAL",0,0,0]],
 FUNCIONAL:'Vas todos los días al gym y yo siempre te deseo suerte',
 LLAMADA:'Lo que hacemos cuando estamos libres, para hablar sin cortes',
 JOSEFINA:'¿En la casa de quién pasamos un día completo juntos? (pista: pileta)',
 ENTRETIEMPO:'Los 15 minutos en los que te contesto cuando juega Boca',
 ESPONJA:'Te encantan los videos donde hace mucha espuma',
 PEPITO:'Tiene cuatro patas y te ama casi tanto como yo',
 CEREZA:'Tu gusto de helado',
 PALOMA:'Así le decimos a Santi, porque nunca avanzaba',
 ENANITA:'Te digo así desde que éramos mejores amigos',
 CASAMIENTO:'Lo que me queda por pedirte',
 WORT:'La primera vez que fuimos a un bar juntos'
};

const TRIVIA = [ // la primera opción es la correcta (después se mezclan)
 ['¿Desde cuándo gusto de vos?', ['Desde 2024','Desde julio de 2025','Desde que me lo dijiste'], 'Desde 2024. Me lo aguanté bastante.'],
 ['Ese beso que me salió torcido cuando éramos amigos, ¿qué fue?', ['Un plan de 10 minutos','Un tropezón','Culpa del viento'], 'Estuve 10 minutos esperando el momento perfecto. Hice como que me tropezaba y vos ni te diste cuenta.'],
 ['¿Quién me preguntó por mensaje si gustaba de vos, con vos escuchando en la llamada?', ['Santi','Josefina','Pepito'], 'Santi, la paloma. Y yo diciendo que nunca, que eras mi mejor amiga.'],
 ['¿Dónde fue nuestro primer beso?', ['A la salida del cole','En el shopping','En una plaza'], 'A la salida del cole.'],
 ['¿Cómo estaba yo la primera vez que fuimos al shopping?', ['Muy nervioso','Re tranquilo','Con hambre'], 'Nerviosísimo. Era una cita y la única que no lo sabía eras vos.'],
 ['¿Qué había en la caja cuando te pedí ser mi novia?', ['Golosinas, cartas y una esponja','Una camiseta de Boca','Una paloma'], 'Y también el botiquín del amor.'],
 ['¿Cuál es tu tema favorito de Omar Courtz?', ['WO OH OH','Pensamientos','El himno de Boca'], 'WO OH OH. Presto atención, ¿viste?'],
 ['¿Quién quiere más a quién?', ['Vos a mí','Yo a vos','Empate'], null] // la trampa del Día de los Inocentes
];
const INOCENTE = 'Que la inocencia te valga: no importa qué tocaras, la respuesta es que yo te amo más.';

const HISTORIA = [ // x en el nivel, cartel
 [0,'2024. Mejores amigos. Yo ya gustaba de vos, pero no lo sabía nadie.'],
 [330,'Julio de 2025. Nos peleamos feo y dejamos de hablar.'],
 [560,'26 de septiembre. Volvimos a hablar.'],
 [700,'28 de septiembre. Me dijiste que gustabas de mí. Te dije que yo de vos, desde siempre.'],
 [880,'1 de octubre. Desde acá contamos.'],
 [1040,'Terminamos el colegio juntos: jornada, colación y cena.'],
 [1210,'2027. Vamos.']
];

const DESEOS = ['Muchos helados de cereza','Llamadas larguísimas, sin cortes','Más tardes de pileta','Escuchar WO OH OH mil veces más','Más besos, ahora a propósito','Paseos con Pepito','Una maratón de Rebelde Way','Seguir riéndome de tus boludeces','Otro año entero con vos'];

const CARTA = [
 ['', 'Estimada enana: me dirijo a usted para postularme al puesto de novio, a tiempo completo, durante todo 2027.'],
 ['Experiencia', 'Mejor amigo desde 2024. Novio desde el 1 de octubre de 2025. En los dos puestos, enamorado de usted.'],
 ['Habilidades', 'Desear suerte en funcional. Hacer llamadas sin cortes. Esperar 10 minutos el momento perfecto para un beso y disimular con un tropezón.'],
 ['A mejorar', 'Cuando juega Boca, solo atiende en el entretiempo.'],
 ['Referencias', 'Pepito. Y también Santi, alias Paloma, y Chila, que sabían todo.'],
 ['Pretensiones', 'Un abrazo por día y besos sin límite.'],
 ['Objetivo a largo plazo', 'Hay una palabra en el crucigrama del 27 que lo explica.'],
 ['', 'Quedo a la espera de su respuesta. La amo. Su gordito.']
];
