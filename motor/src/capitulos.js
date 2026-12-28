'use strict';
/* Las 36 etapas repartidas en partes. Cada línea: escenario | nombre | clima | sucesos | lo que narra Fernando desde el Libro.
   Sucesos: o ola, O ola grande, j jaula con aldeanos, m minijefe, t tótems del bostezo, D defender la olla de Marite, H horda,
   P piñata, k el ladrón de la llave, i juntar ingredientes, x tramo con trampas. Partes especiales: R corre, B balsa.
   Clima: una hora (d día, a amanecer, t tarde, n noche) y lo que haga falta: c calor, k camanchaca, b niebla, y llovizna, l lluvia,
   T tormenta con truenos, w nieve, v viento (empuja), h hielo (resbala), e gravedad baja. La región manda: ver clima.js. */
const REGION=['Arica y Parinacota','Arica y Parinacota','Tarapacá','Tarapacá','Antofagasta','Antofagasta','Antofagasta','Antofagasta','Antofagasta','Atacama','Atacama','Coquimbo','Valparaíso','Metropolitana','Metropolitana',"O'Higgins",'Maule','Ñuble','Biobío','Biobío','Biobío','La Araucanía','La Araucanía','Los Ríos','Los Ríos','Los Ríos','Los Lagos','Los Lagos','Los Lagos','Los Lagos','Aysén','Aysén','Magallanes','Antártica','Antártica','Antártica'];
const PARTES=[
/* 1 La Fiesta del Rey */[
 'fiesta|El salón de la torta|d|ooPojo|Los raptores entraron sin invitación. Y sin regalo.',
 'fiesta|La cocina del rey|t|oojiom|Marite pidió ayuda. También pidió que no le pisen el piso mojado.',
 'torre|Pasillo de los retratos|c|oxojtoP|Los retratos bostezaron. Uno se cayó de aburrido.',
 'fiesta|El patio de los globos|a|oDojoo|Quedaba un globo. Ya no queda.',
 'guerra|La puerta principal|tc|ooHojm|Y nuestros héroes salieron. Eso era lo difícil, según el rey.'],
/* 2 La Torre del Castillo */[
 'torre|Los primeros mil escalones|c|ooxojo|El arquitecto cobraba por escalón.',
 'torre|El dormitorio de los guardias|n|otojoP|Los guardias dormían. Bueno, eso hacían siempre.',
 'techo|El techo de la torre|v|ooOjxm|Mucho viento. Un raptor llegó a otra comuna.',
 'torre|La sala de los relojes|k|okojDo|Todos los relojes marcaban la hora de almuerzo.',
 'cueva|La bodega secreta|n|oiojHo|Aquí guardaban las sopaipillas. Guardaban.',
 'techo|La campana mayor|t|ootjOm|Tocaron la campana. Nadie abrió.'],
/* 3 Guerra de Garrotes */[
 'guerra|El campo de batalla|c|ooxojO|La guerra empezó por quién lavaba la loza.',
 'fiesta|El campamento raptor|t|oiojoP|Olía a asado. Era un asado.',
 'guerra|Las catapultas|c|oxoxjom|Llovían piedras. Agua no: esto es el desierto.',
 'tamarugal|El oasis del desierto|a|okojtoo|Alguien perdió una llave. Alguien siempre pierde una llave.',
 'guerra|Las trincheras|n|oDoHjo|De noche todos los garrotes son pardos.',
 'guerra|El carro del Cañonero|tc|oojo|Ya viene el cañón. Se escucha porque le rechina una rueda.'],
/* 4 El Capitán Bostezo */[
 'guerra|Camino al cuartel|a|ootjoo|Mientras más cerca, más sueño daba.',
 'huesos|La cantina del cuartel|tc|oPojim|El menú decía: sopa. La sopa decía: ayuda.',
 'torre|El cuartel dormido|n|otojtO|Roncaban a dos voces y con segunda guitarra.',
 'guerra|El patio de formación|k|ooDojm|Formar filas era el plan. Nadie llegó despierto.',
 'guerra|La siesta del Capitán|t|ooj|Shhh. Mejor despertarlo de un golpe.'],
/* 5 Entrada del Bosque */[
 'tamarugal|Los tamarugos gigantes|c|oojxoP|Un árbol cayó. Esta vez todos escucharon.',
 'desierto|El sendero de los cactus|ac|okojoo|No abrazar los cactus. Abrazar cuatreros tampoco.',
 'tamarugal|La camanchaca risueña|ak|ootjom|Algo se reía entre los árboles. Era el árbol.',
 'quebrada|El puente colgante|v|oxojxo|El puente aguanta a tres. Eran cuatro. Más la mochila.',
 'tamarugal|El aserradero escondido|tc|oiojHo|Decía «no hay nadie». Con faltas de ortografía.',
 'desierto|La fogata cuatrera|n|oDojOm|Los cuatreros cantaban. Eso también era delito.'],
/* 6 Bosque de los Cuatreros */[
 'tamarugal|Emboscada con aviso|c|ooxjoO|Pusieron un letrero: «Emboscada a 100 metros».',
 'desierto|El mercado de lo ajeno|tc|okojPo|Vendían tu propio casco. Con descuento.',
 'tamarugal|El nido de los compis|a|oHojom|Chiquititos, pero son hartos. Y muerden.',
 'salar|El barro del salar|c|oxotjo|Entraron cuatro pares de botas. Salió uno.',
 'tamarugal|La ruca abandonada|n|oDokjo|La casa estaba vacía. Entonces ¿quién tomaba mate?',
 'tamarugal|El corral de Veloz|t|ooj|El jefe de los cuatreros tiene un poncho nuevo. Era tuyo.'],
/* 7 El Molino Abandonado */[
 'molino|El camino del trigo|c|oojxo|El molino no gira hace años. Dice que está cansado.',
 'tamarugal|¡Troncos sueltos!|tc|R|Los troncos venían rodando. Los héroes, corriendo.',
 'molino|El molino por dentro|n|ooktjom|Adentro crujía todo. Hasta los raptores.',
 'desierto|La cosecha robada|a|oiojDo|Devolvieron la harina. Con más harina encima.',
 'tamarugal|¡Más troncos!|tc|R|El que cortó los troncos no pidió disculpas.',
 'molino|La fiesta del molinero|t|oPojHo|El molinero invitó pan amasado. Todos se quedaron.'],
/* 8 Rápidos del Loa */[
 'quebrada|La orilla del río|a|oojko|La balsa era de segunda mano. El agujero también.',
 'quebrada|Rápidos chicos|c|B|«Rápidos chicos», dijo el guía. Desde la orilla.',
 'tamarugal|La isla del medio|t|otojim|Una isla con vista al agua. Por todos lados.',
 'quebrada|Rápidos no tan chicos|l|B|Llegó la lluvia del altiplano. El guía ya no contestaba.',
 'quebrada|El campamento balsero|n|oDojHo|Secaron la ropa en cinco minutos. Ventajas del norte.'],
/* 9 El Monstruo del Río */[
 'quebrada|Los pescadores valientes|c|oojPo|Juraban que el monstruo era ASÍ de grande. Se quedaron cortos.',
 'quebrada|El juncal inquieto|k|oxotjo|Los juncos se movían. No había viento.',
 'quebrada|La caleta tomada|t|okojOm|Los raptores pescaban sin permiso ni paciencia.',
 'quebrada|Aguas negras|n|B|El agua se puso oscura. Alguien apagó la luna.',
 'quebrada|Algo muy grande|k|J|Subió una burbuja. Después subió el resto.'],
/* 10 Pampa de Coirón */[
 'altiplano|El viento de siempre|v|oojxo|El viento se llevó un sombrero, dos carpas y un tío.',
 'altiplano|El rodeo de milodones|c|oHojom|Nadie sabía quién arreaba a quién.',
 'salar|La laguna de los flamencos|t|okotjo|Los flamencos duermen en una pata. Los milodones, en cuatro y encima de uno.',
 'altiplano|La estancia del coirón|a|oDojPo|Hay mate caliente. Y milodones con la misma idea.',
 'nieve|La nevazón repentina|h|oxojiO|Amaneció con sol. A las nueve ya no.',
 'altiplano|El baile del Megaterio|n|ooj|El chamán baila bien. Lástima que caiga encima.'],
/* 11 Cueva de las Pinturas */[
 'altiplano|La subida al cerro|v|ooxjo|El cerro se ve cerquita. Mentira.',
 'cueva|La boca de la cueva|d|oojtom|Tenía forma de boca. Mal augurio.',
 'cueva|Las pinturas que miran|n|okojHo|Había manos pintadas. Una saludó.',
 'cueva|El río subterráneo|b|oxojiO|Oscuro, húmedo y con goteras. Se arrienda.',
 'huesos|La sala de los fósiles|n|ootojm|Algunos huesos estaban más vivos que otros.',
 'cueva|El nido del Pterodáctilo|t|ooj|El nido era enorme. La mamá, más.'],
/* 12 Campo Florido */[
 'flores|El primer estornudo|ak|oojPo|Floreció el desierto. Salud.',
 'flores|Las colmenas furiosas|d|oxojto|Las abejas trabajan. Los apicultores también, pero gritando.',
 'boda|El viñedo del tío|t|oiojom|Pisaron las uvas. Las uvas pidieron respeto.',
 'flores|El laberinto de girasoles|d|okojHo|Todos los girasoles miraban la pelea.',
 'pampa|La trilla a yegua suelta|v|oDojxo|No había yegua. Había un milodón con peluca.',
 'flores|La casa de la suegra|n|oOtjm|El desafío más temido de toda la región.'],
/* 13 La Boda Interrumpida */[
 'flores|El camino de pétalos|d|ooxjo|Todo era romántico hasta el primer garrotazo.',
 'boda|La iglesia repleta|ab|oPojoo|El cura preguntó si alguien se oponía. Se paró la mitad.',
 'boda|La mesa del pellejo|t|oiojm|La mesa de los primos. Nadie sale igual.',
 'fiesta|La pista de baile|n|oHtjo|El DJ solo tenía una canción. Era larga.',
 'boda|El baño químico|b|oxoDjo|Hay cosas que un libro no debe narrar.',
 'boda|¡Que hable el novio!|t|ooj|El novio trae guitarra. Todavía están a tiempo de huir.'],
/* 14 Persecución en Carreta */[
 'flores|Se robaron la torta|d|oojko|¡La torta no! Todo menos la torta.',
 'flores|¡Barriles a la vista!|d|R|Eran barriles de chicha. Qué desperdicio.',
 'pampa|El peaje trucho|t|oxojom|«Son tres garrotazos», dijo el del peaje.',
 'flores|El cruce de carretas|ab|oDojHo|Nadie respetó el ceda el paso. Ni el paso.',
 'pampa|El taco de carretas|t|otojO|Llevaban ahí desde el martes.',
 'flores|El Carnotauro al volante|n|R|Maneja como si no viera los espejos. No tiene.'],
/* 15 Cueva del Tuerto */[
 'pampa|La entrada con timbre|t|oojxo|Tocaron el timbre. Contestó un bostezo.',
 'cueva|El túnel que baja|n|otojoP|Bajaba. Bajaba. Y después bajaba.',
 'lava|Las piedras enojonas|d|oxojHo|Las piedras estaban de mal genio. Las despertaron.',
 'cueva|La mina sin luz|b|okojim|El último apagó la luz. El último fue un raptor.',
 'lava|El horno del Golem|t|ooj|Hacía calor. Alguien pidió un helado y lo miraron feo.'],
/* 16 La Puerta de Huesos */[
 'pampa|El cementerio de carretas|b|oojxo|Aquí descansan las carretas que no pasaron la revisión.',
 'huesos|Los guardias flacuchentos|y|oHojto|Puros huesos. Igual pegan.',
 'huesos|El foso con olor|ty|oxokjo|El foso tenía cocodrilos. Se fueron por el olor.',
 'cueva|El pasadizo del chisme|n|oiojom|Las paredes escuchan. Y después cuentan.',
 'huesos|La muralla|l|oDojOo|Una muralla enorme, con una puerta chica y sin llave.',
 'huesos|La Puerta de Huesos|n|otojm|Decía «empuje». Había que tirar.'],
/* 17 Fortaleza del Tuerto */[
 'huesos|El patio de armas|ty|ooxjoo|Los esgrimistas saludan antes de pinchar. Son educados.',
 'torre|La escuela de esgrima|d|oPojom|Lección uno: el lado con punta va hacia el otro.',
 'huesos|Las mazmorras|nl|okojtj|Encerrados por reírse fuerte. Un delito grave.',
 'fiesta|El comedor del Tuerto|t|oiojHo|Siempre se le cae la sopa del mismo lado.',
 'huesos|La torre del ojo|vl|oxoDjO|Dicen que lo ve todo. La mitad de todo.',
 'huesos|El trono del Tuerto|n|ooj|Atáquenlo por la derecha. Yo no dije nada.'],
/* 18 Mundo de Lava */[
 'pampa|Las faldas del volcán|ty|oojxo|El volcán estaba dormido. Hablaron muy fuerte.',
 'lava|El río de lava|d|oxojHo|El piso es lava. Esta vez en serio.',
 'lava|Las termas calientitas|b|oDojPo|Agua a 38 grados. Los raptores, a 100.',
 'cueva|El tubo de lava|n|okotjm|Un túnel hecho por el volcán. Sin permiso municipal.',
 'lava|La lluvia de ceniza|n|oxojiO|Lavaron la ropa ayer. Cómo no.',
 'lava|La boca del volcán|t|ooj|Primero el volcán. Después el dueño del títere.'],
/* 19 La Fábrica de Ámbar */[
 'fabrica|La portería|d|oojko|Hay que marcar tarjeta. También para pelear.',
 'fabrica|La cinta transportadora|d|oxoxjom|La cinta va para allá. Los héroes, para acá.',
 'fabrica|El casino de los obreros|t|oiojHo|Lentejas. Otra vez lentejas.',
 'lava|Las calderas|n|otojDo|Si silba, corran. Si no silba, también.',
 'fabrica|Recursos Dinosaurios|b|oPtjO|Le pidieron un formulario para respirar.',
 'fabrica|La máquina de embotellar cuentos|n|ooj|Aquí guardan los cuentos en ámbar. Con fecha de vencimiento.'],
/* 20 El Muelle de los Palafitos */[
 'muelle|Las casas con patas|b|oojxo|Las casas tienen patas para salir arrancando.',
 'muelle|La feria del mariscal|y|oiojPo|El mariscal demora. La pelea, no.',
 'barco|La lancha de madrugada|ay|oHojom|Se movía tanto que mareó a los peces.',
 'bosque|El bosque de la costa|l|okotjo|Alguien bailaba en la orilla. Buena señal, dicen.',
 'muelle|El puente de tablas flojas|vl|oxoDjo|Faltaba una tabla. Después faltaron cuatro.',
 'muelle|El embarcadero|tT|oOtjm|El barco zarpa a las seis. Eran las seis y cinco.'],
/* 21 El Barco Pirata */[
 'muelle|El puerto de los cerros|y|oojxo|Todo queda en subida. También el puerto.',
 'barco|Polizones|nl|okojto|Se escondieron en un barril. Había otro ahí.',
 'barco|La cubierta|v|oxojHo|¡Al abordaje! ¿De cuál? ¡De este mismo!',
 'cueva|La bodega de los tesoros|b|oPojim|Tesoro: tres monedas, un botón y una galleta.',
 'barco|La tormenta|lT|oxoDjO|El capitán gritó algo. El viento contestó.',
 'barco|El mástil mayor|t|ootjm|Desde arriba se ve todo. Sobre todo la caída.'],
/* 22 Bosque de Araucarias */[
 'bosque|Mil kilómetros de árboles|y|oojxo|Al fondo hay una palmera. Es un cartel de una palmera.',
 'lenga|La piscina del bosque|l|oPokjo|Vieron una piscina. Era una poza. Igual se tiraron.',
 'bosquen|El cielo entre las araucarias|n|oHojom|Un raptor pidió un deseo. Pidió huir.',
 'bosque|El sendero del copihue|ab|oiojto|No pisar las flores. Pisar raptores sí se puede.',
 'huesos|El cementerio de ballenas|tl|oxojDo|¿Ballenas en el bosque? Se pasaron de estación.',
 'bosque|El temporal|vT|oOxjm|Agua en los ojos, en las botas y en la sopaipilla.'],
/* 23 La Nave Meteorito */[
 'bosquen|El cráter humeante|ny|oojxo|Cayó del cielo. Nadie lo pidió.',
 'nave|La compuerta|e|okojto|Adentro uno pesa menos. ¡Por fin una buena noticia!',
 'nave|El criadero de cabezones|e|oHojom|Muchos ojos. Ninguno pestañeaba.',
 'nave|El comedor espacial|e|oiojPo|Todo flotaba. También los porotos.',
 'nave|La sala de mandos|e|oxotjO|Un botón rojo. Obviamente lo apretaron.',
 'nave|La mamá de los cabezones|e|ooj|Vino por los niños. Está enojada.'],
/* 24 Persecución Nocturna */[
 'bosquen|El escape|nl|oojxo|Corran primero. Pregunten después.',
 'bosquen|¡Lluvia de meteoritos!|n|R|Pidieron un deseo por cada uno. No alcanzó el tiempo.',
 'bosquen|El observatorio|nb|okojom|El astrónomo buscaba vida allá arriba. Estaba abajo, pegándose.',
 'bosque|El valle de las murtas|ay|oiojto|Una murta por héroe. Dos por aldeano.',
 'bosquen|¡Más meteoritos!|nl|R|El cielo se estaba quedando sin estrellas.',
 'bosquen|El campamento del bosque|n|oDojHo|La fogata, la lluvia y catorce raptores.'],
/* 25 El Castillo de Arena */[
 'muelle|La playa con lluvia|l|oojPo|Trajeron quitasol. Sirvió de paraguas.',
 'arena|El portón que se desarma|v|oxojko|No soplen.',
 'arena|El salón dorado|t|oHojom|Todo brillaba. Hasta el que barría.',
 'arena|El jardín de cactus|d|oxotjo|El jardín más lindo que nadie ha abrazado.',
 'arena|La cocina del castillo|n|oDojio|Arroz con arena. La especialidad de la casa.',
 'arena|La escalera caracol|t|oOjtm|Un caracol la diseñó. Tardó bastante.'],
/* 26 El Techo del Castillo */[
 'arena|La salida de emergencia|t|oojxo|Emergencia: sí. Salida: veremos.',
 'techo|Las terrazas|v|okojHo|Ideal para tender ropa y tirar raptores.',
 'techo|Los volantines de guerra|vl|oxojom|Se cortó un hilo. También dos bigotes.',
 'techo|La orquesta del techo|nl|oPotjo|Un violinista en el tejado. Tocaba cueca.',
 'techo|El globo aerostático|ay|oDojxO|Sube con aire caliente. Y con mucha fe.',
 'techo|La última cornisa|tl|oOjm|Desde aquí se ve la casa. Y falta caleta.'],
/* 27 Humedal del Maullín */[
 'humedal|Las patas en el barro|ab|oojxo|El barro es bueno para la piel. Para las botas no.',
 'humedal|La nube de zancudos|ty|oHojko|Se los comieron vivos. Con pebre.',
 'muelle|Los fósiles de la playa|y|oPojto|Aquí nadaban los abuelos de los abuelos.',
 'humedal|El criadero de ranas|l|oiojom|Cada rana croaba en su propio idioma.',
 'templo|La entrada hundida|b|oxoDjo|La puerta estaba abajo del agua. Como mi casa.',
 'humedal|El canto de los sapos|nl|oOtjm|Concierto gratis. Nadie pidió otra.'],
/* 28 El Amonite Gigante */[
 'humedal|Un caracol sospechoso|l|oojto|Había un caracol del porte de una micro.',
 'muelle|Los pescadores de fósiles|ay|oiojPo|Pescaban cosas de hace mil siglos. Fresquitas.',
 'humedal|La laguna quieta|b|oxojom|Demasiado quieta. Sospechosamente quieta.',
 'cueva|La concha vacía|n|okojHo|Se arrienda concha. Pequeño derrumbe incluido.',
 'humedal|La laguna inquieta|tT|oj|Mejor no tocar ese caracol. ...Lo tocaron.'],
/* 29 El Templo Inundado */[
 'humedal|La escalera al agua|l|oojxo|El templo tenía piscina. Solo piscina.',
 'templo|El salón de los moáis|b|otojPo|Un moái guiñó un ojo. Nadie le creyó al que lo vio.',
 'templo|Los espejos de agua|d|okojom|Pelearon contra su reflejo. Empataron.',
 'cueva|El sifón|n|oxojiO|Contengan la respiración. Ya pueden soltarla. ¡Ya!',
 'templo|La biblioteca mojada|tl|oDojHo|Los cuentos se secan al sol, con pinzas.',
 'templo|El altar de las culebras|n|oOtjm|Les gusta la flauta. No les gustan ustedes.'],
/* 30 Guarida de la Titanoboa */[
 'templo|El pasillo ondulado|b|oojxo|El pasillo se movía. No era un pasillo.',
 'templo|El jardín petrificado|d|okojto|Qué estatuas más realistas. Demasiado.',
 'cueva|El nido de huevos|n|oHojim|Había cien huevos. Hicieron tortilla con cero.',
 'templo|La piel abandonada|t|oxoDjo|Mudó de piel. Le queda grande el barrio.',
 'lenga|La puerta de la cordillera|al|oPojO|A esta altura cansa hasta leer.',
 'templo|La reina Titanoboa|n|ooj|No la miren a los ojos. Ni a los colmillos.'],
/* 31 Luna Llena */[
 'lenga|El camino austral|l|oojxo|Camino en mantención desde el Jurásico.',
 'luna|La luna gigante|nw|oHojto|La luna estaba tan cerca que daba vergüenza ajena.',
 'luna|El bosque de los aullidos|bw|okojom|Aullaba un quiltro. Los demás hacían los coros.',
 'cueva|Las capillas de mármol|d|oxojPo|Mármol fino. No apoyar los codos.',
 'luna|La toma de las estufas|nw|oDojiO|Las estufas se rebelaron. Pedían leña seca.',
 'luna|La montaña dormida|nw|oOtjm|Roncaba despacito, para no hacer avalancha.'],
/* 32 Campos de Hielo */[
 'nieve|El primer resbalón|hw|oojxo|El hielo resbala. Lo comprobaron los cuatro. Tres veces.',
 'nieve|La guerra de nieve|hw|oHojPo|Regla única: no vale con piedra adentro.',
 'rio|El río congelado|hw|oxojko|El río se detuvo a mirar la pelea.',
 'nieve|El iglú del mamutcito|hw|oiojom|Pase, pero cierre la puerta. No hay puerta.',
 'cueva|La grieta azul|n|otoDjo|Un azul tan bonito que daba frío.',
 'nieve|La ventisca|vw|oOxjm|No se veía nada. Fernando igual lo cuenta con detalle.'],
/* 33 El Castillo de Hielo */[
 'nieve|El foso congelado|hw|oojxo|El foso ahora es pista de patinaje. Entrada: un diente.',
 'hielo|El salón de los candelabros|h|otojPo|Todo de hielo. También la sopa.',
 'hielo|La fábrica de helados|h|oiojHo|Los pusieron a probar. Se quejaron cero.',
 'cueva|La mazmorra helada|n|okojjm|A los prisioneros se les congeló la risa. Hay que soplarla.',
 'hielo|El puente de cristal|v|oxoDjO|No miren abajo. Ya miraron.',
 'hielo|El trono del Mamut|h|ooj|El rey los recibió con frialdad.'],
/* 34 Asalto al Castillo Fome */[
 'fomenoche|El pueblo sin color|bw|ootjo|Aquí hasta el semáforo era gris.',
 'fomenoche|El desfile de los bostezos|nw|oHojxo|Marchaban a un paso. Uno cada diez minutos.',
 'huesos|Las afueras fomes|w|okojtm|Un letrero decía «letrero».',
 'fomenoche|El jardín de plástico|tw|oDojPO|Regaban flores falsas. Con agua falsa.',
 'fome|La galería del Pintor|d|oxojio|Cuadro uno: gris. Cuadro dos: gris con marco.',
 'fomenoche|El Pintor Fome|nw|ooj|Pinta tan mal que los cuadros se escapan.'],
/* 35 El Castillo Fome por Dentro */[
 'fome|La sala de espera|d|ootjo|Tomen número. Van en el 4. Tienen el 9.800.',
 'fome|Las oficinas del Brujo|b|okojHo|Trámite para reírse: tres meses hábiles.',
 'fome|La biblioteca de cuentos cortos|n|oxojim|Todos decían «Había una vez… y fin».',
 'cueva|Las celdas de los cuentacuentos|n|oDjtjO|Encerró a todos los que contaban mejor que él.',
 'fome|El museo de los brazos largos|t|oPojxo|El museo más triste del Brujo. No dejen huellas.',
 'fome|La puerta doble|n|oo|Dos jefes por el precio de uno.'],
/* 36 La Batalla Final */[
 'fomenoche|El último recreo|tw|oojPo|Respiren. Coman algo. Yo los espero. No me queda otra.',
 'fome|Todos contra todos|n|oOHjo|Vinieron todos los enemigos. Hasta el de la portería.',
 'fome|Los recuerdos grises|b|otjtmo|El Brujo borró los colores. Pero dejó uno olvidado.',
 'fomenoche|La marcha de los libres|aw|oDojjO|Los aldeanos volvieron. Esta vez, a ayudar.',
 'fome|El cuento más fome|n|o|Había una vez un dino que no podía abrazar a nadie.'],
];
/* minijefes: nombre y especie, por mundo */
const MINIS=[null,
 [['Don Cobranza','raptor'],['Chuma el Porfiado','bruto'],['Raptorcio','arquero'],['La Jefa Tere','raptor']],
 [['El Manos Largas','ladron'],['Tronco Pérez','bruto'],['Compi Grande','compi'],['Flecha Chueca','arquero']],
 [['Milodón Machuca','milodon'],['Pterito Papá','fosil'],['Lana Brava','milodon']],
 [['El Tío del Trencito','invitado'],['Reina de la Colmena','apicultor'],['Hueso Santo','fosil'],['El Padrino','bruto']],
 [['Roca Rabiosa','lavita'],['Don Sindicato','obrero'],['Bigote Fino','esgrima'],['Turno de Noche','bruto']],
 [['Pata de Palo Santo','pirata'],['Sombra Silenciosa','ninja'],['Duna Brava','nortino'],['Guardia Dorado Jefe','guardia']],
 [['Lengua Doble','culebra'],['Barro Bravo','bruto'],['Escama Vieja','culebra']],
 [['Tiraje Forzado','estufa'],['Don Friolera','esquimal'],['Avalancha Soto','bruto']],
 [['Bostezo Mayor','cultista'],['Timbre y Firma','esgrima'],['Gris Marengo','cultista'],['Formulario Eterno','bruto']]];
