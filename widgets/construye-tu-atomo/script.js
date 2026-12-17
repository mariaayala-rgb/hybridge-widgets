/* =========================================================================
   CONSTRUYE TU ÁTOMO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

// Z: número atómico. A: protones + neutrones
const ATOMS = [
  { n: 'helio', Z: 2, A: 4 },
  { n: 'litio', Z: 3, A: 7 },
  { n: 'carbono', Z: 6, A: 12 },
  { n: 'oxígeno', Z: 8, A: 16 },
];

const PARTS = [
  { t: 'p', one: 'protón', name: 'Protones', charge: 'carga positiva', sign: '+', max: 12, color: '#FF5FA2' },
  { t: 'n', one: 'neutrón', name: 'Neutrones', charge: 'sin carga', sign: '0', max: 14, color: '#4A9BE0' },
  { t: 'e', one: 'electrón', name: 'Electrones', charge: 'carga negativa', sign: '−', max: 12, color: '#2BC98A' },
];

const LEGEND = ['Protón +', 'Neutrón 0', 'Electrón −'];

// Símbolo según los protones que lleva el alumno
const SYMBOLS = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg'];

const CLUES = {
  p: () => 'Mira el número atómico: te dice cuántos protones necesitas.',
  n: (a) => `El número de masa suma protones y neutrones. Ya tienes ${a.Z}: ¿cuántos faltan para llegar a ${a.A}?`,
  e: () => 'Para que el átomo sea neutro, pon tantos electrones como protones.',
};

/* -------------------------------------------------------------------------
   ESTADO Y CONSTRUCCIÓN
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = Object.fromEntries(PARTS.map((p) => [p.t, p.color]));

let current = 0;              // 0 = portada, 1 a 4 = átomos
let counts = [];              // lo que lleva el alumno en cada átomo
const done = new Set();
const clearAll = () => { counts = ATOMS.map(() => ({ p: 0, n: 0, e: 0 })); done.clear(); };
clearAll();

$('ctTabs').insertAdjacentHTML('beforeend', ATOMS.map((a) => `<button type="button" class="ct-tab"><span>Átomo de </span>${a.n}</button>`).join(''));
const tabs = [...document.querySelectorAll('.ct-tab')];
tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));

$('ctRows').innerHTML = PARTS.map((p) => `
  <div class="ct-row" data-t="${p.t}" style="--c:${p.color}">
    <span class="ct-dot" aria-hidden="true">${p.sign}</span>
    <div><b>${p.name}</b><small>${p.charge}</small></div>
    <div class="ct-cnt">
      <button type="button" data-d="-1" aria-label="Quitar un ${p.one}">−</button>
      <span aria-live="polite">0</span>
      <button type="button" data-d="1" aria-label="Agregar un ${p.one}">+</button>
    </div>
  </div>`).join('');
const rows = [...document.querySelectorAll('.ct-row')];

/* -------------------------------------------------------------------------
   LUCECITAS DE CELEBRACIÓN
   ------------------------------------------------------------------------- */

const fx = $('ctFx');
const fc = fx.getContext('2d');
let sparks = [];
let fxOn = false;
let fxLast = 0;

function spark(x, y, n, big) {
  if (calm) return;
  const pal = ['#F2B600', '#2563A8', '#FF5FA2', '#2BC98A', '#8A5CF6'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = (big ? 120 : 70) + Math.random() * (big ? 280 : 140);
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, l: 0, L: 0.8 + Math.random() * 0.8,
      s: 3 + Math.random() * (big ? 9 : 5), c: pal[i % pal.length], star: Math.random() < 0.55, r: Math.random() * 6 });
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
    fc.shadowBlur = 10;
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
   ÁTOMO EN 3D
   Las posiciones se calculan en unidades propias; U las pasa a píxeles
   según el tamaño del recuadro, y los textos conservan un tamaño legible.
   ------------------------------------------------------------------------- */

const cv = $('ctCv');
const ctx = cv.getContext('2d');
let W = 0, H = 0, CX = 0, CY = 0, U = 1, lift = 0;

const CAP = [2, 8, 8];                  // electrones que caben en cada capa
const RADIUS = [108, 158, 206];
const SPEED = [2.1, 1.4, 1];
const RING = ['43,201,138', '37,99,168', '138,92,246'];
const FOCAL = 1100;
const IDLE = calm ? 0 : 0.28;           // giro lento cuando nadie lo mueve

