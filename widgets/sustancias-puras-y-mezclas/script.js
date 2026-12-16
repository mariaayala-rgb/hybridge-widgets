/* =========================================================================
   SUSTANCIAS PURAS Y MEZCLAS
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const FLIPS = {
  puras: [
    { c: 'yellow', front: '<span class="sp-em">⚖️</span><span class="sp-face-h">Composición fija</span><span class="sp-face-k">Toca para voltear</span>',
      back: 'Siempre está hecha de lo mismo y en la misma proporción. No cambia de una muestra a otra.' },
    { c: 'blue', front: '<span class="sp-em">🪪</span><span class="sp-face-h">Propiedades definidas</span><span class="sp-face-k">Toca para voltear</span>',
      back: 'Se comporta siempre igual. Ejemplo: el agua pura hierve a 100 °C y se congela a 0 °C a nivel del mar.' },
  ],
  elementos: [
    { c: 'yellow', front: '<span class="sp-sym">Au</span><span class="sp-face-h">Oro</span><span class="sp-face-k">Toca</span>',
      back: 'El oro es un elemento. Por más que lo trabajes, no lo vas a separar en algo más simple con química.' },
    { c: 'pink', front: '<span class="sp-sym">O</span><span class="sp-face-h">Oxígeno</span><span class="sp-face-k">Toca</span>',
      back: 'El oxígeno también es un elemento. Es el gas que tu cuerpo usa para respirar.' },
  ],
  mezclas: [
    { c: 'mint', front: '<span class="sp-face-h">🧩 Compuesto</span><span class="sp-face-k">(toca)</span>',
      back: 'Sus elementos se combinan en proporción fija y forman algo con propiedades propias.' },
    { c: 'pink', front: '<span class="sp-face-h">🥣 Mezcla</span><span class="sp-face-k">(toca)</span>',
      back: 'Cada sustancia conserva sus propiedades y puede haber más de una o menos de otra.' },
  ],
};

const PIECES = {
  H: { name: 'Hidrógeno', c: 'blue' },
  O: { name: 'Oxígeno', c: 'pink' },
  C: { name: 'Carbono', c: 'yellow' },
};
const MAX_PIECES = 6;

// La clave es la cuenta de piezas en orden C-H-O
const COMPOUNDS = {
  '0-2-1': 'AGUA (H₂O)',
  '1-0-2': 'DIÓXIDO DE CARBONO (CO₂)',
  '1-0-1': 'MONÓXIDO DE CARBONO (CO)',
  '0-2-2': 'AGUA OXIGENADA (H₂O₂)',
  '1-4-0': 'METANO (CH₄)',
};

const TYPES = [
  { tab: '💨 Homogénea', h: 'Mezcla homogénea',
    t: 'La composición es uniforme en toda la muestra. Tomes la parte que tomes, es igual.',
    e: '💨 Ejemplo: el <b class="y">aire</b>' },
  { tab: '🥗 Heterogénea', h: 'Mezcla heterogénea',
    t: 'La composición no es uniforme. Se pueden distinguir las partes y cambia según dónde mires.',
    e: '🥗 Ejemplo: una <b class="y">ensalada</b>' },
];

const GROUPS = ['Elemento', 'Compuesto', 'Mezcla homogénea', 'Mezcla heterogénea'];

// ok: posición del grupo correcto en GROUPS
const QUIZ = [
  { em: '🥇', q: 'Oro', ok: 0, why: 'Es un elemento: no se descompone en algo más simple por medios químicos.' },
  { em: '💧', q: 'Agua', ok: 1, why: 'Es un compuesto: hidrógeno y oxígeno combinados en proporción fija.' },
  { em: '💨', q: 'Aire', ok: 2, why: 'Es una mezcla homogénea: se ve uniforme en toda la muestra.' },
  { em: '🥗', q: 'Ensalada', ok: 3, why: 'Es una mezcla heterogénea: se distinguen las partes y no es uniforme.' },
  { em: '🫁', q: 'Oxígeno', ok: 0, why: 'Es un elemento: una sola clase de átomo, no se divide más por medios químicos.' },
  { em: '🏖️', q: 'Agua con arena', ok: 3, why: 'Es una mezcla heterogénea: la arena se distingue y se va al fondo.' },
];

const SUMMARY = [
  { c: 'blue', h: 'Elemento', t: 'No se descompone en algo más simple. Ej: oro, oxígeno.' },
  { c: 'mint', h: 'Compuesto', t: 'Dos o más elementos en proporción fija. Ej: agua (H₂O).' },
  { c: 'yellow', h: 'Mezcla homogénea', t: 'Se ve uniforme en toda la muestra. Ej: aire.' },
  { c: 'pink', h: 'Mezcla heterogénea', t: 'No es uniforme, se distinguen partes. Ej: ensalada.' },
];

/* -------------------------------------------------------------------------
   CONSTRUCCIÓN
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const color = (c) => `--c:var(--sp-${c})`;
const slides = [...document.querySelectorAll('.sp-slide')];
const QUIZ_SLIDE = slides.findIndex((s) => s.dataset.title === 'Reto');

$('spNav').innerHTML = slides.map((s) =>
  `<button type="button" class="sp-dot" title="${s.dataset.name}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.sp-dot')];

document.querySelectorAll('[data-flips]').forEach((box) => {
  box.innerHTML = FLIPS[box.dataset.flips].map((f) => `
    <button type="button" class="sp-flip" style="${color(f.c)}" aria-expanded="false">
      <span class="sp-flip-in">
        <span class="sp-face sp-face--front">${f.front}</span>
        <span class="sp-face sp-face--back" aria-hidden="true">${f.back}</span>
      </span>
    </button>`).join('');
});

$('spBricks').innerHTML = Object.entries(PIECES).map(([k, p]) =>
  `<button type="button" class="sp-brick" style="${color(p.c)}" data-k="${k}">${k} · ${p.name}</button>`).join('');

$('spTabs').innerHTML = TYPES.map((t) =>
  `<button type="button" class="sp-tab" aria-pressed="false">${t.tab}</button>`).join('');
const tabs = [...document.querySelectorAll('.sp-tab')];

$('spSum').innerHTML = SUMMARY.map((s) =>
  `<div class="sp-card" style="${color(s.c)}"><h3>${s.h}</h3><p>${s.t}</p></div>`).join('');

/* -------------------------------------------------------------------------
   TARJETAS QUE SE VOLTEAN
   ------------------------------------------------------------------------- */

