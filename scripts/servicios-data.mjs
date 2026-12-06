// Contenido de las páginas de servicio (/servicios/<slug>/).
// Edita aquí el texto y regenera con: npm run build:pages
//
// Pautas de redacción (SEO + buscadores con IA):
//  - "intro" responde en 2-3 frases a la pregunta principal. Es lo que suelen citar
//    Google y ChatGPT/Gemini/Claude, así que debe entenderse sin leer nada más.
//  - Solo datos verdaderos y comprobables. Nada de cifras o reseñas inventadas.

export const SERVICIOS = [
  {
    slug: 'mantenimiento-piscinas-madrid',
    nombre: 'Mantenimiento de piscinas',
    title: 'Mantenimiento Semanal de Piscinas en Madrid | RQT Pools',
    description: 'Mantenimiento de piscinas en Madrid: limpieza semanal, control del agua y revisión de la depuradora. Sin permanencia. Presupuesto gratis: 678 13 70 51.',
    h1: 'Mantenimiento de piscinas en Madrid',
    intro: 'RQT Pools se encarga del mantenimiento periódico de piscinas particulares y comunitarias en Madrid y alrededores. En temporada de baño hacemos una visita semanal en la que limpiamos el vaso, ajustamos la química del agua y revisamos la depuradora, para que la piscina esté siempre lista para bañarse. Sin permanencia y con presupuesto cerrado.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina particular con el agua limpia tras el mantenimiento semanal',
    incluyeTitulo: 'Qué incluye cada visita',
    incluye: [
      'Limpieza del fondo y las paredes del vaso.',
      'Limpieza de la línea de flotación.',
      'Vaciado de los cestos de los skimmers y del prefiltro de la bomba.',
      'Medición y ajuste del pH y del desinfectante (cloro o sal).',
      'Lavado y enjuague del filtro cuando lo necesita.',
      'Revisión de la bomba, la depuradora y las horas de filtrado programadas.',
      'Aviso inmediato si vemos una avería o una pérdida de agua.'
    ],
    extra: [
      {
        h2: '¿Cada cuánto hay que hacer el mantenimiento?',
        html: `<p>En temporada de baño (aproximadamente de mayo a septiembre) lo recomendable es <strong>una visita a la semana</strong>: con calor y bañistas el agua consume desinfectante muy rápido y las algas aparecen en pocos días. Fuera de temporada basta con visitas más espaciadas, según el estado de la piscina, o con un <a href="/servicios/apertura-cierre-temporada-piscina/" class="font-700 text-brandDeep underline">invernaje</a> bien hecho.</p>`
      },
      {
        h2: 'Mantenimiento en Madrid noroeste y en los barrios del norte',
        html: `<p class="text-muted">Mantenemos piscinas de chalets y comunidades en toda la zona noroeste: <a href="/zonas/madrid-noroeste/" class="font-700 text-brandDeep underline">Madrid noroeste</a> reúne <a href="/zonas/pozuelo-de-alarcon/" class="font-700 text-brandDeep underline">Pozuelo de Alarcón</a>, <a href="/zonas/las-rozas-de-madrid/" class="font-700 text-brandDeep underline">Las Rozas</a>, <a href="/zonas/majadahonda/" class="font-700 text-brandDeep underline">Majadahonda</a>, <a href="/zonas/boadilla-del-monte/" class="font-700 text-brandDeep underline">Boadilla del Monte</a> y <a href="/zonas/torrelodones/" class="font-700 text-brandDeep underline">Torrelodones</a>. En el norte de la capital trabajamos en los barrios de <a href="/zonas/montecarmelo/" class="font-700 text-brandDeep underline">Montecarmelo</a>, <a href="/zonas/sanchinarro/" class="font-700 text-brandDeep underline">Sanchinarro</a> y <a href="/zonas/barajas/" class="font-700 text-brandDeep underline">Barajas</a>, con muchas urbanizaciones de piscina comunitaria. Cada página explica lo que más nos piden en esa zona.</p>`
      },
      {
        h2: 'Calendario de una piscina en Madrid',
        html: `<div class="overflow-x-auto rounded-[1.25rem] border border-line bg-white">
  <table class="w-full text-left text-[15px]">
    <thead class="bg-tint text-ink"><tr><th class="px-5 py-3 font-700">Época</th><th class="px-5 py-3 font-700">Qué toca</th></tr></thead>
    <tbody class="divide-y divide-line text-muted">
      <tr><td class="px-5 py-3 font-600 text-ink">Marzo – abril</td><td class="px-5 py-3">Puesta a punto: retirar la lona, limpiar, revisar equipos y equilibrar el agua.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Mayo – septiembre</td><td class="px-5 py-3">Temporada de baño: mantenimiento semanal y más horas de filtrado.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Octubre – noviembre</td><td class="px-5 py-3">Invernaje: limpieza a fondo, producto de invernaje y lona de invierno.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Diciembre – febrero</td><td class="px-5 py-3">Pocas horas de filtrado, protección frente a heladas y revisiones puntuales.</td></tr>
    </tbody>
  </table>
</div>`
      }
    ],
    proceso: [
      ['Nos cuentas tu caso', 'Rellenas el cuestionario o nos llamas. Te respondemos en 24-48h laborables.'],
      ['Visitamos la piscina', 'Vemos el tamaño, el estado del agua y los equipos, y te damos un precio cerrado.'],
      ['Visitas periódicas', 'Venimos con la frecuencia acordada y te avisamos si hay algo que reparar.']
    ],
    faqs: [
      ['¿Cada cuánto hay que mantener una piscina?', 'En temporada de baño lo habitual es una visita semanal. Fuera de temporada basta con un mantenimiento más espaciado para conservar el agua en buen estado.'],
      ['¿Hay permanencia?', 'No. El servicio de mantenimiento no tiene permanencia: puedes darlo de baja cuando quieras.'],
      ['¿Cuánto cuesta el mantenimiento de una piscina en Madrid?', 'Depende del tamaño de la piscina, de la frecuencia de las visitas y del estado del agua y los equipos. Por eso damos un presupuesto cerrado y sin compromiso después de conocer tu piscina.'],
      ['¿Trabajáis también fuera de Madrid capital?', 'Sí. Damos servicio en el noroeste (Pozuelo de Alarcón, Las Rozas, Majadahonda, Boadilla del Monte y Torrelodones), en el sur (Leganés, Getafe, Alcorcón y Móstoles), en Alcobendas y en barrios del norte de Madrid como Montecarmelo, Sanchinarro y Barajas.']
    ],
    relacionados: ['tratamiento-agua-piscina', 'apertura-cierre-temporada-piscina', 'mantenimiento-piscinas-comunidades'],
    presupuesto: ['Localidad y, si es una urbanización, cuál.', 'Medidas aproximadas de la piscina (largo, ancho y profundidad).', 'Si es particular o de comunidad.', 'Si se desinfecta con cloro o con sal.', 'La frecuencia de visitas que te interesa.', 'Fotos de la piscina y del cuarto de depuración.']
  },

  {
    slug: 'tratamiento-agua-piscina',
    nombre: 'Tratamiento del agua',
    title: 'Tratamiento de Choque para Piscinas en Madrid | RQT Pools',
    description: 'Tratamiento del agua de piscinas en Madrid: choque para agua turbia o verde, preventivo contra algas y control de cloro y pH. Tel. 678 13 70 51.',
    h1: 'Tratamiento de choque y del agua de piscinas en Madrid',
    intro: 'Un agua bien tratada es transparente, no irrita los ojos ni la piel y no deja crecer algas. En RQT Pools medimos y ajustamos el pH, el desinfectante (cloro o sal) y la alcalinidad, y si el agua ya está verde o turbia aplicamos un tratamiento de choque para recuperarla. Trabajamos en Madrid y alrededores, en chalets y en piscinas de comunidad.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Agua de piscina transparente y equilibrada',
    incluyeTitulo: 'Qué hacemos',
    incluye: [
      'Análisis del agua: pH, cloro libre, alcalinidad y, en piscinas de sal, nivel de sal.',
      'Ajuste del pH y del desinfectante con productos profesionales.',
      'Tratamiento de choque para agua verde, turbia o con algas.',
      'Revisión del filtrado: sin buena filtración ningún producto funciona.',
      'Control del clorador salino en piscinas de sal.'
    ],
    extra: [
      {
        h2: 'Valores de referencia del agua',
        html: `<p>Estos son los rangos orientativos que buscamos en cada visita. En piscinas de uso colectivo se aplican además los límites del Real Decreto 742/2013.</p>
<div class="mt-5 overflow-x-auto rounded-[1.25rem] border border-line bg-white">
  <table class="w-full text-left text-[15px]">
    <thead class="bg-tint text-ink"><tr><th class="px-5 py-3 font-700">Parámetro</th><th class="px-5 py-3 font-700">Rango orientativo</th><th class="px-5 py-3 font-700">Si se sale del rango</th></tr></thead>
    <tbody class="divide-y divide-line text-muted">
      <tr><td class="px-5 py-3 font-600 text-ink">pH</td><td class="px-5 py-3">7,2 – 7,6</td><td class="px-5 py-3">Con pH alto el cloro pierde eficacia; con pH bajo el agua irrita y corroe.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Cloro libre</td><td class="px-5 py-3">0,5 – 2 mg/L</td><td class="px-5 py-3">Por debajo aparecen algas y bacterias; por encima, irritación.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Alcalinidad total</td><td class="px-5 py-3">80 – 120 mg/L</td><td class="px-5 py-3">Si es baja el pH sube y baja sin control.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Ácido isocianúrico</td><td class="px-5 py-3">Máx. 75 mg/L</td><td class="px-5 py-3">En exceso «bloquea» el cloro y el agua se enturbia.</td></tr>
    </tbody>
  </table>
</div>`
      },
      {
        h2: 'Problemas habituales y su causa',
        html: `<ul class="space-y-3 text-muted">
  <li><strong class="text-ink">Agua verde:</strong> algas por falta de desinfectante, pH alto, poco filtrado o mucho calor.</li>
  <li><strong class="text-ink">Agua turbia o lechosa:</strong> filtro sucio o con el <a href="/servicios/cambio-lecho-filtrante/" class="font-700 text-brandDeep underline">lecho filtrante</a> agotado, pH desequilibrado o exceso de estabilizante.</li>
  <li><strong class="text-ink">Olor fuerte a cloro y ojos rojos:</strong> suele indicar cloro combinado (cloraminas), es decir, falta de desinfección efectiva, no exceso de cloro.</li>
  <li><strong class="text-ink">Manchas o cal en las paredes:</strong> agua dura y pH alto.</li>
</ul>`
      },
      {
        h2: 'Tratamiento de choque para agua turbia o verde',
        html: `<p class="text-muted">Echar cloro sin más rara vez arregla una piscina turbia. Primero buscamos la causa (filtrado corto, filtro sucio o agotado, pH desajustado, exceso de estabilizante) y después actuamos en este orden:</p>
<ol class="mt-4 space-y-3 text-muted">
  <li><strong class="text-ink">1.</strong> Limpiamos skimmers, prefiltro y fondo, y lavamos el filtro para que filtre bien desde el principio.</li>
  <li><strong class="text-ink">2.</strong> Corregimos el pH antes de clorar, porque con pH alto el cloro apenas desinfecta.</li>
  <li><strong class="text-ink">3.</strong> Aplicamos la cloración de choque y, si el agua está turbia, un clarificante o floculante que ayude al filtro a retener las partículas finas.</li>
  <li><strong class="text-ink">4.</strong> Mantenemos la depuradora en marcha y volvemos a medir hasta que el desinfectante se estabiliza y el agua queda transparente.</li>
</ol>
<p class="mt-4 text-muted">El tiempo de recuperación depende de lo avanzado que esté el problema: un agua algo turbia puede aclararse en pocos días, y una piscina muy verde necesita más tratamientos y limpieza. Si el filtro lleva años sin renovarse, puede hacer falta un <a href="/servicios/cambio-lecho-filtrante/" class="font-700 text-brandDeep underline">cambio de arena o vidrio</a>.</p>`
      },
      {
        h2: 'Tratamiento preventivo contra algas',
        html: `<p class="text-muted">Es mucho más barato evitar las algas que eliminarlas. El tratamiento preventivo consiste en mantener cada semana las condiciones en las que las algas no prosperan:</p>
<ul class="mt-4 space-y-3 text-muted">
  <li>• Desinfectante en su rango y pH estable, con la alcalinidad controlada.</li>
  <li>• Horas de filtrado suficientes para el calor y el uso de la piscina.</li>
  <li>• Cepillado de paredes y rincones donde el agua circula peor.</li>
  <li>• Algicida de mantenimiento cuando la piscina lo necesita, sin abusar de él.</li>
  <li>• Dosis de refuerzo antes de una ola de calor, tras una tormenta o después de un uso intenso.</li>
</ul>`
      },
      {
        h2: 'Control de cloro y pH',
        html: `<p class="text-muted">El cloro y el pH son los dos parámetros que más cambian de una semana a otra. Medimos el cloro libre y el combinado, el pH y la alcalinidad, y ajustamos solo lo necesario. Si el pH está fuera de rango, el cloro pierde eficacia aunque haya mucho en el agua; por eso se corrige primero. En las piscinas de sal el clorador produce el cloro, pero el pH tiende a subir y el nivel de sal y el estado de la célula también hay que controlarlos. Los rangos orientativos están en la tabla de arriba.</p>`
      },
      {
        h2: 'Tratamiento del agua en piscinas de comunidad',
        html: `<p class="text-muted">En una piscina comunitaria entran muchos bañistas a la vez y el desinfectante se consume deprisa, sobre todo en julio y agosto. Además, las piscinas de uso colectivo están sujetas al Real Decreto 742/2013, que establece los criterios técnico-sanitarios de las piscinas, y a la normativa autonómica. En la práctica significa llevar un control periódico del agua con registro de los valores. Los requisitos concretos dependen del tipo de piscina, y la responsabilidad recae en el titular de la piscina, por lo que conviene un servicio que mida con regularidad y deje constancia. Más detalles en nuestro servicio para <a href="/servicios/mantenimiento-piscinas-comunidades/" class="font-700 text-brandDeep underline">comunidades de vecinos</a>.</p>`
      }
    ],
    proceso: [
      ['Análisis', 'Medimos los parámetros del agua y revisamos el filtrado.'],
      ['Corrección', 'Ajustamos pH y desinfectante o aplicamos un tratamiento de choque.'],
      ['Seguimiento', 'Volvemos a medir hasta que el agua queda estable y transparente.']
    ],
    faqs: [
      ['¿Por qué se pone verde el agua de la piscina?', 'Por la proliferación de algas, que aparece cuando falta desinfectante, el pH está alto, el filtrado es insuficiente o hace mucho calor. Se recupera con un tratamiento de choque y corrigiendo la causa.'],
      ['¿Qué pH debe tener el agua de la piscina?', 'Entre 7,2 y 7,6. Es el rango en el que el cloro trabaja bien y el agua no irrita los ojos ni la piel.'],
      ['Si huele mucho a cloro, ¿es que hay demasiado?', 'Normalmente no. El olor fuerte procede del cloro combinado (cloraminas), que se forma cuando el cloro reacciona con la suciedad de los bañistas. Indica que hace falta más desinfección efectiva.'],
      ['¿Una piscina de sal también necesita mantenimiento?', 'Sí. El clorador salino produce cloro a partir de la sal, pero hay que controlar el pH (tiende a subir), el nivel de sal y limpiar la célula de cal periódicamente.'],
      ['¿Cómo se recupera una piscina con agua turbia?', 'Se busca la causa (filtro sucio, pH alto, poco filtrado), se corrige el pH, se aplica un tratamiento de choque con clarificante si hace falta y se mantiene la depuradora en marcha hasta que el agua queda transparente.'],
      ['¿Qué es un tratamiento preventivo contra algas?', 'Es mantener el agua en las condiciones en las que las algas no crecen (desinfectante y pH en rango, filtrado suficiente, cepillado) y reforzarlo antes del calor intenso. Evita tener que hacer después un tratamiento de choque.'],
      ['¿Cada cuánto hay que controlar el cloro y el pH?', 'En temporada de baño, como mínimo una vez por semana, y con más frecuencia en piscinas de comunidad o con mucho calor. En una piscina de uso colectivo conviene además anotar los valores medidos.']
    ],
    relacionados: ['mantenimiento-piscinas-madrid', 'cambio-lecho-filtrante', 'reparacion-equipos-piscina'],
    presupuesto: ['Una foto del agua tal como está ahora.', 'Si la piscina es de cloro o de sal.', 'Los últimos valores de pH y cloro, si los mides.', 'Medidas aproximadas de la piscina.', 'Desde cuándo está así el agua.']
  },

  {
    slug: 'cambio-lecho-filtrante',
    nombre: 'Cambio de lecho filtrante',
    title: 'Cambio de Arena del Filtro de Piscina en Madrid | RQT Pools',
    description: 'Cambio de arena del filtro de la piscina en Madrid (lecho filtrante de arena o vidrio): cuándo hacerlo y señales. Presupuesto gratis: 678 13 70 51.',
    h1: 'Cambio de arena del filtro de la piscina en Madrid',
    intro: 'El cambio de arena del filtro es la sustitución del lecho filtrante, la carga de arena o vidrio que hay dentro del filtro de la piscina y que retiene la suciedad del agua. Trabajamos en Madrid y alrededores. El lecho de arena o vidrio que hay dentro del filtro de la piscina y que retiene la suciedad del agua. Con los años se compacta y deja de filtrar bien, por lo que suele cambiarse cada 3-5 años si es arena y cada 6-10 años si es vidrio. En RQT Pools vaciamos el filtro, lo limpiamos, revisamos sus piezas interiores y lo rellenamos con carga nueva, sin necesidad de vaciar la piscina.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Piscina con el filtro recién revisado y el agua transparente',
    incluyeTitulo: 'Cómo hacemos el cambio',
    incluye: [
      'Revisión previa del filtro, el manómetro y la válvula selectora.',
      'Vaciado completo de la carga antigua.',
      'Limpieza del interior del filtro y revisión de las crepinas (difusores).',
      'Carga nueva por capas: grava de soporte y arena de sílex o vidrio filtrante.',
      'Puesta en marcha con lavado y enjuague, y comprobación de la presión.'
    ],
    extra: [
      {
        h2: 'Señales de que hay que cambiarlo',
        html: `<ul class="space-y-3 text-muted">
  <li>• El agua sigue turbia aunque el pH y el cloro estén bien.</li>
  <li>• Tienes que lavar el filtro mucho más a menudo que antes.</li>
  <li>• La presión del manómetro sube muy rápido después de lavarlo.</li>
  <li>• Aparece arena en el fondo de la piscina (puede haber una crepina rota).</li>
  <li>• Han pasado más de 3-5 años (arena) o 6-10 años (vidrio) desde el último cambio.</li>
</ul>`
      },
      {
        h2: '¿Cada cuánto se cambia cada tipo de carga?',
        html: `<p class="text-muted">Duración orientativa con un uso normal y lavados a contracorriente regulares. En piscinas comunitarias, con mucho uso en verano, conviene revisarla antes.</p>
<div class="mt-5 overflow-x-auto rounded-[1.25rem] border border-line bg-white">
  <table class="w-full text-left text-[15px]">
    <thead class="bg-tint text-ink"><tr><th class="px-5 py-3 font-700">Tipo de carga</th><th class="px-5 py-3 font-700">Cambio orientativo</th><th class="px-5 py-3 font-700">Ventajas</th></tr></thead>
    <tbody class="divide-y divide-line text-muted">
      <tr><td class="px-5 py-3 font-600 text-ink">Arena de sílex</td><td class="px-5 py-3">Cada 3 – 5 años</td><td class="px-5 py-3">La más económica y la más habitual.</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Vidrio filtrante</td><td class="px-5 py-3">Cada 6 – 10 años</td><td class="px-5 py-3">Filtra más fino, se apelmaza menos y necesita menos lavados (ahorra agua).</td></tr>
      <tr><td class="px-5 py-3 font-600 text-ink">Vidrio activado (tipo AFM)</td><td class="px-5 py-3">Más de 10 años, según el fabricante</td><td class="px-5 py-3">La de mayor duración y la que mejor resiste la formación de biofilm; es la más cara.</td></tr>
    </tbody>
  </table>
</div>
<p class="mt-4 text-muted">Al cambiar la carga revisamos también las crepinas y el colector del filtro: si alguna está rota, la arena acaba saliendo al fondo de la piscina.</p>`
      }
    ],
    proceso: [
      ['Revisión', 'Comprobamos el filtro y te decimos si compensa cambiar la carga.'],
      ['Cambio', 'Vaciamos, limpiamos y rellenamos el filtro con la carga elegida.'],
      ['Puesta en marcha', 'Lavamos, enjuagamos y dejamos la depuradora funcionando.']
    ],
    faqs: [
      ['¿Cada cuánto hay que cambiar el lecho filtrante de la piscina?', 'Depende de la carga: la arena de sílex se cambia cada 3-5 años, el vidrio filtrante cada 6-10 años y el vidrio activado tipo AFM dura más de 10 años según el fabricante. El uso de la piscina y los lavados del filtro también influyen. Lo revisamos sin compromiso.'],
      ['¿Hay que vaciar la piscina para cambiar la arena del filtro?', 'No. El cambio se hace en el filtro, con la depuradora parada y las válvulas cerradas. La piscina se puede seguir usando en cuanto el equipo vuelve a funcionar.'],
      ['¿Cuánto cuesta cambiar la arena del filtro de una piscina?', 'Depende del tamaño del filtro (cuántos kilos de carga lleva), del tipo de carga que elijas (arena o vidrio) y del estado de las piezas interiores. Con el diámetro o el modelo del filtro te damos un precio cerrado.'],
      ['¿Es mejor la arena o el vidrio para el filtro?', 'El vidrio filtra más fino, dura el doble o más (6-10 años frente a 3-5 de la arena) y necesita menos lavados, pero cuesta más. La arena de sílex es más económica. Te recomendamos uno u otro según el uso de tu piscina.']
    ],
    relacionados: ['instalacion-filtros-depuradoras', 'tratamiento-agua-piscina', 'reparacion-equipos-piscina'],
    presupuesto: ['El diámetro o el modelo del filtro (viene en la etiqueta).', 'La carga que tiene ahora: arena, vidrio u otra.', 'Cuántos años lleva sin cambiarse.', 'Una foto del filtro con el manómetro.']
  },

  {
    slug: 'instalacion-filtros-depuradoras',
    nombre: 'Filtros y depuradoras',
    title: 'Filtros y Depuradoras de Piscina en Madrid | RQT Pools',
    description: 'Instalación y sustitución de filtros, bombas y depuradoras de piscina en Madrid. Te asesoramos según el volumen de tu piscina. Tel. 678 13 70 51.',
    h1: 'Instalación de filtros y depuradoras de piscina',
    intro: 'En RQT Pools instalamos y sustituimos bombas, filtros y depuradoras completas en Madrid y alrededores. Si tu equipo es antiguo, hace ruido o no consigue dejar el agua limpia, te asesoramos para elegir uno adecuado al volumen de tu piscina y lo dejamos instalado, programado y funcionando.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Piscina con sistema de filtración y depuradora en funcionamiento',
    incluyeTitulo: 'Qué instalamos',
    incluye: [
      'Bombas de piscina, incluidas las de velocidad variable, que consumen menos.',
      'Filtros de arena o vidrio dimensionados para tu piscina.',
      'Depuradoras completas: bomba, filtro, válvula selectora y conexiones.',
      'Cuadro eléctrico y programación de las horas de filtrado.',
      'Sustitución de equipos antiguos por modelos más eficientes.'
    ],
    extra: [
      {
        h2: 'Cuándo conviene cambiar el equipo',
        html: `<ul class="space-y-3 text-muted">
  <li>• La bomba hace ruido, se calienta o salta el diferencial.</li>
  <li>• Hay fugas en la bomba o en la válvula selectora.</li>
  <li>• El filtro es demasiado pequeño y el agua no se limpia.</li>
  <li>• El equipo tiene muchos años y las reparaciones ya no compensan.</li>
</ul>
<p class="mt-4 text-muted">Si el problema tiene arreglo, te lo decimos: a veces basta con una <a href="/servicios/reparacion-equipos-piscina/" class="font-700 text-brandDeep underline">reparación</a> o un <a href="/servicios/cambio-lecho-filtrante/" class="font-700 text-brandDeep underline">cambio del lecho filtrante</a>.</p>`
      }
    ],
    proceso: [
      ['Valoración', 'Calculamos el volumen de la piscina y revisamos la instalación actual.'],
      ['Propuesta', 'Te recomendamos el equipo adecuado con un precio cerrado.'],
      ['Instalación', 'Montamos, conectamos, programamos y comprobamos que todo funciona.']
    ],
    faqs: [
      ['¿Instaláis depuradoras y filtros nuevos?', 'Sí, instalamos bombas, depuradoras y sistemas de filtración nuevos, además de sustituir equipos antiguos por modelos más eficientes.'],
      ['¿Cuántas horas al día hay que filtrar la piscina?', 'Una regla orientativa en verano es filtrar tantas horas como la mitad de la temperatura del agua (por ejemplo, 13 horas con el agua a 26 °C). Depende también del tamaño del equipo y del uso de la piscina.'],
      ['¿Merece la pena una bomba de velocidad variable?', 'Suele compensar en piscinas que filtran muchas horas, porque a baja velocidad consume bastante menos electricidad que una bomba convencional y hace menos ruido.']
    ],
    relacionados: ['cambio-lecho-filtrante', 'reparacion-equipos-piscina', 'mantenimiento-piscinas-madrid'],
    presupuesto: ['Medidas o volumen de la piscina.', 'Fotos del cuarto de depuración y de las placas de características de la bomba y el filtro.', 'Cuántas horas al día filtras.', 'Qué problema notas con el equipo actual.']
  },

  {
    slug: 'lonas-cubiertas-piscina',
    nombre: 'Lonas y cubiertas',
    title: 'Lonas para Piscinas a Medida en Madrid | RQT Pools',
    description: 'Lonas de invierno, cubiertas de verano y mantas térmicas para piscinas a medida en Madrid, fabricadas e instaladas. Presupuesto gratis: 678 13 70 51.',
    h1: 'Lonas y cubiertas para piscinas a medida en Madrid',
    intro: 'En RQT Pools suministramos e instalamos lonas y cubiertas para piscina hechas a medida en Madrid. Las lonas de invierno protegen la piscina cuando no se usa y reducen el mantenimiento; las cubiertas de verano y mantas térmicas reducen la evaporación y conservan el calor del agua.',
    imagen: 'cta-atardecer.webp', imagenSize: [1600, 1067],
    imagenAlt: 'Piscina al atardecer protegida con cubierta a medida',
    incluyeTitulo: 'Tipos de lonas y cubiertas',
    incluye: [
      'Lona de invierno: opaca, impide que entren hojas, suciedad y luz, y frena la aparición de algas.',
      'Cubierta de verano o manta térmica: retiene el calor del agua y reduce la evaporación.',
      'Fabricación a medida según la forma y el tamaño de tu piscina.',
      'Instalación y anclajes por nuestro equipo.'
    ],
    extra: [
      {
        h2: 'Qué tenemos en cuenta para hacerla a medida',
        html: `<p class="text-muted">Una lona a medida solo funciona si encaja con el vaso. Antes de encargarla anotamos la forma de la piscina (rectangular, ovalada o libre), si tiene escalera romana, cascada o rincones, cómo es el borde y dónde se pueden fijar los anclajes: suelo de obra, césped u otro. Con eso la lona queda tensa, no acumula agua y no deja huecos por los que entren hojas.</p>`
      },
      {
        h2: '¿Para qué sirve cada una?',
        html: `<div class="grid gap-4 sm:grid-cols-2">
  <div class="rounded-[1.25rem] border border-line bg-white p-5"><h3 class="font-display text-lg font-700">Lona de invierno</h3><p class="mt-2 text-sm text-muted">Se coloca en otoño, después del <a href="/servicios/apertura-cierre-temporada-piscina/" class="font-700 text-brandDeep underline">invernaje</a>, y se retira en primavera. Mantiene el agua más limpia y facilita mucho la apertura de la temporada.</p></div>
  <div class="rounded-[1.25rem] border border-line bg-white p-5"><h3 class="font-display text-lg font-700">Manta térmica</h3><p class="mt-2 text-sm text-muted">Se usa en temporada de baño cuando la piscina no está en uso. Conserva el calor del sol, reduce la evaporación y el consumo de productos químicos.</p></div>
</div>`
      }
    ],
    proceso: [
      ['Medición', 'Medimos tu piscina y te enseñamos las opciones.'],
      ['Fabricación', 'Encargamos la lona o cubierta a la medida exacta.'],
      ['Instalación', 'La colocamos con sus anclajes y te explicamos cómo usarla.']
    ],
    faqs: [
      ['¿Suministráis lonas y cubiertas para piscina?', 'Sí. Ofrecemos lonas de invierno, cubiertas de verano y mantas térmicas, hechas a medida e instaladas por nuestro equipo.'],
      ['¿Hacéis lonas para piscinas a medida en Madrid?', 'Sí. Medimos tu piscina, encargamos la lona o la cubierta a la medida exacta y la instalamos con sus anclajes en Madrid y alrededores. Sirve para piscinas rectangulares, ovaladas o de forma libre.'],
      ['¿Cuándo se pone la lona de invierno?', 'En otoño, cuando termina la temporada de baño y después de hacer el invernaje de la piscina. Se retira en primavera, antes de ponerla a punto.'],
      ['¿Una manta térmica calienta la piscina?', 'No calienta por sí misma, pero conserva el calor que el agua recibe del sol y evita que se pierda por la noche y por evaporación.']
    ],
    relacionados: ['apertura-cierre-temporada-piscina', 'mantenimiento-piscinas-madrid', 'mantenimiento-piscinas-comunidades'],
    presupuesto: ['Medidas y forma de la piscina.', 'Si tiene escalera de obra, cascada u otros obstáculos.', 'Qué tipo de cubierta buscas (de invierno o manta térmica).', 'Fotos de la piscina y su perímetro.']
  },

  {
    slug: 'reparacion-equipos-piscina',
    nombre: 'Reparación de equipos',
    title: 'Reparación de Bombas de Piscina en Madrid | RQT Pools',
    description: 'Reparación de bombas, depuradoras, filtros y cloradores salinos de piscina en Madrid. Diagnóstico y presupuesto sin compromiso. Tel. 678 13 70 51.',
    h1: 'Reparación de bombas y equipos de piscina',
    intro: 'En RQT Pools diagnosticamos y reparamos averías en bombas, depuradoras, filtros y cloradores salinos de piscinas en Madrid. Si la bomba no arranca, hace ruido o pierde agua, o el clorador salino marca un error, revisamos el equipo y te decimos con claridad si compensa repararlo o sustituirlo.',
    imagen: 'tecnicos.webp', imagenSize: [1000, 667],
    imagenAlt: 'Equipos de depuración de piscina revisados por un técnico',
    incluyeTitulo: 'Averías que reparamos',
    incluye: [
      'Bomba que no arranca, se para o hace saltar el diferencial.',
      'Bomba ruidosa o que pierde agua por el cierre mecánico.',
      'Bomba que no ceba o en la que entra aire.',
      'Válvula selectora que pierde agua o funciona mal.',
      'Filtro con presión anormal en el manómetro.',
      'Clorador salino que no produce cloro o muestra un error.'
    ],
    extra: [
      {
        h2: '¿Reparar o sustituir?',
        html: `<p class="text-muted">Muchas averías se solucionan cambiando una pieza (rodamientos, cierre mecánico, condensador, juntas o la célula del clorador). Cuando el equipo es muy antiguo o la reparación cuesta casi lo mismo que uno nuevo, te lo decimos y te proponemos una <a href="/servicios/instalacion-filtros-depuradoras/" class="font-700 text-brandDeep underline">sustitución por un modelo más eficiente</a>.</p>`
      }
    ],
    proceso: [
      ['Diagnóstico', 'Revisamos el equipo y localizamos la causa de la avería.'],
      ['Presupuesto', 'Te explicamos las opciones y el precio antes de tocar nada.'],
      ['Reparación', 'Reparamos o sustituimos y comprobamos que todo funciona.']
    ],
    faqs: [
      ['¿Por qué hace ruido la bomba de la piscina?', 'Las causas más habituales son rodamientos desgastados, entrada de aire en el circuito, un prefiltro obstruido o falta de agua en la bomba. Conviene revisarla pronto para evitar que se queme el motor.'],
      ['¿Por qué el clorador salino no produce cloro?', 'Suele deberse a una célula incrustada de cal, a un nivel de sal bajo o a una célula que ha llegado al final de su vida útil. Revisamos el equipo y te decimos qué necesita.'],
      ['¿Reparáis equipos de cualquier marca?', 'Revisamos bombas, filtros, depuradoras y cloradores salinos de las marcas habituales. Si hay que pedir una pieza, te lo indicamos en el presupuesto.']
    ],
    relacionados: ['instalacion-filtros-depuradoras', 'deteccion-fugas-piscina', 'cambio-lecho-filtrante'],
    presupuesto: ['Qué equipo falla y su marca y modelo (foto de la placa).', 'Qué hace: ruido, no arranca, pierde agua o muestra un error.', 'Desde cuándo pasa.', 'Un vídeo corto si el problema es un ruido.']
  },

  {
    slug: 'deteccion-fugas-piscina',
    nombre: 'Detección de fugas',
    title: 'Detección de Fugas en Piscinas en Madrid | RQT Pools',
    description: '¿Tu piscina pierde agua? Detectamos y reparamos fugas en el vaso, tuberías y equipos en Madrid, sin vaciar cuando se puede. Tel. 678 13 70 51.',
    h1: 'Detección y reparación de fugas en piscinas en Madrid',
    intro: 'Si tu piscina pierde más agua de lo normal, puede haber una fuga en el vaso, en las tuberías o en los equipos de depuración. En RQT Pools comprobamos primero si la pérdida es evaporación o una fuga real, localizamos el punto exacto y lo reparamos, en Madrid y alrededores, sin vaciar la piscina siempre que el caso lo permite.',
    imagen: 'servicio-particular.webp', imagenSize: [900, 600],
    imagenAlt: 'Piscina revisada para detectar pérdidas de agua',
    incluyeTitulo: 'Dónde suelen estar las fugas',
    incluye: [
      'Skimmers, boquillas de impulsión y sumideros.',
      'Focos y pasamuros.',
      'Tuberías enterradas del circuito de depuración.',
      'Bomba, filtro, válvula selectora y juntas del cuarto de depuración.',
      'Grietas, juntas deterioradas o revestimiento dañado en el vaso.'
    ],
    extra: [
      {
        h2: 'Señales de que tu piscina pierde agua',
        html: `<ul class="space-y-3 text-muted">
  <li>• Tienes que rellenar la piscina con mucha más frecuencia que otros años o el llenado automático no para.</li>
  <li>• El nivel baja de forma constante, también en días sin calor ni viento.</li>
  <li>• La factura del agua ha subido sin motivo claro.</li>
  <li>• Hay humedad, césped muy verde o charcos junto al vaso, en el solado o en el cuarto de depuración.</li>
  <li>• Aparecen grietas, baldosas o gresite sueltos, o la bomba aspira aire.</li>
</ul>`
      },
      {
        h2: '¿Fuga o evaporación? La prueba del cubo',
        html: `<p class="text-muted">Es normal que en verano la piscina pierda algunos milímetros de agua al día por evaporación. Para saber si hay una fuga, puedes hacer esta prueba:</p>
<ol class="mt-4 space-y-3 text-muted">
  <li><strong class="text-ink">1.</strong> Llena un cubo con agua de la piscina y colócalo en el primer escalón, de forma que quede sumergido parcialmente.</li>
  <li><strong class="text-ink">2.</strong> Marca el nivel del agua dentro del cubo y el nivel de la piscina por fuera.</li>
  <li><strong class="text-ink">3.</strong> Espera 24-48 horas sin bañarte y sin rellenar la piscina.</li>
  <li><strong class="text-ink">4.</strong> Si el nivel de la piscina ha bajado claramente más que el del cubo, hay una fuga.</li>
</ol>
<p class="mt-4 text-muted">Repite la prueba una segunda vez con la depuradora parada: si la pérdida cambia entre una y otra, el origen suele estar en el circuito de depuración y no en el vaso.</p>`
      },
      {
        h2: 'Cómo localizamos la fuga',
        // REVISAR CARLOS: equipos que usáis (geófono, cámara de inspección, gas trazador...). Ahora el texto solo habla de "las pruebas habituales"; si usáis equipos concretos, añádelos aquí.
        html: `<p class="text-muted">Una vez confirmada la fuga, aplicamos las pruebas habituales para acotar el origen antes de abrir nada:</p>
<ul class="mt-4 space-y-3 text-muted">
  <li>• <strong class="text-ink">Observar hasta dónde baja el agua.</strong> Si el nivel se detiene siempre a la altura de una pieza (skimmer, foco, boquilla), el fallo está en esa pieza o en su junta con el vaso.</li>
  <li>• <strong class="text-ink">Revisar las piezas empotradas</strong> y el estado de las juntas y del revestimiento.</li>
  <li>• <strong class="text-ink">Probar las tuberías por tramos</strong> (aspiración, impulsión, retorno) para ver cuál no mantiene la presión.</li>
  <li>• <strong class="text-ink">Inspeccionar el cuarto de depuración:</strong> bomba, filtro, válvulas y uniones.</li>
</ul>
<p class="mt-4 text-muted">Con el punto localizado, te explicamos qué hay que reparar y cuánto costará antes de empezar.</p>`
      },
      {
        h2: 'Fugas en piscinas de hormigón, gresite y otros vasos',
        html: `<p class="text-muted">El tipo de vaso condiciona dónde buscar. En una <strong class="text-ink">piscina de hormigón con gresite</strong> la pérdida suele estar en las juntas entre piezas y vaso, en fisuras por dilataciones o en zonas donde el revestimiento se ha desprendido. En una de <strong class="text-ink">liner o poliéster</strong> se revisan además roturas del propio revestimiento y las uniones con skimmers y boquillas. En cualquier caso, las tuberías enterradas y las piezas empotradas son los puntos que más se repiten, y una fisura en el vaso suele ser la última explicación, después de descartar esas.</p>`
      },
      {
        h2: 'Reparar una fuga sin vaciar la piscina',
        html: `<p class="text-muted">Vaciar una piscina no es lo primero que hay que hacer, y muchas veces no hace falta. Una fuga en las tuberías o en el cuarto de depuración se repara sin tocar el agua del vaso. Si el fallo está en una pieza empotrada, normalmente basta con bajar el nivel hasta por debajo de ella, no con vaciar todo. Cuando el vaso se vacía por completo conviene hacerlo con criterio, porque un vaso de obra sin agua puede sufrir con el sol y con la presión del terreno (lo explicamos en la sección sobre <a href="/zonas/madrid-noroeste/" class="font-700 text-brandDeep underline">vaciar o desaguar la piscina</a>). Mientras llega la revisión, no vacíes la piscina y apunta cada día cuánto baja el nivel: es un dato muy útil para localizar el origen.</p>`
      },
      {
        h2: 'Detección de fugas en tu zona',
        html: `<p class="text-muted">Es lo que más nos piden en el sur de Madrid: damos servicio en <a href="/zonas/leganes/" class="font-700 text-brandDeep underline">Leganés</a>, <a href="/zonas/getafe/" class="font-700 text-brandDeep underline">Getafe</a>, <a href="/zonas/alcorcon/" class="font-700 text-brandDeep underline">Alcorcón</a> y <a href="/zonas/mostoles/" class="font-700 text-brandDeep underline">Móstoles</a>, y también en <a href="/zonas/torrelodones/" class="font-700 text-brandDeep underline">Torrelodones</a> y en el resto de Madrid y alrededores.</p>`
      }
    ],
    proceso: [
      ['Comprobación', 'Confirmamos que la pérdida no es solo evaporación.'],
      ['Localización', 'Revisamos el vaso, las piezas empotradas, el circuito y los equipos para encontrar el origen.'],
      ['Reparación', 'Reparamos la fuga y comprobamos que el nivel se mantiene.']
    ],
    faqs: [
      ['Mi piscina pierde agua en Madrid, ¿qué hago?', 'Primero comprueba si es evaporación con la prueba del cubo. Si baja más que el cubo, no vacíes la piscina: apunta cuánto baja al día, avísanos y la revisamos para localizar el origen.'],
      ['¿Cómo sé si mi piscina tiene una fuga?', 'Haz la prueba del cubo: coloca un cubo con agua en el escalón, marca ambos niveles y compáralos a las 24-48 horas. Si la piscina baja bastante más que el cubo, hay una fuga.'],
      ['¿Se puede reparar una fuga sin vaciar la piscina?', 'En muchos casos sí. Las fugas del circuito y del cuarto de depuración se arreglan sin tocar el agua del vaso, y las de piezas empotradas suelen requerir solo bajar el nivel por debajo de la pieza. Cuando la causa es el propio vaso, depende del daño.'],
      ['¿Cómo se detecta una fuga en una piscina de hormigón o de gresite?', 'Se confirma que es fuga y no evaporación, se observa a qué altura se detiene el agua, se revisan juntas y piezas empotradas y se prueban las tuberías por tramos. Una fisura en el vaso suele ser la última explicación, después de descartar esas otras opciones.'],
      ['¿Cuánta agua pierde una piscina por evaporación?', 'Depende del calor, el viento y el sol, pero en verano es normal perder algunos milímetros al día. Pérdidas mayores o constantes suelen indicar una fuga.'],
      ['¿Dónde suelen estar las fugas de una piscina?', 'Lo más habitual es en las piezas empotradas (skimmers, boquillas, focos), en las tuberías del circuito de depuración y en los equipos. Las grietas en el vaso son menos frecuentes.']
    ],
    relacionados: ['reparacion-equipos-piscina', 'mantenimiento-piscinas-madrid', 'mantenimiento-piscinas-comunidades'],
    presupuesto: ['Cuántos milímetros o centímetros baja el nivel al día.', 'El resultado de la prueba del cubo, si la has hecho.', 'Si baja igual con la depuradora parada que en marcha.', 'Si el vaso es de hormigón con gresite, de liner o de poliéster.', 'Fotos de humedades, grietas o charcos que hayas visto.']
  },

  {
    slug: 'apertura-cierre-temporada-piscina',
    nombre: 'Apertura y cierre de temporada',
    title: 'Invernaje y Puesta a Punto de Piscinas en Madrid | RQT Pools',
    description: 'Cierre de temporada (invernaje) y apertura de piscinas en Madrid. Qué incluye, cuándo hacerlo y cómo evitar el agua verde en primavera. Tel. 678 13 70 51.',
    h1: 'Invernaje y puesta a punto de la piscina',
    intro: 'En otoño hacemos el invernaje (cierre de temporada) de la piscina para que pase el invierno protegida, y en primavera la ponemos a punto para el baño. Así evitas encontrarte el agua verde en mayo, ahorras productos y alargas la vida del vaso y de los equipos. Damos este servicio en Madrid y alrededores.',
    imagen: 'cta-atardecer.webp', imagenSize: [1600, 1067],
    imagenAlt: 'Piscina al atardecer preparada para el cierre de temporada',
    incluyeTitulo: 'Cierre de temporada (invernaje)',
    incluye: [
      'Limpieza a fondo del vaso, la línea de flotación y los skimmers.',
      'Ajuste del pH y cloración de choque.',
      'Aplicación de producto de invernaje para frenar las algas.',
      'Lavado del filtro y ajuste de las horas de filtrado para el invierno.',
      'Protección de los equipos frente a las heladas.',
      'Colocación de la lona de invierno, si la tienes.'
    ],
    extra: [
      {
        h2: 'Apertura de temporada (puesta a punto)',
        html: `<ul class="space-y-3 text-muted">
  <li>• Retirada y limpieza de la lona de invierno.</li>
  <li>• Limpieza del fondo y las paredes, y recuperación del nivel de agua.</li>
  <li>• Revisión de la bomba, el filtro y el clorador antes del verano.</li>
  <li>• Equilibrado del agua y tratamiento de choque.</li>
  <li>• Programación del filtrado de verano.</li>
</ul>
<p class="mt-4 text-muted">Después puedes seguir con nuestro <a href="/servicios/mantenimiento-piscinas-madrid/" class="font-700 text-brandDeep underline">mantenimiento semanal</a> o encargarte tú.</p>`
      }
    ],
    proceso: [
      ['Reserva', 'Nos dices si quieres cierre, apertura o ambos.'],
      ['Visita', 'Hacemos el trabajo completo en tu piscina.'],
      ['Seguimiento', 'Te dejamos indicaciones y volvemos cuando toque.']
    ],
    faqs: [
      ['¿Cuándo hay que hacer el invernaje de la piscina?', 'En otoño, cuando termina la temporada de baño y el agua se enfría (como referencia, por debajo de unos 15 °C). En Madrid suele hacerse entre octubre y noviembre.'],
      ['¿Es mejor vaciar la piscina en invierno?', 'En general no. El agua protege el vaso de las heladas y de deformaciones del terreno. Lo recomendable es invernarla con agua y renovarla parcialmente cuando sea necesario.'],
      ['¿Hay que filtrar la piscina en invierno?', 'Sí, aunque muchas menos horas que en verano. Mantener algo de circulación ayuda a que el producto de invernaje se reparta y a evitar que se congelen las tuberías.']
    ],
    relacionados: ['lonas-cubiertas-piscina', 'mantenimiento-piscinas-madrid', 'tratamiento-agua-piscina'],
    presupuesto: ['Si necesitas el cierre, la apertura o los dos.', 'Medidas aproximadas de la piscina.', 'Si tienes lona de invierno.', 'Una foto de cómo está el agua ahora.']
  },

  {
    slug: 'mantenimiento-piscinas-comunidades',
    nombre: 'Comunidades y hoteles',
    title: 'Piscinas de Comunidades de Vecinos en Madrid | RQT Pools',
    description: 'Mantenimiento de piscinas de comunidades de vecinos, hoteles y negocios en Madrid. Contrato claro, control del agua y puesta a punto. Tel. 678 13 70 51.',
    h1: 'Mantenimiento de piscinas para comunidades de vecinos y hoteles',
    intro: 'En RQT Pools gestionamos el mantenimiento de piscinas de comunidades de vecinos, hoteles y negocios en Madrid. Nos ocupamos de la limpieza, del control de la calidad del agua, de los equipos y de la apertura y el cierre de temporada, con un contrato claro adaptado al uso de cada piscina.',
    imagen: 'servicio-comunidad.webp', imagenSize: [900, 675],
    imagenAlt: 'Piscina de una comunidad de vecinos con mantenimiento profesional',
    incluyeTitulo: 'Qué incluye el contrato',
    incluye: [
      'Visitas programadas durante la temporada de baño.',
      'Control de los parámetros del agua (pH, desinfectante y transparencia).',
      'Limpieza del vaso, los skimmers y la línea de flotación.',
      'Revisión de bombas, filtros y cloradores.',
      'Apertura y cierre de temporada.',
      'Atención a incidencias y averías.'
    ],
    extra: [
      {
        h2: 'Normativa de piscinas de uso colectivo',
        html: `<p class="text-muted">Las piscinas de uso colectivo están sujetas a normativa sanitaria: a nivel estatal, el Real Decreto 742/2013, que fija los criterios técnico-sanitarios de las piscinas, y la normativa autonómica de la Comunidad de Madrid. Te ayudamos a mantener el agua dentro de los parámetros exigidos y a llevar el control que corresponda a tu piscina.</p>`
      }
    ],
    proceso: [
      ['Visita técnica', 'Vemos la piscina, sus equipos y el uso que tiene.'],
      ['Propuesta', 'Te enviamos un contrato con frecuencia y precio cerrados.'],
      ['Gestión', 'Nos ocupamos de todo y somos tu interlocutor durante el año.']
    ],
    faqs: [
      ['¿Trabajáis con comunidades y hoteles?', 'Sí. Ofrecemos contratos de mantenimiento para piscinas comunitarias y de uso público, cumpliendo la normativa sanitaria vigente.'],
      ['¿Podéis coordinaros con el administrador de fincas?', 'Sí. Podemos tratar directamente con el administrador o con el presidente de la comunidad para presupuestos, visitas e incidencias.'],
      ['¿Qué normativa se aplica a las piscinas comunitarias?', 'A nivel estatal, el Real Decreto 742/2013 sobre criterios técnico-sanitarios de las piscinas, además de la normativa de la Comunidad de Madrid. Los requisitos concretos dependen del tipo de piscina.']
    ],
    relacionados: ['mantenimiento-piscinas-madrid', 'tratamiento-agua-piscina', 'apertura-cierre-temporada-piscina'],
    presupuesto: ['Número de viviendas o tipo de uso (comunidad, hotel, negocio).', 'Medidas del vaso y si hay piscina infantil.', 'Fechas de la temporada de baño.', 'Datos de contacto del administrador o del presidente.', 'Equipos actuales del cuarto de depuración.']
  }
];