const nuc = [], els = [], gone = [];
let pulses = [], pulseT = 0, T = 0, rx = 0.38, ry = 0, vry = IDLE, boost = 0, drag = null;
const dust = Array.from({ length: 48 }, (_, i) => ({ x: (Math.random() - 0.5) * 900, y: (Math.random() - 0.5) * 900, z: (Math.random() - 0.5) * 700,
  s: 2 + Math.random() * 3, t: Math.random() * 9, c: ['#FF8FBF', '#7DB8F0', '#6FDDA8', '#F2D14B', '#B79BFA'][i % 5] }));

function fit() {
  const w = cv.clientWidth, h = cv.clientHeight;
  if (!w || (w === W && h === H)) return;
  const d = Math.min(2, devicePixelRatio || 1);
  W = w; H = h; CX = W / 2; CY = H / 2 - lift;
  U = Math.min(W, H) / 530;
  cv.width = W * d; cv.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}

function cam([x, y, z]) {
  const c = Math.cos(ry), s = Math.sin(ry), c2 = Math.cos(rx), s2 = Math.sin(rx);
  const X = x * c + z * s, z1 = -x * s + z * c, Y = y * c2 - z1 * s2, Z = y * s2 + z1 * c2;
  const k = FOCAL / Math.max(250, FOCAL + Z);
  return { x: CX + X * k * U, y: CY + Y * k * U, k, z: Z };
}

// Reparte puntos de manera pareja sobre una esfera
function dirOf(i) {
  const th = i * 2.39996, z = ((i * 0.618034 + 0.3) % 1) * 2 - 1, r = Math.sqrt(1 - z * z);
  return [Math.cos(th) * r, z, Math.sin(th) * r];
}

function sparkAt(p, n, big) {
  const r = cv.getBoundingClientRect();
  spark(r.left + p.x, r.top + p.y, n, big);
}

// Agrega o retira esferas hasta que el dibujo coincida con los contadores
function syncAtom() {
  const c = counts[current - 1];
  ['p', 'n'].forEach((t) => {
    const live = nuc.filter((a) => a.t === t && !a.out);
    for (let i = live.length; i < c[t]; i++) {
      const v = dirOf(Math.floor(Math.random() * 999));
      nuc.push({ t, v, rnd: Math.random(), pos: v.map((q) => q * 700), to: [0, 0, 0], arrived: false, born: -9, out: false, ot: 0 });
    }
    live.slice(c[t]).forEach((a) => { a.out = true; });
  });
  const live = nuc.filter((a) => !a.out).sort((a, b) => a.rnd - b.rnd);
  live.forEach((a, i) => { a.to = dirOf(i).map((q) => q * (live.length === 1 ? 0 : 22 * Math.cbrt(i + 0.4))); });
  while (els.length < c.e) els.push({ i: els.length, a: Math.random() * 6.28, R: 900, fly: 1, s: 0, trail: [], ot: 0 });
  while (els.length > c.e) { const e = els.pop(); e.out = true; gone.push(e); }
}

function shellOf(i) {
  let s = 0;
  while (s < 2 && i >= CAP[s]) { i -= CAP[s]; s++; }
  return s;
}

// Punto de la órbita inclinada de un electrón
function orbit(e, a, R) {
  const tilt = 0.4 + ((e.i * 0.61803) % 1) * 1.1, yaw = e.i * 2.4, x = R * Math.cos(a), l = R * Math.sin(a);
  const y = -l * Math.sin(tilt), z = l * Math.cos(tilt), c = Math.cos(yaw), s = Math.sin(yaw);
  return [x * c + z * s, y, -x * s + z * c];
}
const ePos = (e) => orbit(e, e.a, e.R * (1 + e.ot * 2));

