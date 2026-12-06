// Contenido de las páginas por zona (/zonas/<slug>/): municipios, barrios de Madrid capital y el hub "Madrid noroeste".
// Edita aquí el texto y regenera con: npm run build
//
// Para que Google no las vea como páginas "puerta" (todas iguales cambiando el nombre),
// cada una debe tener contenido propio de la zona: urbanizaciones, tipo de piscinas,
// entorno (pinos, heladas...) y preguntas reales de clientes de allí. No copies párrafos entre zonas.
// IMPORTANTE: revisa que los barrios/urbanizaciones citados sean zonas donde trabajáis.
//
// Campos opcionales:
//  - grupo: 'noroeste' | 'sur' | 'norte'. Agrupa los enlaces de "otras zonas" y del pie.
//  - areaTipo / areaNombre: tipo schema.org y nombre para areaServed del JSON-LD (por defecto City + ciudad).
//    Los barrios usan areaTipo: 'Place' para no decir que son una ciudad.
//  - hub: true en la página que agrupa a otras (no se añade al areaServed de las páginas de servicio).

const L = (href, texto) => `<a href="${href}" class="font-700 text-brandDeep underline">${texto}</a>`;
const SV = (slug, texto) => L(`/servicios/${slug}/`, texto);
const ZN = (slug, texto) => L(`/zonas/${slug}/`, texto);

const PROCESO = [
  ['Nos cuentas tu caso', 'Por el cuestionario, por teléfono o por WhatsApp. Te respondemos en 24-48h laborables.'],
  ['Visitamos la piscina', 'Vemos el agua, el vaso y los equipos, y te damos un precio cerrado.'],
  ['Nos ocupamos de todo', 'Mantenimiento periódico o el trabajo puntual que necesites.']
];

