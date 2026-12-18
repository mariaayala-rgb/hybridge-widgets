/* =========================================================================
   TIPOS DE ENLACES QUÍMICOS
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO DEL RETO
   ------------------------------------------------------------------------- */

const OPTIONS = [
  { id: 'ion', label: 'Iónico', color: 'var(--eq-lav)' },
  { id: 'pol', label: 'Covalente polar', color: 'var(--eq-pink)' },
  { id: 'nop', label: 'Covalente no polar', color: 'var(--eq-sky)' },
];

const QUIZ = [
  {
    q: 'Un átomo de sodio cede un electrón a un átomo de cloro.',
    a: 'ion',
    why: 'Un átomo <b>cede</b> un electrón y el otro lo <b>gana</b>: es un enlace iónico, como en la sal de mesa (NaCl).',
  },
  {
    q: 'Dos átomos de oxígeno comparten dos pares de electrones y los reparten por igual.',
    a: 'nop',
    why: 'Los átomos <b>comparten</b> electrones <b>por igual</b>: es un enlace covalente no polar, como en el oxígeno (O<sub>2</sub>).',
  },
  {
    q: 'El oxígeno y el hidrógeno comparten electrones, pero no por igual.',
    a: 'pol',
    why: 'Los átomos <b>comparten</b> electrones, pero el oxígeno jala más: es un enlace covalente polar, como en el agua (H<sub>2</sub>O).',
  },
];

/* -------------------------------------------------------------------------
   UTILIDADES
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let run = 0;   // contador de ejecución: cancela esperas de una pantalla que ya se dejó

// Dibuja la carita de cada átomo (ojos, boca y símbolo)
document.querySelectorAll('[data-atom]').forEach((a) => {
  const mouth = a.dataset.mouth === 'o' ? 'eq-mo eq-mo--o' : 'eq-mo';
  a.innerHTML = `<span class="eq-face"><i class="eq-ey eq-ey--l"></i><i class="eq-ey eq-ey--r"></i><i class="${mouth}"></i></span><b>${a.dataset.atom}</b>`;
});

// Reinicia las animaciones de entrada de una pantalla
function replay(slide) {
  slide.classList.remove('is-play');
  void slide.offsetWidth;
  slide.classList.add('is-play');
}

/* -------------------------------------------------------------------------
   ENLACE IÓNICO: HISTORIA PASO A PASO
   ------------------------------------------------------------------------- */

const steps = [...document.querySelectorAll('.eq-step')];
let step = 1;

function showSteps() {
  steps.forEach((s, i) => {
    s.classList.toggle('is-on', i < step);
    s.setAttribute('aria-label', i < step ? `Paso ${i + 1}` : `Paso ${i + 1}, todavía oculto`);
  });
  $('eqStepBtn').textContent = step < steps.length ? 'Siguiente paso →' : '↻ Repetir la historia';
}
$('eqStepBtn').addEventListener('click', () => {
  step = step < steps.length ? step + 1 : 1;
  showSteps();
});
steps.forEach((s, i) => s.addEventListener('click', () => {
  if (i === step) { step++; showSteps(); }   // tocar el siguiente paso también lo descubre
}));

/* -------------------------------------------------------------------------
   PANTALLAS CON UN BOTÓN DE ACCIÓN (transferir, acercar, unir)
   ------------------------------------------------------------------------- */

function resetAct(slide) {
  slide.classList.add('no-tr');
  slide.classList.remove('is-done');
  const b = slide.querySelector('[data-act]');
  if (b) b.textContent = b.dataset.label;
  void slide.offsetWidth;
  slide.classList.remove('no-tr');
}

document.querySelectorAll('[data-act]').forEach((b) => {
  b.dataset.label = b.textContent;
  b.addEventListener('click', () => {
    const slide = b.closest('.eq-slide');
    const again = slide.classList.contains('is-done');
    const doIt = () => { slide.classList.add('is-done'); b.textContent = '↻ Repetir'; };
    if (!again) { doIt(); return; }
    resetAct(slide);
    const my = run;
    setTimeout(() => { if (my === run) doIt(); }, calm ? 0 : 450);
  });
});

