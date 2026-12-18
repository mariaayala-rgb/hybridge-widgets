/* =========================================================================
   CAMBIOS DE ESTADO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO (tal como viene en la lección original)
   ------------------------------------------------------------------------- */

const ST = { S: 'Sólido', L: 'Líquido', G: 'Gas' };

const STEPS = [
  { id: 'fusion', name: 'Fusión', from: 'S', to: 'L', ac: '#B6DCFE', dfn: 'Sólido a líquido.', ex: 'Como el hielo derritiéndose.', btn: '🔥 Calentar', tip: 'Al calentar, las partículas se mueven más y ya no se quedan en su lugar.', hint: 'Toca “Calentar” y observa a las partículas del sólido.' },
  { id: 'solid', name: 'Solidificación', from: 'L', to: 'S', ac: '#D5B8FF', dfn: 'Líquido a sólido.', ex: 'Agua congelándose en el refrigerador.', btn: '❄️ Enfriar', tip: 'Al enfriar, las partículas se mueven más despacio y se acomodan juntas.', hint: 'Toca “Enfriar” y mira cómo se acomodan.' },
  { id: 'evap', name: 'Evaporación', from: 'L', to: 'G', ac: '#FFB1D2', dfn: 'Líquido a gas.', ex: 'El agua hirviendo se convierte en vapor.', btn: '🔥 Calentar', tip: 'Con mucho calor, las partículas se separan y se mueven muy rápido.', hint: 'Calienta el líquido y observa cómo escapan.' },
  { id: 'cond', name: 'Condensación', from: 'G', to: 'L', ac: '#A4F9C8', dfn: 'Gas a líquido.', ex: 'Las gotas en el espejo del baño después de una ducha caliente.', btn: '❄️ Enfriar', tip: 'Al enfriarse, el gas pierde energía y las partículas se juntan formando gotas.', hint: 'Enfría el gas y observa cómo se juntan.' },
  { id: 'subl', name: 'Sublimación', from: 'S', to: 'G', ac: '#E2F897', dfn: 'Sólido a gas sin pasar por el estado líquido.', ex: 'El hielo seco es un ejemplo.', btn: '🔥 Calentar', tip: '¡Se salta el estado líquido! Las partículas pasan directo de sólido a gas.', hint: 'Calienta el sólido y fíjate que nunca se ve líquido.', skip: true }
];

const QS = [
  { t: 'El hielo derritiéndose es un ejemplo de solidificación.', a: false, h: 'Piensa: el hielo es un sólido y al derretirse se vuelve líquido.', e: 'Es fusión: el hielo (sólido) pasa a líquido.' },
  { t: 'El agua congelándose en el refrigerador es un ejemplo de solidificación.', a: true, h: '', e: 'Correcto: el agua líquida pasa a sólido.' },
  { t: 'El agua hirviendo que se convierte en vapor es un ejemplo de evaporación.', a: true, h: '', e: 'Correcto: pasa de líquido a gas.' },
  { t: 'La solidificación es el paso de gas a sólido.', a: false, h: 'Recuerda con qué estado empieza la solidificación.', e: 'La solidificación es de líquido a sólido.' },
  { t: 'Las gotas que aparecen en el espejo después de una ducha caliente son un ejemplo de condensación.', a: true, h: '', e: 'Sí: el vapor (gas) se vuelve líquido al tocar el espejo frío.' },
  { t: 'La condensación es el paso de líquido a gas.', a: false, h: 'Piensa en las gotas del espejo: ¿de qué estado vienen?', e: 'Es al revés: condensación es de gas a líquido. De líquido a gas es evaporación.' },
  { t: 'En la sublimación, el sólido pasa a gas sin pasar por el estado líquido.', a: true, h: '', e: 'Correcto: se salta el estado líquido.' },
  { t: 'El hielo seco es un ejemplo de fusión.', a: false, h: 'Piensa en qué pasa con el hielo seco: ¿se vuelve líquido?', e: 'El hielo seco es un ejemplo de sublimación.' }
];

const SUM = [
  ['#B6DCFE', 'Fusión', 'Sólido a líquido. Hielo derritiéndose.'],
  ['#D5B8FF', 'Solidificación', 'Líquido a sólido. Agua congelándose.'],
  ['#FFB1D2', 'Evaporación', 'Líquido a gas. Agua hirviendo.'],
  ['#A4F9C8', 'Condensación', 'Gas a líquido. Gotas en el espejo.'],
  ['#E2F897', 'Sublimación', 'Sólido a gas sin pasar por líquido. Hielo seco.']
];

