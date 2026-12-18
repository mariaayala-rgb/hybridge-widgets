/* =========================================================================
   RELACIONA CADA PISTA CON SU ELEMENTO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   Cada enunciado tiene su elemento correcto (id). Se alternan "número
   atómico" y "cantidad de protones".
   ------------------------------------------------------------------------- */

const DATA = [
  { id: 0, sym: 'H',  name: 'Hidrógeno', q: 'Su <em>número atómico</em> es 1.', why: 'Número atómico 1 = 1 protón → Hidrógeno (H).' },
  { id: 1, sym: 'C',  name: 'Carbono',   q: 'La <em>cantidad de protones</em> en su núcleo es 6.', why: '6 protones = número atómico 6 (y 6 electrones si es neutro) → Carbono (C).' },
  { id: 2, sym: 'O',  name: 'Oxígeno',   q: 'Su <em>número atómico</em> es 8 y su masa atómica es de casi 16.', why: 'Número atómico 8 y masa cercana a 16 → Oxígeno (O).' },
  { id: 3, sym: 'Na', name: 'Sodio',     q: 'Un átomo neutro de este elemento tiene <em>11 electrones</em>.', why: '11 electrones en un átomo neutro = 11 protones = número atómico 11 → Sodio (Na).' },
  { id: 4, sym: 'He', name: 'Helio',     q: 'Su <em>número atómico</em> es 2 y su masa atómica es de casi 4.', why: 'Número atómico 2 y masa cercana a 4 → Helio (He).' },
  { id: 5, sym: 'Cl', name: 'Cloro',     q: 'La <em>cantidad de protones</em> es 17 y su masa atómica ronda 35.5.', why: '17 protones y masa cercana a 35.5 → Cloro (Cl).' },
  { id: 6, sym: 'Fe', name: 'Hierro',    q: 'Su <em>número atómico</em> es 26.', why: 'Número atómico 26 = 26 protones → Hierro (Fe).' },
  { id: 7, sym: 'Ca', name: 'Calcio',    q: 'Su núcleo tiene <em>20 protones</em>, así que su átomo neutro tiene 20 electrones.', why: '20 protones y 20 electrones (átomo neutro) = número atómico 20 → Calcio (Ca).' },
];

// Un color por número elegido, para ver qué enunciado va con qué elemento
const COLORS = ['#D5B8FF', '#A4F9C8', '#B6DCFE', '#FFB1D2', '#FFE08A', '#E2F897', '#FFC6A0', '#A8EDF0'];
const LET = 'ABCDEFGH';
const HINT = 'revisa el número. Recuerda que el <b>número atómico</b> es igual a la <b>cantidad de protones</b>, y en un átomo neutro también a la de <b>electrones</b>.';

/* -------------------------------------------------------------------------
   ESTADO
   order: qué elemento va en cada letra. ans: elemento → enunciado elegido.
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = DATA.length;
let order = [], ans = {}, checked = false, locked = {}, cur = null;

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Nunca deja cada elemento frente a su enunciado: sería demasiado fácil
function shuffleNoIdentity() {
  let o;
  do o = shuffle(DATA.map((d) => d.id)); while (o.every((v, i) => v === i));
  return o;
}
const elOf = (q) => { for (const k in ans) if (ans[k] === q) return +k; return null; };
const posOf = (eid) => order.indexOf(eid);
const allOk = () => DATA.every((d) => ans[d.id] === d.id);
const low = (s) => s.toLowerCase();

/* -------------------------------------------------------------------------
   DIBUJO DE LA ACTIVIDAD
   ------------------------------------------------------------------------- */

