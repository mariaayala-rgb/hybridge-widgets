/* =========================================================================
   MODELOS ATÓMICOS · VIAJE AL INTERIOR DEL ÁTOMO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const C = { blue: '#B6DCFE', pink: '#FFB1D2', mint: '#A4F9C8', yel: '#E2F897', lav: '#D5B8FF', navy: '#0C1821', text: '#F4F7F2', muted: '#B6C8DA' };

// Una entrada por parada de la línea del tiempo. q.ok: posición de la respuesta correcta
const SL=[
{id:'intro',y:'Inicio',n:'Comenzamos',ac:C.blue,ic:'▶'},
{id:'dalton',y:'1808',n:'Dalton',ac:C.blue,ic:'1',
 chips:['1808','Inglaterra'],title:'Modelo de Dalton',sub:'La esfera sólida e indivisible',ini:'JD',
 who:['John Dalton','1766 a 1844 · Químico y físico inglés'],
 txt:['Imagina que estamos en el siglo XIX, cuando John Dalton propuso su modelo atómico. Según Dalton, el átomo era la partícula más pequeña e indivisible de la materia. Aunque su idea era revolucionaria, hoy sabemos que el átomo es mucho más complejo.','Dalton publicó su teoría en 1808, en el libro A New System of Chemical Philosophy. Imaginó los átomos como esferas diminutas, macizas y sin partes internas, parecidas a pequeñas bolas de billar.'],
 keys:['Toda la materia está formada por átomos.','Los átomos de un mismo elemento son iguales entre sí; los de elementos distintos son diferentes.','En una reacción química los átomos se reacomodan, pero no se crean ni se destruyen.','Los compuestos se forman cuando se unen átomos en proporciones fijas, como el agua: 2 de hidrógeno por 1 de oxígeno.'],
 fun:'La palabra átomo viene del griego y significa “que no se puede dividir”. La idea la propuso el filósofo Demócrito hace unos 2 400 años, pero sin experimentos. Dalton fue quien la apoyó con mediciones. Además estudió su propia dificultad para ver ciertos colores, por eso hoy se llama daltonismo.',
 nx:'Dalton no podía explicar la electricidad de la materia: ¿por qué algunos objetos se cargan al frotarlos? Faltaba descubrir qué había dentro del átomo.',
 q:{q:'Según Dalton, ¿cómo es el átomo?',o:['Una esfera sólida e indivisible','Un núcleo con electrones alrededor','Una nube de probabilidad'],ok:0,w:'Así es. Para Dalton el átomo era una pequeña esfera maciza, sin partes más pequeñas dentro.'},
 sim:{tag:'Simulación',t:'El átomo de Dalton',h:'Intenta dividir un átomo con un clic. Luego forma agua y mira la proporción.'}},
{id:'thomson',y:'1904',n:'Thomson',ac:C.pink,ic:'2',
 chips:['1897 · 1904','Inglaterra'],title:'Modelo de Thomson',sub:'El pudín de pasas',ini:'JT',
 who:['Joseph John Thomson (J. J. Thomson)','1856 a 1940 · Físico inglés · Premio Nobel de Física 1906'],
 txt:['J. J. Thomson introdujo el modelo del “pudín de pasas”. Imagina un pastel donde las pasas son electrones incrustados en una masa positiva. Este modelo fue el primero en sugerir que los átomos no eran indivisibles, ya que contenían electrones. Este descubrimiento abrió la puerta a nuevas investigaciones sobre la estructura del átomo.','En 1897, en el Laboratorio Cavendish de la Universidad de Cambridge, Thomson estudió los rayos catódicos y comprobó que estaban hechos de partículas con carga negativa, unas 1 800 veces más ligeras que un átomo de hidrógeno. En 1904 propuso su modelo del átomo.'],
 keys:['El átomo sí tiene partes: contiene electrones.','Es una esfera con carga positiva repartida por todo su volumen.','Los electrones (carga negativa) están incrustados como pasas en el pudín.','El átomo es neutro porque las cargas positivas y negativas se compensan.'],
 fun:'Thomson no buscaba un nuevo tipo de partícula: quería entender qué eran los rayos catódicos. Al ver que un imán y unas placas con carga los desviaban, se dio cuenta de que eran partículas más pequeñas que el átomo. ¡Qué sorpresa! Y su hijo, George Paget Thomson, ganó el Nobel de Física en 1937 por mostrar que el electrón también se comporta como una onda.',
 nx:'En 1909 se hizo un experimento con partículas alfa y una lámina de oro para poner a prueba este modelo. Los resultados lo pusieron en aprietos.',
 q:{q:'¿Qué partículas descubrió Thomson al estudiar los rayos catódicos?',o:['Neutrones','Electrones','Protones'],ok:1,w:'Correcto. Los rayos catódicos eran haces de electrones, partículas con carga negativa.'},
 sim:{tag:'Simulación',t:'Pudín de pasas y rayos catódicos',h:'Cambia entre las dos vistas. En el tubo, mueve el voltaje y observa hacia dónde se desvía el haz.'}},
{id:'rutherford',y:'1911',n:'Rutherford',ac:C.mint,ic:'3',
 chips:['1909 · 1911','Inglaterra'],title:'Modelo de Rutherford',sub:'Un núcleo diminuto y mucho espacio vacío',ini:'ER',
 who:['Ernest Rutherford','1871 a 1937 · Físico nacido en Nueva Zelanda · Premio Nobel de Química 1908'],
 txt:['Ernest Rutherford, con su famoso experimento de la lámina de oro, mostró que el modelo de Thomson no era del todo correcto. Descubrió que el átomo tiene un núcleo pequeño y denso cargado positivamente, rodeado por electrones. Su modelo fue revolucionario, ya que cambió la percepción de un átomo sólido a uno con mucho espacio vacío.','El experimento lo realizaron en 1909 Hans Geiger y Ernest Marsden, colaboradores de Rutherford en la Universidad de Manchester: lanzaron partículas alfa, con carga positiva, contra una lámina de oro muy delgada. Rutherford interpretó los resultados en 1911.'],
 keys:['Casi todas las partículas alfa atravesaron la lámina: el átomo es casi todo espacio vacío.','Algunas se desviaron y muy pocas, alrededor de 1 de cada 8 000, rebotaron.','Esto solo se explica con un núcleo diminuto, denso y con carga positiva.','Los electrones se mueven alrededor del núcleo, que es unas 100 000 veces más pequeño que el átomo.'],
 fun:'Rutherford dijo que fue como disparar un proyectil enorme contra una hoja de papel de seda y que el proyectil regresara. Si el átomo fuera un estadio de futbol, el núcleo sería un grano de arena en el centro.',
 nx:'Según la física clásica, un electrón girando alrededor del núcleo iría perdiendo energía y caería hacia él. Pero los átomos no se colapsan. ¿Por qué?',
 q:{q:'Algunas partículas alfa rebotaron. ¿Qué concluyó Rutherford?',o:['Que el átomo es una esfera maciza','Que existe un núcleo pequeño, denso y positivo','Que los electrones no existen'],ok:1,w:'Eso mismo. Solo un centro muy concentrado y positivo podía hacer rebotar a las partículas alfa.'},
 sim:{tag:'Simulación',t:'Experimento de la lámina de oro',h:'Dispara partículas alfa y compara lo que esperaba Thomson con lo que pasó de verdad.'}},
{id:'bohr',y:'1913',n:'Bohr',ac:C.yel,ic:'4',
 chips:['1913','Dinamarca'],title:'Modelo de Bohr',sub:'Electrones en niveles de energía',ini:'NB',
 who:['Niels Henrik David Bohr','1885 a 1962 · Físico danés · Premio Nobel de Física 1922'],
 txt:['Niels Bohr refinó el modelo de Rutherford al introducir niveles de energía para los electrones. Según Bohr, los electrones orbitan el núcleo en niveles fijos, como los planetas alrededor del sol. Este modelo explicó ciertos comportamientos atómicos que no se podían explicar antes, como el espectro de emisión del hidrógeno.','En 1913 propuso que un electrón solo puede estar en ciertos niveles, nunca entre ellos. Si absorbe energía sube de nivel; cuando baja, la libera en forma de luz de un color concreto. Por eso el hidrógeno no emite un arcoíris continuo, sino unas pocas líneas de colores.'],
 keys:['Los electrones ocupan niveles de energía fijos (n = 1, 2, 3...).','En un nivel el electrón no pierde energía, así que no cae al núcleo.','Al saltar entre niveles absorbe o emite un fotón (una “partícula” de luz).','Cada salto produce un color específico: es la huella digital del elemento.'],
 fun:'El elemento 107 de la tabla periódica se llama bohrio en su honor. Y su hermano Harald ganó la medalla de plata en futbol en los Juegos Olímpicos de Londres 1908.',
 nx:'El modelo funciona muy bien para el hidrógeno, pero falla con átomos de más electrones. Además, los electrones no siguen órbitas tan definidas como pensaba Bohr.',
 q:{q:'En el modelo de Bohr, ¿qué ocurre cuando un electrón baja a un nivel de menor energía?',o:['Desaparece','Emite luz (un fotón)','Se convierte en protón'],ok:1,w:'Exacto. La energía que sobra sale como luz, y su color depende de qué niveles unen el salto.'},
 sim:{tag:'Simulación',t:'El hidrógeno según Bohr',h:'Excita al electrón a un nivel y mira qué luz emite al bajar. Las líneas se acumulan en el espectro.'}},
{id:'actual',y:'1926',n:'Modelo actual',ac:C.lav,ic:'5',
 chips:['1926 · 1927','Austria · Alemania'],title:'Modelo mecánico cuántico',sub:'Nubes de probabilidad: los orbitales',ini:'ES',
 who:['Erwin Rudolf Josef Alexander Schrödinger y Werner Karl Heisenberg','Schrödinger 1887 a 1961 · Heisenberg 1901 a 1976 · Ambos ganaron el Nobel de Física'],
 txt:['En la década de 1920 se descubrió que los electrones se comportan a la vez como partículas y como ondas. En 1926 Schrödinger planteó la ecuación que describe esas ondas y en 1927 Heisenberg formuló su principio de incertidumbre.','Con ellos ya no se habla de órbitas, sino de orbitales: zonas del espacio donde es más probable encontrar al electrón. No sabemos exactamente dónde está, solo calculamos la probabilidad de que esté en cada lugar. Este es el modelo que usamos hoy.'],
 keys:['Un orbital no es una órbita: es una región de probabilidad, como una nube.','Los orbitales tienen formas distintas: esféricos (s), con dos lóbulos (p), más complejos (d).','El núcleo está formado por protones y neutrones; el neutrón lo descubrió James Chadwick en 1932.','Es la base de la química actual: explica los enlaces y la tabla periódica.'],
 fun:'Heisenberg demostró que no se puede conocer a la vez la posición y la velocidad exactas de un electrón. No es un problema de los aparatos de medición: así funciona la naturaleza.',
 nx:'Y la historia sigue: hoy los científicos exploran el interior del núcleo y las partículas que lo forman, como los quarks.',
 q:{q:'¿Qué es un orbital?',o:['La trayectoria circular de un electrón','Una región donde es más probable encontrar al electrón','El núcleo del átomo'],ok:1,w:'Eso es. Un orbital no marca un camino fijo, sino dónde es más probable que esté el electrón.'},
 sim:{tag:'Simulación',t:'Construye una nube de electrones',h:'Cada punto es un lugar donde se “encontró” al electrón. Con muchos puntos aparece la forma del orbital.'}},
{id:'resumen',y:'Hoy',n:'Resumen',ac:C.yel,ic:'★'}
];

// Pistas para cada respuesta incorrecta (null en la correcta)
const HINTS = {
  dalton: [null, 'El núcleo se propuso hasta 1911.', 'Esa idea llegó mucho después, en 1926.'],
  thomson: ['Los neutrones no tienen carga, así que el haz no se desviaría.', null, 'Los protones son positivos y el haz se desviaba hacia la placa positiva.'],
  rutherford: ['Si fuera maciza, las partículas alfa no la habrían atravesado con tanta facilidad.', null, 'El experimento no negó los electrones: reveló algo en el centro del átomo.'],
  bohr: ['El electrón sigue ahí, solo cambia de nivel.', null, 'No cambia de partícula, solo pierde energía.'],
  actual: ['Eso sería una órbita, como en el modelo de Bohr.', null, 'El núcleo está en el centro; el orbital describe dónde puede estar el electrón.'],
};

// Aclaraciones que se suman a las instrucciones de una simulación
const NOTES = {
  rutherford: 'Es ilustrativa: aquí rebotan más partículas que en el experimento real, para que puedas verlas.',
};

const SUMMARY = [
  { k: 'd', who: 'John Dalton', one: 'Esfera sólida e indivisible' },
  { k: 't', who: 'J. J. Thomson', one: 'Esfera positiva con electrones incrustados' },
  { k: 'r', who: 'Ernest Rutherford', one: 'Núcleo diminuto y mucho espacio vacío' },
  { k: 'b', who: 'Niels Bohr', one: 'Electrones en niveles de energía' },
  { k: 'a', who: 'Schrödinger y Heisenberg', one: 'Nubes de probabilidad (orbitales)' },
];

/* -------------------------------------------------------------------------
   DIBUJOS: modelo en miniatura y estudiante que camina
   ------------------------------------------------------------------------- */