/* Ilustraciones originales de cada cambio */
const ILL = {
  fusion: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><circle class="sun" cx="262" cy="52" r="20" fill="#FFD36B" stroke="#0C1821" stroke-width="4"/><g class="rays" stroke="#0C1821" stroke-width="4" stroke-linecap="round"><path d="M262 18v-10M262 86v10M228 52h-10M296 52h10M238 28l-7-7M286 76l7 7M286 28l7-7M238 76l-7 7"/></g>'
    + '<ellipse cx="160" cy="210" rx="120" ry="16" fill="#DDE7F3" stroke="#0C1821" stroke-width="4"/><ellipse class="puddle" cx="160" cy="207" rx="34" ry="9" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/>'
    + '<g class="cube"><rect x="118" y="108" width="84" height="84" rx="16" fill="#D9F0FF" stroke="#0C1821" stroke-width="5"/><path d="M132 124h20M132 124v20M176 172l16-16" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></g>'
    + '<path class="drop d1" d="M132 192c-6 9-6 15 0 15s6-6 0-15z" fill="#8CCBF7" stroke="#0C1821" stroke-width="2.5"/><path class="drop d2" d="M160 192c-6 9-6 15 0 15s6-6 0-15z" fill="#8CCBF7" stroke="#0C1821" stroke-width="2.5"/><path class="drop d3" d="M188 192c-6 9-6 15 0 15s6-6 0-15z" fill="#8CCBF7" stroke="#0C1821" stroke-width="2.5"/></svg>',
  solid: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="22" width="276" height="200" rx="24" fill="#EAF4FF" stroke="#0C1821" stroke-width="5"/><line x1="22" y1="112" x2="298" y2="112" stroke="#C9D6E6" stroke-width="5"/>'
    + '<text class="snow s1" x="52" y="60">❄</text><text class="snow s2" x="130" y="50">❄</text><text class="snow s3" x="205" y="60">❄</text><text class="snow s4" x="262" y="50">❄</text>'
    + '<rect x="44" y="128" width="232" height="70" rx="14" fill="#C9D6E6" stroke="#0C1821" stroke-width="5"/>'
    + '<g><rect x="58" y="142" width="58" height="44" rx="9" fill="#8CCBF7" stroke="#0C1821" stroke-width="3.5"/><rect class="ice" x="58" y="142" width="58" height="44" rx="9" fill="#F2FBFF" stroke="#0C1821" stroke-width="3.5"/>'
    + '<rect x="131" y="142" width="58" height="44" rx="9" fill="#8CCBF7" stroke="#0C1821" stroke-width="3.5"/><rect class="ice i2" x="131" y="142" width="58" height="44" rx="9" fill="#F2FBFF" stroke="#0C1821" stroke-width="3.5"/>'
    + '<rect x="204" y="142" width="58" height="44" rx="9" fill="#8CCBF7" stroke="#0C1821" stroke-width="3.5"/><rect class="ice i3" x="204" y="142" width="58" height="44" rx="9" fill="#F2FBFF" stroke="#0C1821" stroke-width="3.5"/></g>'
    + '<path class="spark" d="M86 160l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff" stroke="#8CCBF7" stroke-width="2"/><path class="spark k2" d="M232 158l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff" stroke="#8CCBF7" stroke-width="2"/><path class="spark k3" d="M158 164l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff" stroke="#8CCBF7" stroke-width="2"/></svg>',
  evap: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect x="56" y="210" width="208" height="14" rx="7" fill="#3A4756" stroke="#0C1821" stroke-width="4"/>'
    + '<g class="fl"><path d="M112 210c-12-18 4-28 0-42c16 10 24 28 10 42z" fill="#FFB347" stroke="#0C1821" stroke-width="3"/><path d="M160 210c-12-18 4-28 0-42c16 10 24 28 10 42z" fill="#FFD36B" stroke="#0C1821" stroke-width="3"/><path d="M208 210c-12-18 4-28 0-42c16 10 24 28 10 42z" fill="#FFB347" stroke="#0C1821" stroke-width="3"/></g>'
    + '<rect x="70" y="138" width="26" height="12" rx="6" fill="#FF9DBD" stroke="#0C1821" stroke-width="4"/><rect x="224" y="138" width="26" height="12" rx="6" fill="#FF9DBD" stroke="#0C1821" stroke-width="4"/>'
    + '<ellipse cx="160" cy="124" rx="66" ry="8" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/>'
    + '<circle class="bub" cx="132" cy="122" r="6" fill="#DDF0FF" stroke="#0C1821" stroke-width="2.5"/><circle class="bub b2" cx="162" cy="120" r="8" fill="#DDF0FF" stroke="#0C1821" stroke-width="2.5"/><circle class="bub b3" cx="192" cy="123" r="5" fill="#DDF0FF" stroke="#0C1821" stroke-width="2.5"/>'
    + '<rect x="88" y="130" width="144" height="72" rx="14" fill="#FFB1D2" stroke="#0C1821" stroke-width="5"/><rect x="80" y="122" width="160" height="14" rx="7" fill="#FF9DBD" stroke="#0C1821" stroke-width="4"/>'
    + '<path class="stm" d="M132 108c-12-14 12-22 0-38c-8-10 4-18 0-26"/><path class="stm t2" d="M162 108c-12-14 12-22 0-38c-8-10 4-18 0-26"/><path class="stm t3" d="M192 108c-12-14 12-22 0-38c-8-10 4-18 0-26"/></svg>',
  cond: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="204" width="196" height="16" rx="8" fill="#C9D6E6" stroke="#0C1821" stroke-width="4"/>'
    + '<rect x="72" y="22" width="176" height="176" rx="22" fill="#DDF0FF" stroke="#0C1821" stroke-width="5"/>'
    + '<path d="M96 56l30-22M92 100l60-46" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>'
    + '<rect class="fog" x="72" y="22" width="176" height="176" rx="22" fill="#fff"/>'
    + '<g><path class="dp" d="M112 62c-8 12-8 18 0 18s8-6 0-18z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/><path class="dp p2" d="M170 88c-9 13-9 20 0 20s9-7 0-20z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/><path class="dp p3" d="M214 58c-8 12-8 18 0 18s8-6 0-18z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/><path class="dp p4" d="M132 122c-9 13-9 20 0 20s9-7 0-20z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/><path class="dp p5" d="M204 118c-8 12-8 18 0 18s8-6 0-18z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/><path class="dp p6" d="M160 52c-7 10-7 16 0 16s7-6 0-16z" fill="#8CCBF7" stroke="#0C1821" stroke-width="3"/></g>'
    + '<path class="stm" d="M32 190c-10-12 10-20 0-34c-7-9 3-16 0-24"/><path class="stm t2" d="M284 190c-10-12 10-20 0-34c-7-9 3-16 0-24"/></svg>',
  subl: '<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><ellipse cx="160" cy="206" rx="112" ry="15" fill="#C9D6E6" stroke="#0C1821" stroke-width="4"/>'
    + '<circle class="cloud" cx="130" cy="150" r="22" fill="#fff" stroke="#B6DCFE" stroke-width="3"/><circle class="cloud c2" cx="180" cy="150" r="26" fill="#fff" stroke="#B6DCFE" stroke-width="3"/><circle class="cloud c3" cx="156" cy="146" r="22" fill="#fff" stroke="#B6DCFE" stroke-width="3"/><circle class="cloud c4" cx="200" cy="150" r="20" fill="#fff" stroke="#B6DCFE" stroke-width="3"/>'
    + '<rect x="108" y="146" width="104" height="56" rx="10" fill="#F1F5F9" stroke="#0C1821" stroke-width="5"/><path d="M122 164h24M170 186h30M132 188h12" stroke="#C6D2E0" stroke-width="6" stroke-linecap="round"/>'
    + '<text x="160" y="180" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="24" fill="#0C1821">CO<tspan font-size="14" dy="5">2</tspan></text>'
    + '<path class="spark" d="M236 120l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff" stroke="#8CCBF7" stroke-width="2"/><path class="spark k2" d="M84 112l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff" stroke="#8CCBF7" stroke-width="2"/></svg>'
};