function render(focusEl) {
  let h = '<p class="rx-head rx-head--q">Enunciados</p><p class="rx-head rx-head--e">Elementos: escribe el número</p>';
  for (let i = 0; i < N; i++) {
    const q = DATA[i], e = DATA[order[i]];
    const qe = elOf(q.id), pq = qe !== null, pe = ans[e.id] !== undefined;
    const cq = pq ? COLORS[qe % COLORS.length] : '', ce = pe ? COLORS[e.id % COLORS.length] : '';
    // Enunciado: solo se lee
    h += `<div class="rx-item rx-q${pq ? ' is-paired' : ''}" style="--c:${cq};--o:${i}">
      <span class="rx-num">${q.id + 1}</span><span class="rx-qt">${q.q}</span>
      <span class="rx-tag2">${pq ? LET[posOf(qe)] : ''}</span></div>`;
    // Elemento: se toca para elegir el número
    let st = '', mk = '';
    if (checked && pe) { const ok = ans[e.id] === e.id; st = ok ? ' is-ok' : ' is-bad'; mk = ok ? '✓' : '✗'; }
    const dis = checked && locked[e.id] ? ' disabled' : '';
    const label = `Elemento ${LET[i]}: ${low(e.name)}. ${pe ? 'Número elegido: ' + (ans[e.id] + 1) : 'Sin número'}${mk ? (mk === '✓' ? ', correcto' : ', incorrecto') : ''}`;
    h += `<button type="button" class="rx-item rx-e${pe ? ' is-paired' : ''}${st}" style="--c:${ce};--o:${N + i}" data-e="${e.id}"${dis} aria-label="${label}">
      <span class="rx-letter">${LET[i]}</span><span class="rx-sym">${e.sym}</span><span class="rx-nm">${e.name}</span>
      <span class="rx-slot">${pe ? ans[e.id] + 1 : '?'}</span>${mk ? `<span class="rx-mark" aria-hidden="true">${mk}</span>` : ''}</button>`;
  }
  $('rxGrid').innerHTML = h;
  const n = Object.keys(ans).length;
  $('rxCnt').textContent = `${n} de ${N} respondidos`;
  $('rxPg').style.width = (n / N * 100) + '%';
  $('rxCheck').disabled = n < N || (checked && allOk());
  if (focusEl !== undefined) $('rxGrid').querySelector(`[data-e="${focusEl}"]`)?.focus({ preventScroll: true });
}

function init() {
  order = shuffleNoIdentity();
  ans = {}; checked = false; locked = {}; cur = null;
  $('rxResult').hidden = true;
  $('rxFix').hidden = true;
  render();
}

// Al cambiar una respuesta después de revisar, se vuelve a contestar
function afterEdit(eid) {
  if (checked) { checked = false; locked = {}; $('rxResult').hidden = true; $('rxFix').hidden = true; }
  render(eid);
}

/* -------------------------------------------------------------------------
   VENTANA PARA ELEGIR EL NÚMERO
   ------------------------------------------------------------------------- */

function openPick(e) {
  cur = e;
  const el = DATA[e];
  $('rxPickT').textContent = `¿Qué número le toca a ${low(el.name)} (${el.sym})?`;
  let h = '';
  for (let i = 0; i < N; i++) {
    const u = elOf(i), used = u !== null && u !== e, mine = u === e;
    const lab = `Enunciado ${i + 1}${used ? ', ya está en la letra ' + LET[posOf(u)] : ''}${mine ? ', elegido' : ''}`;
    h += `<button type="button" class="rx-nb${used ? ' is-used' : ''}${mine ? ' is-mine' : ''}" data-n="${i}" aria-label="${lab}">${i + 1}${used ? `<small aria-hidden="true">${LET[posOf(u)]}</small>` : ''}</button>`;
  }
  $('rxNums').innerHTML = h;
  $('rxPickDel').disabled = ans[e] === undefined;
  $('rxPick').hidden = false;
  $('rxApp').inert = true;
  ($('rxNums').querySelector('.is-mine') || $('rxNums').firstElementChild).focus({ preventScroll: true });
}

function closePick() {
  if ($('rxPick').hidden) return;
  const e = cur;
  $('rxPick').hidden = true;
  $('rxApp').inert = false;
  cur = null;
  $('rxGrid').querySelector(`[data-e="${e}"]`)?.focus({ preventScroll: true });
}