export const ZONAS_PAGINAS = [
  // ===================== NOROESTE =====================
  {
    tipo: 'zona',
    grupo: 'noroeste',
    slug: 'pozuelo-de-alarcon',
    ciudad: 'Pozuelo de Alarcón',
    nombre: 'Pozuelo de Alarcón',
    title: 'Mantenimiento de Piscinas en Pozuelo de Alarcón | RQT Pools',
    description: 'Mantenimiento de piscinas en Pozuelo de Alarcón: chalets y comunidades. Limpieza, tratamiento del agua, filtros e invernaje. Presupuesto gratis: 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Pozuelo de Alarcón',
    intro: 'RQT Pools se encarga del mantenimiento de piscinas de chalets y comunidades de vecinos en Pozuelo de Alarcón. Hacemos la limpieza semanal en temporada, el tratamiento del agua, el cambio de lecho filtrante, la reparación de equipos y el invernaje, en todo el municipio.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina de un chalet en Pozuelo de Alarcón con mantenimiento profesional',
    incluyeTitulo: 'Qué hacemos en Pozuelo',
    incluye: [
      'Visita semanal en temporada: fondo, paredes y línea de flotación.',
      'Recuperación del agua cuando se ha puesto verde o turbia.',
      'Cambio de arena o vidrio del filtro y depuradoras nuevas.',
      'Arreglo de bombas y cloradores salinos y localización de fugas.',
      'Invernaje en otoño, puesta a punto en primavera y lonas a medida.'
    ],
    extra: [
      {
        h2: 'Chalets entre pinos: la pinaza manda en Pozuelo',
        // REVISAR CARLOS: confirma que trabajáis en Somosaguas, Monteclaro, La Finca, Húmera y Montealina
        html: `<p class="text-muted">En Pozuelo hay muchas viviendas unifamiliares con piscina propia y urbanizaciones con piscina comunitaria, en zonas como Somosaguas, Monteclaro, La Finca, Húmera o Montealina. Son jardines con mucho arbolado, sobre todo pinos, así que la pinaza y las hojas llenan los skimmers y el prefiltro muy rápido. En otoño conviene vaciar los cestos con más frecuencia y, si la piscina no se usa, poner una ${SV('lonas-cubiertas-piscina', 'lona de invierno')}.</p>
<p class="mt-4 text-muted">Lo que se queda en el fondo gasta cloro: la materia orgánica que cae bajo los pinos consume desinfectante y alimenta las algas. En las parcelas más cerradas, el limpiafondos y el cepillado de las paredes pesan tanto como la química del agua.</p>`
      },
      {
        h2: 'Pozuelo dentro del noroeste de Madrid',
        html: `<p class="text-muted">Atendemos Pozuelo junto con el resto de municipios vecinos: Las Rozas, Majadahonda, Boadilla del Monte y Torrelodones. Si tu urbanización está en el límite entre dos municipios o dudas de si llegamos, mira la página de ${ZN('madrid-noroeste', 'mantenimiento de piscinas en Madrid noroeste')} o escríbenos con la dirección.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Hacéis mantenimiento de piscinas en las urbanizaciones de Pozuelo?', 'Sí. Trabajamos en todo el término municipal de Pozuelo de Alarcón, tanto en chalets con piscina propia como en urbanizaciones y comunidades con piscina compartida.'],
      ['¿Por qué se llenan tanto los skimmers en Pozuelo?', 'Por el arbolado: los pinos y los árboles de hoja caduca de muchas parcelas sueltan pinaza y hojas que acaban en el agua. Si no se vacían los cestos con frecuencia, baja el caudal de filtrado y el agua se ensucia antes.'],
      ['¿De qué depende el precio del mantenimiento en Pozuelo?', 'De los metros de la piscina, de si hay pinos cerca que ensucien el agua y de cuántas visitas semanales necesites. Lo cerramos después de ver la piscina.'],
      ['¿Compensa poner lona de invierno en una parcela con pinos?', 'Sí. Evita que la pinaza y las hojas se pudran en el agua durante meses y la puesta a punto de primavera es mucho más corta.']
    ],
    relacionados: ['mantenimiento-piscinas-madrid', 'apertura-cierre-temporada-piscina', 'lonas-cubiertas-piscina'],
    presupuesto: ['Urbanización o calle de Pozuelo donde está la piscina.', 'Largo, ancho y profundidad aproximados.', 'Si hay pinos o árboles cerca del vaso.', 'Fotos de la piscina y del cuarto de depuración.']
  },

  {
    tipo: 'zona',
    grupo: 'noroeste',
    slug: 'las-rozas-de-madrid',
    ciudad: 'Las Rozas de Madrid',
    nombre: 'Las Rozas',
    title: 'Mantenimiento de Piscinas en Las Rozas | RQT Pools',
    description: 'Mantenimiento de piscinas en Las Rozas y Las Matas: chalets y comunidades. Limpieza, agua, filtros, reparaciones e invernaje. Presupuesto gratis: 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Las Rozas',
    intro: 'RQT Pools hace el mantenimiento de piscinas particulares y comunitarias en Las Rozas de Madrid, incluidas Las Matas y el resto de urbanizaciones del municipio. Nos ocupamos de la limpieza, el tratamiento del agua, los filtros y depuradoras, las reparaciones y el invernaje.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina comunitaria en Las Rozas de Madrid con mantenimiento profesional',
    incluyeTitulo: 'Qué hacemos en Las Rozas',
    incluye: [
      'Visitas semanales a chalets y a comunidades de vecinos durante la temporada.',
      'Medición de pH, alcalinidad y desinfectante en cada visita.',
      'Cambio de arena o vidrio del filtro y sustitución de depuradoras.',
      'Reparación de bombas y cloradores salinos y búsqueda de fugas.',
      'Invernaje con protección de bombas y tuberías contra el hielo.'
    ],
    extra: [
      {
        h2: 'Chalets y comunidades en Las Rozas y Las Matas',
        // REVISAR CARLOS: confirma que trabajáis en El Pinar, Molino de la Hoz, Las Matas, El Cantizal y Monterrozas
        html: `<p class="text-muted">Las Rozas combina urbanizaciones de chalets, como las de El Pinar, Molino de la Hoz o Las Matas, con muchas comunidades de vecinos con piscina compartida en zonas como El Cantizal o Monterrozas. En las comunidades el reto es el uso: muchos bañistas a la vez, sobre todo los fines de semana de julio, y un desinfectante que se agota antes de lo previsto. Por eso allí medimos el agua con más frecuencia y dejamos anotados los valores, como pide la normativa de ${SV('tratamiento-agua-piscina', 'piscinas de uso colectivo')}.</p>`
      },
      {
        h2: 'Heladas en el noroeste: proteger los equipos',
        html: `<p class="text-muted">En el noroeste de Madrid las heladas de invierno son habituales. En el ${SV('apertura-cierre-temporada-piscina', 'invernaje')} cuidamos de forma especial lo que queda a la intemperie: bomba, filtro, válvulas y tuberías. Reducimos las horas de filtrado, pero no dejamos el agua totalmente parada. Las Rozas está dentro de la zona de ${ZN('madrid-noroeste', 'Madrid noroeste')}, donde trabajamos con el mismo criterio.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Trabajáis en Las Matas y en las urbanizaciones de Las Rozas?', 'Sí. Damos servicio en todo el municipio de Las Rozas de Madrid, incluidas Las Matas y sus urbanizaciones, tanto a particulares como a comunidades.'],
      ['¿Cómo proteger la depuradora de las heladas en invierno?', 'Reduciendo las horas de filtrado pero sin dejar el agua totalmente parada, protegiendo los equipos que están en el exterior y vaciando las tuberías expuestas si es necesario. Lo hacemos como parte del invernaje.'],
      ['¿Lleváis piscinas de comunidades de vecinos en Las Rozas?', 'Sí. Hacemos contratos para piscinas comunitarias, con visitas programadas en temporada y con apertura y cierre de la piscina incluidos.']
    ],
    relacionados: ['mantenimiento-piscinas-comunidades', 'apertura-cierre-temporada-piscina', 'reparacion-equipos-piscina'],
    presupuesto: ['Urbanización de Las Rozas o Las Matas.', 'Medidas aproximadas del vaso.', 'Nombre de la comunidad y contacto del administrador, si lo es.', 'Fotos de los equipos del cuarto de depuración.']
  },

  {
    tipo: 'zona',
    grupo: 'noroeste',
    slug: 'boadilla-del-monte',
    ciudad: 'Boadilla del Monte',
    nombre: 'Boadilla del Monte',
    title: 'Mantenimiento de Piscinas en Boadilla del Monte | RQT Pools',
    description: 'Mantenimiento de piscinas en Boadilla del Monte: Las Lomas, Valdecabañas, Bonanza y más. Agua, filtros, reparaciones e invernaje. Tel. 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Boadilla del Monte',
    intro: 'RQT Pools se ocupa del mantenimiento de piscinas en Boadilla del Monte, tanto en chalets como en comunidades de vecinos. En temporada hacemos visitas semanales de limpieza y control del agua, y durante todo el año cambiamos filtros, reparamos equipos y hacemos el invernaje y la puesta a punto.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Piscina de una urbanización de Boadilla del Monte',
    incluyeTitulo: 'Qué hacemos en Boadilla',
    incluye: [
      'Limpieza y control del agua cada semana en piscinas privadas y comunitarias.',
      'Tratamientos de choque cuando el agua se enturbia.',
      'Cambio del lecho filtrante y renovación de depuradoras.',
      'Reparación de bombas y cloradores, y detección de fugas.',
      'Lonas a medida, cierre de temporada y apertura en primavera.'
    ],
    extra: [
      {
        h2: 'Urbanizaciones de Boadilla y piscinas junto al monte',
        // REVISAR CARLOS: confirma que trabajáis en Las Lomas, Valdecabañas, Bonanza, Parque Boadilla y Olivar de Mirabal
        html: `<p class="text-muted">Boadilla tiene grandes urbanizaciones de chalets, como Las Lomas, Valdecabañas o Bonanza, y desarrollos más recientes con piscina comunitaria, como Parque Boadilla o el Olivar de Mirabal. Muchas parcelas lindan con el monte de Boadilla, así que entran más polvo, polen y hojas en el agua. Un buen filtrado y lavar el filtro cuando sube la presión son la mejor defensa.</p>`
      },
      {
        h2: 'Piscinas grandes y gasto eléctrico',
        html: `<p class="text-muted">En las piscinas grandes del municipio la bomba pasa muchas horas en marcha. Si la tuya es antigua, merece la pena valorar una ${SV('instalacion-filtros-depuradoras', 'bomba de velocidad variable')}, que baja el consumo y el ruido. Boadilla forma parte de ${ZN('madrid-noroeste', 'Madrid noroeste')}, la zona donde repartimos las rutas de mantenimiento.</p>
<p class="mt-4 text-muted">Si la bomba ya hace ruido, calienta o pierde agua por el cierre, antes de cambiarla vemos si compensa una ${SV('reparacion-equipos-piscina', 'reparación')}: muchas veces solo hay que sustituir una pieza.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Trabajáis en Las Lomas, Valdecabañas y Bonanza?', 'Sí. Damos servicio en todo el municipio de Boadilla del Monte, incluidas sus urbanizaciones de chalets y las comunidades con piscina.'],
      ['¿Por qué se ensucia tanto el agua en verano?', 'Por el polvo, el polen y las hojas que trae el viento desde las zonas verdes, junto con el calor. Ayuda filtrar las horas suficientes, lavar el filtro cuando sube la presión y mantener el desinfectante en su rango.'],
      ['¿Hacéis el invernaje de la piscina en Boadilla?', 'Sí. En otoño hacemos el cierre de temporada completo y en primavera la puesta a punto para el baño.'],
      ['¿Cada cuánto hay que lavar el filtro si la parcela da al monte?', 'No hay un calendario fijo: se lava cuando el manómetro marca claramente más presión que con el filtro limpio. En parcelas con mucho polvo y polen esa subida llega antes, sobre todo en primavera.']
    ],
    relacionados: ['mantenimiento-piscinas-madrid', 'instalacion-filtros-depuradoras', 'tratamiento-agua-piscina'],
    presupuesto: ['Urbanización o zona de Boadilla.', 'Largo, ancho y profundidad del vaso.', 'Qué filtro y qué bomba tienes ahora, si lo sabes.', 'Fotos del agua tal como está hoy.']
  },

  {
    tipo: 'zona',
    grupo: 'noroeste',
    slug: 'majadahonda',
    ciudad: 'Majadahonda',
    nombre: 'Majadahonda',
    title: 'Mantenimiento de Piscinas en Majadahonda | RQT Pools',
    description: 'Mantenimiento de piscinas en Majadahonda: chalets y comunidades. Limpieza semanal, tratamiento del agua, filtros, reparaciones e invernaje. Tel. 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Majadahonda',
    intro: 'RQT Pools hace el mantenimiento de piscinas de chalets y comunidades de vecinos en Majadahonda. Nos encargamos de la limpieza semanal en temporada, del equilibrio del agua, de los filtros y depuradoras, de las averías y del invernaje, para que la piscina esté lista cuando la quieras usar.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina particular en Majadahonda con el agua limpia',
    incluyeTitulo: 'Qué hacemos en Majadahonda',
    incluye: [
      'Rutas periódicas de limpieza en chalets y comunidades.',
      'Análisis y ajuste del agua en cada visita.',
      'Sustitución de la carga del filtro y montaje de equipos nuevos.',
      'Arreglo de bombas y de cloradores de sal.',
      'Búsqueda de fugas, cierre de temporada y lonas de invierno.'
    ],
    extra: [
      {
        h2: 'Piscinas cerca del Monte del Pilar',
        html: `<p class="text-muted">En Majadahonda conviven chalets con piscina propia y muchas comunidades de vecinos con piscina compartida. En las zonas próximas al Monte del Pilar, con pinos y encinas, la pinaza y las hojas son la principal fuente de suciedad: se acumulan en el fondo y en los skimmers y consumen desinfectante. Una ${SV('lonas-cubiertas-piscina', 'lona de invierno')} puesta en otoño reduce mucho el trabajo de la puesta a punto en primavera.</p>`
      },
      {
        h2: 'Qué hacer con la piscina de una comunidad',
        html: `<p class="text-muted">Si tu comunidad en Majadahonda tiene piscina, lo más cómodo es tratar con un solo interlocutor: nos coordinamos con el administrador de fincas o con el presidente, fijamos las fechas de apertura y cierre y avisamos de cualquier avería. Los detalles del contrato están en ${SV('mantenimiento-piscinas-comunidades', 'mantenimiento para comunidades y hoteles')}. Majadahonda es una de las localidades de ${ZN('madrid-noroeste', 'Madrid noroeste')} que atendemos. Si en tu comunidad hay varias piscinas, por ejemplo una de adultos y otra infantil, las revisamos en la misma visita.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Hacéis mantenimiento de piscinas comunitarias en Majadahonda?', 'Sí. Hacemos contratos para comunidades de vecinos, con visitas programadas en temporada, control del agua y apertura y cierre de la piscina.'],
      ['¿Qué hago si mi piscina se llena de pinaza?', 'Vaciar a menudo los cestos de los skimmers y del prefiltro, pasar el limpiafondos y, cuando no se usa, cubrirla con una lona. Si la pinaza se queda en el fondo, consume cloro y favorece las algas.'],
      ['¿Cuándo es mejor poner la lona de invierno en Majadahonda?', 'Tras el cierre de temporada, cuando el agua baja de unos 15 grados y ya no se usa la piscina. Con encinas y pinos cerca, cuanto antes se cubra, menos hojas se pudren en el agua.'],
      ['¿Cuánto cuesta mantener una piscina en Majadahonda?', 'Varía con el tamaño del vaso, con las visitas que necesites y con el estado en que esté la piscina. Tras verla te damos un precio cerrado.']
    ],
    relacionados: ['mantenimiento-piscinas-comunidades', 'lonas-cubiertas-piscina', 'cambio-lecho-filtrante'],
    presupuesto: ['Calle o urbanización de Majadahonda.', 'Dimensiones aproximadas de la piscina.', 'Si hay un administrador de fincas con quien hablar.', 'Fotos de los filtros y de la bomba.']
  },

  {
    tipo: 'zona',
    grupo: 'noroeste',
    slug: 'torrelodones',
    ciudad: 'Torrelodones',
    nombre: 'Torrelodones',
    title: 'Detección de Fugas en Piscinas en Torrelodones | RQT Pools',
    description: '¿Tu piscina pierde agua en Torrelodones? Detectamos y reparamos fugas y hacemos el mantenimiento de la piscina. Tel. 678 13 70 51.',
    h1: 'Detección de fugas y mantenimiento de piscinas en Torrelodones',
    intro: 'En Torrelodones localizamos y reparamos fugas en piscinas y nos ocupamos también de su mantenimiento. Si la tuya pierde agua, empezamos por comprobar si se trata de evaporación o de una fuga real, y después buscamos el punto exacto.',
    imagen: 'cta-atardecer.webp', imagenSize: [1600, 1067],
    imagenAlt: 'Piscina de un chalet de Torrelodones al atardecer',
    incluyeTitulo: 'Qué hacemos en Torrelodones',
    incluye: [
      'Prueba para distinguir fuga de evaporación y localización del punto de pérdida.',
      'Reparación de fugas en tuberías, piezas empotradas y cuarto de depuración.',
      'Revisión de tuberías y equipos tras las heladas del invierno.',
      'Limpieza semanal y control del agua en temporada de baño.',
      'Cierre de temporada con protección frente al frío y lona de invierno.'
    ],
    extra: [
      {
        h2: 'Mi piscina pierde agua en Torrelodones: por dónde empezar',
        html: `<p class="text-muted">La primera señal suele ser tener que rellenar a menudo. Antes de nada, no vacíes la piscina y apunta cuánto baja el nivel cada día. Después haz la prueba del cubo que explicamos en ${SV('deteccion-fugas-piscina', 'detección de fugas en piscinas')}: si la piscina baja más que el cubo, no es evaporación. Con esos datos nos resulta mucho más fácil acotar de dónde sale el agua.</p>`
      },
      {
        h2: 'Granito, sierra y heladas: por qué aparecen fugas',
        // REVISAR CARLOS: confirma que trabajáis en Los Peñascales y La Colonia; el comentario sobre el terreno granítico es general, ajústalo a lo que veis en las piscinas de allí
        html: `<p class="text-muted">Torrelodones está a los pies de la sierra, con un terreno granítico y muchas parcelas con roca y desniveles. En zonas como Los Peñascales o La Colonia predominan las viviendas unifamiliares con piscina propia, a menudo construidas sobre terreno irregular. En invierno las heladas son frecuentes y pueden dañar las tuberías y las piezas que quedan expuestas, de modo que muchas pérdidas se notan en primavera, al volver a llenar y poner en marcha la depuradora. Si este es tu caso, avísanos antes de abrir la temporada.</p>`
      },
      {
        h2: 'Mantenimiento de la piscina en Torrelodones',
        html: `<p class="text-muted">Además de las fugas, mantenemos la piscina durante el año: limpieza, equilibrio del agua, filtros y ${SV('apertura-cierre-temporada-piscina', 'cierre y apertura de temporada')}. Los pinos y las encinas de muchas parcelas llenan los skimmers de hojas en otoño. Torrelodones forma parte de ${ZN('madrid-noroeste', 'Madrid noroeste')}, junto a Pozuelo, Las Rozas, Majadahonda y Boadilla.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['Mi piscina de Torrelodones pierde agua, ¿cómo sé si es fuga?', 'Compara el nivel de la piscina con el de un cubo de agua colocado en el escalón durante uno o dos días. Si baja claramente más en la piscina, hay una fuga y conviene revisarla pronto.'],
      ['¿Las heladas pueden romper las tuberías de la piscina?', 'Sí, cuando quedan con agua y expuestas al hielo. Por eso en el cierre de temporada se protegen los equipos y se aíslan o se vacían los tramos expuestos. Si aparece una pérdida en primavera, se localiza y se repara.'],
      ['¿Hay que vaciar la piscina para reparar una fuga?', 'Rara vez del todo. Las fugas de tuberías y equipos se arreglan sin tocar el vaso y, en las piezas empotradas, a veces basta con bajar el nivel por debajo de la pieza.'],
      ['¿Hacéis también el mantenimiento semanal en Torrelodones?', 'Sí. La detección de fugas es una parte de lo que hacemos; también nos encargamos de la limpieza, el agua, los filtros y el invernaje.']
    ],
    relacionados: ['deteccion-fugas-piscina', 'reparacion-equipos-piscina', 'apertura-cierre-temporada-piscina'],
    presupuesto: ['Urbanización o calle de Torrelodones.', 'Cuánto baja el nivel al día, aproximadamente.', 'Si la pérdida empezó tras el invierno o de golpe.', 'Fotos de humedades junto a la piscina o en el cuarto de depuración.']
  },

  {
    tipo: 'zona',
    grupo: 'noroeste',
    hub: true,
    areaTipo: 'Place',
    areaNombre: 'Madrid noroeste',
    slug: 'madrid-noroeste',
    ciudad: 'Madrid noroeste',
    nombre: 'Madrid noroeste',
    title: 'Mantenimiento de Piscinas en Madrid Noroeste | RQT Pools',
    description: 'Mantenimiento de piscinas en Madrid noroeste: Pozuelo, Las Rozas, Majadahonda, Boadilla y Torrelodones. Y cuándo conviene vaciar la piscina. Tel. 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Madrid noroeste',
    intro: 'RQT Pools mantiene piscinas de chalets y comunidades en el noroeste de la Comunidad de Madrid: Pozuelo de Alarcón, Las Rozas, Majadahonda, Boadilla del Monte y Torrelodones. En esta página explicamos qué tienen en común estas zonas, cómo cuidar la piscina a lo largo del año y si de verdad conviene vaciarla.',
    imagen: 'cta-atardecer.webp', imagenSize: [1600, 1067],
    imagenAlt: 'Piscina de una urbanización del noroeste de Madrid al atardecer',
    incluyeTitulo: 'Qué hacemos en el noroeste de Madrid',
    incluye: [
      'Visita semanal en temporada, de mayo a septiembre.',
      'Control del agua y choque cuando se pone verde o turbia.',
      'Cierre de temporada con protección contra las heladas.',
      'Revisión y cambio de filtros, bombas y depuradoras.',
      'Localización de fugas en piscinas que pierden agua.'
    ],
    extra: [
      {
        h2: 'Municipios del noroeste donde trabajamos',
        html: `<ul class="space-y-3 text-muted">
  <li>• ${ZN('pozuelo-de-alarcon', 'Pozuelo de Alarcón')}: chalets entre pinos y urbanizaciones con piscina comunitaria.</li>
  <li>• ${ZN('las-rozas-de-madrid', 'Las Rozas')}: urbanizaciones de chalets, Las Matas y muchas comunidades de vecinos.</li>
  <li>• ${ZN('majadahonda', 'Majadahonda')}: piscinas cerca del Monte del Pilar y comunidades.</li>
  <li>• ${ZN('boadilla-del-monte', 'Boadilla del Monte')}: grandes parcelas junto al monte y desarrollos nuevos.</li>
  <li>• ${ZN('torrelodones', 'Torrelodones')}: piscinas de chalets en terreno de sierra, con especial atención a las fugas.</li>
</ul>`
      },
      {
        h2: 'La piscina en el noroeste a lo largo del año',
        html: `<p class="text-muted">Casi todas las piscinas de esta zona comparten dos problemas: el arbolado y el frío. Los pinos y las encinas de las parcelas sueltan pinaza y hojas durante todo el año y obligan a vaciar a menudo los cestos del skimmer. En invierno las heladas son habituales y amenazan bombas, válvulas y tuberías. Por eso concentramos el trabajo en tres momentos: puesta a punto en primavera, ${SV('mantenimiento-piscinas-madrid', 'mantenimiento semanal')} en verano y ${SV('apertura-cierre-temporada-piscina', 'cierre con protección para el invierno')} en otoño.</p>`
      },
      {
        h2: '¿Conviene vaciar o desaguar la piscina?',
        // REVISAR CARLOS: confirma si ofrecéis vaciado o desagüe de piscinas como servicio. Esta sección solo aconseja y no lo ofrece: si lo hacéis, añádelo y enlázalo; si no, déjalo así.
        html: `<p class="text-muted">Casi nunca. Una piscina de obra está pensada para trabajar con agua: el peso del agua compensa el empuje del terreno y, si el suelo está empapado por las lluvias, un vaso vacío puede agrietarse o incluso levantarse. Además, el sol directo sobre el vaso seco dilata el revestimiento y puede desprender el gresite, y el liner se reseca y se arruga.</p>
<p class="mt-4 text-muted">Antes de tirar el agua, comprueba si lo que buscas se arregla sin vaciar. Un agua verde o turbia se recupera con ${SV('tratamiento-agua-piscina', 'tratamiento de choque y filtrado')}. Para cambiar la arena del filtro no hace falta vaciar el vaso, y tampoco para invernar la piscina. Vaciar sí puede ser necesario para reparar el revestimiento, cambiar un liner o arreglar un fallo estructural, e incluso entonces a veces basta con bajar el nivel parcialmente.</p>
<p class="mt-4 text-muted">Si vas a desaguarla, no la dejes vacía semanas, evita las horas de más sol y consulta en tu ayuntamiento adónde puede verterse el agua con cloro. Si tienes dudas sobre tu caso, cuéntanoslo y te decimos qué haríamos nosotros.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Trabajáis en toda la zona noroeste de Madrid?', 'Sí. Damos servicio en Pozuelo de Alarcón, Las Rozas, Majadahonda, Boadilla del Monte y Torrelodones, tanto en chalets como en comunidades de vecinos.'],
      ['¿Cada cuánto hay que mantener una piscina en Madrid noroeste?', 'En temporada de baño, una vez por semana; con arbolado cerca puede hacer falta limpiar los cestos con más frecuencia. Fuera de temporada bastan visitas espaciadas y una buena protección frente a las heladas.'],
      ['¿Se puede recuperar el agua de la piscina en lugar de vaciarla?', 'En la mayoría de los casos sí. El agua verde o turbia se recupera limpiando el vaso, corrigiendo el pH, aplicando un tratamiento de choque y manteniendo la depuradora en marcha. Tirar el agua rara vez es necesario.'],
      ['¿Qué riesgos tiene vaciar una piscina de obra?', 'Que el terreno empuje el vaso vacío y lo fisure o lo levante, que el sol desprenda el gresite o reseque el liner, y que se dañen las tuberías y las piezas empotradas. Además se gasta mucha agua.'],
      ['¿Cuándo hace falta vaciar o desaguar la piscina?', 'Para reparar el revestimiento o el vaso, cambiar un liner o resolver ciertas fugas. Incluso en esos casos conviene decidirlo tras revisarla y, a veces, basta con bajar el nivel.']
    ],
    relacionados: ['mantenimiento-piscinas-madrid', 'tratamiento-agua-piscina', 'deteccion-fugas-piscina'],
    presupuesto: ['Municipio y urbanización de la piscina.', 'Largo, ancho y profundidad del vaso.', 'Qué quieres resolver: mantenimiento, agua, equipos o una fuga.', 'Fotos del vaso y de los equipos.']
  },

  // ===================== SUR =====================
  {
    tipo: 'zona',
    grupo: 'sur',
    slug: 'leganes',
    ciudad: 'Leganés',
    nombre: 'Leganés',
    title: 'Detección de Fugas en Piscinas en Leganés | RQT Pools',
    description: '¿Tu piscina pierde agua en Leganés? Detectamos y reparamos fugas en comunidades y chalets, y hacemos el mantenimiento. Tel. 678 13 70 51.',
    h1: 'Detección de fugas y mantenimiento de piscinas en Leganés',
    intro: 'En RQT Pools detectamos y reparamos fugas en las piscinas de Leganés y mantenemos las de comunidades de vecinos, adosados y chalets. Si tu piscina pierde agua, te ayudamos a saber de dónde sale y cómo arreglarlo.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina comunitaria en Leganés con revisión de pérdidas de agua',
    incluyeTitulo: 'Qué hacemos en Leganés',
    incluye: [
      'Comprobación de si la bajada de nivel es una fuga o es evaporación.',
      'Localización de la fuga en el vaso, las tuberías o los equipos.',
      'Reparación de la pérdida y comprobación posterior del nivel.',
      'Mantenimiento semanal de piscinas de comunidad y de adosados.',
      'Revisión de bombas, filtros y cloradores en el cuarto de depuración.'
    ],
    extra: [
      {
        h2: 'Mi piscina pierde agua en Leganés: señales y primeras comprobaciones',
        html: `<p class="text-muted">En las piscinas con llenado automático una fuga puede pasar meses desapercibida, porque el nivel se repone solo. La pista suele estar en otro sitio: la factura del agua, un contador que gira sin parar o un llenado que nunca se detiene. Si sospechas algo, cierra el llenado automático unos días y mide cuánto baja el nivel. Después compara con un cubo de agua en el escalón, como se explica en ${SV('deteccion-fugas-piscina', 'nuestra guía de detección de fugas')}.</p>
<p class="mt-4 text-muted">Una segunda comprobación útil es repetir la medida con la depuradora parada. Si la pérdida desaparece o cambia mucho entre una y otra, el origen suele estar en el circuito y no en el vaso.</p>`
      },
      {
        h2: 'Comunidades y adosados en Leganés',
        // REVISAR CARLOS: confirma que trabajáis en Leganés Norte y la zona de Arroyo Culebro
        html: `<p class="text-muted">En Leganés abundan las urbanizaciones y las comunidades de vecinos con piscina, por ejemplo en Leganés Norte o en la zona de Arroyo Culebro, y también hay adosados con piscina propia. En una comunidad, una fuga cuesta dinero a todos los vecinos: se repone agua tratada y se pierde producto químico. Por eso conviene localizarla pronto y dejar constancia de lo que se repara para el administrador.</p>`
      },
      {
        h2: 'Además de las fugas, el mantenimiento del día a día',
        html: `<p class="text-muted">Una piscina que pierde agua suele necesitar también ajustar el agua tras las reposiciones, porque cada relleno altera el pH y el desinfectante. Si lo prefieres, nos encargamos del ${SV('mantenimiento-piscinas-madrid', 'mantenimiento periódico')} y de la ${SV('reparacion-equipos-piscina', 'reparación de equipos')} para que todo vaya con un mismo proveedor.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['Mi piscina pierde agua en Leganés, ¿qué hago?', 'Apunta cuánto baja el nivel cada día, no vacíes la piscina y haz la prueba del cubo. Si baja más que el cubo, escríbenos con esos datos y fotos de cualquier humedad: con eso acotamos por dónde empezar a buscar.'],
      ['¿Cómo noto una fuga si la piscina rellena sola?', 'Por el consumo: llenado que no para, factura del agua más alta o el nivel que baja cuando cortas el relleno. Conviene revisar el contador y el nivel durante unos días.'],
      ['¿Reparáis fugas en piscinas de comunidades de vecinos en Leganés?', 'Sí. Podemos tratar con el administrador de la finca o el presidente y explicar por escrito qué se ha encontrado y qué se ha reparado.'],
      ['¿Hacéis mantenimiento de piscinas en Leganés además de detectar fugas?', 'Sí. Hacemos la limpieza, el control del agua, los filtros y el invernaje, tanto en chalets y adosados como en comunidades.']
    ],
    relacionados: ['deteccion-fugas-piscina', 'mantenimiento-piscinas-comunidades', 'reparacion-equipos-piscina'],
    presupuesto: ['Barrio o urbanización de Leganés.', 'Cuánto baja el nivel al día y si hay llenado automático.', 'Resultado de la prueba del cubo, si la hiciste.', 'Si es comunidad: contacto del administrador.']
  },

  {
    tipo: 'zona',
    grupo: 'sur',
    slug: 'getafe',
    ciudad: 'Getafe',
    nombre: 'Getafe',
    title: 'Detección de Fugas en Piscinas en Getafe | RQT Pools',
    description: 'Fuga en la piscina en Getafe: localizamos y reparamos pérdidas en vasos de hormigón, gresite y tuberías, y hacemos el mantenimiento. Tel. 678 13 70 51.',
    h1: 'Detección de fugas y mantenimiento de piscinas en Getafe',
    intro: 'Si tu piscina de Getafe pierde agua, en RQT Pools buscamos el origen de la fuga y la reparamos, tanto en vasos de hormigón con gresite como en otros tipos de piscina. También nos encargamos del mantenimiento de la piscina de tu chalet, tu adosado o tu comunidad.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina de un adosado en Getafe con el vaso de gresite',
    incluyeTitulo: 'Qué hacemos en Getafe',
    incluye: [
      'Diagnóstico de fugas en piscinas de hormigón, gresite, liner y poliéster.',
      'Revisión de skimmers, focos y boquillas con pérdida alrededor de la pieza.',
      'Prueba por tramos de las tuberías de aspiración y retorno.',
      'Limpieza y control del agua durante toda la temporada.',
      'Reparación de bombas y cloradores, y cambio de la arena del filtro.'
    ],
    extra: [
      {
        h2: 'Fuga en una piscina de hormigón o de gresite en Getafe',
        html: `<p class="text-muted">Muchas piscinas de la zona son de obra: vaso de hormigón con revestimiento de gresite. Cuando pierden agua, lo primero es saber si el nivel se detiene siempre a la misma altura. Si baja hasta el skimmer y se para ahí, la fuga está en esa pieza o en su unión con el vaso. Si se detiene a la altura de un foco o de una boquilla, el sospechoso es ese elemento. Si no se detiene y el vaso sigue perdiendo, se revisan las tuberías enterradas y, solo después, las fisuras del propio hormigón.</p>
<p class="mt-4 text-muted">Con gresite suelto, juntas abiertas o fisuras visibles en la línea de agua conviene reparar pronto: el agua que se filtra por detrás del revestimiento acaba soltando más piezas.</p>`
      },
      {
        h2: 'Piscinas de Getafe: urbanizaciones y adosados',
        // REVISAR CARLOS: confirma que trabajáis en El Bercial y Los Molinos
        html: `<p class="text-muted">En Getafe hay piscinas en adosados y chalets y en comunidades de zonas como El Bercial o Los Molinos. La mayoría son de tamaño medio, con la depuradora en un cuarto o arqueta cercana al vaso: es el primer sitio que revisamos, porque ahí las juntas y las válvulas gotean con frecuencia sin que se note.</p>`
      },
      {
        h2: 'Mantenimiento y equipos',
        html: `<p class="text-muted">Después de reparar la fuga seguimos contigo si quieres: ${SV('mantenimiento-piscinas-madrid', 'mantenimiento semanal')}, ${SV('tratamiento-agua-piscina', 'tratamiento del agua')} y ${SV('cambio-lecho-filtrante', 'cambio de arena del filtro')} cuando toca. También puedes contratar solo la revisión de la fuga.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Cómo se detecta una fuga en una piscina de hormigón o gresite?', 'Primero se confirma que no es evaporación. Luego se mira a qué altura se detiene el nivel, se revisan las piezas empotradas y sus juntas y se prueban las tuberías por tramos. Si todo eso está bien, se inspecciona el vaso.'],
      ['Mi piscina en Getafe pierde agua pero no veo humedad fuera, ¿puede haber fuga?', 'Sí. Las tuberías enterradas pueden perder agua que se absorbe en el terreno sin dejar charcos visibles. Que no haya humedad no descarta la fuga.'],
      ['¿Es habitual que el gresite se despegue?', 'Pasa con los años, sobre todo si hay una pérdida de agua por detrás o por cambios de temperatura. Si aparecen piezas sueltas en el vaso, conviene revisar si hay una fuga asociada.'],
      ['¿Atendéis piscinas de comunidades en Getafe?', 'Sí, para mantenimiento y para revisar pérdidas de agua. Podemos coordinarnos con el administrador de la finca.']
    ],
    relacionados: ['deteccion-fugas-piscina', 'cambio-lecho-filtrante', 'mantenimiento-piscinas-madrid'],
    presupuesto: ['Barrio o urbanización de Getafe.', 'Tipo de vaso: hormigón con gresite, liner o poliéster.', 'Si el nivel se detiene siempre a la misma altura.', 'Fotos del gresite, de las juntas y del cuarto de depuración.']
  },

  {
    tipo: 'zona',
    grupo: 'sur',
    slug: 'alcorcon',
    ciudad: 'Alcorcón',
    nombre: 'Alcorcón',
    title: 'Detección de Fugas en Piscinas en Alcorcón | RQT Pools',
    description: 'Reparar una fuga en la piscina en Alcorcón sin vaciarla, cuando se puede. Detección de fugas y mantenimiento de piscinas. Tel. 678 13 70 51.',
    h1: 'Detección de fugas y mantenimiento de piscinas en Alcorcón',
    intro: 'En Alcorcón localizamos fugas en piscinas y las reparamos intentando no vaciar el vaso. Además mantenemos piscinas de chalets, adosados y comunidades: limpieza, agua, filtros y equipos.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Técnico revisando una piscina en Alcorcón',
    incluyeTitulo: 'Qué hacemos en Alcorcón',
    incluye: [
      'Localización de fugas sin vaciar la piscina siempre que es posible.',
      'Reparación de piezas empotradas, tuberías y juntas.',
      'Valoración de qué trabajos exigen bajar el nivel del agua y cuáles no.',
      'Visitas de mantenimiento con análisis y ajuste del agua.',
      'Cambio de arena del filtro y arreglo de bombas.'
    ],
    extra: [
      {
        h2: '¿Hay que vaciar la piscina para arreglar una fuga?',
        html: `<p class="text-muted">En la mayoría de los casos, no del todo. Lo que se hace depende de dónde esté la pérdida:</p>
<ul class="mt-4 space-y-3 text-muted">
  <li>• <strong class="text-ink">Tuberías y cuarto de depuración:</strong> se repara sin tocar el agua del vaso.</li>
  <li>• <strong class="text-ink">Skimmer, boquillas y focos:</strong> suele bastar con bajar el nivel hasta debajo de la pieza.</li>
  <li>• <strong class="text-ink">Fisuras del vaso:</strong> depende de su tamaño y de dónde estén; algunas pueden sellarse con la piscina llena, otras piden descender el nivel.</li>
</ul>
<p class="mt-4 text-muted">Vaciar una piscina de obra sin necesidad tiene riesgos, así que antes de quitar agua lo valoramos contigo. Lo detallamos en ${SV('deteccion-fugas-piscina', 'detección de fugas en piscinas')}.</p>`
      },
      {
        h2: 'Piscinas en Alcorcón',
        // REVISAR CARLOS: confirma que trabajáis en Campodón
        html: `<p class="text-muted">En Alcorcón encontramos piscinas privadas en chalets y adosados, por ejemplo en Campodón, y muchas comunidades de vecinos con piscina compartida. En ambos casos nos fijamos primero en lo que más suele fallar: el cuarto de depuración y las piezas empotradas, más que el vaso.</p>`
      },
      {
        h2: 'Mantenimiento de la piscina',
        html: `<p class="text-muted">Una piscina bien mantenida acusa menos las fugas porque se ven antes. Si lo deseas, incluimos en la ${SV('mantenimiento-piscinas-madrid', 'visita semanal')} la anotación del nivel de agua, de modo que cualquier bajada anómala se detecta en cuanto empieza.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Se puede reparar una fuga de la piscina en Alcorcón sin vaciarla?', 'Muchas veces sí. Las fugas del circuito se arreglan sin tocar el vaso y, en las piezas empotradas, a menudo basta con bajar el nivel hasta debajo de la pieza.'],
      ['Mi piscina pierde agua, ¿puedo seguir usándola?', 'Normalmente sí, mientras el nivel no baje del skimmer ni deje la bomba sin agua. Si se acerca a ese punto, conviene parar la depuradora y llamarnos.'],
      ['¿Por qué no es buena idea vaciar la piscina para buscar la fuga?', 'Porque el vaso vacío sufre con el sol y con el terreno, y porque con el agua dentro se puede ver a qué altura se detiene el nivel, que es una pista clave.'],
      ['¿Hacéis también mantenimiento en Alcorcón?', 'Sí: limpieza, control del agua, filtros, equipos e invernaje, para chalets, adosados y comunidades.']
    ],
    relacionados: ['deteccion-fugas-piscina', 'reparacion-equipos-piscina', 'mantenimiento-piscinas-madrid'],
    presupuesto: ['Zona o urbanización de Alcorcón.', 'Desde cuándo pierde agua.', 'Si baja hasta el skimmer o se detiene antes.', 'Fotos del vaso y de la zona húmeda, si la hay.']
  },

  {
    tipo: 'zona',
    grupo: 'sur',
    slug: 'mostoles',
    ciudad: 'Móstoles',
    nombre: 'Móstoles',
    title: 'Detección de Fugas en Piscinas en Móstoles | RQT Pools',
    description: '¿Pierde agua tu piscina en Móstoles? Distinguimos fuga y evaporación, localizamos el punto de pérdida y reparamos. Mantenimiento de piscinas. Tel. 678 13 70 51.',
    h1: 'Detección de fugas y mantenimiento de piscinas en Móstoles',
    intro: 'En Móstoles te ayudamos a saber si tu piscina tiene una fuga o simplemente se evapora el agua con el calor, y si es una fuga, la localizamos y la reparamos. También mantenemos piscinas de chalets, adosados y comunidades de vecinos.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina de una urbanización de Móstoles',
    incluyeTitulo: 'Qué hacemos en Móstoles',
    incluye: [
      'Diferenciar pérdida real de agua y evaporación estacional.',
      'Localizar la fuga y explicarte qué reparación necesita.',
      'Revisión de bombas, válvulas y uniones que gotean.',
      'Visita periódica con limpieza, agua y filtros.',
      'Apertura y cierre de temporada en piscinas de la zona.'
    ],
    extra: [
      {
        h2: 'Fuga o evaporación en una piscina de Móstoles',
        html: `<p class="text-muted">En los meses de más calor una piscina al sol puede bajar varios milímetros al día solo por evaporación, y más si hay viento. La mejor forma de no confundirse es medir. Deja un cubo con agua en el primer escalón, marca el nivel dentro y fuera y espera uno o dos días sin rellenar ni bañarte. Si la piscina baja más que el cubo, hay una pérdida real. Si bajan por igual, es evaporación y no hay nada que reparar.</p>
<p class="mt-4 text-muted">Una ${SV('lonas-cubiertas-piscina', 'manta térmica')} ayuda a reducir la evaporación en verano, pero no arregla una fuga: primero hay que descartar que la haya.</p>`
      },
      {
        h2: 'Piscinas en Móstoles',
        // REVISAR CARLOS: confirma que trabajáis en Parque Coimbra
        html: `<p class="text-muted">En Móstoles hay muchas urbanizaciones con piscina comunitaria y chalets y adosados con piscina privada, por ejemplo en Parque Coimbra. En las comunidades, la pérdida de agua repercute en el recibo de todos los vecinos y conviene medirla con regularidad, no esperar a que sea evidente.</p>`
      },
      {
        h2: 'Qué pasa después de localizar la fuga',
        html: `<p class="text-muted">Te explicamos por escrito qué hemos encontrado, qué hay que reparar y cuánto costará, y solo entonces actuamos. Cuando la fuga está resuelta, comprobamos que el nivel se mantiene unos días. Si quieres, seguimos con el ${SV('mantenimiento-piscinas-madrid', 'mantenimiento de la piscina')} durante la temporada.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Cuánta agua es normal que pierda mi piscina en verano?', 'Algunos milímetros al día por evaporación, según el calor, el sol y el viento. Si el nivel baja más o no deja de bajar, conviene sospechar de una fuga.'],
      ['Mi piscina en Móstoles pierde agua solo cuando funciona la depuradora, ¿qué indica?', 'Suele apuntar a una fuga en el circuito de filtrado, por ejemplo una tubería a presión o una junta de la bomba o del filtro, más que en el vaso.'],
      ['¿Cuánto cuesta localizar una fuga?', 'Depende del tipo de piscina, de lo accesible que sea la instalación y de cuánto se tarde en acotar el origen. Tras una visita te damos un presupuesto cerrado.'],
      ['¿Lleváis piscinas de comunidades en Móstoles?', 'Sí, tanto el mantenimiento semanal como la revisión de pérdidas de agua, con el administrador o el presidente como interlocutor.']
    ],
    relacionados: ['deteccion-fugas-piscina', 'lonas-cubiertas-piscina', 'mantenimiento-piscinas-comunidades'],
    presupuesto: ['Urbanización o barrio de Móstoles.', 'Milímetros que baja el nivel al día.', 'Si pierde con la depuradora en marcha, parada o en ambos casos.', 'Si es particular o de comunidad.']
  },

  // ===================== NORTE Y MADRID CAPITAL =====================
  {
    tipo: 'zona',
    grupo: 'norte',
    slug: 'alcobendas',
    ciudad: 'Alcobendas',
    nombre: 'Alcobendas',
    title: 'Mantenimiento de Piscinas en Alcobendas | RQT Pools',
    description: 'Mantenimiento de piscinas en Alcobendas y La Moraleja: chalets, comunidades, hoteles y negocios. Agua, filtros, reparaciones e invernaje. Tel. 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Alcobendas y La Moraleja',
    intro: 'RQT Pools se ocupa del mantenimiento de piscinas en Alcobendas, incluidas La Moraleja y El Soto de La Moraleja. Trabajamos para particulares, comunidades de vecinos, hoteles y negocios: limpieza periódica, tratamiento del agua, filtros y depuradoras, reparaciones e invernaje.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina comunitaria en Alcobendas con mantenimiento profesional',
    incluyeTitulo: 'Qué hacemos en Alcobendas',
    incluye: [
      'Piscinas de chalets, comunidades, hoteles y negocios.',
      'Control de la calidad del agua según el uso de cada piscina.',
      'Cambio del lecho del filtro y montaje de depuradoras más potentes.',
      'Revisión de bombas y cloradores, y búsqueda de pérdidas de agua.',
      'Apertura, cierre y lonas a medida.'
    ],
    extra: [
      {
        h2: 'Piscinas grandes en La Moraleja y comunidades en el resto de Alcobendas',
        // REVISAR CARLOS: confirma que trabajáis en La Moraleja, El Soto de La Moraleja, Fuentelucha y Arroyo de la Vega
        html: `<p class="text-muted">En La Moraleja y El Soto de La Moraleja predominan las viviendas con piscinas privadas de gran tamaño, en las que el volumen de agua y el equipo de depuración son determinantes: un filtro o una bomba pequeños para la piscina se notan enseguida en la transparencia del agua. En zonas como Fuentelucha o Arroyo de la Vega hay más comunidades de vecinos, y también hoteles y negocios con piscina de uso colectivo, sujetos a normativa sanitaria. Para estas últimas tenemos ${SV('mantenimiento-piscinas-comunidades', 'contratos específicos')}.</p>`
      },
      {
        h2: 'Alcobendas y los barrios del norte de Madrid',
        html: `<p class="text-muted">Desde Alcobendas también atendemos los barrios de piscinas comunitarias del norte de la capital: ${ZN('montecarmelo', 'Montecarmelo')}, ${ZN('sanchinarro', 'Sanchinarro')} y ${ZN('barajas', 'Barajas')}. En cada uno de ellos lo que más nos piden es el tratamiento del agua de la piscina de la comunidad. Si el servicio que quieres es solo puntual, por ejemplo una puesta a punto antes del verano o un choque tras un fin de semana de mucho uso, también lo hacemos sin necesidad de contrato.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Trabajáis en La Moraleja y El Soto de La Moraleja?', 'Sí. Damos servicio en todo Alcobendas, incluidas La Moraleja y El Soto de La Moraleja.'],
      ['¿Lleváis piscinas de hoteles y negocios en Alcobendas?', 'Sí. Ofrecemos mantenimiento para piscinas de uso colectivo, ayudando a mantener el agua dentro de los parámetros que exige la normativa sanitaria.'],
      ['¿Qué cambia entre una piscina privada grande y una de comunidad?', 'En la privada pesa más el equipo de depuración, que debe estar dimensionado al volumen. En la de comunidad pesa más el control del agua, porque entran muchos bañistas y el desinfectante se agota deprisa.'],
      ['Mi piscina es grande y el agua nunca está transparente, ¿qué puede ser?', 'Muchas veces el equipo de filtración se queda corto para el volumen de agua, o el lecho filtrante está agotado. Revisamos la instalación y te decimos si basta con cambiar la carga o conviene un equipo mayor.']
    ],
    relacionados: ['mantenimiento-piscinas-comunidades', 'instalacion-filtros-depuradoras', 'mantenimiento-piscinas-madrid'],
    presupuesto: ['Zona de Alcobendas (por ejemplo, La Moraleja).', 'Volumen aproximado del vaso.', 'Si es de un particular, una comunidad, un hotel o un negocio.', 'Fotos del cuarto de depuración.']
  },

  {
    tipo: 'zona',
    grupo: 'norte',
    areaTipo: 'Place',
    areaNombre: 'Montecarmelo, Madrid',
    slug: 'montecarmelo',
    ciudad: 'Montecarmelo',
    nombre: 'Montecarmelo',
    title: 'Control de Cloro de Piscinas en Montecarmelo | RQT Pools',
    description: 'Control de cloro y pH, tratamiento del agua y puesta a punto de piscinas para el verano en Montecarmelo (Madrid). Tel. 678 13 70 51.',
    h1: 'Tratamiento del agua y control de cloro de piscinas en Montecarmelo',
    intro: 'Montecarmelo es un barrio residencial del norte de Madrid con muchas urbanizaciones cerradas con piscina comunitaria. En RQT Pools controlamos el cloro y el pH de esas piscinas, recuperamos el agua cuando se enturbia y las ponemos a punto antes del verano.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina comunitaria de una urbanización de Montecarmelo, Madrid',
    incluyeTitulo: 'Qué hacemos en Montecarmelo',
    incluye: [
      'Medición del cloro libre, del cloro combinado, del pH y de la alcalinidad.',
      'Dosificación y corrección del desinfectante para el uso de la comunidad.',
      'Tratamiento de choque si el agua amanece turbia o verde.',
      'Puesta a punto de la piscina antes de la apertura del verano.',
      'Registro de los valores medidos para el administrador.'
    ],
    extra: [
      {
        h2: 'Control de cloro y pH en las piscinas de Montecarmelo',
        // REVISAR CARLOS: confirma que trabajáis en urbanizaciones de Montecarmelo y en Las Tablas
        html: `<p class="text-muted">La mayoría de las piscinas del barrio son comunitarias, y en ellas el cloro se consume deprisa: coinciden muchos bañistas en pocas horas, sobre todo en los fines de semana de verano. Cuando el cloro cae, aparecen el olor fuerte y los ojos irritados, que casi siempre indican cloro combinado y no exceso de cloro. Por eso medimos el cloro libre y el combinado junto al pH, y corregimos primero el pH, porque con un pH alto el cloro apenas desinfecta. Los valores de referencia están en la guía de ${SV('tratamiento-agua-piscina', 'tratamiento del agua de piscinas')}.</p>`
      },
      {
        h2: 'Puesta a punto de la piscina para el verano en Montecarmelo',
        html: `<p class="text-muted">Lo habitual es empezar entre marzo y abril, cuando todavía no hay bañistas, y tenerlo todo listo antes de que abra la comunidad. Retiramos la lona de invierno si la hay, limpiamos el vaso, comprobamos la bomba, el filtro y el clorador, recuperamos el nivel y equilibramos el agua con un tratamiento de choque. Así la piscina abre transparente y no hay que improvisar a mitad de junio. Más información en ${SV('apertura-cierre-temporada-piscina', 'apertura y cierre de temporada')}.</p>`
      },
      {
        h2: 'Montecarmelo, Las Tablas y alrededores',
        html: `<p class="text-muted">Trabajamos también en Las Tablas, junto a Montecarmelo, y en el resto del norte de la capital, como ${ZN('sanchinarro', 'Sanchinarro')} y ${ZN('barajas', 'Barajas')}. Si tu comunidad tiene un contrato de mantenimiento y no os convence, podemos hacerles una valoración de la piscina para comparar.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Cada cuánto hay que controlar el cloro de la piscina de una comunidad?', 'En temporada, como mínimo una vez por semana, y más a menudo en julio y agosto, cuando hay más bañistas. Conviene anotar los valores medidos.'],
      ['¿Por qué huele tanto a cloro la piscina de mi urbanización?', 'Normalmente por el cloro combinado, que se forma al reaccionar el cloro con la suciedad de los bañistas. Indica que falta desinfección efectiva: hay que corregir el pH y renovar el cloro, no echar más sin medir.'],
      ['¿Cuándo hay que hacer la puesta a punto de la piscina para el verano?', 'Entre marzo y abril, antes de que se abra al uso. Así hay tiempo de retirar la lona, revisar los equipos y dejar el agua estable antes del primer baño.'],
      ['¿Atendéis piscinas en Las Tablas?', 'Sí. Es una zona cercana a Montecarmelo y trabajamos en ella con el mismo servicio de tratamiento del agua y mantenimiento.']
    ],
    relacionados: ['tratamiento-agua-piscina', 'mantenimiento-piscinas-comunidades', 'apertura-cierre-temporada-piscina'],
    presupuesto: ['Nombre de la urbanización o calle en Montecarmelo.', 'Medidas del vaso y si hay piscina infantil.', 'Fecha prevista de apertura de la piscina.', 'Datos de contacto del administrador o del presidente.']
  },

  {
    tipo: 'zona',
    grupo: 'norte',
    areaTipo: 'Place',
    areaNombre: 'Sanchinarro, Madrid',
    slug: 'sanchinarro',
    ciudad: 'Sanchinarro',
    nombre: 'Sanchinarro',
    title: 'Preventivo contra Algas en Piscinas, Sanchinarro | RQT Pools',
    description: 'Tratamiento preventivo contra algas, choque para agua turbia y mantenimiento de piscinas comunitarias en Sanchinarro (Madrid). Tel. 678 13 70 51.',
    h1: 'Tratamiento preventivo contra algas y mantenimiento de piscinas en Sanchinarro',
    intro: 'Sanchinarro es un barrio del norte de Madrid con muchas urbanizaciones cerradas de piscina comunitaria. En RQT Pools aplicamos el tratamiento preventivo contra las algas y mantenemos el agua en las piscinas del barrio, y actuamos con un choque si ya se ha puesto turbia o verde.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Mantenimiento del agua de una piscina de comunidad en Sanchinarro',
    incluyeTitulo: 'Qué hacemos en Sanchinarro',
    incluye: [
      'Plan preventivo contra algas con visitas fijas en temporada.',
      'Refuerzo del tratamiento antes de olas de calor y después de tormentas.',
      'Choque y clarificado cuando el agua ya se ha enturbiado.',
      'Revisión del filtrado y lavado del filtro en cada visita.',
      'Cierre de la piscina en otoño con producto de invernaje.'
    ],
    extra: [
      {
        h2: 'Prevenir las algas en las piscinas de Sanchinarro',
        // REVISAR CARLOS: confirma que trabajáis en urbanizaciones de Sanchinarro y en Las Tablas
        html: `<p class="text-muted">Una piscina comunitaria tiene mucho más trabajo que una privada, porque el agua se ensucia y se calienta a la vez. Las algas aparecen cuando el desinfectante cae, el pH sube o el agua no circula bien en algún rincón. El preventivo consiste en vigilar esas tres cosas cada semana y en cepillar paredes y zonas muertas, además de aplicar algicida de mantenimiento cuando hace falta. Es más barato que recuperar una piscina verde: un tratamiento de choque cuesta más producto, más horas y días sin poder bañarse.</p>`
      },
      {
        h2: 'Si el agua ya está turbia o verde',
        html: `<p class="text-muted">Si llegas un lunes y el agua de la comunidad está turbia, no basta con echar cloro. Primero limpiamos el filtro y los skimmers, medimos y corregimos el pH, y después hacemos el choque con clarificante si hace falta. El detalle está en la sección de choque de ${SV('tratamiento-agua-piscina', 'tratamiento del agua de piscinas')}. Con el equipo de filtración al día, la recuperación es mucho más rápida; si el filtro está agotado, te lo diremos y, si procede, ${SV('cambio-lecho-filtrante', 'cambiaremos la arena')}.</p>`
      },
      {
        h2: 'Sanchinarro, Las Tablas y el norte de Madrid',
        html: `<p class="text-muted">Además de Sanchinarro, trabajamos en la vecina Las Tablas y en otros barrios del norte, como ${ZN('montecarmelo', 'Montecarmelo')} y ${ZN('barajas', 'Barajas')}. En todos ellos la mayor parte de las piscinas es de comunidad y se gestiona a través de un administrador de fincas.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿En qué consiste el tratamiento preventivo contra algas?', 'En mantener cada semana las condiciones en las que no crecen: desinfectante y pH en rango, filtrado suficiente, cepillado de paredes y algicida de mantenimiento si hace falta.'],
      ['¿Cuándo conviene reforzar el tratamiento contra algas?', 'Antes de una ola de calor, después de una tormenta que arrastra suciedad y tras jornadas de mucho uso. Son los momentos en los que más rápido aparecen.'],
      ['¿Qué hago si el agua de la piscina de mi comunidad amanece verde?', 'Avisa al administrador y evita el baño. Hay que limpiar el filtro, corregir el pH, hacer el tratamiento de choque y mantener la depuradora en marcha hasta que el agua quede clara.'],
      ['¿Trabajáis con administradores de fincas en Sanchinarro?', 'Sí. Podemos tratar con el administrador o el presidente para presupuestos, visitas e incidencias.']
    ],
    relacionados: ['tratamiento-agua-piscina', 'mantenimiento-piscinas-comunidades', 'cambio-lecho-filtrante'],
    presupuesto: ['Urbanización o calle de Sanchinarro.', 'Una foto del agua tal como está ahora.', 'Si ya hubo algas este año o el año pasado.', 'Contacto del administrador de la comunidad.']
  },

  {
    tipo: 'zona',
    grupo: 'norte',
    areaTipo: 'Place',
    areaNombre: 'Barajas, Madrid',
    slug: 'barajas',
    ciudad: 'Barajas',
    nombre: 'Barajas',
    title: 'Choque para Agua Turbia de Piscinas en Barajas | RQT Pools',
    description: 'Tratamiento de choque para piscinas con agua turbia en Barajas (Madrid), preventivo contra algas y mantenimiento. Tel. 678 13 70 51.',
    h1: 'Tratamiento de choque para piscinas con agua turbia en Barajas',
    intro: 'En Barajas, en chalets de Alameda de Osuna y en piscinas de comunidades, recuperamos el agua turbia o verde con un tratamiento de choque y evitamos que vuelva con un plan preventivo contra algas. También hacemos el mantenimiento habitual de la piscina.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina de un chalet en Barajas con el agua recién recuperada',
    incluyeTitulo: 'Qué hacemos en Barajas',
    incluye: [
      'Diagnóstico de por qué se ha puesto turbia el agua.',
      'Tratamiento de choque con corrección previa del pH.',
      'Plan preventivo contra algas tras la recuperación.',
      'Cambio de la arena del filtro si está agotada.',
      'Mantenimiento periódico de chalets y de comunidades.'
    ],
    extra: [
      {
        h2: 'Agua turbia en una piscina de Barajas: qué hacemos',
        // REVISAR CARLOS: confirma que trabajáis en Alameda de Osuna y en comunidades de Barajas
        html: `<p class="text-muted">Un agua turbia o lechosa casi siempre tiene detrás un filtro sucio o agotado, un pH desajustado o demasiado estabilizante. Vamos por orden: revisamos el filtro y lo lavamos, corregimos el pH, aplicamos el choque y, si hace falta, un clarificante para que el filtro retenga las partículas más finas. Después mantenemos la depuradora en marcha y medimos hasta que el agua queda estable. Un agua algo turbia puede aclararse en pocos días; una piscina muy verde necesita más. Los pasos están en ${SV('tratamiento-agua-piscina', 'tratamiento de choque para agua turbia o verde')}.</p>`
      },
      {
        h2: 'Chalets de Alameda de Osuna y comunidades de Barajas',
        html: `<p class="text-muted">En Alameda de Osuna hay chalets con piscina privada, y en el resto del distrito, comunidades con piscina compartida. En el chalet el problema suele ser la rutina: un día sin vaciar cestos o filtrar pocas horas basta para que el agua cambie. En las comunidades influye más la carga de bañistas. En los dos casos aplicamos un preventivo sencillo para no volver a empezar de cero cada verano.</p>`
      },
      {
        h2: 'Más barrios del norte',
        html: `<p class="text-muted">Barajas queda cerca de ${ZN('sanchinarro', 'Sanchinarro')} y ${ZN('montecarmelo', 'Montecarmelo')}, dos barrios donde también trabajamos, y de ${ZN('alcobendas', 'Alcobendas')}. Si tu piscina está en otro punto del norte de Madrid capital, escríbenos y vemos si llegamos.</p>`
      }
    ],
    proceso: PROCESO,
    faqs: [
      ['¿Por qué se pone turbia el agua de la piscina?', 'Lo más frecuente es un filtro sucio o con la carga agotada, un pH fuera de rango o un exceso de estabilizante que bloquea el cloro. A veces es el resultado de poca filtración en días de calor.'],
      ['¿Cuántos días tarda en aclararse el agua tras un choque?', 'Depende de lo avanzado que esté. Un agua algo turbia puede aclararse en pocos días con filtrado continuo; una piscina verde necesita más tratamientos y limpieza.'],
      ['¿Trabajáis en Alameda de Osuna y en Barajas pueblo?', 'Atendemos piscinas de chalets y de comunidades en el distrito de Barajas. Escríbenos con la dirección y te confirmamos.'],
      ['¿Es necesario vaciar la piscina para recuperar el agua?', 'Casi nunca. Se recupera limpiando, corrigiendo el pH, aplicando el choque y filtrando. Tirar el agua solo se plantea en casos extremos y se valora antes.']
    ],
    relacionados: ['tratamiento-agua-piscina', 'cambio-lecho-filtrante', 'mantenimiento-piscinas-madrid'],
    presupuesto: ['Calle o urbanización de Barajas.', 'Una foto del agua y del fondo de la piscina.', 'Desde cuándo está así el agua.', 'Si el filtro tiene arena o vidrio y cuántos años lleva.']
  }
];