function svgModel(k){const m={
d:'<circle cx="100" cy="55" r="42" fill="#B6DCFE"/><circle cx="86" cy="42" r="12" fill="#fff" opacity=".45"/>',
t:'<circle cx="100" cy="55" r="46" fill="#FFB1D2" opacity=".85"/><g fill="#0C1821"><circle cx="82" cy="40" r="5"/><circle cx="116" cy="46" r="5"/><circle cx="96" cy="68" r="5"/><circle cx="122" cy="72" r="5"/><circle cx="76" cy="66" r="5"/></g>',
r:'<circle cx="100" cy="55" r="5" fill="#A4F9C8"/><g fill="none" stroke="#A4F9C8" stroke-width="1.5" stroke-dasharray="3 4" opacity=".6"><circle cx="100" cy="55" r="42"/></g><circle cx="142" cy="55" r="6" fill="#fff"/><circle cx="62" cy="40" r="6" fill="#fff"/>',
b:'<circle cx="100" cy="55" r="6" fill="#E2F897"/><g fill="none" stroke="#E2F897" stroke-width="1.6" opacity=".7"><circle cx="100" cy="55" r="18"/><circle cx="100" cy="55" r="32"/><circle cx="100" cy="55" r="46"/></g><circle cx="118" cy="55" r="4" fill="#fff"/><circle cx="68" cy="55" r="4" fill="#fff"/>',
a:'<defs><radialGradient id="maG1"><stop offset="0" stop-color="#D5B8FF" stop-opacity=".95"/><stop offset="1" stop-color="#D5B8FF" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="55" rx="26" ry="44" fill="url(#maG1)"/><ellipse cx="100" cy="55" rx="44" ry="26" fill="url(#maG1)" opacity=".7"/><circle cx="100" cy="55" r="4" fill="#FFB1D2"/>'};return m[k]}
const WALKER=`<span class="walker"><svg viewBox="0 0 70 96"><g class="wk">
<g class="ar1"><rect x="40" y="36" width="8" height="24" rx="4" fill="#0C1821" stroke="#B6DCFE" stroke-opacity=".5" stroke-width="1.2"/><circle cx="44" cy="61" r="4.2" fill="#F2C4A0"/></g>
<rect x="16" y="34" width="13" height="26" rx="5" fill="#FFB1D2"/>
<g class="lg2"><rect x="24" y="60" width="9" height="25" rx="4" fill="#3b6a9a"/><ellipse cx="30" cy="87" rx="8" ry="4" fill="#E2F897"/></g>
<g class="lg1"><rect x="37" y="60" width="9" height="25" rx="4" fill="#4a7db3"/><ellipse cx="43" cy="87" rx="8" ry="4" fill="#E2F897"/></g>
<path d="M22 40q0-9 9-9h8q9 0 9 9v24q0 4-4 4H26q-4 0-4-4z" fill="#0C1821" stroke="#B6DCFE" stroke-opacity=".6" stroke-width="1.4"/>
<path d="M28 34q7 6 14 0" fill="none" stroke="#B6DCFE" stroke-opacity=".6" stroke-width="1.4"/>
<line x1="33" y1="36" x2="33" y2="44" stroke="#E2F897" stroke-width="1.6" stroke-linecap="round"/><line x1="38" y1="36" x2="38" y2="44" stroke="#E2F897" stroke-width="1.6" stroke-linecap="round"/>
<image href="logo-playera.png" x="25" y="50" width="22" height="3.8"/>
<g class="ar2"><rect x="23" y="36" width="8" height="24" rx="4" fill="#0C1821" stroke="#B6DCFE" stroke-opacity=".5" stroke-width="1.2"/><circle cx="27" cy="61" r="4.2" fill="#F2C4A0"/></g>
<circle cx="35" cy="21" r="14" fill="#F2C4A0"/>
<path d="M21 19q1-14 15-14q14 0 14 13q-6-8-14-7q-9 0-15 8z" fill="#2b1d16"/>
<circle cx="40" cy="22" r="2.2" fill="#0C1821"/><circle cx="31" cy="22" r="2.2" fill="#0C1821"/><circle cx="40.7" cy="21.2" r=".7" fill="#fff"/><circle cx="31.7" cy="21.2" r=".7" fill="#fff"/>
<path d="M30 27q5.5 6.5 11 0" fill="none" stroke="#0C1821" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="28" cy="26" rx="2.6" ry="1.6" fill="#FF8FBF" opacity=".7"/><ellipse cx="43" cy="26" rx="2.6" ry="1.6" fill="#FF8FBF" opacity=".7"/>
</g></svg></span>`;