document.querySelectorAll('.sp-flip').forEach((f) => f.addEventListener('click', () => {
  const open = f.classList.toggle('is-open');
  f.setAttribute('aria-expanded', open);
  // El lector de pantalla solo debe leer la cara visible
  f.querySelector('.sp-face--front').setAttribute('aria-hidden', open);
  f.querySelector('.sp-face--back').setAttribute('aria-hidden', !open);
}));

/* -------------------------------------------------------------------------
   AGUA
   ------------------------------------------------------------------------- */

$('spWater').addEventListener('click', () => {
  const joined = $('spLab').classList.toggle('is-joined');
  $('spLabT').textContent = joined ? '¡Se combinaron!' : 'Elementos por separado';
  $('spWater').textContent = joined ? '↺ Separar' : '⚡ Combinar';
});

/* -------------------------------------------------------------------------
   PIEZAS
   ------------------------------------------------------------------------- */

let pieces = [];

function drawTable(full) {
  $('spTable').innerHTML = pieces.map((k, i) =>
    `<span class="sp-brick${i === pieces.length - 1 && !full ? ' is-new' : ''}" style="${color(PIECES[k].c)}">${k}</span>`).join('');
  $('spTable').setAttribute('aria-label', pieces.length
    ? 'En la mesa: ' + pieces.map((k) => PIECES[k].name).join(', ') : 'Mesa vacía');

  const count = (k) => pieces.filter((p) => p === k).length;
  const made = COMPOUNDS[['C', 'H', 'O'].map(count).join('-')];
  let msg = 'Esta combinación no está en el reto, sigue probando';
  if (!pieces.length) msg = 'Pista: prueba con 2 de H y 1 de O';
  else if (made) msg = `🎉 ¡Armaste ${made}!`;
  else if (full) msg = `Tu mesa está llena: caben ${MAX_PIECES} piezas. Toca Limpiar.`;
  $('spMsg').textContent = msg;
  $('spMsg').classList.toggle('is-ok', !pieces.length || !!made);
}

$('spBricks').addEventListener('click', (e) => {
  const b = e.target.closest('.sp-brick');
  if (!b) return;
  const full = pieces.length >= MAX_PIECES;
  if (!full) pieces.push(b.dataset.k);
  drawTable(full);
});
$('spClear').addEventListener('click', () => { pieces = []; drawTable(); });

/* -------------------------------------------------------------------------
   TIPOS DE MEZCLA
   ------------------------------------------------------------------------- */