$('rxGrid').addEventListener('click', (ev) => {
  const b = ev.target.closest('button.rx-e');
  if (b && !b.disabled) openPick(+b.dataset.e);
});
$('rxNums').addEventListener('click', (ev) => {
  const b = ev.target.closest('.rx-nb');
  if (!b || cur === null) return;
  const q = +b.dataset.n, prev = elOf(q), e = cur;
  if (prev !== null) delete ans[prev];   // el número pasa de un elemento a otro
  ans[e] = q;
  $('rxPick').hidden = true; $('rxApp').inert = false; cur = null;
  afterEdit(e);
});
$('rxPickDel').addEventListener('click', () => {
  const e = cur;
  delete ans[e];
  $('rxPick').hidden = true; $('rxApp').inert = false; cur = null;
  afterEdit(e);
});
$('rxPickNo').addEventListener('click', closePick);
$('rxPick').addEventListener('click', (ev) => { if (ev.target === $('rxPick')) closePick(); });

/* -------------------------------------------------------------------------
   REVISAR Y CORREGIR
   ------------------------------------------------------------------------- */

$('rxCheck').addEventListener('click', () => {
  checked = true; locked = {};
  let good = 0;
  DATA.forEach((d) => { if (ans[d.id] === d.id) { good++; locked[d.id] = true; } });
  render();

  // Una explicación por elemento, en el orden de las letras
  const notes = order.map((eid, i) => {
    const e = DATA[eid], ok = ans[eid] === eid;
    return `<li class="${ok ? 'is-ok' : 'is-bad'}">${ok ? '✓ ' + e.why : `✗ Letra ${LET[i]} (${low(e.name)}): ${HINT}`}</li>`;
  }).join('');
  const r = $('rxResult');
  r.innerHTML = good === N
    ? `<p class="rx-res-h">🎉 ¡Excelente! ${N} de ${N}</p><p>Ya distingues que el número atómico te dice cuántos protones tiene un elemento y, en un átomo neutro, también cuántos electrones.</p><ul>${notes}</ul>`
    : `<p class="rx-res-h">${good} de ${N} correctas</p><p>Los que están en rojo no son correctos. Presiona “Corregir los incorrectos” y vuelve a intentar. Pista: número atómico = número de protones = número de electrones (en un átomo neutro).</p><ul>${notes}</ul>`;
  r.hidden = false;
  $('rxFix').hidden = good === N;
  if (good === N) confetti();
  // Muestra el resultado dentro de la pantalla, sin mover la página del Hub
  const s = slides[current];
  s.scrollTop = r.offsetTop - s.offsetTop - 12;
  (good === N ? $('rxReset') : $('rxFix')).focus({ preventScroll: true });
});

$('rxFix').addEventListener('click', () => {
  DATA.forEach((d) => { if (ans[d.id] !== undefined && ans[d.id] !== d.id) delete ans[d.id]; });
  checked = false; locked = {};
  $('rxResult').hidden = true; $('rxFix').hidden = true;
  render();
  slides[current].scrollTop = 0;
  $('rxGrid').querySelector('button.rx-e:not(.is-paired)')?.focus({ preventScroll: true });
});

$('rxReset').addEventListener('click', () => { init(); slides[current].scrollTop = 0; });

/* -------------------------------------------------------------------------
   CONFETI
   ------------------------------------------------------------------------- */

const cv = $('rxFx'), cx = cv.getContext('2d');
let parts = [], raf = 0;
function confetti() {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight; parts = [];
  for (let i = 0; i < 140; i++) parts.push({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 3, r: Math.random() * 6 + 4, c: COLORS[i % COLORS.length], a: Math.random() * 6 });
  cancelAnimationFrame(raf);
  (function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.a += 0.15;
      cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore();
    });
    parts = parts.filter((p) => p.y < cv.height + 20);
    if (parts.length) raf = requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.rx-slide')];
$('rxNav').innerHTML = slides.map((s, i) => `<button type="button" class="rx-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.rx-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  closePick();
  cancelAnimationFrame(raf); parts = []; cx.clearRect(0, 0, cv.width, cv.height);   // el confeti no sigue en otra pantalla
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
  $('rxCount').textContent = `${i + 1} / ${slides.length}`;
  $('rxPrev').disabled = i === 0;
  $('rxNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('rxPrev').addEventListener('click', () => go(current - 1));
$('rxNext').addEventListener('click', () => go(current + 1));
$('rxStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (!$('rxPick').hidden) { if (e.key === 'Escape') closePick(); return; }
  if (e.target.matches && e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

init();
go(0);
