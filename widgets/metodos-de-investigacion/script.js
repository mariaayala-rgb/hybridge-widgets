/* =========================================================================
   MÉTODOS DE INVESTIGACIÓN
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO (tal como viene en la lección original)
   c = color · ic = ícono · n = nombre · d = qué hace · ex = ejemplo
   case = caso del reto
   ------------------------------------------------------------------------- */

const T=[{"c": "#B6DCFE", "ic": "<svg width=\"200\" height=\"200\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0C1821\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"27\" cy=\"27\" r=\"16\"/><path d=\"M39 39l16 16\"/><path d=\"M20 27a7 7 0 0 1 7-7\"/></svg>", "n": "Método inductivo", "d": "Parte de observaciones específicas para llegar a conclusiones generales.", "ex": "Imagina observar que el sol sale todos los días, entonces concluyes que mañana también saldrá.", "case": "Rosa anota durante dos semanas que cada vez que llueve, varios compañeros llegan tarde. Concluye que la lluvia provoca retrasos."},
  {"c": "#A4F9C8", "ic": "<svg width=\"200\" height=\"200\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0C1821\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 56V34\"/><circle cx=\"32\" cy=\"22\" r=\"14\"/><path d=\"M32 42l-9-7M32 46l9-8\"/></svg>", "n": "Método deductivo", "d": "Comienza con una teoría general y la aplica a casos específicos.", "ex": "Si sabes que todas las aves tienen alas, deduces que un colibrí, siendo ave, también tiene alas.", "case": "Sabes que todos los mamíferos respiran con pulmones. Un delfín es mamífero, así que deduces que respira con pulmones."},
  {"c": "#FFB1D2", "ic": "<svg width=\"200\" height=\"200\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0C1821\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M52 24A21 21 0 0 0 14 20M12 40a21 21 0 0 0 38 4\"/><path d=\"M52 8v16H36M12 56V40h16\"/></svg>", "n": "Análisis-síntesis", "d": "Descompone algo complejo en partes para entenderlo (análisis) y luego reúne esas partes para ver el todo (síntesis).", "ex": "", "case": "Para entender cómo funciona una bicicleta, la desarmas pieza por pieza y después la armas de nuevo para ver cómo trabaja completa."},
  {"c": "#E2F897", "ic": "<svg width=\"200\" height=\"200\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0C1821\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 8v46M18 54h28M12 18h40\"/><path d=\"M12 18l-8 18h16zM52 18l-8 18h16z\"/></svg>", "n": "Método comparativo", "d": "Compara diferentes casos o situaciones para identificar similitudes o diferencias.", "ex": "Útil cuando estudias culturas diferentes.", "case": "Quieres estudiar cómo se celebra el Año Nuevo en dos países distintos y buscas qué tienen en común y en qué se distinguen."},
  {"c": "#B6DCFE", "ic": "<svg width=\"200\" height=\"200\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0C1821\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"12\" width=\"48\" height=\"44\" rx=\"6\"/><path d=\"M8 26h48M20 6v12M44 6v12M20 36h6M32 36h6M20 46h6M32 46h6\"/></svg>", "n": "Método histórico", "d": "Examina eventos o procesos del pasado para entender el presente o prever el futuro.", "ex": "", "case": "Revisas cómo se comunicaba la gente hace cien años para entender cómo llegamos a la comunicación de hoy."}];

// Explicación de cada caso al acertar
const WHY = [
  'Parte de observaciones específicas (cada vez que llueve llegan tarde) para llegar a una conclusión general.',
  'Parte de una regla general (todos los mamíferos respiran con pulmones) y la aplica a un caso específico, el delfín.',
  'Descompones la bicicleta en partes (análisis) y luego la armas de nuevo para ver el todo (síntesis).',
  'Compara dos países para identificar qué tienen en común y en qué se distinguen.',
  'Examina cómo se comunicaba la gente en el pasado para entender el presente.'
];

const ORD = [2, 0, 4, 1, 3];   // orden de los casos en el reto

// Animación breve que muestra cómo razona cada método
const MINI = [
  // Inductivo: varias observaciones se juntan en una conclusión
  '<g class="m-in"><circle style="--y:14px" cx="30" cy="6" r="4"/><circle style="--y:5px" cx="18" cy="15" r="4"/><circle style="--y:-5px" cx="30" cy="25" r="4"/><circle style="--y:-14px" cx="18" cy="34" r="4"/></g><path class="m-line" d="M52 20h44M88 14l8 6-8 6"/><circle class="m-big" cx="126" cy="20" r="13"/>',
  // Deductivo: una idea general se aplica a casos específicos
  '<circle cx="34" cy="20" r="13"/><path class="m-line" d="M60 20h44M96 14l8 6-8 6"/><g class="m-out"><circle style="--y:14px" cx="130" cy="6" r="4"/><circle style="--y:5px" cx="142" cy="15" r="4"/><circle style="--y:-5px" cx="130" cy="25" r="4"/><circle style="--y:-14px" cx="142" cy="34" r="4"/></g>',
  // Análisis-síntesis: el todo se separa en partes y se vuelve a unir
  '<g class="m-parts"><rect style="--x:-34px" x="66" y="6" width="13" height="13" rx="2"/><rect style="--x:34px" x="81" y="6" width="13" height="13" rx="2"/><rect style="--x:-14px" x="66" y="21" width="13" height="13" rx="2"/><rect style="--x:14px" x="81" y="21" width="13" height="13" rx="2"/></g>',
  // Comparativo: dos casos se acercan y se ve lo que comparten
  '<g class="m-cmp"><circle style="--x:-26px" cx="70" cy="20" r="16"/><circle style="--x:26px" cx="90" cy="20" r="16"/></g>',
  // Histórico: se recorre el pasado hasta llegar a hoy
  '<path class="m-line" d="M14 20h132M14 14v12M47 16v8M80 16v8M113 16v8M146 14v12"/><circle class="m-time" cx="146" cy="20" r="8"/>'
];