/* -------------------------------------------------------------------------
   UTILIDADES
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const NAVY = '#0C1821';

/* Partí, la partícula (dibujo original) */
function mascot(cls) {
  return '<svg class="mascot-svg ' + (cls || '') + '" viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<ellipse cx="50" cy="106" rx="30" ry="5" fill="rgba(0,0,0,.28)"/>'
    + '<g class="foot l"><rect x="28" y="88" width="18" height="16" rx="8" fill="#FFB1D2" stroke="#0C1821" stroke-width="4"/></g>'
    + '<g class="foot r"><rect x="54" y="88" width="18" height="16" rx="8" fill="#FFB1D2" stroke="#0C1821" stroke-width="4"/></g>'
    + '<g class="body">'
    + '<circle cx="11" cy="62" r="9" fill="url(#mg)" stroke="#0C1821" stroke-width="4"/><circle cx="89" cy="62" r="9" fill="url(#mg)" stroke="#0C1821" stroke-width="4"/>'
    + '<circle cx="50" cy="54" r="40" fill="url(#mg)" stroke="#0C1821" stroke-width="5"/>'
    + '<path d="M24 36q8-14 24-16" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>'
    + '<circle cx="28" cy="66" r="6" fill="#FFB1D2" opacity=".85"/><circle cx="72" cy="66" r="6" fill="#FFB1D2" opacity=".85"/>'
    + '<g class="eyes"><ellipse cx="37" cy="50" rx="8" ry="10" fill="#fff" stroke="#0C1821" stroke-width="3.5"/><ellipse cx="63" cy="50" rx="8" ry="10" fill="#fff" stroke="#0C1821" stroke-width="3.5"/><circle cx="39" cy="52" r="4.5" fill="#0C1821"/><circle cx="61" cy="52" r="4.5" fill="#0C1821"/></g>'
    + '<g class="mouth"><path class="m-smile" d="M38 68q12 12 24 0" fill="none" stroke="#0C1821" stroke-width="4.5" stroke-linecap="round"/>'
    + '<path class="m-happy" d="M35 64q15 24 30 0z" fill="#0C1821" stroke="#0C1821" stroke-width="4" stroke-linejoin="round"/>'
    + '<path class="m-sad" d="M39 76q11-12 22 0" fill="none" stroke="#0C1821" stroke-width="4.5" stroke-linecap="round"/></g>'
    + '</g>'
    + '<g class="orb"><circle cx="50" cy="4" r="6" fill="#FFD36B" stroke="#0C1821" stroke-width="3"/></g>'
    + '</svg>';
}

