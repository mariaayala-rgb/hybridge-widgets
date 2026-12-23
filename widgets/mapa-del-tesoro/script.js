/* =========================================================================
   TU MAPA DEL TESORO
   Guía con lista de tareas del proyecto final de investigación.
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   k: clave con la que se guarda. s: aclaración. opt: no cuenta para el cofre.
   ------------------------------------------------------------------------- */

const STEPS = [
  { em: '🕵️', h: 'Definir el problema', blocks: [
    { type: 'list', items: [
      { k: '1a', t: 'Haz una lista de las situaciones que más te preocupan en tu entorno' },
      { k: '1b', t: 'Pregunta a tus amistades o familia qué problemas perciben' },
      { k: '1c', t: 'Prioriza las más urgentes o relevantes para ti' },
      { k: '1d', t: 'Haz tu árbol de problemas', s: 'Identifica las causas y efectos principales del problema central' },
    ] },
    { type: 'write', k: 'problema', t: 'Elige UN problema específico', s: 'Cuando ya esté en tu proyecto, escribe «listo, ya está en mi proyecto»', ph: 'Listo, ya está en mi proyecto' },
  ] },
  { em: '📝', h: 'Diseñar la investigación', blocks: [
    { type: 'title', t: 'Tu protocolo lleva 7 secciones:' },
    { type: 'chips', items: ['Título del proyecto', 'Descripción del problema', 'Objetivos', 'Hipótesis', 'Metodología', 'Cronograma', 'Recursos necesarios'].map((t, i) => ({ k: '2p' + i, t })) },
    { type: 'list', items: [
      { k: '2m', t: 'Elige tu método', s: 'Encuestas, entrevistas, observación, etc.' },
      { k: '2e', t: 'Investiga el estado del arte', s: 'Qué se ha dicho antes sobre tu tema' },
    ] },
  ] },
  { em: '📊', h: 'Recolección de datos', blocks: [
    { type: 'title', t: '✍️ Mi encuesta de 5 preguntas', s: 'Sobre la problemática que elegiste, con las preguntas que den la información más útil y directa. Cuando cada una ya esté en tu proyecto, escribe «listo, ya está en mi proyecto».' },
    { type: 'questions', keys: ['q1', 'q2', 'q3', 'q4', 'q5'] },
    { type: 'title', t: '👥 Apliqué la encuesta a (mínimo 5 personas):' },
    { type: 'chips', round: true, items: [1, 2, 3, 4, 5].map((n) => ({ k: '3pp' + (n - 1), t: 'Persona ' + n })) },
    { type: 'list', items: [{ k: '3s', t: 'Tengo suficiente información para analizar' }] },
  ] },
  { em: '🔍', h: 'Análisis y propuestas', blocks: [
    { type: 'list', items: [
      { k: '4g', t: 'Haz gráficos y tablas con tus resultados', s: 'Un gráfico de barras que muestre qué áreas se perciben más inseguras puede ser muy revelador' },
      { k: '4p', t: 'Busca patrones y tendencias en tus datos' },
      { k: '4a', t: 'Escribe qué significan tus resultados' },
      { k: '4r', t: 'Desarrolla tus propuestas', s: 'Apóyalas con la evidencia de tus gráficos' },
    ] },
  ] },
  { em: '🗺️', h: 'Crear el mapa del tesoro', blocks: [
    { type: 'list', items: [{ k: '5t', t: 'Ponle un título atractivo a tu cartel' }] },
    { type: 'title', t: 'Cada zona del mapa es una parte de tu proyecto:' },
    { type: 'chips', items: ['Introducción', 'Metodología', 'Resultados', 'Conclusiones'].map((t, i) => ({ k: '5z' + i, t })) },
    { type: 'list', items: [
      { k: '5v', t: 'Agrega iconos, flechas y colores llamativos' },
      { k: '5c', t: 'Opcional: añade citas o testimonios breves', s: 'Dan más profundidad a tus hallazgos', opt: true },
      { k: '5r', t: 'Revisa que cada sección sea clara y concisa' },
    ] },
  ] },
];

const MSG_PEND = 'Cuando marques todas tus tareas, aquí se abre el cofre. Ve paso a paso, sin prisa: cada pista te acerca al tesoro.';
const MSG_OK = 'Encontraste todas las pistas. Ya tienes tu investigación lista para convertirse en un cartel con forma de mapa del tesoro. ¡Ahora sí, a presumirlo!';