/* -------------------------------------------------------------------------
   CONSTRUCCIÓN
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MODELS = SL.slice(1, 6);

$('maTl').insertAdjacentHTML('beforeend', SL.map((s) => `
  <button type="button" class="ma-node" style="--c:${s.ac}"><span class="ma-dot" aria-hidden="true">${s.ic}</span><span class="y">${s.y}</span><span class="n">${s.n}</span></button>`).join(''));
const nodes = [...document.querySelectorAll('.ma-node')];

$('maSummary').insertAdjacentHTML('beforebegin', MODELS.map((s, k) => {
  const sec = (tab, html, extra = '') =>
    `<section class="ma-slide" data-stop="${k + 1}" data-tab="${tab}" data-title="${s.n}: ${tab}" ${extra}>${html}</section>`;
  return sec('Historia', `
      <div class="ma-chips">${s.chips.map((c, i) => `<span class="ma-chip${i ? ' ma-chip--o' : ''}">${c}</span>`).join('')}</div>
      <h2 class="ma-title">${s.title}</h2>
      <p class="ma-sub">${s.sub}</p>
      <div class="ma-who"><span class="ma-av" aria-hidden="true">${s.ini}</span><div><b>${s.who[0]}</b><small>${s.who[1]}</small></div></div>
      <div class="ma-text ma-story">${s.txt.map((t) => `<p>${t}</p>`).join('')}</div>`)
  + sec('Simulación', `
      <div class="ma-sim-h"><h2>${s.sim.t}</h2><span class="ma-chip">${s.sim.tag}</span></div>
      <p class="ma-hint">${s.sim.h}${NOTES[s.id] ? ' ' + NOTES[s.id] : ''}</p>
      <div class="ma-sim" id="sim-${s.id}">
        <canvas class="ma-cv" role="img" aria-label="Simulación: ${s.sim.t}"></canvas>
        <div class="ma-side"><div class="ma-ctrl"></div><div class="ma-msg" aria-live="polite"></div><div class="ma-stat"></div></div>
      </div>`, `data-sim="${s.id}"`)
  + sec('Ideas', `
      <div class="ma-ideas">
        <div><h3>Ideas clave</h3><ul class="ma-keys">${s.keys.map((t) => `<li><span>${t}</span></li>`).join('')}</ul></div>
        <div class="ma-fun"><h3>Dato curioso</h3><p>${s.fun}</p></div>
      </div>`)
  + sec('Reto', `
      <div class="ma-quiz" data-model="${k}">
        <h3>Comprueba lo que aprendiste</h3>
        <p class="ma-q">${s.q.q}</p>
        ${s.q.o.map((o) => `<button type="button" class="ma-opt">${o}</button>`).join('')}
        <p class="ma-why" aria-live="polite"></p>
      </div>
      <p class="ma-gap"><b>¿Qué le faltaba?</b> ${s.nx}</p>
      <div class="ma-go" data-walk="${k === 4 ? 'Ver resumen →' : 'Siguiente modelo →'}"></div>`);
}).join(''));

const slides = [...document.querySelectorAll('.ma-slide')];
const stopOf = (i) => +slides[i].dataset.stop;
const firstOf = (stop) => slides.findIndex((s) => +s.dataset.stop === stop);
const goStop = (stop) => go(firstOf(stop));

$('maRoad').innerHTML = MODELS.map((m, k) =>
  `<button type="button" style="--c:${m.ac}" data-stop-go="${k + 1}">${m.y} · ${m.n}</button>`).join('');

$('maSum').innerHTML = SUMMARY.map((s, k) => `
  <button type="button" class="ma-sc" style="--c:${MODELS[k].ac}" data-stop-go="${k + 1}">
    <svg viewBox="45 0 110 110" aria-hidden="true">${svgModel(s.k)}</svg>
    <span><span class="yr">${MODELS[k].y}</span><b>${s.who}</b><small>${s.one}</small></span>
  </button>`).join('');
// Otro id para el degradado: repetido, la nube no se dibuja si la otra pantalla está oculta
$('maEvo').innerHTML = SUMMARY.map((s) => `<svg viewBox="45 0 110 110">${svgModel(s.k).replaceAll('maG1', 'maG2')}</svg>`).join('<span>→</span>');

nodes.forEach((n, i) => n.addEventListener('click', () => goStop(i)));
document.querySelectorAll('[data-stop-go]').forEach((b) => b.addEventListener('click', () => goStop(+b.dataset.stopGo)));
$('maHome').addEventListener('click', () => go(0));
document.querySelector('[data-next]').addEventListener('click', () => go(1));

// El estudiante corre y luego se avanza, salvo que el alumno ya haya cambiado de pantalla
document.querySelectorAll('[data-walk]').forEach((box) => {
  box.innerHTML = `${WALKER}<button type="button" class="hb-btn hb-btn-primary">${box.dataset.walk}</button>`;
  const b = box.querySelector('button');
  box.querySelector('.walker').setAttribute('aria-hidden', 'true');
  b.addEventListener('click', () => {
    if (box.classList.contains('is-run')) return;
    const from = current;
    box.classList.add('is-run');
    sparkEl(b, 0.5, 0.5, 26);
    setTimeout(() => {
      box.classList.remove('is-run');
      if (current === from) go(from + 1);
    }, calm ? 0 : 750);
  });
});

/* -------------------------------------------------------------------------
   LUCECITAS DE CELEBRACIÓN
   ------------------------------------------------------------------------- */

const fx = $('maFx');
const fc = fx.getContext('2d');
let sparks = [];
let fxOn = false;
let fxLast = 0;