/* Diagrama de los tres estados con sus cinco flechas */
function diagram(allOn) {
  const c = { fusion: '#B6DCFE', solid: '#D5B8FF', evap: '#FFB1D2', cond: '#A4F9C8', subl: '#E2F897' };
  const g = (id, inner) => '<g class="' + (allOn ? 'on ' : '') + 'ch" data-ch="' + id + '" style="--c:' + c[id] + '">' + inner + '</g>';
  return '<svg class="dg" viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama: fusión y solidificación entre sólido y líquido, evaporación y condensación entre líquido y gas, y sublimación de sólido a gas.">'
    + g('subl', '<path class="ar" d="M92 104C92 8 548 8 548 100"/><path class="ah" d="M548 106l-13-18h26z"/><text class="lb" x="320" y="30">Sublimación</text>')
    + g('fusion', '<path class="ar" d="M156 150h82"/><path class="ah" d="M252 150l-16-10v20z"/><text class="lb" x="204" y="136">Fusión</text>')
    + g('solid', '<path class="ar" d="M248 194h-82"/><path class="ah" d="M152 194l16-10v20z"/><text class="lb" x="204" y="224">Solidificación</text>')
    + g('evap', '<path class="ar" d="M392 150h82"/><path class="ah" d="M488 150l-16-10v20z"/><text class="lb" x="440" y="136">Evaporación</text>')
    + g('cond', '<path class="ar" d="M484 194h-82"/><path class="ah" d="M388 194l16-10v20z"/><text class="lb" x="440" y="224">Condensación</text>')
    + '<circle class="nd" cx="92" cy="172" r="60" fill="#B6DCFE"/><circle class="nd" cx="320" cy="172" r="60" fill="#A4F9C8"/><circle class="nd" cx="548" cy="172" r="60" fill="#D5B8FF"/>'
    + '<g fill="#0C1821"><circle cx="70" cy="150" r="5"/><circle cx="92" cy="150" r="5"/><circle cx="114" cy="150" r="5"/><circle cx="70" cy="168" r="5"/><circle cx="92" cy="168" r="5"/><circle cx="114" cy="168" r="5"/></g>'
    + '<g fill="#0C1821"><circle cx="300" cy="152" r="5"/><circle cx="322" cy="158" r="5"/><circle cx="342" cy="150" r="5"/><circle cx="308" cy="166" r="5"/></g>'
    + '<g fill="#0C1821"><circle cx="520" cy="146" r="5"/><circle cx="566" cy="156" r="5"/><circle cx="540" cy="168" r="5"/></g>'
    + '<text class="nl" x="92" y="204">Sólido</text><text class="nl" x="320" y="204">Líquido</text><text class="nl" x="548" y="204">Gas</text></svg>';
}

/* -------------------------------------------------------------------------
   CONSTRUIR LAS PANTALLAS
   ------------------------------------------------------------------------- */

$('ceHeroDiag').innerHTML = diagram(false);
$('ceFinalDiag').innerHTML = diagram(true);
$('ceSum').innerHTML = SUM.map(([c, b, t]) => `<div style="--c:${c}"><b>${b}</b><span>${t}</span></div>`).join('');

$('ceReto').insertAdjacentHTML('beforebegin', STEPS.map((s, k) => {
  const i = k + 1;
  const mid = s.skip ? '<span class="ce-lv is-x">Líquido</span><span class="ce-ar">→</span>' : '';
  return `
  <section class="ce-slide ce-change" data-title="${s.name}" data-step="${k}">
    <div class="ce-card" style="--ac:${s.ac}">
      <div class="ce-card-h"><span class="ce-num">${i}</span><h2>${s.name}</h2><span class="ce-chips"><b class="ce-chip">${ST[s.from]}</b><span aria-hidden="true">→</span><b class="ce-chip">${ST[s.to]}</b></span></div>
      <div class="ce-card-b">
        <div class="ce-simbox">
          <div class="ce-live" aria-live="polite"><span class="ce-lv ce-a is-on">${ST[s.from]}</span><span class="ce-ar">→</span>${mid}<span class="ce-lv ce-b">${ST[s.to]}</span></div>
          <div class="ce-cwrap"><canvas class="ce-sim" role="img" aria-label="Simulación de partículas: ${ST[s.from].toLowerCase()} que pasa a ${ST[s.to].toLowerCase()}"></canvas><div class="ce-thermo" aria-hidden="true"><i></i></div></div>
          <div class="ce-ctrls"><button type="button" class="ce-act">${s.btn}</button></div>
          <p class="ce-hint">${s.hint}</p>
        </div>
        <div class="ce-exbox">
          <div class="ce-ill" aria-hidden="true">${ILL[s.id]}</div>
          <p class="ce-dfn">${s.dfn}</p>
          <p class="ce-exm"><span class="ce-lab">Ejemplo</span>${s.ex}</p>
        </div>
      </div>
      <div class="ce-tip">${mascot('')}<p>${s.tip}</p></div>
      <p class="ce-why" aria-live="polite">Haz el experimento con las partículas para continuar.</p>
    </div>
  </section>`;
}).join(''));