document.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => replay(b.closest('.eq-slide'))));

/* -------------------------------------------------------------------------
   RETO
   ------------------------------------------------------------------------- */

let picked = [];

function renderQuiz(anim) {
  $('eqQuiz').innerHTML = QUIZ.map((item, i) => {
    const p = picked[i];
    const ok = p === item.a;
    const right = OPTIONS.find((o) => o.id === item.a);
    const opts = OPTIONS.map((o) => {
      let cls = '';
      if (p) cls = o.id === item.a ? ' is-ok' : (o.id === p ? ' is-bad' : ' is-off');
      const mark = p && o.id === item.a ? '✓ ' : (p && o.id === p ? '✗ ' : '');
      return `<button type="button" class="eq-opt${cls}" style="--c:${o.color}" data-q="${i}" data-o="${o.id}" ${p ? 'disabled' : ''}>${mark}${o.label}</button>`;
    }).join('');
    const fb = p
      ? `<p class="eq-fb ${ok ? 'is-ok' : 'is-bad'}">${ok ? '✓ ¡Correcto!' : `✗ No es ese. Es <b>${right.label.toLowerCase()}</b>.`} ${item.why}</p>`
      : '';
    return `<div class="eq-card eq-q${anim ? ' a-rise' : ''}" style="--d:${0.1 + i * 0.12}s">
      <p class="eq-q-t"><span class="eq-num">${i + 1}</span>${item.q}</p>
      <div class="eq-opts" role="group" aria-label="Respuestas del enunciado ${i + 1}">${opts}</div>
      <div aria-live="polite">${fb}</div>
    </div>`;
  }).join('');
  const done = picked.filter(Boolean).length;
  const good = QUIZ.filter((item, i) => picked[i] === item.a).length;
  $('eqScore').textContent = done === QUIZ.length
    ? (good === QUIZ.length ? `🎉 ${good} de ${QUIZ.length}` : `${good} de ${QUIZ.length}`)
    : `${good} de ${QUIZ.length}`;
  $('eqRetry').hidden = done < QUIZ.length || good === QUIZ.length;
}

$('eqQuiz').addEventListener('click', (e) => {
  const b = e.target.closest('.eq-opt');
  if (!b || b.disabled) return;
  const i = +b.dataset.q;
  picked[i] = b.dataset.o;
  renderQuiz(false);
  const fb = $('eqQuiz').querySelectorAll('.eq-q')[i].querySelector('.eq-fb');
  if (fb) { fb.tabIndex = -1; fb.focus({ preventScroll: true }); }
});
$('eqRetry').addEventListener('click', () => { picked = []; renderQuiz(true); });

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.eq-slide')];
$('eqNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="eq-dot" data-go="${i}" aria-label="${i + 1}. ${s.dataset.title}" title="${s.dataset.title}">${i + 1}</button>`).join('');
const dots = [...document.querySelectorAll('.eq-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  run++;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => { s.classList.remove('is-active', 'is-play', 'enter-next', 'enter-prev'); resetAct(s); });
  current = i;
  const s = slides[i];
  if (s.contains($('eqSteps'))) { step = 1; showSteps(); }
  if (s.contains($('eqQuiz'))) { picked = []; renderQuiz(true); }
  s.classList.add('is-active', dir, 'is-play');
  s.scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === i);
    if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  $('eqCount').textContent = `${i + 1} / ${slides.length}`;
  $('eqPrev').disabled = i === 0;
  $('eqNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('eqPrev').addEventListener('click', () => go(current - 1));
$('eqNext').addEventListener('click', () => go(current + 1));
$('eqStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches && e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

showSteps();
renderQuiz(true);
go(0);
