/* =========================================================================
   MEMORAMA DE QUÍMICA
   ========================================================================= */

/* -------------------------------------------------------------------------
   DIBUJOS DE LAS FICHAS (tal como venían en el material original)
   ------------------------------------------------------------------------- */

var N='#0C1821';
function atom(cx,cy,r,fill,t,fs){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" stroke="'+N+'" stroke-width="3.5"/><text x="'+cx+'" y="'+(cy+fs*0.35)+'" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="'+fs+'" fill="'+N+'">'+t+'</text>'}
function tx(x,y,t,fs,col,anchor,w){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'middle')+'" font-family="Nunito,Arial,sans-serif" font-weight="'+(w||800)+'" font-size="'+fs+'" fill="'+(col||N)+'">'+t+'</text>'}
function el(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||6)+'" fill="#E2F897" stroke="'+N+'" stroke-width="2.4"/>'}
function badge(x,y,t,fill,fs){return '<circle cx="'+x+'" cy="'+y+'" r="17" fill="'+fill+'" stroke="'+N+'" stroke-width="3"/><text x="'+x+'" y="'+(y+(fs||18)*0.36)+'" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="'+(fs||18)+'" fill="'+N+'">'+t+'</text>'}
function svg(inner){return '<svg viewBox="0 0 220 290" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
// 1) KF: el potasio cede un electron al fluor
var kf=svg(
 atom(60,128,44,'#D5B8FF','K',34)+atom(160,132,32,'#A4F9C8','F',30)+
 '<path d="M92 84 Q114 40 140 96" fill="none" stroke="#0C1821" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>'+
 '<path d="M140 96 L128.8 87.6 M140 96 L140.8 82" fill="none" stroke="#0C1821" stroke-width="3.5" stroke-linecap="round"/>'+
 el(115,65,8)+tx(115,46,'e⁻',16)+
 
 tx(60,200,'K cede',15)+tx(60,218,'1 electrón',15,'#35506b',null,700)+
 tx(160,200,'F recibe',15)+tx(160,218,'1 electrón',15,'#35506b',null,700)+
 '<rect x="40" y="236" width="140" height="34" rx="17" fill="#0C1821"/>'+tx(110,259,'KF',22,'#E2F897'));
// 2) CO2: comparten electrones
var co2=svg(
 atom(52,112,38,'#FFB1D2','O',32)+atom(168,112,38,'#FFB1D2','O',32)+atom(110,112,34,'#D5B8FF','C',32)+
 el(78.5,105,4.5)+el(87.5,105,4.5)+el(78.5,119,4.5)+el(87.5,119,4.5)+el(132.5,105,4.5)+el(141.5,105,4.5)+el(132.5,119,4.5)+el(141.5,119,4.5)+
 tx(110,190,'Comparten',17)+tx(110,210,'electrones',17)+
 '<rect x="30" y="232" width="160" height="38" rx="19" fill="#0C1821"/>'+'<text x="110" y="259" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="24" fill="#E2F897">CO<tspan font-size="15" dy="5">2</tspan></text>');
// 3) Ion: Mg2+ y Br-
var ion=svg('<g transform="translate(0,22)">'+
 atom(58,108,40,'#B6DCFE','Mg',28)+atom(164,114,36,'#A4F9C8','Br',28)+
 badge(90,74,'+2','#FFB1D2',16)+badge(192,84,'−1','#B6DCFE',16)+
 '<text x="58" y="186" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="26" fill="#0C1821">Mg<tspan font-size="16" dy="-10">2+</tspan></text>'+
 tx(58,208,'Perdió 2 e⁻',14,'#35506b',null,700)+
 '<text x="164" y="186" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="26" fill="#0C1821">Br<tspan font-size="16" dy="-10">−</tspan></text>'+
 tx(164,208,'Ganó 1 e⁻',14,'#35506b',null,700)+'</g>');
// 4) Moleculas: I2 y H2O
var mol=svg('<g transform="translate(0,14)">'+
 atom(86,62,32,'#D5B8FF','I',28)+atom(134,62,32,'#D5B8FF','I',28)+
 '<text x="110" y="118" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="20" fill="#0C1821">I<tspan font-size="13" dy="4">2</tspan><tspan dy="-4" font-family="Nunito,Arial,sans-serif" font-size="15" font-weight="700"> yodo</tspan></text>'+
 atom(78,194,21,'#B6DCFE','H',20)+atom(142,194,21,'#B6DCFE','H',20)+atom(110,168,27,'#FFB1D2','O',26)+
 '<text x="110" y="238" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="20" fill="#0C1821">H<tspan font-size="13" dy="4">2</tspan><tspan dy="-4">O</tspan><tspan font-family="Nunito,Arial,sans-serif" font-size="15" font-weight="700"> agua</tspan></text></g>');

/* -------------------------------------------------------------------------
   CONTENIDO: cada pareja es una palabra y su dibujo
   ------------------------------------------------------------------------- */

const PAIRS = [
  { w: 'Enlace iónico', i: kf,
    alt: 'Dibujo: K cede 1 electrón y F recibe 1 electrón; forman KF.',
    why: 'El potasio (K) cede un electrón y el flúor (F) lo recibe: así se forma el KF.' },
  { w: 'Enlace covalente', i: co2,
    alt: 'Dibujo: un carbono y dos oxígenos comparten electrones; forman CO₂.',
    why: 'En el CO₂, el carbono y los oxígenos comparten electrones.' },
  { w: 'Iones', i: ion,
    alt: 'Dibujo: Mg²⁺ perdió 2 electrones y Br⁻ ganó 1 electrón.',
    why: 'El Mg²⁺ perdió 2 electrones y el Br⁻ ganó 1: son átomos con carga eléctrica.' },
  { w: 'Moléculas', i: mol,
    alt: 'Dibujo: I₂, yodo, y H₂O, agua.',
    why: 'El yodo (I₂) y el agua (H₂O) son grupos de átomos unidos.' },
];
const MAX = 10;   // intentos

/* -------------------------------------------------------------------------
   ESTADO Y UTILIDADES
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const grid = $('mqGrid');
let left, flipped, matched, lock, deck, run = 0;

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function drawDots() {
  $('mqDots').innerHTML = Array.from({ length: MAX }, (_, i) => `<i class="${i < left ? '' : 'off'}"></i>`).join('');
  $('mqLeft').textContent = left;
}
function say(html, tone) {
  const m = $('mqMsg');
  m.innerHTML = html;
  m.className = 'mq-msg' + (tone ? ' is-' + tone : '');
}
// Nombre que lee el lector de pantalla para cada ficha
function label(b) {
  const c = deck[+b.dataset.idx];
  const n = +b.dataset.idx + 1;
  const what = c.t === 'w' ? PAIRS[c.k].w : PAIRS[c.k].alt;
  if (b.classList.contains('done')) return `Ficha ${n}, pareja encontrada: ${what}`;
  if (b.classList.contains('flip')) return `Ficha ${n}: ${what}`;
  return `Ficha ${n}, boca abajo`;
}
function relabel() { grid.querySelectorAll('.mq-card').forEach((b) => b.setAttribute('aria-label', label(b))); }

/* -------------------------------------------------------------------------
   JUEGO
   ------------------------------------------------------------------------- */

function start() {
  run++;
  closeOv();
  left = MAX; flipped = []; matched = 0; lock = false;
  const cards = [];
  PAIRS.forEach((p, k) => { cards.push({ k, t: 'w' }); cards.push({ k, t: 'i' }); });
  deck = shuffle(cards);
  grid.innerHTML = deck.map((c, idx) => {
    const front = c.t === 'w'
      ? `<div class="mq-face mq-front mq-word"><span>${PAIRS[c.k].w}</span></div>`
      : `<div class="mq-face mq-front" aria-hidden="true">${PAIRS[c.k].i}</div>`;
    return `<button type="button" class="mq-card" data-idx="${idx}" style="--o:${idx}"><span class="mq-inner"><span class="mq-face mq-back"><img src="logo-hybridge.png" alt=""></span>${front}</span></button>`;
  }).join('');
  relabel();
  drawDots();
  say('Voltea dos fichas y encuentra cada concepto con su dibujo.');
}

function later(fn, ms) { const my = run; setTimeout(() => { if (my === run) fn(); }, calm ? Math.min(ms, 400) : ms); }

grid.addEventListener('click', (e) => {
  const b = e.target.closest('.mq-card');
  if (!b || lock || b.classList.contains('flip') || b.classList.contains('done')) return;
  b.classList.add('flip');
  flipped.push(b);
  relabel();
  if (flipped.length < 2) { if (!$('mqMsg').classList.contains('is-ok')) say('Ahora busca su pareja.'); return; }   // la explicación de la pareja anterior se queda a la vista

  lock = true; left--; drawDots();
  const [a, c] = flipped;
  const A = deck[+a.dataset.idx], C = deck[+c.dataset.idx];
  const ok = A.k === C.k && A.t !== C.t;

  if (ok) {
    say(`✓ <b>¡Pareja! ${PAIRS[A.k].w}:</b> ${PAIRS[A.k].why}`, 'ok');
    later(() => {
      [a, c].forEach((x) => { x.classList.remove('flip'); x.classList.add('done'); });
      matched++; flipped = []; lock = false; relabel();
      if (matched === PAIRS.length) end(true); else if (left === 0) end(false);
    }, 500);
  } else {
    const why = A.t === C.t
      ? (A.t === 'w' ? 'Volteaste dos palabras: cada palabra va con un dibujo.' : 'Volteaste dos dibujos: cada dibujo va con una palabra.')
      : `“${PAIRS[A.t === 'w' ? A.k : C.k].w}” no va con ese dibujo.`;
    say(`✗ <b>No son pareja.</b> ${why} Recuerda dónde estaba cada ficha.`, 'bad');
    later(() => { a.classList.add('shake'); c.classList.add('shake'); }, 450);
    later(() => {
      [a, c].forEach((x) => x.classList.remove('flip', 'shake'));
      flipped = []; lock = false; relabel();
      if (left === 0) end(false);
    }, 1300);
  }
});

/* -------------------------------------------------------------------------
   FINAL: ventana de festejo o de volver a empezar
   ------------------------------------------------------------------------- */

function end(won) {
  later(() => {
    $('mqOv').hidden = false;
    const box = won ? $('mqWin') : $('mqLose');
    box.hidden = false;
    if (won) {
      const used = MAX - left;
      $('mqWinP').textContent = `Encontraste las ${PAIRS.length} parejas en ${used} intentos.`;
      confetti();
    }
    $('mqApp').inert = true;
    box.querySelector('button').focus();
  }, won ? 650 : 500);
}
function closeOv() {
  $('mqOv').hidden = true; $('mqWin').hidden = true; $('mqLose').hidden = true;
  $('mqApp').inert = false;
  cancelAnimationFrame(raf); parts = []; cx.clearRect(0, 0, cv.width, cv.height);
}
$('mqAgain1').addEventListener('click', () => { start(); grid.querySelector('.mq-card').focus(); });
$('mqAgain2').addEventListener('click', () => { start(); grid.querySelector('.mq-card').focus(); });

// Confeti
const cv = $('mqFx'), cx = cv.getContext('2d');
let parts = [], raf = 0;
const COL = ['#E2F897', '#B6DCFE', '#A4F9C8', '#FFB1D2', '#D5B8FF'];
function confetti() {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight; parts = [];
  for (let i = 0; i < 160; i++) parts.push({ x: innerWidth / 2 + (Math.random() - 0.5) * 240, y: innerHeight * 0.4, vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 14 - 3, r: Math.random() * 6 + 4, c: COL[i % 5], a: Math.random() * 6 });
  cancelAnimationFrame(raf);
  (function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.a += 0.15; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); });
    parts = parts.filter((p) => p.y < cv.height + 20);
    if (parts.length) raf = requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* -------------------------------------------------------------------------
   TAMAÑO: elige 4 × 2 o 2 × 4 y el tamaño de ficha que quepa sin scroll
   ------------------------------------------------------------------------- */

const board = $('mqBoard');
function fit() {
  const W = board.clientWidth, H = board.clientHeight - 8;   // 8 = sombra de las fichas
  const g = parseFloat(getComputedStyle(grid).columnGap) || 12;
  let best = null;
  [4, 2].forEach((c) => {
    const r = 8 / c;
    const w = Math.min((W - (c - 1) * g) / c, ((H - (r - 1) * g) / r) * 220 / 290);
    if (!best || w > best.w) best = { c, w };
  });
  const w = Math.max(60, Math.floor(best.w));
  grid.style.gridTemplateColumns = `repeat(${best.c}, ${w}px)`;
}
new ResizeObserver(fit).observe(board);

// El probador del Hub usa go(); este widget tiene una sola pantalla
function go() { document.querySelector('.mq-slide').scrollTop = 0; }

start();
fit();
