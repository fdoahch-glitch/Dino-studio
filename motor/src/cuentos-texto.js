'use strict';
/* Los tres cuentos de Fernando. Se leen en un minuto y se juegan enteros.
   Cada parte: th escenario, su suelo prestado, n nombre, cl clima, ev sucesos (letras de capitulos.js), nar lo que dice la página,
   mix enemigos, pl plataforma, ob y tr lo que rueda, mu música, an un animal para montar.
   g son los giros: 'suceso.segundos|lo que cuenta>efecto:dato|lo que corrige>efecto:dato'. Los efectos están en cuentos.js (GIRO_F). */
const CUENTOS={
queso:{n:'La isla de queso',i:29,w:5,boss:'pudu',arma:'quesera',sig:['No comerse el letrero','Playa: 0 km. Pan: 200 km','Recién rallado. No sentarse','Se busca dueño de la isla'],col:['#ffcf4a','#c0701f'],
 lee:['Había una vez una isla hecha entera de queso. Nadie sabe quién la dejó fuera del refrigerador.','Los dinos llegaron con hambre y con pan. Pero la isla ya tenía dueño. Y estaba de pésimo humor.'],
 fin:['El pudú se hizo chiquitito de pura vergüenza.','Los dinos lo invitaron a tomar once. Llevó el queso.','Y la isla se acabó. No se hundió: se la comieron.'],
 minis:[['Don Crujiente','galleton'],['La Tía Parmesana','quesero'],['Rallador Rodríguez','quesero'],['Aceituno el Amargo','aceituno']],
 p:[
 {th:'queso',n:'La playa de queso rallado',cl:'d',ev:'ooPojotom',mix:['quesero','quesito'],nar:'Llegaron en una galleta con vela. Se comieron la vela.',g:[
  '0.3|Los dinos bajaron a la playa. Olía a pan con queso.>regalo:sopaipilla',
  '1.2|Y entonces empezó a llover…>cl:dl|…queso rallado. Llovía queso rallado.>cl:dw',
  '3.3|Los dueños de casa eran unos raptores flacos…|…no, gordos. Bien gordos.>tw:gigante:18',
  '5.3|Encontraron un cofre con un tesoro.>oro|Y al lado, un completo. Eso sí que es tesoro.>regalo:completo',
  '7.2|Perdón, aquí me dio hambre a mí.>tw:comida:14']},
 {th:'queso',n:'El bosque de apio',cl:'a',ev:'oyoxoOjwo',mix:['aceituno','quesero'],tr:'quesor',an:1,nar:'En esa isla los árboles eran de apio. Los niños no se acercaban.',g:[
  '0.4|Un gigante cuidaba el bosque.>mini:galleton:Don Crujiente|En realidad era bien chiquito.>muda:quesito:Don Migaja',
  '2.3|Se levantó un viento tremendo.>est:viento:14|Ya, cerré la ventana.>finest',
  '4.2|Los malos eran tres.|Tres… por dos. Yo no soy bueno para las matemáticas.>copia',
  '6.4|Y todos se pusieron a bailar. Así, sin motivo.>tw:baile:14',
  '8.2|De pronto bajó un dedo del cielo.>dedo|Era el mío. Había una miga en la página.']},
 {th:'queso',n:'El lago de fondue',cl:'t',ev:'Z',pl:'barquito',mix:['quesero','quesito','aceituno'],nar:'El lago estaba hirviendo. Cruzaron arriba de una galleta de soda.',g:[
  '0.6|Navegaban muy tranquilos…|…y hasta ahí nomás llegó la tranquilidad.>lluvia:quesor:5',
  '0.24|Una ola los hizo saltar a todos.>tos',
  '0.36|Cayó pan del cielo. Era lo único que faltaba.>regalo:sopaipilla,empanada']},
 {th:'cuevaqueso',n:'La mina de los hoyos',cl:'n',ev:'otojxokmo',mix:['quesito','galleton','pteri'],tr:'quesor',nar:'Alguien tenía que hacerle los hoyos al queso. Era un trabajo de locos.',g:[
  '0.4|Adentro no se veía nada de nada.>est:oscuro:15|Esperen, que prendo la lámpara.>finest',
  '2.3|Los mineros eran muy grandes…>tw:gigante:10|…para una mina tan chica. Mejor chiquitos.>tw:enano:16',
  '4.3|¡Cuidado, se soltó una rueda de queso!>lluvia:quesor:4|Dije una. Eran cuatro.',
  '6.3|El piso estaba lleno de hoyos.>est:grietas:15',
  '8.2|Nuestro héroe se comió un pedazo de pared…>crece|…y mira cómo creció.']},
 {th:'cuevaqueso',su:'fabrica',n:'La cocina de la mina',cl:'',ev:'oDowoiOjo',mix:['quesero','galleton','aceituno'],nar:'Marite ya estaba ahí con su olla. Nadie le preguntó cómo.',g:[
  '0.3|El aire estaba espeso, casi se podía masticar.|Eran los calcetines del minero.>desmaya',
  '2.3|Llegó el jefe de cocina.>mini:quesero:Chef Rallado|Traía un ayudante.>mas:galleton:1',
  '4.2|Alguien echó demasiada levadura.>tw:pelota:16',
  '6.3|Y ahí se me olvidó cómo seguía…>duerme:3.4|¡Ah, sí! ¡Venían hartos más!>mas:quesito:5',
  '8.2|Aquí usé la goma, porque eran muchos.>borra']},
 {th:'queso',n:'La gran rueda de queso',cl:'d',ev:'R',ob:'quesor',mix:['quesito','quesero'],nar:'La rueda venía cerro abajo. Los dinos también. Nadie quería ganar.',g:[
  '0.8|Corrían y corrían, cada vez más rápido.',
  '0.24|Y entonces apareció un ñandú…|…que iba para el otro lado. No sirvió de nada.',
  '0.42|Ya casi llegaban a la próxima página.>regalo:fruta,empanada']},
 {th:'queso',n:'La página equivocada',cl:'d',ev:'oowojOoto',mix:['quesero','ladron','aceituno'],nar:'Alguien dejó otro cuento metido adentro de este. Fue Fernando.',g:[
  '0.3|Los dinos caminaron hasta el desierto.>lugar:desierto|¿Desierto? ¿En una isla de queso?',
  '1.3|Perdón, di vuelta dos hojas juntas.>lugar:boda|No, esa es la del novio.',
  '3.3|A ver, a ver… ¡aquí!>lugar:nave|Tampoco. Hace años que busco esa página.>todos:alien',
  '5.3|Listo, la encontré. Volvamos al queso.>lugar:queso|Pero los marcianos se quedaron.',
  '7.3|Y para no perderme de nuevo, doblé la punta de la hoja.>tos']},
 {th:'barco',su:'queso',n:'El barco del Capitán Cuajo',cl:'v',ev:'ooxojHomo',mix:['pirata','quesito','ninja'],tr:'barril',nar:'El barco era de pan duro. Por eso no se hundía. Tampoco se podía morder.',g:[
  '0.4|En la cubierta esperaba el Capitán Cuajo.>mini:pirata:Capitán Cuajo|Era un pirata temible. O eso decía su mamá.',
  '2.3|Una ola gigante cayó sobre el barco.>est:agua:16',
  '4.3|El grumete gritó: ¡tierra a la vista!|Era queso. Todo era queso.>cl:dw',
  '6.3|Los piratas se disfrazaron para que no los reconocieran.>tw:disfraz:16',
  '8.2|Y entonces llegó una caja de regalos.>regalo:completo,pocion,bomba']},
 {th:'queso',n:'La noche del queso azul',cl:'n',ev:'otojwokOo',mix:['quesero','galleton','pteri'],an:1,nar:'De noche el queso se pone azul. Los dinos también, pero de frío.',g:[
  '0.3|Salió la luna. Era media luna.|Se comieron la otra mitad.',
  '2.3|Hacía un frío terrible.>cl:nwh|Ya, un poquito menos.>cl:n',
  '4.3|Todos hablaban despacito para no despertar a nadie…|…hasta que alguien estornudó.>tos',
  '6.3|El suelo empezó a flotar.>est:flota:15|No me pregunten, así me lo contaron a mí.',
  '8.3|Un mosquito gigante…>mini:zancudo:Mosquito Morales|…no, mejor una galleta.>muda:galleton:Galleta Morales']},
 {th:'lagoqueso',n:'La balsa de palitos de helado',cl:'a',ev:'B',ob:'galletar',mix:['pirata','quesito','aceituno'],nar:'Alguien se comió mil helados para poder construirla. Le dolió la guata, pero flota.',g:[
  '0.8|El río de queso bajaba bien cargado.',
  '0.26|Los piratas pidieron un helado…|…y solo quedaban los palitos.>mas:pirata:2',
  '0.44|A lo lejos se escuchó un «mee».|Nadie le dio importancia. Mal hecho.']},
 {th:'flores',su:'queso',n:'El picnic de los gigantes',cl:'d',ev:'oOwojPotokOo',mix:['quesero','quesito','galleton'],tr:'quesor',nar:'Había un mantel del porte de una cancha. Alguien venía a almorzar.',g:[
  '0.4|Encontraron un animalito perdido.>montura:sapo|Perdido no. Los estaba esperando.',
  '2.3|Las hormigas se llevaron la mitad de los enemigos.>borra|Muchas gracias, hormigas.',
  '4.3|Se dio vuelta la bebida.>est:agua:14|Era de papaya. Una pena.',
  '6.3|Los gigantes eran bien chicos.>tw:enano:18',
  '8.3|Empezaron a repartir comida y nadie peleó más…>tw:comida:14|…bueno, un poquito.',
  '10.3|Y los que se comieron tres platos crecieron.>tw:gigante:16']},
 {th:'cuevaqueso',n:'El queso más viejo del mundo',cl:'b',ev:'owoxojtHo',mix:['galleton','quesero','culebra'],tr:'galletar',nar:'Llevaba mil años guardado. Tenía pelos, barba y opinión política.',g:[
  '0.4|El olor era tan fuerte que todos vieron doble.>copia',
  '2.3|Se cayó un pedazo de techo.>est:escombros:15|Después otro. Ya, corran.',
  '4.3|Los dinos se taparon la nariz…|…y pelearon con una sola mano.>desmaya',
  '6.3|Llegó el dueño del queso.>mini:galleton:El Abuelo Roquefort|Venía con toda su familia.>mas:quesito:4',
  '8.2|Aquí yo metería un héroe gigante.>crece|Me gustó. Que se quede un rato.']},
 {th:'queso',n:'La guerra de las galletas',cl:'t',ev:'OoHoDwoOm',mix:['galleton','quesero','aceituno'],nar:'Las galletas querían una isla de mermelada. Había opiniones encontradas.',g:[
  '0.4|Esta parte la vi en una película antigua.>cine:16',
  '2.4|Y de pronto… ¡todos al revés!>tw:cambio:16',
  '3.3|¡Más rápido, más rápido!>tw:apuro:14|Es que ya viene la mejor parte.',
  '5.3|Un trueno, un rayo, un temporal entero.>cl:tT|Cayó una mesa puesta.>regalo:completo,empanada,pocion',
  '7.3|Mi dedo no se aguantó las ganas.>dedo']},
 {th:'queso',n:'El trono de queso',cl:'tc',ev:'oojOo',mix:['quesero','galleton','aceituno'],mu:'batalla',nar:'En la punta de la isla vivía el dueño de todo. Fernando no se acordaba bien quién era.',g:[
  '0.4|Se acercaban al trono. Se escuchaban unos pasos enormes.>tos',
  '2.3|El dueño de la isla era un terrible…|…no me acuerdo. Denme un segundito.>duerme:3',
  '4.3|¡Ya sé! ¡Ya sé quién era!>regalo:completo,pocion',
  'J.26|Los dinos estaban cansados, así que les mandé esto.>regalo:empanada,pocion']},
 ]},
micro:{n:'La micro que llegó a la Luna',i:30,w:6,boss:'inspector',arma:'perforadora',sig:['Paradero 12 y medio','No hable con el chofer. Está perdido','Luna: siguiente a la derecha','Avance por el pasillo, por favor'],col:['#8a6ae0','#3a2a7a'],
 lee:['Una micro salió temprano del cerro y el chofer se equivocó en una esquina. Y en la otra. Y en la otra.','Tres horas después, por la ventana se veía la Luna. Y nadie había pagado el pasaje hasta allá.'],
 fin:['El Inspector revisó todos los boletos. Estaban bien.','La micro volvió al cerro con cuatro marcianos y un planeta.','El chofer todavía jura que era un atajo.'],
 minis:[['Don Atochamiento','mochilero'],['El Colado Mayor','colado'],['Señor Permiso','pasajero'],['Chicle Pegado','vendedor']],
 p:[
 {th:'barrio',n:'El paradero de la esquina',cl:'t',ev:'ooPojotom',mix:['pasajero','colado'],nar:'La micro pasaba a las ocho. O a las nueve. O pasaba.',g:[
  '0.3|Esperaban la micro muy ordenados.|Bueno, ordenados no.>mas:colado:3',
  '1.3|¡Ahí viene la micro!>micro|Y siguió de largo.',
  '3.3|Había un señor muy alto en la fila…>mini:pasajero:Señor Permiso|…y su mochila era más alta que él.>muda:mochilero:Don Atochamiento',
  '5.3|Empezó a llover, como siempre que uno espera.>cl:tl',
  '7.2|Alguien compró sopaipillas para todos.>regalo:sopaipilla,sopaipilla,empanada']},
 {th:'barrio',n:'Veinte cuadras de taco',cl:'tc',ev:'oxowojkoO',mix:['pasajero','vendedor','colado'],tr:'maleta',an:1,nar:'La micro avanzó dos metros. La gente aplaudió.',g:[
  '0.4|Hacía tanto calor que se derritieron los chicles.>desmaya',
  '2.3|Pasó otra micro. Y otra. Ninguna servía.>micro|Las dos decían «al centro».>micro',
  '4.3|Todos caminaban lento, muy lento…>duerme:3|…menos los vendedores.>tw:apuro:14',
  '6.3|Se subió uno a cantar con guitarra.>musica:cumbia|Y toda la calle se puso a bailar.>tw:baile:14',
  '8.3|Una señora sacó una bolsa. Y otra. Y otra.>copia']},
 {th:'barrio',n:'Arriba de la micro',cl:'n',ev:'Z',pl:'micro',mix:['colado','pasajero','vendedor'],nar:'Adentro no cabía ni un alfiler, así que viajaron en el techo.',g:[
  '0.6|El chofer dijo: ¡afírmense!|Lo dijo después de frenar.>tos',
  '0.22|Se soltaron unas maletas.>lluvia:maleta:5',
  '0.38|En la esquina el chofer dobló para el cielo.|Yo tampoco entendí. Sigamos.']},
 {th:'flores',su:'barrio',n:'El atajo del chofer',cl:'d',ev:'oyoxojOwo',mix:['mochilero','pasajero','apicultor'],tr:'maleta',nar:'El chofer dijo que conocía un atajo. Todos sabían lo que eso significaba.',g:[
  '0.3|Dobló a la izquierda y llegaron al campo.|Dobló a la derecha…>lugar:nieve/barrio',
  '2.3|Esto ya no parecía el centro.|Preguntaron la dirección a un señor.>mini:esquimal:Señor Perdido',
  '4.3|Otra vez a la izquierda.>lugar:desierto/barrio|El chofer seguía diciendo «si es por aquí».',
  '6.3|Y otra más, por si acaso.>lugar:fabrica/barrio|Nadie quiso decir nada.',
  '8.3|Al final sacaron un mapa.>regalo:pocion,completo|El mapa era de otro cuento.>lugar:queso/barrio']},
 {th:'barrio',n:'¡Se va la micro!',cl:'a',ev:'R',ob:'maleta',mix:['colado','pasajero'],nar:'Bajaron a comprar un helado. La micro partió.',g:[
  '0.7|¡Espere, chofer, espere!',
  '0.24|El chofer los vio por el espejo…|…y aceleró. Es la costumbre.',
  '0.42|Un pasajero les tiró un helado de despedida.>regalo:fruta,empanada']},
 {th:'altiplano',su:'barrio',n:'La última subida antes del cielo',cl:'av',ev:'otowojxoH',mix:['mochilero','colado','nortino'],tr:'galletar',an:1,nar:'El camino subía tanto que las nubes quedaron abajo, reclamando.',g:[
  '0.4|A esa altura cuesta respirar.>desmaya|Por suerte, a los malos también.',
  '2.3|Sopló un viento que se llevó tres gorros y una abuelita.>est:viento:15|La abuelita estaba feliz.',
  '4.3|Un cóndor pidió permiso para pasar…>mas:pteri:4|…y venía con toda la familia.',
  '6.3|Se hizo de noche de un minuto a otro.>cl:n|Es que se me apagó la lámpara.>est:oscuro:13',
  '8.3|La micro iba tan rápido que se le borraron las ruedas.>tw:apuro:14']},
 {th:'espacio',n:'La primera cuadra del espacio',cl:'ne',ev:'oowojtoxm',mix:['alien','pasajero','colado'],tr:'satelite',nar:'En el espacio también hay semáforos. Todos en rojo.',g:[
  '0.3|Todo flotaba: las maletas, los pasajeros, el almuerzo.>tw:pelota:16',
  '2.3|Pasó un satélite.>lluvia:satelite:4|Iba apurado, tenía señal que repartir.',
  '4.3|Vieron un marciano…>mini:alien:Marciano Martínez|…que resultó ser el colado de siempre.>muda:colado:El Colado Mayor',
  '6.3|Se apagaron las estrellas un ratito.>est:oscuro:14|Nadie había pagado la cuenta.',
  '8.2|El semáforo dio verde. ¡Ahora!>micro']},
 {th:'espacio',su:'luna',n:'El planeta Sopaipilla',cl:'e',ev:'owoijOokO',mix:['alien','vendedor','mochilero'],an:1,nar:'Era redondo, calentito y con pebre. Costó mucho no comérselo.',g:[
  '0.4|Llovió pebre.>cl:el|Picante.>tw:apuro:12',
  '2.3|Los habitantes eran altísimos.>tw:gigante:16',
  '4.4|Se abrieron unos cráteres en la masa.>est:grietas:15|Los de masa son los más ricos.',
  '6.3|Un marciano pidió la receta.|Le dijeron que no. Se enojó.>mas:alien:5',
  '8.3|Al héroe le dieron a probar un poquito.>crece|Le cayó de maravilla.']},
 {th:'espacio',n:'La micro entre las estrellas',cl:'n',ev:'Z',pl:'micro',mix:['alien','colado','ninja'],nar:'La micro tomó la Vía Láctea. Había peaje.',g:[
  '0.6|Adelante venía un cometa sin luces.>lluvia:satelite:5',
  '0.24|Los marcianos hacían dedo.>mas:alien:3|Hay que parar siempre. Bueno, casi siempre.',
  '0.38|La Luna ya se veía grande como un plato.>oro']},
 {th:'nave',su:'barrio',n:'El terminal de los marcianos',cl:'n',ev:'oDowojtOo',mix:['alien','pasajero','vendedor'],nar:'El terminal era enorme. El baño, uno solo.',g:[
  '0.4|Por el parlante dijeron algo.|Nadie entendió. Era en marciano. Igual que en la Tierra.',
  '2.3|Todos cambiaron de andén al mismo tiempo.>tw:cambio:16',
  '4.3|Los pasajeros se pusieron la ropa del vecino.>tw:disfraz:16',
  '6.3|Se cortó la gravedad para hacer aseo.>est:flota:15',
  '8.2|Me equivoqué, había muchos.>borra|Ahora sí.']},
 {th:'espacio',su:'nieve',n:'El lado de allá de la Luna',cl:'ew',ev:'oxowojHto',mix:['alien','mochilero','esquimal'],tr:'satelite',nar:'La Luna no era de queso. Eso es de otro cuento.',g:[
  '0.3|¿O sí era de queso?>lugar:queso/nieve|No, no. Ya terminamos con eso.>lugar:espacio/nieve',
  '2.3|Encontraron una bandera.|Decía «Aquí estuvo tu tía».>regalo:completo',
  '4.3|Hacía tanto frío que se congeló el suelo.>est:hielo:15',
  '6.3|Un conejo gigante…>mini:esquimal:Conejo Gigante|…no, un mochilero que se bajó mal.>muda:mochilero:Don Atochamiento',
  '8.3|Mi dedo apretó la Luna sin querer.>dedo']},
 {th:'nave',su:'espacio',n:'La fila más larga del universo',cl:'n',ev:'OoHotowOm',mix:['pasajero','mochilero','alien'],nar:'Para volver había que hacer un trámite. En tres ventanillas.',g:[
  '0.4|La fila no avanzaba…>duerme:3|…hasta que alguien se quiso colar.>mas:colado:4',
  '2.3|Faltaba un timbre.>tos|Ya, timbrado.',
  '4.3|Esta parte fue tan lenta que la recuerdo en blanco y negro.>cine:16',
  '6.3|Se sentaron todos a comer algo.>tw:comida:14',
  '8.3|Llamaron al número mil. Tenían el mil uno.|Pasaron igual.>regalo:pocion,empanada']},
 {th:'lava',su:'barrio',n:'La micro pasó muy cerca del Sol',cl:'c',ev:'owoOjPotmoO',mix:['alien','pasajero','vendedor'],tr:'satelite',nar:'El chofer dijo que por ahí había menos taco. Era cierto. Había más lava.',g:[
  '0.4|Hacía tanto calor que a todos se les pegaron los zapatos.>tw:apuro:14',
  '2.3|Se partió la calle.>est:grietas:15|Igual que en mi barrio.',
  '4.3|Un marciano vendía helados.>regalo:fruta,completo|Se le derritieron todos.>copia',
  '6.3|Pasó la micro de vuelta.>micro|Era la misma micro. No pregunten.',
  '8.3|Y se pusieron a bailar para que no se les quemaran los pies.>tw:baile:14']},
 {th:'espacio',n:'¡Boleto, por favor!',cl:'n',ev:'ojoOo',mix:['pasajero','alien','colado'],mu:'batalla',nar:'Ya se iban. Y entonces se subió alguien con gorra.',g:[
  '0.4|Todos empezaron a buscar en los bolsillos.>copia',
  '2.3|Uno mostró una boleta. Otro, una foto de su perro.>tw:disfraz:14',
  '4.3|Se escucharon unos zapatos bien lustrados.>tos|Guarden energía.>regalo:completo,pocion',
  'J.6|El Inspector no se reía nunca…|…una vez se rio, pero fue tos.',
  'J.30|Un pasajero amable les convidó algo.>regalo:empanada,pocion']},
 ]},
sueno:{n:'El dino que no podía dormir',i:31,w:8,boss:'despertador',arma:'almohadazo',sig:['Silencio. Casi durmiendo','Prohibido saltar en las nubes','Despertar: por aquí no','Ovejas: hacer fila'],col:['#c08ae0','#5a4ab0'],
 lee:['Un dino contó ovejas hasta el millón. La última se aburrió y le reclamó.','Esa noche las ovejas entraron a la pieza a protestar. Y detrás de ellas se escuchaba un tic tac.'],
 fin:['El reloj por fin durmió la siesta. Roncaba «tic… toc…».','El dino también se durmió. Contó una sola oveja.','Y Fernando… Fernando se quedó dormido hace rato.'],
 minis:[['La Oveja Un Millón','oveja'],['Pluma Pérez','almohadon'],['Calcetín Izquierdo','calcetin'],['Doña Lanita','oveja']],
 p:[
 {th:'pieza',n:'La pieza a medianoche',cl:'n',ev:'ooPojotom',mix:['oveja','calcetin'],nar:'Todo estaba en silencio. Demasiado silencio. Hasta que sonó un «bee».',g:[
  '0.3|Una oveja saltó el cerco. Dos ovejas. Tres…>mas:oveja:3',
  '1.3|El dino cerró los ojos…>duerme:3|…y los abrió altiro. No resultó.',
  '3.3|Una sombra enorme se movió en la pared.>mini:almohadon:Sombra Espantosa|Era un calcetín.>muda:calcetin:Calcetín Izquierdo',
  '5.3|Alguien apagó la luz.>est:oscuro:14|Y alguien la prendió. Así toda la noche.>finest',
  '7.2|Fue a la cocina a buscar algo.>regalo:sopaipilla,completo|Un clásico.']},
 {th:'pieza',su:'cueva',n:'Debajo de la cama',cl:'n',ev:'otowxojko',mix:['calcetin','almohadon','oveja'],tr:'galletar',nar:'Debajo de la cama había un mundo. Hacía tres años que nadie barría.',g:[
  '0.4|Aquí abajo todo se veía gigante.>tw:gigante:16',
  '2.3|Una pelusa rodó por el suelo.>lluvia:pelusa:4|Y otras tres.',
  '4.3|Encontraron un tesoro perdido.>oro|Eran las monedas del sillón.',
  '6.3|Los calcetines buscaban a su pareja.>copia|¡Se encontraron todos!',
  '8.3|Pasó la escoba.>borra']},
 {th:'sueno',n:'Contando ovejas',cl:'n',ev:'R',ob:'ovejas',mix:['oveja','zancudo'],nar:'Las ovejas ya no saltaban el cerco. Ahora saltaban al dino.',g:[
  '0.7|Una, dos, tres, cuatro…',
  '0.22|…quince, dieciséis, dieciocho…|Perdón. Diecisiete.',
  '0.40|…mil doscientas. Ya casi.>regalo:fruta,empanada']},
 {th:'sueno',n:'El país de las almohadas',cl:'a',ev:'oyowojOxo',mix:['oveja','almohadon','zancudo'],tr:'ovejas',an:1,nar:'Se durmió. O eso creyó. El suelo era demasiado blandito.',g:[
  '0.3|En ese país todo rebotaba.>tw:pelota:18',
  '2.3|Nevaban plumas.>cl:aw|Era una guerra de almohadas.>mas:almohadon:2',
  '4.3|Un dragón dormía en una nube…>mini:oveja:Dragón Dormilón|…roncaba «bee». Raro para un dragón.',
  '6.3|El viento soplaba bostezos.>est:viento:15|Si bostezas mientras lees esto, no es mi culpa.',
  '8.3|Todo el mundo se quedó dormido de pie.>desmaya']},
 {th:'sueno',n:'La cama voladora',cl:'t',ev:'Z',pl:'cama',mix:['oveja','zancudo','calcetin'],nar:'La cama despegó. Nadie había revisado los frenos.',g:[
  '0.6|Volaban por encima de los techos.',
  '0.20|Un zancudo pidió pasar a la primera fila.>mas:zancudo:4',
  '0.36|¡Turbulencia!>tos|Era el papá, que se dio vuelta en la cama.']},
 {th:'sueno',n:'Un sueño adentro de otro',cl:'d',ev:'oowojotOo',mix:['oveja','calcetin','ninja'],nar:'Soñó que soñaba. Y en ese sueño también tenía sueño.',g:[
  '0.3|De repente estaba en la playa.>lugar:muelle|Con abrigo.>cl:dw',
  '1.3|Y después en una boda. Era el pastel.>lugar:boda|Los sueños son así.>todos:invitado',
  '3.3|Se cayó hacia arriba.>lugar:espacio|Hacia arriba, sí.>est:flota:13',
  '5.3|Y llegó al colegio sin hacer la tarea.>lugar:fome|Esa es la pesadilla.>todos:cultista',
  '7.3|Despertó. Estaba en una nube.>lugar:sueno|Entonces no despertó.']},
 {th:'fome',su:'pieza',n:'El colegio en pijama',cl:'',ev:'oDoxoiowo',mix:['cultista','calcetin','oveja'],tr:'maleta',nar:'Toda la clase lo miró. Llevaba pijama. Y pantuflas de pudú.',g:[
  '0.4|Había prueba de matemáticas.|¿Cuánto es dos por cinco?>copia',
  '2.3|Para que no se notara, todos se cambiaron de ropa.>tw:disfraz:18',
  '4.3|Llegó el inspector… no, el de este cuento es otro.>mini:almohadon:Profesor Bostezo',
  '6.3|Tocaron la campana.>tos|¡Recreo!>tw:baile:14',
  '8.3|Compartieron la colación.>regalo:completo,empanada,fruta']},
 {th:'sueno',su:'boda',n:'El castillo de frazadas',cl:'t',ev:'OjoHwotoO',mix:['almohadon','oveja','calcetin'],an:1,nar:'Tenía tres torres y una contraseña. Nadie se acordaba de la contraseña.',g:[
  '0.4|Los guardias eran chiquititos…>tw:enano:18|…pero muy convencidos.',
  '2.3|Se cayó una torre.>est:escombros:14|Era una silla con una sábana.',
  '4.3|Llegaron todos los primos.>mas:oveja:4|Nadie los invitó.',
  '6.3|Al héroe le pusieron corona y creció del orgullo.>crece',
  '8.3|La contraseña era «pan».|Siempre es «pan».>regalo:sopaipilla']},
 {th:'lagoleche',n:'El río de leche tibia',cl:'n',ev:'B',ob:'galletar',mix:['oveja','calcetin','zancudo'],nar:'Dicen que la leche tibia da sueño. Navegar en ella, no tanto.',g:[
  '0.8|Bajaban galletas flotando.',
  '0.26|Las ovejas remaban con cucharas.>mas:oveja:2',
  '0.44|A lo lejos, clarito: tic… tac…|No le hagan caso.']},
 {th:'cueva',su:'pieza',n:'El cajón de los calcetines perdidos',cl:'n',ev:'owotojOkm',mix:['calcetin','ladron','almohadon'],nar:'Todos los calcetines perdidos del mundo viven aquí. Pagan arriendo.',g:[
  '0.4|Hacía años que nadie abría la ventana.>desmaya',
  '2.3|Uno le decía a otro: tú eres mi par.|No era.>tw:cambio:16',
  '4.3|El cajón se cerró de golpe.>est:oscuro:14',
  '6.3|Alguien lo sacudió.>tos|Todos patas arriba.>est:flota:12',
  '8.3|Salió el más viejo de todos.>mas:calcetin:3']},
 {th:'pieza',n:'La guerra del zancudo',cl:'n',ev:'oxoHowjoO',mix:['zancudo','oveja','calcetin'],tr:'ovejas',nar:'Zzzzzzz. No era el dino. Ojalá hubiera sido el dino.',g:[
  '0.4|Era un solo zancudo.|Uno solo, con su familia.>mas:zancudo:5',
  '2.3|El dino prendió la luz. Desapareció.|Apagó la luz.>est:oscuro:13',
  '4.3|Entonces lo vio. Era enorme.>mini:zancudo:Zancudo Zapata|Le había crecido la guata de tanto picar.',
  '6.3|A mí también me estaba molestando uno.>dedo|¡Lo tengo!',
  '8.3|Esta parte la vi en una película de miedo.>cine:14']},
 {th:'sueno',n:'Cinco minutitos más',cl:'a',ev:'OwoDotHoO',mix:['almohadon','oveja','zancudo'],nar:'El sol ya se asomaba. Todos pidieron cinco minutos más.',g:[
  '0.4|Cinco minutitos…>duerme:3.4|…cinco más…>duerme:3',
  '2.3|¡Uy, la hora!>tw:apuro:14|Falsa alarma, es domingo.',
  '4.3|Tomaron desayuno en la cama.>tw:comida:14|Quedaron las migas.',
  '6.3|El tic tac estaba cada vez más cerca.>tos',
  '8.3|Todos se prepararon.>regalo:completo,pocion,empanada']},
 {th:'nieve',su:'sueno',n:'Se le cayó la frazada',cl:'nw',ev:'owotojkOo',mix:['oveja','calcetin','esquimal'],tr:'ovejas',nar:'A las cuatro de la mañana se le cayó la frazada. El sueño se congeló entero.',g:[
  '0.4|Hacía un frío de esos que muerden.>est:hielo:15',
  '2.3|Las ovejas eran las únicas abrigadas.>todos:oveja|Eran muchas. No tenían ningún apuro.',
  '4.3|Encontró la frazada…>regalo:completo|…la tenía un calcetín.>mini:calcetin:Calcetín Polar',
  '6.3|Alguien cerró la ventana y todos rebotaron de alegría.>tw:pelota:16',
  '8.3|El dino soñó que era grande.>crece|Los malos soñaron lo mismo.>tw:gigante:14']},
 {th:'pieza',n:'Las siete de la mañana',cl:'n',ev:'oojOo',mix:['oveja','almohadon','calcetin'],mu:'batalla',nar:'Eran las seis y cincuenta y nueve. Y entonces…',g:[
  '0.4|Tic. Tac. Tic. Tac.>tos',
  '2.3|Las ovejas se taparon los oídos.>desmaya',
  '4.3|Quedaba un segundo.>duerme:3|Un segundo bien largo.>regalo:completo,pocion',
  'J.5|Yo también lo quise apagar muchas veces.|Nunca resultó.',
  'J.30|Alguien le trajo desayuno a los héroes.>regalo:empanada,pocion']},
 ]},
};