/* -------------------------------------------------------------------------
   CONSTRUCCIÓN
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.mt-slide')];
const BOX = '<span class="mt-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg></span>';
const small = (s) => (s ? `<small>${s}</small>` : '');

const task = (o) => `<label class="mt-task"><input type="checkbox" data-k="${o.k}"${o.opt ? ' data-opt' : ''}>${BOX}<span class="mt-tx">${o.t}${small(o.s)}</span></label>`;
const note = (k, ph, label) => `<input class="mt-note" type="text" data-k="${k}" aria-label="${label}" placeholder="${ph}" maxlength="160" autocomplete="off">`;

// En celular la frase completa no cabe; la indicación de arriba la explica
const PH_Q = matchMedia('(max-width: 480px)').matches ? 'Escribe «listo»' : 'Escribe «listo» cuando ya esté en tu proyecto';

const BLOCKS = {
  list: (b) => b.items.map(task).join(''),
  chips: (b) => `<div class="mt-chips${b.round ? ' mt-chips--round' : ''}">${b.items.map(task).join('')}</div>`,
  title: (b) => `<h4 class="mt-sub">${b.t}</h4>${b.s ? `<p class="mt-help">${b.s}</p>` : ''}`,
  write: (b) => `<div class="mt-task mt-write">${BOX}<span class="mt-tx">${b.t}${small(b.s)}${note(b.k, b.ph, b.t)}</span></div>`,
  questions: (b) => b.keys.map((k, i) =>
    `<div class="mt-task mt-q">${BOX}<span class="mt-n" aria-hidden="true">${i + 1}</span>${note(k, PH_Q, 'Pregunta ' + (i + 1))}</div>`).join(''),
};

slides.forEach((s) => {
  const n = +s.dataset.step;
  const st = STEPS[n - 1];
  if (!st) return;
  const head = `<span class="mt-num">${n}</span><h2>${st.h}</h2><span class="mt-em" aria-hidden="true">${st.em}</span><span class="mt-badge" data-badge="${n}" aria-live="polite"></span>`;
  if ('tasks' in s.dataset) {
    s.innerHTML = `<div class="mt-head">${head}</div><h3 class="mt-todo">Tu lista de misión</h3>${st.blocks.map((b) => BLOCKS[b.type](b)).join('')}`;
  } else {
    s.querySelector('.mt-head').innerHTML = head;
  }
});

$('mtRoute').innerHTML = STEPS.map((s, i) =>
  `<button type="button" class="mt-stop" data-n="${i + 1}" title="Paso ${i + 1}" aria-label="Paso ${i + 1}: ${s.h}">${s.em}</button>`).join('');
const stops = [...document.querySelectorAll('.mt-stop')];
const checks = [...document.querySelectorAll('.mt-task input[type=checkbox]')];
const notes = [...document.querySelectorAll('.mt-note')];
const badges = [...document.querySelectorAll('.mt-badge')];

/* -------------------------------------------------------------------------
   AVANCE GUARDADO: dentro del Hub puede fallar, por eso el try/catch
   ------------------------------------------------------------------------- */

const KEY = 'hyb_mapa_tesoro_v2';
let state = {};
try {
  localStorage.setItem(KEY + '_t', '1');
  localStorage.removeItem(KEY + '_t');
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (saved && typeof saved === 'object') state = saved;
} catch (e) {
  $('mtWarn').hidden = false;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* el aviso ya está visible */ }
}
const isDone = (k) => (typeof state[k] === 'string' ? state[k].trim() !== '' : !!state[k]);
const encode = () => btoa(unescape(encodeURIComponent(JSON.stringify(state))));
const decode = (c) => JSON.parse(decodeURIComponent(escape(atob(c))));

/* -------------------------------------------------------------------------
   PROGRESO
   ------------------------------------------------------------------------- */

let wasOk = false;