/* aldeanos: nombres, qué dicen al salir y cómo son */
const ALD_N=['Doña Pepa','Don Lucho','Pancha','La Tita','Chela','Tito','La Yoli','Don Nano','Juanita','El Rucio','Carmencha','Beto','Doña Rosa','Lalo','La Coni','Pepe Grillo','Ñico','Mechita','Don Segundo','Tencha','El Flaco','Maruja','Cachito','La Nena','Don Eleuterio','Sonia','Quique','La Lela'];
const ALD_G=['¡Gracias, cabros!','¡Llevaba tres cuentos ahí adentro!','¡Aire! ¡Y sopaipillas!','¡Volvió mi color favorito!','¡Me debía la jaula dos meses de arriendo!','¡Un abrazo! Yo sí alcanzo','¡Le voy a contar a mi mamá!','¡Al fin me río de nuevo!','¡Tomen, lo tejí en la jaula!','¡Que viva la risa!','¿Ya es lunes? ¿No? ¡Mejor!','¡Los invito a tomar once!'];
const ALD_J=['¡Auxilio!','¡Por aquí, por aquí!','¡Sáquenme, que hierve la tetera!','Me encerraron por reírme…','¡Está fome acá adentro!','¡Rápido, que me aburro!'];
const VIVA=['¡Eso!','¡Dale, dale!','¡Pégale por mí!','¡Qué patada!','¡Ídolo!','¡Olé!','¡Otra, otra!'],SUSTO=['¡Ay, no!','¡Cuidado!','¡Uy, eso dolió!','¡Arriba, arriba!','¡No mires, Tito!'],MIEDO=['¡Detrás de ti!','¡Vienen más!','Yo miro desde acá nomás','¡Son hartos!'];
/* gemas del sabio, una por mundo terminado */
const GEMA_AT=[4,9,11,17,20,26,30,33,35];
const GEMAS=[['Gema de la Risa','#ffd24a','Tu voltereta golpea y levanta enemigos'],['Gema del Río','#5ad0ff','Doble voltereta en el aire'],['Gema del Viento','#e8fbff','Al correr y golpear sueltas un remolino'],['Gema de la Valentía','#ff7a5a','Un escudo a tiempo suelta una onda gigante'],['Gema del Volcán','#ff9a3a','Cada 12 golpes seguidos, una explosión'],['Gema de la Duna','#ffd98a','Mantén Salto en el aire para planear'],['Gema del Cariño','#ff9ac8','El humor se llena más rápido y los aldeanos te curan'],['Gema del Hielo','#bfeeff','Caer con golpe Fuerte congela'],['Gema de los Cuentos','#d8a0ff','El humor se llena mucho más rápido']];
const gemas=()=>{const p=top0('pr');return GEMA_AT.filter(n=>p>=n).length};