/* -------------------------------------------------------------------------
   PARTÍ EN EL RIEL
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.ce-slide')];
const RETO = slides.indexOf($('ceReto'));
const FINAL = slides.indexOf($('ceFinal'));
const LAST = slides.length - 1;
const NODES = ['⚑', '1', '2', '3', '4', '5', '?', '🏆'];
const pos = (i) => `calc(var(--rail-pad) + (100% - 2 * var(--rail-pad)) * ${i / LAST})`;

const rail = $('ceRail'), mas = $('ceMascot');
mas.innerHTML = mascot('');
const nodes = NODES.map((t, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ce-node';
  b.textContent = t;
  b.style.left = pos(i);
  b.setAttribute('aria-label', `${i + 1}. ${slides[i].dataset.title}`);
  b.addEventListener('click', () => go(i));
  rail.insertBefore(b, mas);
  return b;
});

let maxDone = 0;
function markDone(i) {
  maxDone = Math.max(maxDone, i);
  nodes.forEach((n, k) => n.classList.toggle('is-on', k <= maxDone));
  $('ceFill').style.width = (maxDone / LAST * 100) + '%';
}

let moodT = 0;
function mood(m, ms) {
  const s = mas.querySelector('svg');
  clearTimeout(moodT);
  s.classList.remove('happy', 'sad');
  if (m) s.classList.add(m);
  if (m && ms) moodT = setTimeout(() => s.classList.remove(m), ms);
}

/* -------------------------------------------------------------------------
   SIMULACIÓN DE PARTÍCULAS (la del original)
   ------------------------------------------------------------------------- */

const PRE = {
  S: { k: 55, g: 0, spd: 0, kick: 0, damp: 0.88, rep: 0, rest: 0.2, e: 0.12 },
  L: { k: 0, g: 430, spd: 0, kick: 16, damp: 0.987, rep: 1, rest: 0.12, e: 0.5 },
  G: { k: 0, g: 0, spd: 210, kick: 0, damp: 1, rep: 0.35, rest: 1, e: 0.95 }
};