function spark(x, y, n, big) {
  if (calm) return;
  const pal = [C.yel, C.blue, C.pink, C.mint, '#ffffff', C.lav];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = (big ? 120 : 80) + Math.random() * (big ? 300 : 200);
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, l: 0, L: 0.9 + Math.random() * 0.9,
      s: 4 + Math.random() * (big ? 9 : 6), c: pal[i % pal.length], star: Math.random() < 0.55, r: Math.random() * 6 });
  }
  if (fxOn) return;
  fxOn = true;
  const d = Math.min(2, devicePixelRatio || 1);
  fx.width = innerWidth * d;
  fx.height = innerHeight * d;
  fc.setTransform(d, 0, 0, d, 0, 0);
  fxLast = performance.now();
  requestAnimationFrame(fxLoop);
}

function sparkEl(el, px, py, n, big) {
  const r = el.getBoundingClientRect();
  spark(r.left + r.width * px, r.top + r.height * py, n, big);
}

function fxLoop(t) {
  const dt = Math.min(0.05, Math.max(0, (t - fxLast) / 1000));
  fxLast = t;
  fc.clearRect(0, 0, innerWidth, innerHeight);
  sparks = sparks.filter((p) => (p.l += dt) < p.L);
  sparks.forEach((p) => {
    p.vy += 260 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt;
    const k = 1 - p.l / p.L;
    fc.globalAlpha = k * (0.6 + 0.4 * Math.sin(p.l * 18 + p.r));
    fc.fillStyle = fc.shadowColor = p.c;
    fc.shadowBlur = 12;
    fc.beginPath();
    if (p.star) {
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4 + p.r + p.l * 3, q = p.s * (0.5 + k * 0.7) * (i % 2 ? 0.3 : 1);
        fc.lineTo(p.x + Math.cos(a) * q, p.y + Math.sin(a) * q);
      }
    } else fc.arc(p.x, p.y, p.s * 0.35 * k + 1, 0, 7);
    fc.fill();
  });
  fc.globalAlpha = 1;
  fc.shadowBlur = 0;
  if (sparks.length) requestAnimationFrame(fxLoop);
  else fxOn = false;
}

/* -------------------------------------------------------------------------
   RETOS
   ------------------------------------------------------------------------- */

document.querySelectorAll('.ma-quiz').forEach((box) => {
  const m = MODELS[+box.dataset.model];
  const opts = [...box.querySelectorAll('.ma-opt')];
  const why = box.querySelector('.ma-why');
  opts.forEach((b, k) => b.addEventListener('click', () => {
    const ok = k === m.q.ok;
    opts.forEach((o) => o.classList.remove('is-ok', 'is-bad'));
    b.classList.add(ok ? 'is-ok' : 'is-bad');
    why.innerHTML = ok ? `<b>¡Muy bien!</b> ${m.q.w}` : `<b>Casi.</b> ${HINTS[m.id][k]} Inténtalo de nuevo.`;
    box.closest('.ma-slide').classList.toggle('is-solved', ok);
    if (ok) sparkEl(b, 0.5, 0.5, 38, true);
  }));
});

/* -------------------------------------------------------------------------
   SIMULACIONES: utilidades
   Cada simulación dibuja en píxeles reales (W × H), así los textos del
   dibujo se leen igual en laptop y en celular.
   ------------------------------------------------------------------------- */

function makeSim(id, ratio, build) {
  const host = $('sim-' + id), cv = host.querySelector('canvas'), ctx = cv.getContext('2d');
  const s = { cv, ctx, W: 0, H: 0, ctrl: host.querySelector('.ma-ctrl'), stat: host.querySelector('.ma-stat'), msg: host.querySelector('.ma-msg') };
  s.small = () => s.W < 300;
  s.say = (html) => { if (s.msg.innerHTML !== html) s.msg.innerHTML = html; };
  s.stats = (rows) => {
    const html = rows.map(([t, v]) => `<div>${t}<b>${v}</b></div>`).join('');
    if (s.last !== html) s.stat.innerHTML = s.last = html;
  };
  s.font = (px, w = 700) => { ctx.font = `${w} ${px}px "DM Sans", "Public Sans", sans-serif`; };
  // Etiqueta con fondo para que se lea encima de lo que pase por detrás
  s.label = (t, x, y, align = 'center', color = C.text) => {
    s.font(s.small() ? 11 : 13);
    const w = ctx.measureText(t).width, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.fillStyle = 'rgba(10,22,32,.78)';
    ctx.fillRect(x0 - 3, y - 9, w + 6, 18);
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(t, x0, y);
  };
  s.pt = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const sim = build(s);
  s.fit = () => {
    const w = Math.round(cv.getBoundingClientRect().width);
    if (!w || w === s.W) return;
    const d = Math.min(2, devicePixelRatio || 1);
    s.W = w;
    s.H = Math.round(Math.min(w * ratio(w), 420));
    cv.style.height = s.H + 'px';
    cv.width = s.W * d;
    cv.height = s.H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (sim.layout) sim.layout();
  };
  return { ...sim, fit: s.fit };
}

function addBtn(p, t, f, on) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ma-btn';
  b.textContent = t;
  if (on !== undefined) b.setAttribute('aria-pressed', on);
  b.addEventListener('click', f);
  p.appendChild(b);
  return b;
}
const press = (b, on) => b.setAttribute('aria-pressed', on);

function addRange(p, label, min, max, val, f) {
  const d = document.createElement('label');
  d.className = 'ma-rng';
  d.innerHTML = `${label} <input type="range" min="${min}" max="${max}" value="${val}"><output>${val}</output>`;
  const i = d.querySelector('input'), o = d.querySelector('output');
  i.addEventListener('input', () => { o.textContent = i.value; f(+i.value); });
  p.appendChild(d);
  return d;
}

function shade(h, k) {
  const n = parseInt(h.slice(1), 16);
  return `rgb(${(n >> 16 & 255) * k | 0},${(n >> 8 & 255) * k | 0},${(n & 255) * k | 0})`;
}

function sphere(ctx, x, y, r, c) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.38, r * 0.08, x, y, r);
  g.addColorStop(0, '#fff'); g.addColorStop(0.25, c); g.addColorStop(1, shade(c, 0.55));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}

function paintBg(s, c = '#0a1620') {
  s.ctx.clearRect(0, 0, s.W, s.H);
  s.ctx.fillStyle = c;
  s.ctx.fillRect(0, 0, s.W, s.H);
}

const sims = {};

/* -------------------------------------------------------------------------
   DALTON: esferas que no se pueden dividir y forman agua
   ------------------------------------------------------------------------- */