/* -------------------------------------------------------------------------
   UTILIDADES
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/* -------------------------------------------------------------------------
   PORTADA
   ------------------------------------------------------------------------- */

$('miOrbit').innerHTML = T.map((t, k) => `<i style="--k:${k};background:${t.c}">${t.ic}</i>`).join('');
$('miSunIcon').innerHTML = T[0].ic;

/* -------------------------------------------------------------------------
   CARTAS: hay que voltear las 5 para abrir el reto
   ------------------------------------------------------------------------- */

const flipped = new Set();

$('miCards').innerHTML = T.map((t, i) => `
  <button type="button" class="mi-card" data-i="${i}" style="--c:${t.c}" aria-pressed="false">
    <span class="mi-front">
      <span class="mi-n">${i + 1}</span>
      <span class="mi-ic" style="--d:${i * 0.3}s" aria-hidden="true">${t.ic}</span>
      <span class="mi-name">${t.n}</span>
      <span class="mi-tap">Toca para voltear</span>
    </span>
    <span class="mi-back">
      <span class="mi-name">${t.n}</span>
      <svg class="mi-mini" viewBox="0 0 160 40" aria-hidden="true">${MINI[i]}</svg>
      <span class="mi-q">¿Qué hace?</span>
      <span class="mi-d">${t.d}</span>
      ${t.ex ? `<span class="mi-ex">${t.ex}</span>` : ''}
    </span>
  </button>`).join('');

$('miCards').addEventListener('click', (e) => {
  const c = e.target.closest('.mi-card');
  if (!c || c.classList.contains('is-turning')) return;
  c.classList.add('is-turning');
  setTimeout(() => {
    const on = c.classList.toggle('is-flipped');
    c.setAttribute('aria-pressed', on);
    c.classList.remove('is-turning');
  }, calm ? 0 : 150);
  flipped.add(+c.dataset.i);
  if (flipped.size === T.length) $('miMsg').textContent = '¡Listo! Ya puedes seguir.';
  updateControls();
});

/* -------------------------------------------------------------------------
   RETO: cinco casos, hay que acertar para avanzar
   ------------------------------------------------------------------------- */

let qi = 0, solved = false, qdone = false, errs = [0, 0, 0, 0, 0];

function drawDots() {
  const n = qi + (solved ? 1 : 0);
  $('miDots').innerHTML = ORD.map((_, j) => `<i class="${j < n ? 'is-on' : ''}"></i>`).join('');
  $('miDots').setAttribute('aria-label', `${n} de 5 casos resueltos`);
}

function drawQ() {
  solved = false;
  drawDots();
  $('miCase').innerHTML = `<span class="mi-lupa" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="#0C1821" stroke-width="3.6" stroke-linecap="round"><circle cx="28" cy="28" r="17"/><path d="M41 41l16 16"/></svg></span><p>${T[ORD[qi]].case}</p>`;
  $('miChips').innerHTML = T.map((t, j) => `<button type="button" class="mi-chip" data-j="${j}" style="--c:${t.c}">${t.ic}<span>${t.n}</span></button>`).join('');
  $('miFb').className = 'mi-fb';
  $('miFb').innerHTML = '';
  $('miReto').scrollTop = 0;
}

