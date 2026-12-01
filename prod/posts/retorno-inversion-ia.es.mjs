// «¿Qué te está devolviendo tu inversión en IA?» — whitepaper for CEO and CFO (from the PDF of 2026-12-01).
// Content only: prod/build.mjs builds the page on top of an existing post of the artifact (header, footer, styles).
export default {
  lang: "es",
  file: "es/blog/retorno-inversion-ia.html",
  alt: "en/blog/ai-investment-return.html",
  template: "es/blog/ia-observabilidad.html",
  title: "¿Qué te está devolviendo tu inversión en IA? Guía para el CEO y el CFO · Boss.Technology",
  description: "Una regla simple para medir el retorno de la IA: contar solo los resultados que el negocio puede comprobar y medir cuánto cuesta cada uno. Guía para el CEO y el CFO.",
  og: "/assets/blog/roi-og.jpg",
  date: "2026-12-01",
  dateText: "1 de diciembre de 2026",
  cardDate: "1 de diciembre, 2026",
  readTime: "7 min de lectura",
  chips: ["IA aplicada", "Whitepaper"],
  h1: "¿Qué te está devolviendo tu inversión en IA? Guía para el CEO y el CFO",
  dek: "Su empresa ya invierte en inteligencia artificial. La pregunta que importa no es si la IA funciona, sino qué está devolviendo. Este documento propone una regla simple para responderla: contar solo los resultados que el negocio puede comprobar, y medir cuánto cuesta cada uno.",
  cover: { src: "roi-hero.webp", w: 1600, h: 760 },
  card: {
    thumb: "roi-thumb.webp",
    category: "IA aplicada",
    title: "¿Qué te está devolviendo tu inversión en IA?",
    text: "Una regla simple para el CEO y el CFO: contar solo lo que el negocio puede comprobar y medir cuánto cuesta cada resultado.",
    tags: ["IA aplicada", "Whitepaper"],
  },
  toc: [
    ["la-pregunta-del-directorio", "La pregunta que el directorio ya está haciendo"],
    ["tres-puntos-ciegos", "Tres puntos ciegos"],
    ["contar-solo-lo-que-paso", "Contar solo lo que pasó"],
    ["la-metrica-del-cfo", "La métrica del CFO: costo por resultado confirmado"],
    ["dejar-de-pagar-dos-veces", "Dejar de pagar dos veces por lo mismo"],
    ["quien-responde", "Quién responde cuando la IA se equivoca"],
    ["siete-preguntas", "Siete preguntas para el próximo comité"],
    ["como-lo-resuelve-bzzzbx", "Cómo lo resuelve BzzzBX"],
    ["como-empezar", "Cómo empezar"],
  ],
  related: ["ia-observabilidad", "cajas-negras"],
  cta: { h2: "¿Sabe qué le está devolviendo su IA?", p: "Empiece con una auditoría de IA: inventario, tasa de confirmación y costo por resultado confirmado de cada una.", label: "Agenda una auditoría de IA" },
  body: `
<p><em>Whitepaper para CEO y CFO · Boss.Technology</em></p>
<p>Al final explicamos cómo nuestro producto BzzzBX lo hace posible.</p>

<h2 id="la-pregunta-del-directorio">La pregunta que el directorio ya está haciendo</h2>
<p>Hace un año, la conversación era si adoptar IA. Hoy el presupuesto está aprobado, hay pilotos en varias áreas y cada proveedor de software incluye "funciones de IA" en su renovación. La pregunta del directorio cambió: <em>¿qué nos está devolviendo todo esto?</em></p>
<p>La respuesta suele llegar en forma de anécdotas, demos o reportes del propio proveedor. Ninguna resistiría una auditoría.</p>
<p>Un ejemplo. Una tormenta cancela once vuelos y el asistente de IA de la aerolínea reporta <em>312 pasajeros reprogramados</em>. Al día siguiente, el sistema de reservas cuenta otra historia: parte de esos pasajeros nunca recibió su boleto. Las compensaciones llegan una semana después, y nadie las asocia a la IA.</p>
<p class="pst-pull">La IA no mintió. La empresa simplemente no tenía cómo distinguir lo que la IA dijo de lo que realmente pasó.</p>

<h2 id="tres-puntos-ciegos">Tres puntos ciegos</h2>
<p>Las herramientas actuales miden si la IA está encendida, qué tan rápido responde y cuánto consume. Es útil para el área de tecnología, pero deja tres preguntas de negocio sin respuesta:</p>
<ol>
<li><strong>¿Cuánta IA estamos pagando?</strong> Además de los proyectos conocidos, hay IA incluida en el CRM, en la mesa de ayuda y en otras licencias. Llega con una renovación y nadie la registra como inversión.</li>
<li><strong>¿Lo que la IA dice que hizo, ocurrió?</strong> Una venta, un cobro o un caso resuelto solo existen si quedan registrados en el sistema que manda: el ERP, el core, el sistema de reservas.</li>
<li><strong>¿Cuánto cuesta cada resultado real?</strong> Incluyendo lo que cuesta cuando la IA se equivoca: descuentos mal aplicados, reclamos, compensaciones.</li>
</ol>

<h2 id="contar-solo-lo-que-paso">Contar solo lo que pasó</h2>
<p>La regla es la misma que aplica finanzas: un ingreso no existe hasta que está en el libro. Con la IA debería ser igual. Lo que la IA dice que hizo es una <strong>afirmación</strong>; lo que muestra el sistema de registro es la <strong>confirmación</strong>.</p>
<p>Cada afirmación se contrasta con el sistema donde el resultado debería aparecer, y termina en uno de cuatro estados:</p>
<figure class="roi-fig">
<p class="roi-fig-t">Una afirmación de la IA solo cuenta cuando el registro la confirma</p>
<div class="roi-flow">
<div class="roi-step"><b>La IA afirma</b><span>"pago procesado"</span></div>
<i class="roi-ar" aria-hidden="true"></i>
<div class="roi-step"><b>Busca evidencia</b><span>en el sistema de registro</span></div>
<i class="roi-ar" aria-hidden="true"></i>
<div class="roi-q"><b>¿Lo confirma?</b></div>
<i class="roi-ar" aria-hidden="true"></i>
<ul class="roi-out">
<li class="ok"><b>Confirmado</b><span>cuenta como resultado</span></li>
<li class="no"><b>Contradicho</b><span>el registro no coincide</span></li>
<li class="un"><b>Sin confirmar</b><span>sin evidencia a tiempo</span></li>
<li class="wait"><b>Pendiente</b><span>ventana abierta: vuelve a revisar</span></li>
</ul>
</div>
<figcaption>Afirmación frente a confirmación · cuatro estados posibles</figcaption>
</figure>
<p>Con esto, el CEO y el CFO pueden ver, por cada IA, qué parte de lo que reporta se confirma y qué parte se contradice. Una tasa de contradicción que sube es la mejor alerta temprana de que una IA empieza a costar más de lo que aporta.</p>

<aside class="pst-cta"><div><b>¿Cuánto de lo que reporta tu IA se confirma?</b><span>Una auditoría de IA lo responde en pocas semanas, sin cambiar de proveedor.</span></div><a class="btn btn--primary btn--sm" href="../contacto.html">Agenda una auditoría<span aria-hidden="true">→</span></a></aside>

<h2 id="la-metrica-del-cfo">La métrica del CFO: costo por resultado confirmado</h2>
<p>Los proveedores suelen reportar el costo por conversación o por consulta. Esa cifra siempre se ve bien, porque divide el gasto entre todo lo que la IA hizo, haya servido o no.</p>
<p>La métrica que proponemos divide el costo total, incluidos los errores, solo entre los resultados que el negocio confirmó:</p>
<div class="roi-formula" role="math" aria-label="Costo por resultado confirmado igual a costo de la IA más costo de sus errores, dividido entre resultados confirmados">
<span class="roi-f-l">Costo por resultado confirmado</span><span class="roi-f-eq">=</span>
<span class="roi-frac"><span>costo de la IA + costo de sus errores</span><span>resultados confirmados</span></span>
</div>
<p>Y como la IA se paga todos los meses, se mide todos los meses, no con un ROI calculado una sola vez. Un ejemplo ilustrativo con un asistente de atención al cliente:</p>
<div class="roi-tw"><table class="roi-table">
<thead><tr><th>Por mes</th><th>Mes 1</th><th>Mes 6</th></tr></thead>
<tbody>
<tr><td>Casos resueltos y confirmados</td><td>4,000</td><td>5,200</td></tr>
<tr><td>Costo total de la IA, incluidos errores (USD)</td><td>40,000</td><td>24,000</td></tr>
<tr class="hl"><td>Costo por resultado confirmado (USD)</td><td>10.00</td><td>4.62</td></tr>
</tbody></table></div>
<p>Más resultados reales a menos de la mitad del costo unitario. <em>Cifras ilustrativas.</em></p>

<h2 id="dejar-de-pagar-dos-veces">Dejar de pagar dos veces por lo mismo</h2>
<p>La IA es muy buena descubriendo patrones: qué cliente responde a qué oferta, qué cuenta en mora conviene priorizar, qué pasajero reubicar primero. El problema es que, una vez descubierto el patrón, la empresa le sigue pagando para que lo redescubra en cada consulta.</p>
<p>La alternativa es convertir ese patrón en una regla de negocio que se ejecuta sola, sin costo por consulta y sin riesgo de que la IA "improvise". La IA queda para lo que de verdad requiere criterio: conversaciones, casos inusuales, redacción.</p>
<p>Para el CFO esto significa una línea de gasto en IA que baja con el tiempo. Y la regla resultante es propiedad de la empresa, no del proveedor del modelo.</p>

<h2 id="quien-responde">Quién responde cuando la IA se equivoca</h2>
<p>Cuanto más actúa la IA, más importa quién la controla. Una IA que puede aplicar descuentos, bloquear tarjetas o contactar clientes es, en la práctica, un colaborador con firma. Y ningún CEO le daría firma ilimitada a un colaborador nuevo.</p>
<p>Lo razonable es lo mismo que con las personas: cada IA con un dueño responsable, límites de gasto y de monto, aprobación humana sobre cierto umbral, y la capacidad de restringir solo a la IA que se desvía sin detener la operación. Todo con un registro que permita responder a un auditor qué decidió la IA y por qué.</p>

<h2 id="siete-preguntas">Siete preguntas para el próximo comité</h2>
<p>Si el equipo no puede responder al menos cinco con datos, la inversión en IA está corriendo a ciegas.</p>
<ol class="roi-q7">
<li>¿Cuántas IA operan hoy en la empresa, incluidas las que vienen dentro de software ya comprado?</li>
<li>¿Quién es el dueño responsable de cada una?</li>
<li>¿Qué parte de lo que cada IA reporta está confirmada en nuestros sistemas?</li>
<li>¿Cuánto nos cuesta cada resultado confirmado, incluidos los errores?</li>
<li>¿Qué parte del gasto en IA es trabajo repetido que podría ser una regla?</li>
<li>Si una IA empieza a fallar o a gastar de más, ¿en cuánto tiempo lo sabemos y la frenamos?</li>
<li>Si un auditor pregunta qué decidió una IA y por qué, ¿podemos mostrarlo?</li>
</ol>

<h2 id="como-lo-resuelve-bzzzbx">Cómo lo resuelve BzzzBX</h2>
<p><strong>BzzzBX es el servidor de observabilidad de negocio de Boss.Technology.</strong> Se conecta a lo que la empresa ya tiene (ERP, CRM, core, sistemas operativos) y a cada IA que usa, sin reemplazar nada. Se instala en la nube o el centro de datos del cliente, bajo sus reglas de seguridad. Sobre esa base, aplica a la IA estas capacidades:</p>
<div class="roi-tw"><table class="roi-table roi-caps">
<thead><tr><th>Capacidad</th><th>Qué es, en simple</th><th>Qué pregunta responde</th></tr></thead>
<tbody>
<tr><td data-h="Capacidad">Inventario de IA</td><td data-h="Qué es">Registra cada IA con su dueño y sus permisos, y descubre la no declarada en facturación y accesos</td><td data-h="Responde">1 y 2</td></tr>
<tr><td data-h="Capacidad">MOTIF</td><td data-h="Qué es">Nuestro estándar para leer cualquier IA con las mismas cinco preguntas: ¿funciona?, ¿cómo responden las personas?, ¿qué hizo?, ¿quién está detrás?, ¿cuánto gana y cuesta?</td><td data-h="Responde">Compara IA de distintos proveedores</td></tr>
<tr><td data-h="Capacidad">Claimed vs. Confirmed</td><td data-h="Qué es">El contraste automático entre lo que la IA afirma y lo que registran los sistemas</td><td data-h="Responde">3</td></tr>
<tr><td data-h="Capacidad">Running Investment</td><td data-h="Qué es">El retorno de cada IA mes a mes: valor confirmado, costo, costo de errores y ahorro logrado</td><td data-h="Responde">4</td></tr>
<tr><td data-h="Capacidad">Actionables</td><td data-h="Qué es">Reglas de negocio que BzzzBX ejecuta a partir de los patrones que la IA descubrió</td><td data-h="Responde">5</td></tr>
<tr><td data-h="Capacidad">Hyper Honey</td><td data-h="Qué es">Los datos del negocio ya ordenados y con contexto, entregados a cada persona y cada IA solo en la parte que su rol necesita</td><td data-h="Responde">Menos costo y menos riesgo de exposición</td></tr>
<tr><td data-h="Capacidad">Frost Bridge</td><td data-h="Qué es">La capa de control entre la IA y los sistemas: la IA propone, BzzzBX aplica límites y aprobaciones, ejecuta y puede restringir a una sola IA</td><td data-h="Responde">6 y 7</td></tr>
</tbody></table></div>
<p>La idea de fondo es simple: la observabilidad establece la verdad y la IA trabaja sobre ella.</p>
<blockquote>La IA como mesero, <em>no como chef.</em></blockquote>
<p>Para el detalle técnico, ver <a href="ia-observabilidad.html">Por qué la observabilidad es la base de la IA en las empresas</a>.</p>

<h2 id="como-empezar">Cómo empezar</h2>
<p>No hace falta cambiar de proveedor ni de modelo. Proponemos empezar con una <strong>auditoría de IA</strong>: en pocas semanas, la empresa obtiene el inventario completo de su IA, la tasa de confirmación de cada una y su costo por resultado confirmado. Con eso, el comité decide dónde invertir más, dónde ajustar y dónde cortar.</p>
<p>Desde ahí, la empresa puede crecer hacia el control completo de su IA, o hacia un BzzzBX para todo el negocio.</p>
<div class="post-links"><a class="bz-more" href="../contacto.html">Agenda una auditoría de IA<span aria-hidden="true">→</span></a><a class="bz-more" href="../ia-aplicada.html">Conoce IA aplicada<span aria-hidden="true">→</span></a><a class="bz-more" href="../productos/plataformas.html">Conoce BzzzBX<span aria-hidden="true">→</span></a></div>
`,
};