sims.dalton = makeSim('dalton', () => 1.05, (s) => {
  const { ctx } = s;
  const START = 'Haz clic en un átomo para intentar dividirlo.';
  let balls = [], mode = 'free', timer = 0;
  const speed = () => (Math.random() - 0.5) * s.W * 0.42;
  const size = () => Math.max(0.85, Math.min(1.35, s.W / 290));

  function layout() {
    const k = size();
    const B = (t, r, c) => ({ t, r: r * k, c, x: s.W * (0.12 + Math.random() * 0.76), y: s.H * (0.12 + Math.random() * 0.76), vx: speed(), vy: speed(), tx: 0, ty: 0, sh: 0 });
    balls = [];
    for (let i = 0; i < 6; i++) balls.push(B('H', 16, C.blue));
    for (let i = 0; i < 3; i++) balls.push(B('O', 25, C.pink));
    if (mode === 'water') aim();
    count();
  }
  const spots = () => [[0.27, 0.27], [0.73, 0.27], [0.5, 0.69]].map(([x, y]) => [x * s.W, y * s.H]);
  function aim() {
    const k = size(), os = balls.filter((b) => b.t === 'O'), hs = balls.filter((b) => b.t === 'H');
    spots().forEach(([x, y], i) => {
      os[i].tx = x; os[i].ty = y;
      [0, 1].forEach((j) => { const h = hs[i * 2 + j]; h.tx = x + (j ? 1 : -1) * 33 * k; h.ty = y + 26 * k; });
    });
  }
  function set(m) { mode = m; press(bw, m === 'water'); press(bs, m === 'free'); clearTimeout(timer); count(); }
  const count = () => s.stats([['Átomos de hidrógeno', 6], ['Átomos de oxígeno', 3], ['Moléculas de agua', mode === 'water' ? 3 : 0]]);
  function hit(b) {
    b.sh = 0.6;
    s.say(`<b>¡No se puede!</b> Para Dalton, el átomo de ${b.t === 'H' ? 'hidrógeno' : 'oxígeno'} es una esfera sólida: no tiene partes más pequeñas.`);
  }

  const bw = addBtn(s.ctrl, 'Formar agua (H₂O)', () => {
    set('water'); aim();
    s.say('<b>2 átomos de H + 1 de O = 1 molécula de agua.</b> Siempre en la misma proporción, como decía Dalton. Él creía que era 1&nbsp;a&nbsp;1; después se supo que es 2&nbsp;a&nbsp;1.');
    timer = setTimeout(() => sparkEl(s.cv, 0.5, 0.45, 34, true), 900);
  }, false);
  const bs = addBtn(s.ctrl, 'Separar átomos', () => {
    set('free');
    balls.forEach((b) => { b.vx = speed(); b.vy = speed(); });
    s.say('Los átomos se separan otra vez. No se destruyeron, solo cambiaron de lugar.');
  }, true);
  addBtn(s.ctrl, 'Dividir un átomo', () => hit(balls[Math.floor(Math.random() * balls.length)]));
  addBtn(s.ctrl, 'Reiniciar', () => { set('free'); layout(); s.say(START); });
  s.say(START);
  s.cv.style.cursor = 'pointer';
  s.cv.addEventListener('click', (e) => {
    const p = s.pt(e), b = balls.find((q) => Math.hypot(q.x - p.x, q.y - p.y) < q.r + 6);
    if (b) hit(b);
  });

  return {
    layout,
    leave() { clearTimeout(timer); },
    tick(dt) {
      const { W, H } = s;
      if (mode === 'free') {
        balls.forEach((b) => {
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
          if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy); }
          if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy); }
        });
        // Choques elásticos entre esferas
        for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r;
          if (d >= m || d === 0) continue;
          const nx = dx / d, ny = dy / d, p = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny, o = (m - d) / 2;
          if (p > 0) { a.vx -= p * nx; a.vy -= p * ny; b.vx += p * nx; b.vy += p * ny; }
          a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
        }
      } else balls.forEach((b) => { b.x += (b.tx - b.x) * Math.min(1, dt * 4); b.y += (b.ty - b.y) * Math.min(1, dt * 4); });

      paintBg(s, '#0d1e2e');
      balls.forEach((b) => {
        b.sh = Math.max(0, b.sh - dt);
        const x = b.x + (b.sh > 0 ? Math.sin(b.sh * 70) * 5 : 0);
        sphere(ctx, x, b.y, b.r, b.c);
        ctx.fillStyle = C.navy;
        s.font(b.r * 0.9, 800);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(b.t, x, b.y + 1);
      });
      if (mode === 'water') balls.filter((b) => b.t === 'O').forEach((b) => s.label('H₂O', b.x, b.y + 56 * size()));
    },
  };
});

/* -------------------------------------------------------------------------
   THOMSON: pudín de pasas y tubo de rayos catódicos
   ------------------------------------------------------------------------- */

sims.thomson = makeSim('thomson', () => 1.05, (s) => {
  const { ctx } = s;
  let view = 'pudin', N = 8, t = 0, volt = 6, rays = [], hits = [], spawn = 0;
  const b1 = addBtn(s.ctrl, 'Pudín de pasas', () => set('pudin'), true);
  const b2 = addBtn(s.ctrl, 'Tubo de rayos catódicos', () => set('tubo'), false);
  const r1 = addRange(s.ctrl, 'Electrones', 2, 14, 8, (v) => { N = v; info(); });
  const r2 = addRange(s.ctrl, 'Voltaje', -10, 10, 6, (v) => { volt = v; hits = []; info(); });

  function set(v) { view = v; rays = []; hits = []; info(); }
  function info() {
    const p = view === 'pudin';
    press(b1, p); press(b2, !p);
    r1.hidden = !p; r2.hidden = p; s.stat.hidden = !p;
    if (p) {
      s.stats([['Cargas negativas (electrones)', '−' + N], ['Cargas positivas (masa)', '+' + N], ['Carga total', 0]]);
      s.say('<b>Átomo neutro:</b> la masa positiva compensa a los electrones. Agrega o quita electrones y la carga positiva se ajusta.');
    } else if (volt === 0) s.say('<b>Sin voltaje:</b> el haz va derecho hacia la pantalla.');
    else s.say(`<b>El haz se desvía hacia la placa ${volt > 0 ? 'superior (positiva)' : 'inferior (positiva)'}.</b> Eso muestra que las partículas tienen carga negativa: son los electrones.`);
  }
  info();

  function pudding() {
    const { W, H } = s, cx = W / 2, cy = H / 2 - 10, R = Math.min(W, H) * 0.41;
    const g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.13, cx, cy, R * 1.1);
    g.addColorStop(0, 'rgba(255,177,210,.95)'); g.addColorStop(1, 'rgba(255,120,175,.65)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(12,24,33,.4)';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    s.font(R * 0.15);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4, r = Math.sqrt(i / 26) * R * 0.85 + R * 0.07;
      ctx.fillText('+', cx + r * Math.cos(a), cy + r * Math.sin(a));
    }
    const er = Math.max(9, R * 0.09);
    for (let i = 0; i < N; i++) {
      const r = Math.sqrt((i + 0.5) / N) * R * 0.7, th = i * 2.39996;
      const x = cx + r * Math.cos(th) + Math.cos(t * 2.2 + i * 1.7) * R * 0.04;
      const y = cy + r * Math.sin(th) + Math.sin(t * 2.7 + i * 2.3) * R * 0.04;
      sphere(ctx, x, y, er, C.blue);
      ctx.fillStyle = C.navy;
      s.font(er * 1.4, 800); ctx.textAlign = 'center';
      ctx.fillText('−', x, y);
    }
    s.label('Masa con carga positiva', cx, H - 13);
  }

  function tube(dt) {
    const { W, H } = s, cy = H * 0.46, h = H * 0.27, xA = W * 0.2, p0 = W * 0.4, p1 = W * 0.62, xS = W * 0.89;
    const gap = h * 0.62, up = volt > 0, sign = (pos, x, y) => { ctx.fillStyle = pos ? C.pink : C.blue; s.font(20, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(pos ? '+' : '−', x, y); };
    ctx.beginPath(); ctx.roundRect(5, cy - h, W - 10, h * 2, h * 0.5);
    ctx.fillStyle = '#0f2a40'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#7a8ea0';
    ctx.fillRect(W * 0.08, cy - 25, 8, 50);
    ctx.fillRect(xA, cy - h + 3, 7, h - 11); ctx.fillRect(xA, cy + 8, 7, h - 11);
    ctx.fillStyle = '#8fa5b8';
    ctx.fillRect(p0, cy - gap - 7, p1 - p0, 7); ctx.fillRect(p0, cy + gap, p1 - p0, 7);
    ctx.beginPath(); ctx.roundRect(xS, cy - h * 0.8, W * 0.05, h * 1.6, 6);
    ctx.fillStyle = 'rgba(164,249,200,.22)'; ctx.fill();
    sign(false, W * 0.08 + 4, cy + 38);
    sign(true, xA + 18, cy - h + 22);
    if (volt) { sign(up, (p0 + p1) / 2, cy - gap - 18); sign(!up, (p0 + p1) / 2, cy + gap + 20); }

    // La desviación se calcula para que el haz siempre llegue a la pantalla
    const vx = W * 0.45, ay = -volt / 10 * h * 1.75;
    for (spawn -= dt; spawn <= 0; spawn += 0.035) rays.push({ x: W * 0.08 + 8, y: cy + (Math.random() - 0.5) * 6, vy: 0 });
    rays.forEach((r) => { r.x += vx * dt; if (r.x > p0 && r.x < p1) r.vy += ay * dt; r.y += r.vy * dt; });
    rays = rays.filter((r) => { if (r.x < xS) return true; hits.push((r.y - cy) / h); if (hits.length > 40) hits.shift(); return false; });
    ctx.fillStyle = 'rgba(182,220,254,.9)';
    rays.forEach((r) => { ctx.beginPath(); ctx.arc(r.x, r.y, 2.6, 0, 7); ctx.fill(); });
    hits.forEach((y, i) => { ctx.fillStyle = `rgba(164,249,200,${0.1 + i / hits.length * 0.7})`; ctx.beginPath(); ctx.arc(xS + W * 0.025, cy + y * h, 5, 0, 7); ctx.fill(); });

    const y1 = cy + h + 15;
    s.label('cátodo', 8, cy - h - 13, 'left', C.muted);
    s.label('ánodo con rendija', 8, y1, 'left', C.muted);
    s.label('pantalla', W - 8, y1, 'right');
    s.label('placas con carga', (p0 + p1) / 2, y1 + 21);
  }

  return { tick(dt) { t += dt; paintBg(s); if (view === 'pudin') pudding(); else tube(dt); } };
});