// Azar con semilla: el dibujo sale igual cada vez
function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function showType(n) {
  const r = seeded((n + 1) * 77 + 5);
  const out = [];
  const dot = (x, y, rad, c) => out.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${c}"/>`);
  if (n === 0) {
    for (let i = 0; i < 110; i++) dot(20 + r() * 300, 20 + r() * 300, 7 + r() * 4, i % 2 ? '#FFB1D2' : '#B6DCFE');
  } else {
    [[90, 90, '#A4F9C8', 9], [240, 110, '#FFB1D2', 11], [110, 250, '#E2F897', 10], [250, 250, '#B6DCFE', 8]]
      .forEach(([cx, cy, c, rad]) => {
        for (let i = 0; i < 26; i++) {
          const a = r() * 6.28, d = Math.sqrt(r()) * 62;
          dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rad, c);
        }
      });
  }
  $('spParticles').innerHTML = out.join('');
  $('spTypeH').textContent = TYPES[n].h;
  $('spTypeT').textContent = TYPES[n].t;
  $('spTypeE').innerHTML = TYPES[n].e;
  tabs.forEach((t, k) => t.setAttribute('aria-pressed', k === n));
}
tabs.forEach((t, n) => t.addEventListener('click', () => showType(n)));

/* -------------------------------------------------------------------------
   RETO
   ------------------------------------------------------------------------- */

let qi = 0;
let hits = 0;

function showQuestion() {
  const q = QUIZ[qi];
  $('spQEm').textContent = q.em;
  $('spQT').textContent = q.q;
  $('spQN').textContent = `Pregunta ${qi + 1} de ${QUIZ.length}`;
  $('spScore').textContent = `⭐ ${hits}`;
  $('spFb').textContent = '';
  $('spNextQ').hidden = true;
  $('spOpts').innerHTML = GROUPS.map((g) => `<button type="button" class="sp-opt">${g}</button>`).join('');
  [...$('spOpts').children].forEach((b, k) => b.addEventListener('click', () => answer(k)));
}

function answer(k) {
  const q = QUIZ[qi];
  const opts = [...$('spOpts').children];
  const ok = k === q.ok;
  opts.forEach((b) => { b.disabled = true; });
  opts[q.ok].classList.add('is-ok');
  opts[q.ok].textContent = '✓ ' + GROUPS[q.ok];
  if (ok) hits++;
  else {
    opts[k].classList.add('is-bad');
    opts[k].textContent = '✗ ' + GROUPS[k];
  }
  $('spFb').innerHTML = (ok ? '✅ <b class="m">¡Correcto!</b> ' : '🤔 <b class="p">Casi.</b> ') + q.why;
  $('spScore').textContent = `⭐ ${hits}`;
  $('spNextQ').textContent = qi === QUIZ.length - 1 ? 'Ver resultado →' : 'Siguiente pregunta →';
  $('spNextQ').hidden = false;
  $('spNextQ').focus({ preventScroll: true });   // sin mover la página del Hub
  slides[QUIZ_SLIDE].scrollTop = slides[QUIZ_SLIDE].scrollHeight;
}

function nextQuestion() {
  qi++;
  slides[QUIZ_SLIDE].scrollTop = 0;
  if (qi < QUIZ.length) {
    showQuestion();
    $('spOpts').firstElementChild.focus({ preventScroll: true });
    return;
  }
  $('spQuiz').hidden = true;
  $('spEnd').hidden = false;
  $('spEndT').textContent = `${hits} de ${QUIZ.length}`;
  $('spEndM').textContent = hits === QUIZ.length ? '¡Perfecto! Ya dominas la clasificación de la materia.'
    : hits >= 4 ? '¡Muy bien! Repasa los que fallaste y vuelve a intentarlo.'
    : 'Buen intento. Revisa las diapositivas anteriores y prueba otra vez.';
  $('spRetry').focus({ preventScroll: true });
}

function resetQuiz() {
  qi = 0;
  hits = 0;
  $('spQuiz').hidden = false;
  $('spEnd').hidden = true;
  showQuestion();
}

$('spNextQ').addEventListener('click', nextQuestion);
$('spRetry').addEventListener('click', resetQuiz);
$('spRepeat').addEventListener('click', () => { resetQuiz(); go(QUIZ_SLIDE); });

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  if (i !== current) dots[current].classList.add('is-done');
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === i);
    if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  $('spNav').scrollLeft = dots[i].offsetLeft - $('spNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('spCount').textContent = `${i + 1} / ${slides.length}`;
  $('spPrev').disabled = i === 0;
  $('spNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('spPrev').addEventListener('click', () => go(current - 1));
$('spNext').addEventListener('click', () => go(current + 1));
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.tipo) showType(+b.dataset.tipo);
  go(+b.dataset.go);
}));
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') go(current + 1);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(current - 1);
});

// Deslizar con el dedo: solo si el gesto es claramente horizontal
let touch = null;
const deck = document.querySelector('.sp-deck');
deck.addEventListener('touchstart', (e) => { touch = e.touches[0]; }, { passive: true });
deck.addEventListener('touchend', (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  touch = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) go(current + (dx < 0 ? 1 : -1));
});

drawTable();
showType(0);
showQuestion();
go(0);