function update(silent) {
  const per = STEPS.map(() => ({ n: 0, tot: 0 }));
  [...checks, ...notes].forEach((el) => {
    const on = isDone(el.dataset.k);
    if (el.type === 'checkbox') el.checked = on;
    el.closest('.mt-task').classList.toggle('is-on', on);
    if ('opt' in el.dataset) return;
    const p = per[el.closest('.mt-slide').dataset.step - 1];
    p.tot++;
    p.n += on;
  });
  const n = per.reduce((a, p) => a + p.n, 0);
  const tot = per.reduce((a, p) => a + p.tot, 0);

  badges.forEach((b) => {
    const p = per[b.dataset.badge - 1];
    const full = p.n === p.tot;
    const text = full ? '✓ Pista encontrada' : `${p.n} de ${p.tot}`;
    if (b.textContent !== text) b.textContent = text;
    b.classList.toggle('is-full', full);
  });
  stops.forEach((s, i) => s.classList.toggle('is-done', per[i].n === per[i].tot));
  $('mtCnt').textContent = n;
  $('mtTot').textContent = tot;
  $('mtFill').style.width = (n / tot) * 100 + '%';

  const ok = n === tot;
  const left = tot - n;
  $('mtFin').classList.toggle('is-ok', ok);
  $('mtFinMsg').textContent = ok ? MSG_OK : MSG_PEND;
  $('mtLock').textContent = ok ? '🏆 ¡Misión cumplida!' : `🔒 Te ${left === 1 ? 'falta 1 tarea' : `faltan ${left} tareas`}`;
  $('mtCode').value = encode();
  if (ok && !wasOk && !silent) confetti();
  wasOk = ok;
}

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#E2F897', '#FFB1D2', '#B6DCFE', '#A4F9C8'];
  for (let i = 0; i < 70; i++) {
    const d = document.createElement('div');
    d.className = 'mt-cf';
    d.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % 4]};animation-delay:${Math.random() * 0.8}s;animation-duration:${1.8 + Math.random() * 1.6}s`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 4500);
  }
}

checks.forEach((c) => c.addEventListener('change', () => { state[c.dataset.k] = c.checked; save(); update(); }));
notes.forEach((t) => t.addEventListener('input', () => { state[t.dataset.k] = t.value; save(); update(); }));
const fillNotes = () => notes.forEach((t) => { t.value = typeof state[t.dataset.k] === 'string' ? state[t.dataset.k] : ''; });

/* -------------------------------------------------------------------------
   CÓDIGO DE AVANCE Y BORRADO
   ------------------------------------------------------------------------- */

$('mtCopy').addEventListener('click', async () => {
  const t = $('mtCode');
  t.select();
  let ok = false;
  try { await navigator.clipboard.writeText(t.value); ok = true; }
  catch (e) { try { ok = document.execCommand('copy'); } catch (_) { /* se copia a mano */ } }
  $('mtMsg').textContent = ok ? '¡Código copiado!' : 'Selecciona el código y cópialo a mano.';
});
$('mtLoad').addEventListener('click', () => {
  try {
    const o = decode($('mtCode').value.trim());
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('código');
    state = o;
    save(); fillNotes(); update(true);
    $('mtMsg').textContent = '¡Avance recuperado!';
  } catch (e) {
    $('mtMsg').textContent = 'Ese código no es válido. Revisa que esté completo.';
  }
});

// Pide un segundo toque para no borrar por accidente
let resetTimer = 0;
$('mtReset').addEventListener('click', () => {
  const b = $('mtReset');
  const calm = () => { clearTimeout(resetTimer); resetTimer = 0; b.textContent = 'Borrar mi avance'; };
  if (!resetTimer) {
    b.textContent = '¿Seguro? Toca otra vez para borrar todo';
    resetTimer = setTimeout(calm, 4000);
    return;
  }
  calm();
  state = {};
  save(); fillNotes(); update(true);
  $('mtMsg').textContent = '';
});

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  stops.forEach((s) => {
    const on = s.dataset.n === slides[i].dataset.step;
    s.classList.toggle('is-active', on);
    if (on) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
  });
  $('mtCount').textContent = `${i + 1} / ${slides.length}`;
  $('mtPrev').disabled = i === 0;
  $('mtNext').disabled = i === slides.length - 1;
}

stops.forEach((s) => s.addEventListener('click', () => go(slides.findIndex((x) => x.dataset.step === s.dataset.n))));
$('mtPrev').addEventListener('click', () => go(current - 1));
$('mtNext').addEventListener('click', () => go(current + 1));
$('mtStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input[type=text], textarea')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

fillNotes();
update(true);
go(0);