/* -------------------------------------------------------------------------
   RUTHERFORD: partículas alfa contra la lámina de oro
   ------------------------------------------------------------------------- */

sims.rutherford = makeSim('rutherford', () => 1.05, (s) => {
  const { ctx } = s;
  const IMPACT = 0.5;   // qué tan cerca debe pasar una partícula para desviarse mucho
  let mode = 'real', alphas = [], nuclei = [], cnt, acc = 0, burst = 0;
  const b1 = addBtn(s.ctrl, 'Resultado real', () => set('real'), true);
  const b2 = addBtn(s.ctrl, 'Lo que esperaba Thomson', () => set('thomson'), false);
  addBtn(s.ctrl, 'Disparar 60 partículas', () => { burst += 60; });

  const show = () => s.stats([['Atravesaron', cnt.p], ['Se desviaron', cnt.d], ['Rebotaron', cnt.r]]);
  function layout() {
    const n = Math.round((s.H - 60) / 38);
    cnt = { p: 0, d: 0, r: 0 }; alphas = []; burst = 0;
    nuclei = Array.from({ length: n }, (_, i) => ({ x: s.W * (0.5 + Math.random() * 0.05), y: 30 + (i + Math.random() * 0.6) * (s.H - 60) / n }));
    show();
  }
  function set(m) {
    mode = m; press(b1, m === 'real'); press(b2, m === 'thomson');
    layout();
    s.say(m === 'real' ? '<b>Resultado real:</b> casi todas atraviesan, algunas se desvían y unas pocas ¡rebotan! Tiene que haber un núcleo.'
      : '<b>Predicción de Thomson:</b> la carga positiva está repartida, así que todas las partículas deberían atravesar casi sin desviarse.');
  }
  s.say('<b>Observa:</b> las partículas alfa salen de la izquierda hacia la lámina de oro. Cambia a la vista de Thomson para comparar.');

  const fire = () => alphas.push({ x: 34, y: 30 + Math.random() * (s.H - 60), a: (Math.random() - 0.5) * (mode === 'thomson' ? 0.05 : 0), turn: 0, trail: [], done: new Set() });
  function end(a) {
    const d = Math.abs(a.a * 180 / Math.PI) % 360, deg = d > 180 ? 360 - d : d;
    if (deg < 10) cnt.p++;
    else if (deg < 90) cnt.d++;
    else { cnt.r++; sparkEl(s.cv, 0.5, Math.max(0.1, Math.min(0.9, a.y / s.H)), 14); }
    show();
  }

  return {
    layout,
    tick(dt) {
      const { W, H } = s, fx0 = W * 0.48, fw = W * 0.09;
      for (acc += dt; acc > 0.09; acc -= 0.09) fire();
      for (let i = 0; i < 3 && burst > 0; i++, burst--) fire();

      paintBg(s);
      if (mode === 'real') {
        ctx.fillStyle = 'rgba(226,200,90,.16)'; ctx.fillRect(fx0, 22, fw, H - 44);
        ctx.strokeStyle = 'rgba(226,200,90,.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.strokeRect(fx0, 22, fw, H - 44); ctx.setLineDash([]);
        nuclei.forEach((n) => {
          ctx.fillStyle = 'rgba(226,200,90,.14)'; ctx.beginPath(); ctx.arc(n.x, n.y, 16, 0, 7); ctx.fill();
          ctx.fillStyle = ctx.shadowColor = '#FFD84D'; ctx.shadowBlur = 10;
          ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        });
      } else {
        ctx.fillStyle = 'rgba(255,177,210,.5)'; ctx.fillRect(fx0, 22, fw, H - 44);
        ctx.fillStyle = 'rgba(12,24,33,.6)'; s.font(17); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let y = 38; y < H - 26; y += 25) ctx.fillText('+', fx0 + fw / 2, y);
      }
      ctx.strokeStyle = 'rgba(164,249,200,.4)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(W * 0.16, H / 2, W * 0.8, -0.5, 0.5); ctx.stroke();

      alphas.forEach((a) => {
        if (mode === 'real') nuclei.forEach((n, i) => {
          if (a.done.has(i) || a.x < n.x - 1 || Math.cos(a.a) <= 0) return;
          a.done.add(i);
          const off = (n.x - a.x) * Math.sin(a.a) - (n.y - a.y) * Math.cos(a.a);
          a.turn += (off > 0 ? 1 : -1) * 2 * Math.atan2(IMPACT, Math.max(0.05, Math.abs(off)));
        });
        if (a.turn) {   // el giro se reparte en varios cuadros para que se vea la curva
          const st = a.turn * Math.min(1, dt * 9);
          a.a += st; a.turn -= st;
          if (Math.abs(a.turn) < 0.002) { a.a += a.turn; a.turn = 0; }
        }
        a.x += Math.cos(a.a) * W * 0.55 * dt; a.y += Math.sin(a.a) * W * 0.55 * dt;
        a.trail.push([a.x, a.y]); if (a.trail.length > 14) a.trail.shift();
        ctx.strokeStyle = 'rgba(226,248,151,.35)'; ctx.lineWidth = 2; ctx.beginPath();
        a.trail.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.stroke();
        ctx.fillStyle = C.yel; ctx.beginPath(); ctx.arc(a.x, a.y, 3.4, 0, 7); ctx.fill();
        if (a.x > W + 5 || a.x < -5 || a.y < -5 || a.y > H + 5) { a.dead = true; end(a); }
      });
      alphas = alphas.filter((a) => !a.dead);

      ctx.fillStyle = '#7a8ea0'; ctx.beginPath(); ctx.roundRect(4, H / 2 - 28, 30, 56, 7); ctx.fill();
      s.label('fuente', 7, H / 2 + 41, 'left');
      s.label('de partículas α', 7, H / 2 + 58, 'left');
      s.label(mode === 'real' ? 'lámina de oro' : 'átomo de Thomson', fx0 + fw / 2, 11);
    },
  };
});

/* -------------------------------------------------------------------------
   BOHR: saltos entre niveles y espectro del hidrógeno
   ------------------------------------------------------------------------- */