function Sim(canvas, from, to, cb) {
  const W = 320, H = 240, R = 10, N = 50, COLS = 10, ROWS = 5, SP = 23;
  let ps = [], homes = [], sc = 1, cur = {}, tgt = {}, phase = 'A', tmove = 0, last = 0;
  const ctx = canvas.getContext('2d');
  const fit = () => {
    const w = canvas.clientWidth; if (!w) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * d); canvas.height = Math.round(w * H / W * d); sc = canvas.width / W;
  };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) homes.push({ x: (W - (COLS - 1) * SP) / 2 + c * SP, y: H - 8 - R - (ROWS - 1 - r) * SP });
  const params = (k) => Object.assign({}, PRE[k]);
  const sortKey = (p, q) => (Math.round(q.y / 8) - Math.round(p.y / 8)) || (p.x - q.x);
  function assign() {
    const a = ps.slice().sort(sortKey), b = homes.slice().sort(sortKey);
    a.forEach((p, i) => { p.hx = b[i].x; p.hy = b[i].y; });
  }
  function step(dt) {
    const f = 1 - Math.exp(-dt * 2.4);
    for (const key in cur) cur[key] += (tgt[key] - cur[key]) * f;
    const damp = Math.pow(cur.damp, dt * 60);
    for (const p of ps) {
      if (cur.k > 0.5) { p.vx += -cur.k * (p.x - p.hx) * dt; p.vy += -cur.k * (p.y - p.hy) * dt; }
      p.vy += cur.g * dt;
      if (cur.kick > 0.01) { p.vx += (Math.random() - 0.5) * cur.kick; p.vy += (Math.random() - 0.5) * cur.kick; }
      p.vx *= damp; p.vy *= damp;
      if (cur.spd > 8) {
        const sp = Math.hypot(p.vx, p.vy);
        if (sp < 2) { const a = Math.random() * 6.28; p.vx = Math.cos(a) * cur.spd * 0.4; p.vy = Math.sin(a) * cur.spd * 0.4; }
        else { const fct = 1 + (cur.spd / sp - 1) * Math.min(1, dt * 3); p.vx *= fct; p.vy *= fct; }
      }
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    if (cur.rep > 0.04) {
      for (let it = 0; it < 4; it++) for (let i = 0; i < N; i++) {
        const p = ps[i];
        for (let j = i + 1; j < N; j++) {
          const q = ps[j], dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy, m = 2 * R;
          if (d2 < m * m && d2 > 0.0001) { const d = Math.sqrt(d2), ov = (m - d) * 0.5 * Math.min(1, cur.rep) * 0.6, nx = dx / d, ny = dy / d; p.x -= nx * ov; p.y -= ny * ov; q.x += nx * ov; q.y += ny * ov; }
        }
      }
    }
    for (const p of ps) {
      if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx) * cur.rest; } else if (p.x > W - R) { p.x = W - R; p.vx = -Math.abs(p.vx) * cur.rest; }
      if (p.y < R) { p.y = R; p.vy = Math.abs(p.vy) * cur.rest; } else if (p.y > H - R) { p.y = H - R; p.vy = -Math.abs(p.vy) * cur.rest; }
    }
  }
  const mix = (a, b, t) => Math.round(a + (b - a) * t);
  function draw(time) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(sc, 0, 0, sc, 0, 0);
    const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#F2F8FF'); gr.addColorStop(1, '#DCEBFA');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    // El color de las partículas indica su energía: azul frío, rosa caliente
    const e = Math.max(0, Math.min(1, cur.e));
    const col = `rgb(${mix(140, 255, e)},${mix(203, 157, e)},${mix(247, 189, e)})`;
    const jig = Math.max(0, Math.min(1, cur.k / 55));
    for (const p of ps) {
      const ox = Math.sin(time * 0.032 + p.ph) * 1.8 * jig, oy = Math.cos(time * 0.037 + p.ph * 1.7) * 1.8 * jig;
      ctx.beginPath(); ctx.arc(p.x + ox, p.y + oy, R - 1, 0, 6.2832);
      ctx.fillStyle = col; ctx.fill();
      ctx.lineWidth = 2.6; ctx.strokeStyle = NAVY; ctx.stroke();
      ctx.beginPath(); ctx.arc(p.x + ox - 3.5, p.y + oy - 3.5, 2.6, 0, 6.2832); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
    }
    if (cur.spd > 60) {
      ctx.globalAlpha = 0.25; ctx.strokeStyle = NAVY; ctx.lineWidth = 2;
      for (let i = 0; i < N; i += 2) { const p = ps[i]; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
  }
  function init() {
    ps = [];
    for (let i = 0; i < N; i++) ps.push({ x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, ph: Math.random() * 6.28 });
    if (from === 'S') ps.forEach((p, i) => { p.x = p.hx = homes[i].x; p.y = p.hy = homes[i].y; });
    else if (from === 'L') { ps.forEach((p) => { p.x = R + Math.random() * (W - 2 * R); p.y = H - R - Math.random() * 80; }); assign(); }
    else { ps.forEach((p) => { p.x = R + Math.random() * (W - 2 * R); p.y = R + Math.random() * (H - 2 * R); const a = Math.random() * 6.28; p.vx = Math.cos(a) * PRE.G.spd; p.vy = Math.sin(a) * PRE.G.spd; }); assign(); }
    cur = params(from); tgt = params(from); phase = 'A';
    if (from === 'L') for (let s = 0; s < 150; s++) step(1 / 60);
  }
  this.energy = () => cur.e;
  this.phase = () => phase;
  this.fit = () => { fit(); draw(performance.now()); };
  this.start = () => { if (phase !== 'A') return; phase = 'M'; tmove = 0; tgt = params(to); if (to === 'S') assign(); cb('move'); };
  this.reset = () => { phase = 'R'; tmove = 0; tgt = params(from); if (from === 'S') assign(); cb('reset'); };
  this.frame = (ts) => {
    const dt = Math.min(0.033, (ts - last) / 1000 || 0.016); last = ts;
    step(dt); draw(ts);
    if (phase === 'M' || phase === 'R') {
      tmove += dt;
      if (tmove > 2.6) { if (phase === 'M') { phase = 'B'; cb('done'); } else { phase = 'A'; cb('ready'); } }
    }
    cb('energy');
  };
  addEventListener('resize', fit);
  init();
}

const doneSteps = STEPS.map(() => false);

slides.filter((s) => s.classList.contains('ce-change')).forEach((sec) => {
  const k = +sec.dataset.step, s = STEPS[k];
  const act = sec.querySelector('.ce-act'), why = sec.querySelector('.ce-why');
  const a = sec.querySelector('.ce-a'), b = sec.querySelector('.ce-b'), ars = [...sec.querySelectorAll('.ce-live .ce-ar')];
  const th = sec.querySelector('.ce-thermo i');
  const sim = new Sim(sec.querySelector('canvas'), s.from, s.to, (ev) => {
    if (ev === 'move') { a.classList.remove('is-on'); b.classList.remove('is-on'); ars.forEach((x) => x.classList.add('is-go')); act.disabled = true; mood('happy', 900); }
    else if (ev === 'done') {
      ars.forEach((x) => x.classList.remove('is-go')); b.classList.add('is-on'); act.disabled = false; act.textContent = '↺ Otra vez';
      if (!doneSteps[k]) {
        doneSteps[k] = true;
        why.textContent = '¡Muy bien! Ya puedes avanzar.'; why.className = 'ce-why is-ok';
        markDone(k + 1);
        // Se ilumina su flecha en el diagrama de la portada
        document.querySelector(`#ceHeroDiag [data-ch="${s.id}"]`).classList.add('on');
        mood('happy', 1400); burst(sec.querySelector('canvas'));
        updateControls();
      }
    }
    else if (ev === 'reset') { b.classList.remove('is-on'); ars.forEach((x) => x.classList.add('is-go')); act.disabled = true; }
    else if (ev === 'ready') { ars.forEach((x) => x.classList.remove('is-go')); a.classList.add('is-on'); act.disabled = false; act.textContent = s.btn; }
    else if (ev === 'energy') { th.style.top = ((1 - sim.energy()) * 100).toFixed(1) + '%'; }
  });
  sec._sim = sim;
  act.addEventListener('click', () => { if (sim.phase() === 'A') sim.start(); else if (sim.phase() === 'B') sim.reset(); });
});