function feedback(ok, html) {
  const f = $('miFb');
  f.className = 'mi-fb is-show ' + (ok ? 'is-ok' : 'is-bad');
  f.innerHTML = html;
  // En celular la explicación queda abajo: se muestra moviendo solo la pantalla del widget
  const s = $('miReto');
  s.scrollTo({ top: s.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
}

$('miChips').addEventListener('click', (e) => {
  const b = e.target.closest('.mi-chip');
  if (!b || solved) return;
  const j = +b.dataset.j, k = ORD[qi];
  if (j === k) {
    solved = true;
    b.classList.add('is-good');
    $('miChips').querySelectorAll('.mi-chip').forEach((x) => { x.disabled = true; });
    if (qi === ORD.length - 1) qdone = true;
    feedback(true, `<p><b>¡Correcto!</b> ${WHY[k]}</p>`);
    drawDots();
    updateControls();
    $('miNext').focus({ preventScroll: true });
  } else {
    errs[k]++;
    b.classList.remove('is-bad'); void b.offsetWidth; b.classList.add('is-bad');
    feedback(false, `<p><b>Incorrecto.</b> Intenta nuevamente. Recuerda: el ${low(T[j].n)} ${low(T[j].d)}</p>`);
  }
});

function nextQ() {
  if (qdone) { go(FINAL); return; }
  qi++;
  drawQ();
  updateControls();
  $('miChips').firstElementChild.focus({ preventScroll: true });
}

/* -------------------------------------------------------------------------
   CIERRE
   ------------------------------------------------------------------------- */

$('miSum').innerHTML = T.map((t, i) => `
  <div class="mi-sum-card mi-up" style="--d:${0.1 + i * 0.08}s;--c:${t.c}">
    <span class="mi-sum-ic" aria-hidden="true">${t.ic}</span><b>${t.n}</b>
  </div>`).join('') + '<p class="mi-score mi-up" style="--d:.6s" id="miScore"></p>';

$('miRepeat').addEventListener('click', () => {
  flipped.clear();
  document.querySelectorAll('.mi-card').forEach((c) => { c.classList.remove('is-flipped'); c.setAttribute('aria-pressed', 'false'); });
  $('miMsg').textContent = '';
  qi = 0; qdone = false; errs = [0, 0, 0, 0, 0];
  drawQ();
  go(0);
});

const cv = $('miFx'), cx = cv.getContext('2d');
const COL = ['#0C1821', '#B6DCFE', '#E2F897', '#FFB1D2', '#FFFFFF'];
let parts = [], raf = 0;
function stopConfetti() { cancelAnimationFrame(raf); parts = []; cx.clearRect(0, 0, cv.width, cv.height); }
function confetti() {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight;
  parts = Array.from({ length: 110 }, (_, i) => ({ x: Math.random() * innerWidth, y: -20 - Math.random() * 200, vx: (Math.random() - 0.5) * 3, vy: Math.random() * 3 + 2, r: Math.random() * 4 + 4, c: COL[i % 5], a: Math.random() * 6 }));
  (function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.a += 0.1; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2); cx.restore(); });
    parts = parts.filter((p) => p.y < cv.height + 20);
    if (parts.length) raf = requestAnimationFrame(tick);
  })();
}

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.mi-slide')];
const CARTAS = 1, RETO = 2, FINAL = 3;
let current = 0;

$('miNav').innerHTML = slides.map((s, i) => `<button type="button" class="mi-dot" aria-label="${i + 1}. ${s.dataset.title}" title="${s.dataset.title}"></button>`).join('');
const dots = [...document.querySelectorAll('.mi-dot')];
dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

// El reto se abre al voltear las 5 cartas; el cierre, al resolver los 5 casos
const blocked = (i) => (i >= RETO && flipped.size < T.length) || (i >= FINAL && !qdone);

function updateControls() {
  $('miCount').textContent = `${current + 1} / ${slides.length}`;
  $('miPrev').disabled = current === 0;
  $('miNext').disabled = current === FINAL;
  // En el reto, este es el único botón para pasar de caso
  const lbl = current !== RETO ? 'Siguiente' : qi === ORD.length - 1 ? 'Terminar' : 'Siguiente caso';
  $('miNextLbl').textContent = lbl + ' ';
  $('miNext').setAttribute('aria-label', lbl);
  $('miNext').classList.toggle('is-ready', (current === CARTAS && !blocked(RETO)) || (current === RETO && solved));
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === current);
    d.classList.toggle('is-seen', k < current);
    d.disabled = blocked(k);
    if (k === current) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
}

function go(i) {
  if (i < 0 || i >= slides.length || blocked(i)) return;
  stopConfetti();
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  const s = slides[i];
  s.classList.add('is-active', dir);
  s.scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  document.body.style.setProperty('--mi-bg', s.dataset.bg);
  document.body.classList.toggle('is-light', 'light' in s.dataset);
  if (i === FINAL) {
    $('miScore').innerHTML = `Aciertos a la primera:<br>${errs.filter((e) => e === 0).length} de 5`;
    confetti();
  }
  updateControls();
}

// Avanzar: si la siguiente pantalla sigue cerrada, se explica por qué
function next() {
  if (current === RETO && solved) { nextQ(); return; }
  if (current === CARTAS && blocked(RETO)) { $('miMsg').textContent = 'Voltea las 5 cartas para continuar.'; $('miCartas').scrollTop = $('miCartas').scrollHeight; return; }
  if (current === RETO && !qdone) { feedback(false, '<p>Resuelve los 5 casos para terminar.</p>'); return; }
  go(current + 1);
}

$('miPrev').addEventListener('click', () => go(current - 1));
$('miNext').addEventListener('click', next);
$('miStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') go(current - 1);
});

drawQ();
go(0);