function update(dt) {
  T += dt;
  boost = Math.max(0, boost - dt * 0.4);
  // Con el aviso de acierto abierto, el átomo sube para que no lo tape
  const up = $('ctBanner').classList.contains('is-on') ? $('ctBanner').offsetHeight / 2 : 0;
  lift += (up - lift) * (calm ? 1 : Math.min(1, dt * 4));
  CY = H / 2 - lift;
  if (!drag) { ry += vry * dt; vry += (IDLE + boost * 1.4 - vry) * Math.min(1, dt * 1.5); }

  nuc.forEach((a) => {
    if (a.out) { a.ot += dt; a.pos = a.pos.map((q, i) => q + a.v[i] * dt * 700); return; }
    const k = calm ? 1 : Math.min(1, dt * (a.arrived ? 8 : 3.2));
    a.pos = a.pos.map((q, i) => q + (a.to[i] - q) * k);
    if (!a.arrived && Math.hypot(...a.pos.map((q, i) => q - a.to[i])) < 26) { a.arrived = true; a.born = T; sparkAt(cam(a.pos), 8); }
  });
  for (let i = nuc.length - 1; i >= 0; i--) if (nuc[i].ot > 0.6) nuc.splice(i, 1);

  els.forEach((e, i) => {
    e.s = shellOf(i);
    e.R += (RADIUS[e.s] - e.R) * (calm ? 1 : Math.min(1, dt * 3.5));
    if (!calm) e.a += dt * SPEED[e.s] * (i % 2 ? 1 : -1) * (1 + boost * 2.2);
    if (e.fly > 0) { e.fly = Math.max(0, e.fly - dt * 1.4); if (!e.fly) sparkAt(cam(ePos(e)), 8); }
    e.trail.push(ePos(e));
    if (e.trail.length > 18) e.trail.shift();
  });
  gone.forEach((e) => { e.ot += dt; });
  for (let i = gone.length - 1; i >= 0; i--) if (gone[i].ot > 0.6) gone.splice(i, 1);

  pulseT += dt;
  if (!calm && pulseT > 2.3 && nuc.some((a) => !a.out)) { pulseT = 0; pulses.push(0); }
  pulses = pulses.map((p) => p + dt).filter((p) => p < 1.8);
}

function shade(h) {
  const n = parseInt(h.slice(1), 16);
  return `rgb(${(n >> 16 & 255) * 0.6 | 0},${(n >> 8 & 255) * 0.6 | 0},${(n & 255) * 0.6 | 0})`;
}

function circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 7); }