// Solo se anima la simulación de la pantalla visible
let raf = 0;
function loop(ts) {
  raf = requestAnimationFrame(loop);
  const sim = slides[current] && slides[current]._sim;
  if (sim) sim.frame(ts);
}

/* -------------------------------------------------------------------------
   RETO: verdadero o falso; la que se falla regresa al final de la fila
   ------------------------------------------------------------------------- */

let queue, firstTry, answered, tried, lockedQ, retoDone = false;

function initReto() {
  queue = QS.map((q, i) => i); firstTry = 0; answered = {}; tried = {}; lockedQ = false;
  renderQ();
}

function renderQ() {
  $('ceQprog').innerHTML = QS.map((q, i) => `<i class="${answered[i] ? 'is-ok' : (i === queue[0] ? 'is-cur' : '')}"></i>`).join('');
  const n = Object.keys(answered).length;
  $('ceQn').textContent = 'Pregunta ' + (n + 1) + ' de ' + QS.length;
  $('ceQt').textContent = QS[queue[0]].t;
  const bt = $('ceBt'), bf = $('ceBf');
  bt.className = 'ce-tfb is-v'; bf.className = 'ce-tfb is-f'; bt.disabled = bf.disabled = false;
  $('ceFb').className = 'ce-fb'; $('ceFb').innerHTML = '';
  $('ceQnext').hidden = true; $('ceRetoMsg').textContent = '';
  lockedQ = false;
}

function answer(v) {
  if (lockedQ) return;
  const id = queue[0], q = QS[id], ok = v === q.a, btn = v ? $('ceBt') : $('ceBf'), fb = $('ceFb'), qn = $('ceQnext');
  lockedQ = true; $('ceBt').disabled = $('ceBf').disabled = true;
  if (ok) {
    btn.classList.add('is-right');
    fb.className = 'ce-fb is-show is-good'; fb.innerHTML = '<b>¡Correcto! 🎉</b>' + q.e;
    mood('happy', 1500); burst(btn);
    if (!tried[id]) firstTry++;
    answered[id] = true; queue.shift();
    $('ceQprog').children[id].className = 'is-ok';
    qn.textContent = queue.length ? 'Siguiente pregunta →' : '¡Terminar el reto! →';
  } else {
    btn.classList.add('is-wrong');
    tried[id] = true;
    fb.className = 'ce-fb is-show is-bad'; fb.innerHTML = '<b>Ups, casi 😅</b>' + (q.h ? q.h + ' ' : '') + 'Esta pregunta volverá más adelante y tendrás que acertarla para terminar el reto.';
    mood('sad', 1500);
    queue.push(queue.shift());
    qn.textContent = 'Entendido, seguir →';
  }
  qn.hidden = false;
  qn.focus({ preventScroll: true });
}

$('ceBt').addEventListener('click', () => answer(true));
$('ceBf').addEventListener('click', () => answer(false));
$('ceQnext').addEventListener('click', () => {
  if (Object.keys(answered).length === QS.length) { finish(); return; }
  renderQ();
  $('ceBt').focus({ preventScroll: true });
});

function finish() {
  retoDone = true;
  markDone(RETO);
  $('ceStat').textContent = 'Acertaste ' + firstTry + ' de ' + QS.length + ' a la primera y completaste el reto. ¡Ahora dominas los cambios de estado!';
  markDone(FINAL);
  go(FINAL);
}

/* -------------------------------------------------------------------------
   CONFETI Y FONDO
   ------------------------------------------------------------------------- */