sims.bohr = makeSim('bohr', (w) => (w < 300 ? 1.9 : 1.12), (s) => {
  const { ctx } = s;
  const LINES = [656.3, 486.1, 434.0, 410.2];
  const START = '<b>Elige un nivel.</b> El electrón absorbe energía, sube y luego baja emitiendo luz.';
  const En = (n) => -13.6 / (n * n);
  let lev = 1, er = 0, ang = 0, busy = false, photons = [], lines = [], run = 0, L = {};

  // Color aproximado de cada longitud de onda visible
  function wl(w) {
    let r = 0, g = 0, b = 0;
    if (w < 440) { r = (440 - w) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = (510 - w) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = (645 - w) / 65; } else r = 1;
    const f = w < 420 ? 0.35 + 0.65 * (w - 380) / 40 : w > 700 ? 0.35 + 0.65 * (750 - w) / 50 : 1;
    return `rgb(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)})`;
  }
  const hue = (w) => w < 450 ? 'violeta' : w < 495 ? 'azul verdosa' : w < 570 ? 'verde' : w < 590 ? 'amarilla' : w < 620 ? 'naranja' : 'roja';

  s.ctrl.innerHTML = '<span>Excitar al electrón hasta</span>';
  const bs = [2, 3, 4, 5].map((n) => addBtn(s.ctrl, 'n = ' + n, () => excite(n)));
  addBtn(s.ctrl, 'Limpiar espectro', () => { lines = []; });
  s.say(START);
  const lock = (v) => { busy = v; bs.forEach((b) => { b.disabled = v; }); };
  // Los saltos pendientes se cancelan si el alumno sale de la pantalla
  const later = (f, ms) => { const mine = run; setTimeout(() => { if (mine === run) f(); }, ms); };

  function layout() {
    const { W, H } = s, sm = s.small();
    L = sm ? { cx: W / 2, cy: 115, k: 20, dx: 10, dw: W - 20, dy: 240, dh: 110, sy: 374 }
      : { cx: W * 0.345, cy: H * 0.385, k: W * 0.064, dx: W * 0.72, dw: W * 0.26, dy: 30, dh: H * 0.66, sy: H - 62 };
    L.sx = sm ? 10 : 18; L.sw = W - L.sx * 2; L.sh = sm ? 24 : 34;
    er = L.k * lev;
    photons = [];
  }
  const X = (w) => L.sx + (w - 400) / 300 * L.sw;

  function excite(n) {
    if (busy) return;
    lock(true);
    s.say('El electrón absorbe energía...');
    photons.push({ into: true, x: 6, y: L.cy + 40, done() {
      lev = n;
      s.say(`<b>Sube al nivel n = ${n}.</b> Está excitado y no se queda ahí mucho tiempo.`);
      later(() => fall(n), 1500);
    } });
  }
  function fall(ni) {
    const nf = 1 + Math.floor(Math.random() * (ni - 1));
    const w = 91.13 / (1 / (nf * nf) - 1 / (ni * ni)), vis = w >= 380 && w <= 750;
    lev = nf;
    photons.push({ x: L.cx + Math.cos(ang) * L.k * ni, y: L.cy + Math.sin(ang) * L.k * ni, a: ang, c: vis ? wl(w) : '#9aa7b4' });
    const kind = vis ? `Es luz ${hue(w)} de ${Math.round(w)} nm: aparece en el espectro.`
      : w < 380 ? `Es luz ultravioleta (${Math.round(w)} nm): no la vemos.` : `Es luz infrarroja (${Math.round(w)} nm): no la vemos.`;
    s.say(`<b>Baja de n = ${ni} a n = ${nf}</b> y emite un fotón de ${(En(ni) - En(nf)).toFixed(2)} eV. ${kind}`);
    if (vis) later(() => { lines.push({ w, c: wl(w) }); sparkEl(s.cv, X(w) / s.W, (L.sy + 15) / s.H, 22); }, 700);
    if (nf > 1) later(() => fall(nf), 2600);
    else later(() => lock(false), 1500);
  }

  return {
    layout,
    leave() { run++; lev = 1; photons = []; if (busy) s.say(START); lock(false); },
    tick(dt) {
      const { W, H } = s;
      ang += dt * 3.2 / Math.pow(lev, 1.25);
      er += (L.k * lev - er) * Math.min(1, dt * 7);
      const ex = L.cx + Math.cos(ang) * er, ey = L.cy + Math.sin(ang) * er;
      paintBg(s);
      ctx.textBaseline = 'middle';
      for (let n = 1; n <= 5; n++) {
        const on = n === lev, r = L.k * n;
        ctx.strokeStyle = on ? 'rgba(226,248,151,.8)' : 'rgba(182,220,254,.3)'; ctx.lineWidth = on ? 2.5 : 1.5;
        ctx.setLineDash(on ? [] : [4, 6]); ctx.beginPath(); ctx.arc(L.cx, L.cy, r, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = on ? C.yel : C.muted; s.font(11); ctx.textAlign = 'center';
        // El número va arriba de cada órbita, donde no se enciman
        ctx.fillText(s.small() ? n : 'n=' + n, L.cx, L.cy - r - (s.small() ? 6 : 7));
      }
      sphere(ctx, L.cx, L.cy, s.small() ? 8 : 10, C.pink);
      ctx.fillStyle = C.navy; s.font(12, 800); ctx.textAlign = 'center'; ctx.fillText('+', L.cx, L.cy + 1);
      ctx.shadowColor = C.blue; ctx.shadowBlur = 14; sphere(ctx, ex, ey, 8, C.blue); ctx.shadowBlur = 0;
      ctx.fillStyle = C.navy; ctx.fillText('−', ex, ey + 1);

      photons.forEach((p) => {
        if (p.into) {
          const dx = ex - p.x, dy = ey - p.y, d = Math.hypot(dx, dy), step = 280 * dt;
          p.a = Math.atan2(dy, dx);
          if (d < 12 + step) { p.dead = true; p.done(); return; }
          p.x += dx / d * step; p.y += dy / d * step;
        } else { p.x += Math.cos(p.a) * 190 * dt; p.y += Math.sin(p.a) * 190 * dt; }
        ctx.strokeStyle = ctx.shadowColor = p.into ? '#ffffff' : p.c; ctx.lineWidth = 3; ctx.shadowBlur = 12;
        ctx.beginPath();
        for (let i = 0; i <= 14; i++) {
          const q = i / 14, w = Math.sin(q * 18 + performance.now() / 80) * 5 * (1 - q * 0.3);
          ctx.lineTo(p.x - Math.cos(p.a) * q * 34 - Math.sin(p.a) * w, p.y - Math.sin(p.a) * q * 34 + Math.cos(p.a) * w);
        }
        ctx.stroke(); ctx.shadowBlur = 0;
        if (p.x > W + 40 || p.x < -40 || p.y < -40 || p.y > H + 40) p.dead = true;
      });
      photons = photons.filter((p) => !p.dead);

      // Diagrama de energía
      const Y = (n) => L.dy + L.dh / (n * n);
      ctx.fillStyle = C.text; s.font(12); ctx.textAlign = 'center'; ctx.fillText('Energía', L.dx + L.dw / 2, L.dy - (s.small() ? 14 : 18));
      for (let n = 1; n <= 5; n++) {
        const on = n === lev;
        ctx.strokeStyle = on ? C.yel : 'rgba(182,220,254,.5)'; ctx.lineWidth = on ? 3 : 1.5;
        ctx.beginPath(); ctx.moveTo(L.dx, Y(n)); ctx.lineTo(L.dx + L.dw, Y(n)); ctx.stroke();
      }
      // Debajo de cada línea cuando hay lugar; n = 4 y 5 solo al activarse
      (lev > 2 ? [1, 2, lev] : [1, 2, 3]).forEach((n) => {
        const t = `n=${n} ${En(n).toFixed(2).replace('-', '−')} eV`;
        s.font(11); ctx.textAlign = 'left';
        const y = n === 1 ? Y(1) - 9 : Y(n) + 9;
        ctx.fillStyle = n === lev ? C.yel : C.muted;
        ctx.fillText(t, L.dx + 2, n > 2 ? Y(3) + (s.small() ? 7 : 9) : y);
      });
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(L.dx + L.dw - 9, Y(lev), 6, 0, 7); ctx.fill();

      // Espectro
      ctx.fillStyle = '#000'; ctx.fillRect(L.sx, L.sy, L.sw, L.sh);
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(L.sx, L.sy, L.sw, L.sh);
      ctx.fillStyle = 'rgba(255,255,255,.25)'; LINES.forEach((w) => ctx.fillRect(X(w) - 1, L.sy + L.sh - 8, 2, 8));
      lines.forEach((l) => { ctx.fillStyle = ctx.shadowColor = l.c; ctx.shadowBlur = 10; ctx.fillRect(X(l.w) - 2, L.sy + 1, 4, L.sh - 2); });
      ctx.shadowBlur = 0;
      ctx.fillStyle = C.muted; s.font(11);
      [400, 500, 600, 700].forEach((w, i) => {
        ctx.textAlign = i === 0 ? 'left' : i === 3 ? 'right' : 'center';
        ctx.fillText(s.small() ? w : w + ' nm', X(w), L.sy + L.sh + 11);
      });
      ctx.fillStyle = C.text; s.font(s.small() ? 11 : 12.5); ctx.textAlign = 'left';
      ctx.fillText('Espectro de emisión del hidrógeno' + (s.small() ? ' (nm)' : ''), L.sx, L.sy - 10);
    },
  };
});

/* -------------------------------------------------------------------------
   MODELO ACTUAL: nube de probabilidad de los orbitales
   ------------------------------------------------------------------------- */

sims.actual = makeSim('actual', () => 1.05, (s) => {
  const { ctx } = s, MAX = 7000, TILT = 0.45, P = new Float32Array(MAX * 3);
  const ORB = {
    '1s': { t: 'Orbital 1s', d: 'Una esfera: la nube es más densa cerca del núcleo.', sc: 75, far: 4, c: '226,248,151' },
    '2p': { t: 'Orbital 2p', d: 'Dos lóbulos a los lados del núcleo, con un punto en el centro donde casi nunca está.', sc: 29, far: 12, c: '164,249,200' },
    '3d': { t: 'Orbital 3d', d: 'Dos lóbulos grandes y un anillo alrededor: una forma más compleja.', sc: 15, far: 25, c: '213,184,255' },
  };
  const seen = {};
  let orb = '1s', n = 0, ang = 0, play = true, drag = null;

  // Muestreo de las distribuciones de probabilidad del hidrógeno
  const gamma = (k, th) => { let r = 0; for (let i = 0; i < k; i++) r -= Math.log(1 - Math.random() + 1e-12); return r * th; };
  const pick = (f) => { let c; do c = Math.random() * 2 - 1; while (Math.random() > f(c)); return c; };
  function add(k) {
    for (let i = 0; i < k && n < MAX; i++, n++) {
      const ph = Math.random() * 6.2832;
      const r = orb === '1s' ? gamma(3, 0.5) : orb === '2p' ? gamma(5, 1) : gamma(7, 1.5);
      const c = orb === '1s' ? Math.random() * 2 - 1 : orb === '2p' ? pick((x) => x * x) : pick((x) => Math.pow(3 * x * x - 1, 2) / 4);
      const sn = Math.sqrt(1 - c * c);
      P.set([r * sn * Math.cos(ph), r * c, r * sn * Math.sin(ph)], n * 3);
    }
  }
  const info = () => s.say(`<b>${ORB[orb].t}.</b> ${ORB[orb].d} Los puntos son lugares donde se “encontró” al electrón; la nube es solo probabilidad.`);
  const tabs = Object.keys(ORB).map((o) => addBtn(s.ctrl, o, () => { orb = o; n = 0; tabs.forEach((b) => press(b, b.textContent === o)); info(); }, o === orb));
  addBtn(s.ctrl, '+ 500 puntos', () => add(500));
  const bp = addBtn(s.ctrl, 'Pausar', () => { play = !play; bp.textContent = play ? 'Pausar' : 'Reanudar'; });
  addBtn(s.ctrl, 'Reiniciar', () => { n = 0; info(); });
  info();

  s.cv.style.cursor = 'grab';
  s.cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, a: ang }; s.cv.setPointerCapture(e.pointerId); });
  s.cv.addEventListener('pointermove', (e) => { if (drag) ang = drag.a + (e.clientX - drag.x) * 0.01; });
  ['pointerup', 'pointercancel'].forEach((ev) => s.cv.addEventListener(ev, () => { drag = null; }));

  return {
    leave() { drag = null; },
    tick(dt) {
      const { W, H } = s, o = ORB[orb], cx = W / 2, cy = H / 2 - 6;
      if (play) { add(Math.round(280 * dt) + 1); if (!drag) ang += dt * 0.45; }
      if (n >= 2000 && !seen[orb]) {
        seen[orb] = true;
        sparkEl(s.cv, 0.5, 0.5, 40, true);
        s.say('<b>¡Ya se ve la forma del orbital!</b> Muchas posiciones juntas dibujan la nube de probabilidad.');
      }
      s.stats([['Posiciones registradas', n], ['Orbital', orb]]);
      paintBg(s, '#0b1a27');
      const sc = o.sc * Math.min(W, H) / 400, ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(TILT), st = Math.sin(TILT);
      for (let i = 0; i < n; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
        const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * ct - z1 * st, z2 = y * st + z1 * ct;
        const d = Math.max(0, Math.min(1, 0.55 + z2 / o.far * 0.5)), sz = (s.small() ? 1.2 : 1.6) + d * 1.4;
        ctx.fillStyle = `rgba(${o.c},${(0.35 + d * 0.6).toFixed(2)})`;
        ctx.fillRect(cx + x1 * sc - sz / 2, cy - y1 * sc - sz / 2, sz, sz);
      }
      ctx.fillStyle = C.pink; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 7); ctx.fill();
      s.label('Arrastra para girar la nube', 10, H - 13, 'left');
    },
  };
});

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let current = 0;
let active = null;   // simulación visible; las demás no se calculan
let last = 0;