function text(t, x, y, px, color, align = 'left', w = 700) {
  ctx.font = `${w} ${px}px "DM Sans", "Public Sans", sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
  ctx.fillText(t, x, y);
}

function ball(x, y, r, c, sign, alpha) {
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.08, x, y, r);
  g.addColorStop(0, '#fff'); g.addColorStop(0.28, c); g.addColorStop(1, shade(c));
  ctx.shadowColor = c; ctx.shadowBlur = 12;
  ctx.fillStyle = g; circle(x, y, r); ctx.fill();
  ctx.shadowBlur = 0;
  if (sign) text(sign, x, y + r * 0.06, r * 1.3, '#fff', 'center', 800);
  ctx.globalAlpha = 1;
}

function draw() {
  const small = W < 300;
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#F0F5FD');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Manchas de color suaves que se mueven despacio
  const m = calm ? 0 : T;
  [[0.18, 0.2, '255,177,210', m * 0.3], [0.86, 0.82, '182,220,254', m * 0.25 + 2], [0.14, 0.9, '164,249,200', m * 0.2 + 4], [0.88, 0.14, '226,248,151', m * 0.22 + 1]].forEach(([fx0, fy0, c, a]) => {
    const x = W * fx0 + Math.cos(a) * 40 * U, y = H * fy0 + Math.sin(a) * 30 * U, g = ctx.createRadialGradient(x, y, 0, x, y, W * 0.5);
    g.addColorStop(0, `rgba(${c},.6)`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  });

  dust.forEach((d) => {
    const p = cam([d.x, d.y, d.z]);
    ctx.globalAlpha = (0.15 + 0.4 * Math.abs(Math.sin((calm ? 0 : T * 1.4) + d.t))) * Math.min(1, p.k);
    ctx.fillStyle = d.c; circle(p.x, p.y, d.s * p.k * U); ctx.fill();
  });
  ctx.globalAlpha = 1;

  const live = nuc.filter((a) => !a.out);
  if (!live.length) {
    ctx.strokeStyle = 'rgba(37,99,168,.5)'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
    circle(CX, CY, Math.max(30, 42 * U)); ctx.stroke(); ctx.setLineDash([]);
    text('núcleo', CX, CY, small ? 12 : 14, '#4A6580', 'center');
  } else {
    // Resplandor: más rosa si hay más protones, más azul si hay más neutrones
    const pr = live.filter((a) => a.t === 'p').length / live.length, nr = (22 * Math.cbrt(live.length) + 50) * U;
    const R = nr * 1.9 * (1 + (calm ? 0 : 0.08 * Math.sin(T * 3)) + boost * 0.25);
    const rgb = `${90 + 165 * pr | 0},${150 - 60 * pr | 0},${235 - 70 * pr | 0}`;
    const g = ctx.createRadialGradient(CX, CY, 2, CX, CY, R);
    g.addColorStop(0, `rgba(${rgb},.42)`); g.addColorStop(0.5, `rgba(${rgb},.14)`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; circle(CX, CY, R); ctx.fill();
    pulses.forEach((t) => {
      ctx.strokeStyle = `rgba(${pr > 0.5 ? '255,95,162' : '74,155,224'},${0.35 * (1 - t / 1.8)})`;
      ctx.lineWidth = 2.5; circle(CX, CY, nr * 0.8 + t * 190 * U); ctx.stroke();
    });
  }

  // Órbitas: más tenues en la parte de atrás
  els.forEach((e) => {
    const pts = Array.from({ length: 57 }, (_, j) => cam(orbit(e, j / 56 * 6.2832, RADIUS[e.s])));
    ctx.lineWidth = 1.5;
    for (let j = 0; j < 56; j++) {
      ctx.strokeStyle = `rgba(${RING[e.s]},${0.12 + 0.38 * Math.max(0, Math.min(1, (pts[j].k - 0.8) / 0.45))})`;
      ctx.beginPath(); ctx.moveTo(pts[j].x, pts[j].y); ctx.lineTo(pts[j + 1].x, pts[j + 1].y); ctx.stroke();
    }
  });

  // Se dibuja de atrás hacia adelante
  const items = [];
  nuc.forEach((a) => {
    const w = calm ? 0 : 1.8, p = cam([a.pos[0] + Math.sin(T * 3 + a.rnd * 20) * w, a.pos[1] + Math.cos(T * 2.6 + a.rnd * 17) * w, a.pos[2]]);
    items.push({ z: p.z, f() {
      const age = (T - a.born) / 0.5;
      if (age < 1 && !calm) {
        ctx.strokeStyle = COL[a.t]; ctx.globalAlpha = 1 - age; ctx.lineWidth = 2.5;
        circle(p.x, p.y, (16 * p.k + age * 34) * U); ctx.stroke(); ctx.globalAlpha = 1;
      }
      ball(p.x, p.y, 17.5 * p.k * U, COL[a.t], a.t === 'p' ? '+' : '', a.out ? Math.max(0, 1 - a.ot * 1.8) : Math.max(0.75, Math.min(1, (p.k - 0.78) / 0.3 + 0.4)));
    } });
  });
  [...els, ...gone].forEach((e) => {
    const p = cam(ePos(e)), al = Math.max(0, 1 - e.ot * 1.8), r = Math.max(6.5, 11 * U) * p.k;
    items.push({ z: p.z, f() {
      e.trail.forEach((t, i) => {
        const q = cam(t), u = i / e.trail.length;
        ctx.fillStyle = `rgba(${RING[e.s]},${u * 0.4 * al})`; circle(q.x, q.y, (1 + u * 4) * q.k * U); ctx.fill();
      });
      ball(p.x, p.y, r, COL.e, '−', al);
    } });
  });
  items.sort((a, b) => b.z - a.z).forEach((i) => i.f());

  const fs = small ? 10.5 : 13, y = H - (small ? 12 : 18), gap = small ? 6 : 10;
  ctx.font = `700 ${fs}px "DM Sans", "Public Sans", sans-serif`;
  const ws = LEGEND.map((t) => ctx.measureText(t).width + gap + 4), free = (W - 20 - ws[0] - ws[1] - ws[2]) / 2;
  let x = 14;
  LEGEND.forEach((t, i) => {
    ctx.fillStyle = PARTS[i].color; circle(x, y, small ? 3.5 : 5.5); ctx.fill();
    text(t, x + gap, y, fs, '#34506B');
    x += ws[i] + Math.min(free, 28);
  });
  text('Arrastra para girar', 12, small ? 13 : 18, fs, '#4A6580');
  const c = counts[current - 1];
  if (c && c.p) text(SYMBOLS[c.p], W - 14, small ? 22 : 34, small ? 30 : 46, '#0C1821', 'right', 800);
}

cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  ry += dx * 0.012; vry = calm ? 0 : dx * 0.5;
  rx = Math.max(-0.9, Math.min(0.9, rx + (e.clientY - drag.y) * 0.006));
  drag = { x: e.clientX, y: e.clientY };
});
['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { drag = null; }));

/* -------------------------------------------------------------------------
   ACTIVIDAD
   ------------------------------------------------------------------------- */

const isOk = (a, c) => ({ p: c.p === a.Z, n: c.n === a.A - a.Z, e: c.e === a.Z });

function ui(manual) {
  const k = current - 1, a = ATOMS[k], c = counts[k], ok = isOk(a, c);
  $('ctName').textContent = 'Átomo de ' + a.n;
  $('ctZ').textContent = a.Z;
  $('ctA').textContent = a.A;
  rows.forEach((r, i) => {
    const t = r.dataset.t, [less, more] = r.querySelectorAll('button');
    r.querySelector('.ct-cnt span').textContent = c[t];
    r.classList.toggle('is-ok', ok[t]);
    less.disabled = c[t] === 0;
    more.disabled = c[t] === PARTS[i].max;
  });
  const q = c.p - c.e;
  $('ctQ').textContent = q > 0 ? '+' + q : q < 0 ? '−' + -q : '0';
  $('ctQ').className = 'ct-charge' + (q > 0 ? ' is-pos' : q < 0 ? ' is-neg' : '');
  $('ctClue').textContent = '';

  const win = ok.p && ok.n && ok.e;
  if (win) {
    const isNew = !done.has(k);
    done.add(k);
    const all = done.size === ATOMS.length;
    $('ctWin').textContent = all ? `¡Excelente! Construiste los ${ATOMS.length} átomos.` : `¡Correcto! Es un átomo neutro de ${a.n}.`;
    $('ctNext').textContent = all ? '↻ Repetir' : 'Siguiente átomo →';
    if (manual && isNew) {
      if (!calm) { boost = 1; vry = 2.5; }
      sparkAt({ x: CX, y: CY }, 60, true);
    }
  }
  $('ctBanner').classList.toggle('is-on', win);
  tabs.forEach((t, i) => {
    t.classList.toggle('is-active', i === current);
    t.classList.toggle('is-done', done.has(i - 1));
  });
}

rows.forEach((r, i) => r.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
  const c = counts[current - 1], t = r.dataset.t;
  c[t] = Math.max(0, Math.min(PARTS[i].max, c[t] + +b.dataset.d));
  syncAtom();
  ui(true);
})));

$('ctReset').addEventListener('click', () => { counts[current - 1] = { p: 0, n: 0, e: 0 }; syncAtom(); ui(); });

$('ctHintBtn').addEventListener('click', () => {
  const a = ATOMS[current - 1], ok = isOk(a, counts[current - 1]), t = ['p', 'n', 'e'].find((x) => !ok[x]);
  $('ctClue').textContent = t ? CLUES[t](a) : '¡Ya está completo!';
  $('ctLab').scrollTop = 9999;   // en celular la pista queda abajo del recuadro
});

$('ctNext').addEventListener('click', () => {
  if (done.size === ATOMS.length) { clearAll(); go(1); return; }
  const open = ATOMS.map((_, i) => i).filter((i) => !done.has(i));
  go(1 + (open.find((i) => i > current - 1) ?? open[0]));
});

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let running = false;   // el átomo solo se calcula mientras se ve
let last = 0;

function loop(t) {
  if (!current) { running = false; return; }
  const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
  last = t;
  fit();
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

function go(i) {
  if (i < 0 || i > ATOMS.length) return;
  const wasLab = current > 0;
  current = i;
  $('ctCover').classList.toggle('is-active', i === 0);
  $('ctLab').classList.toggle('is-active', i > 0);
  $('ctLab').scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  tabs.forEach((t, k) => {
    t.classList.toggle('is-active', k === i);
    if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
  });
  if (!wasLab || !i) sparks = [];
  if (!i) return;
  fit();
  syncAtom();
  ui();
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
}

$('ctStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