const COL = ['#E2F897', '#B6DCFE', '#A4F9C8', '#FFB1D2', '#D5B8FF', '#FFD36B'];
const cf = $('ceFx'), cx = cf.getContext('2d');
let parts = [], craf = 0;
function cfSize() { cf.width = innerWidth; cf.height = innerHeight; }
cfSize(); addEventListener('resize', cfSize);
function spawn(x, y, n, pow) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * pow, vy: -Math.random() * pow * 0.9 - 3, r: Math.random() * 5 + 4, c: COL[i % 6], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 }); }
function runCF() {
  cancelAnimationFrame(craf);
  (function t() {
    cx.clearRect(0, 0, cf.width, cf.height);
    parts.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.3; p.a += p.va; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); });
    parts = parts.filter((p) => p.y < cf.height + 30);
    if (parts.length) craf = requestAnimationFrame(t); else cx.clearRect(0, 0, cf.width, cf.height);
  })();
}
function stopCF() { cancelAnimationFrame(craf); parts = []; cx.clearRect(0, 0, cf.width, cf.height); }
function burst(el) { if (calm) return; const r = el.getBoundingClientRect(); spawn(r.left + r.width / 2, r.top + r.height / 2, 36, 11); runCF(); }
function burstBig() { if (calm) return; spawn(innerWidth * 0.3, innerHeight * 0.5, 70, 16); spawn(innerWidth * 0.7, innerHeight * 0.5, 70, 16); runCF(); }

// Burbujas de colores que flotan en el fondo
const bg = $('ceBg'), bx = bg.getContext('2d'), bps = [];
function bgSize() { bg.width = innerWidth; bg.height = innerHeight; if (calm) bgDraw(); }
for (let i = 0; i < 46; i++) bps.push({ x: Math.random(), y: Math.random(), r: Math.random() * 16 + 5, vx: (Math.random() - 0.5) * 0.00018, vy: (Math.random() - 0.5) * 0.00018, c: COL[i % 6], a: Math.random() * 0.16 + 0.05 });
function bgDraw() {
  const g = bx.createLinearGradient(0, 0, 0, bg.height); g.addColorStop(0, '#0C1821'); g.addColorStop(1, '#1B2A41');
  bx.fillStyle = g; bx.fillRect(0, 0, bg.width, bg.height);
  bps.forEach((p) => { bx.beginPath(); bx.arc(p.x * bg.width, p.y * bg.height, p.r, 0, 6.2832); bx.fillStyle = p.c; bx.globalAlpha = p.a; bx.fill(); });
  bx.globalAlpha = 1;
}
function bgLoop() {
  bps.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; });
  bgDraw(); requestAnimationFrame(bgLoop);
}
addEventListener('resize', bgSize);
bgSize();
if (!calm) bgLoop();

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let current = 0, run = 0;

// Cada cambio se abre al terminar el experimento anterior; el final, al superar el reto
function reach() {
  let r = 1;
  while (r <= STEPS.length && doneSteps[r - 1]) r++;
  return retoDone ? FINAL : Math.min(r, RETO);
}
const blocked = (i) => i > reach();

function updateControls() {
  $('ceCount').textContent = `${current + 1} / ${slides.length}`;
  $('cePrev').disabled = current === 0;
  $('ceNext').disabled = current === LAST;
  const lbl = current >= 1 && current <= 4 ? 'Siguiente cambio ' : current === 5 ? 'Ir al reto ' : current === 0 ? 'Empezar ' : 'Siguiente ';
  $('ceNextLbl').textContent = lbl;
  $('ceNext').setAttribute('aria-label', lbl.trim());
  $('ceNext').classList.toggle('is-ready', !blocked(current + 1) && current < LAST);
  nodes.forEach((n, k) => {
    n.disabled = blocked(k);
    if (k === current) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current');
  });
}

function go(i) {
  if (i < 0 || i >= slides.length || blocked(i)) return;
  run++;
  stopCF();
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  const moving = i !== current;
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  const s = slides[i];
  s.classList.add('is-active', dir);
  s.scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  if (s._sim) s._sim.fit();
  // Partí camina hasta el nodo de la pantalla actual
  mas.style.left = pos(i);
  mas.classList.toggle('is-show', i > 0);
  if (moving && !calm) { mas.classList.add('walk'); const my = run; setTimeout(() => { if (my === run) mas.classList.remove('walk'); }, 1000); }
  if (i === FINAL) { const my = run; setTimeout(() => { if (my === run) { mood('happy', 4000); burstBig(); } }, 700); }
  updateControls();
}

// Avanzar: si la siguiente pantalla sigue cerrada, se explica por qué
function next() {
  if (current === LAST) return;
  if (current === 0) markDone(0);
  if (!blocked(current + 1)) { go(current + 1); return; }
  const s = slides[current];
  const why = current === RETO ? $('ceRetoMsg') : s.querySelector('.ce-why');
  if (current === RETO) why.textContent = 'Responde bien las 8 preguntas para terminar el reto.';
  why.classList.remove('is-alert'); void why.offsetWidth; why.classList.add('is-alert');
}

$('cePrev').addEventListener('click', () => go(current - 1));
$('ceNext').addEventListener('click', next);
$('ceStart').addEventListener('click', () => { markDone(0); go(1); });
$('ceAgain').addEventListener('click', () => location.reload());
document.addEventListener('keydown', (e) => {
  if (e.target.matches && e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') go(current - 1);
});

initReto();
go(0);
raf = requestAnimationFrame(loop);