function loop(t) {
  if (!active) return;
  const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
  last = t;
  active.tick(dt);
  requestAnimationFrame(loop);
}

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev', s = slides[i], stop = stopOf(i);
  slides.forEach((e) => e.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  document.documentElement.style.setProperty('--ac', SL[stop].ac);
  s.classList.add('is-active', dir);
  sparks = [];
  s.scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub

  nodes.forEach((n, k) => {
    n.classList.toggle('is-active', k === stop);
    n.classList.toggle('is-done', k < stop);
    if (k === stop) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current');
  });
  $('maFill').style.width = stop / (SL.length - 1) * 100 + '%';
  $('maTl').scrollLeft = nodes[stop].offsetLeft - $('maTl').clientWidth / 2 + nodes[stop].offsetWidth / 2;

  const group = slides.filter((e) => +e.dataset.stop === stop), first = slides.indexOf(group[0]);
  $('maTabs').innerHTML = group.map((e, k) =>
    `<button type="button" class="ma-tab${first + k === i ? ' is-active' : ''}" ${first + k === i ? 'aria-current="true"' : ''}>${e.dataset.tab}</button>`).join('');
  [...$('maTabs').children].forEach((b, k) => b.addEventListener('click', () => {
    go(first + k);
    $('maTabs').children[k].focus({ preventScroll: true });   // las pestañas se vuelven a dibujar
  }));

  $('maCount').textContent = `${i + 1} / ${slides.length}`;
  $('maPrev').disabled = i === 0;
  $('maNext').disabled = i === slides.length - 1;

  const next = sims[s.dataset.sim] || null;
  if (active && active !== next && active.leave) active.leave();
  const start = next && !active;
  active = next;
  if (next) next.fit();
  if (start) { last = performance.now(); requestAnimationFrame(loop); }
}

$('maPrev').addEventListener('click', () => go(current - 1));
$('maNext').addEventListener('click', () => go(current + 1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});
addEventListener('resize', () => { if (active) active.fit(); });

go(0);
