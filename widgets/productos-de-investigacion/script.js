/* =========================================================================
   PRODUCTOS DE LA INVESTIGACIÓN
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

// n = nombre · c = color · r = recordatorio que se da en el reto
const PRODS = [
  { n: 'Informe de investigación', c: '#B6DCFE', r: 'el informe es un documento detallado que presenta todo tu proceso de investigación.' },
  { n: 'Cartel científico', c: '#E2F897', r: 'el cartel visualiza tus hallazgos de manera atractiva y resumida.' },
  { n: 'Ensayo', c: '#FFB1D2', r: 'el ensayo reflexiona sobre tus hallazgos y propuestas en un formato más narrativo.' }
];

// t = situación · a = producto correcto
const QS = [
  { t: 'Vas a una feria de ciencias y quieres que tus resultados se entiendan de un vistazo.', a: 1 },
  { t: 'Quieres explicar paso a paso todo lo que hiciste, desde la pregunta hasta los resultados.', a: 0 },
  { t: 'Quieres compartir lo que piensas y propones a partir de lo que encontraste.', a: 2 }
];

/* -------------------------------------------------------------------------
   PORTADA: miniaturas de los tres dibujos
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const prods = [...document.querySelectorAll('.pi-prod')];

$('piMenu').innerHTML = PRODS.map((p, i) => `
  <button type="button" class="pi-card pi-up" style="--c:${p.c};--d:${0.15 + i * 0.08}s" data-i="${i}">
    <span class="pi-thumb" aria-hidden="true">${prods[i].querySelector('.pi-scene').innerHTML}</span>
    <span class="pi-card-n">${p.n}</span>
  </button>`).join('');
$('piMenu').addEventListener('click', (e) => { const b = e.target.closest('.pi-card'); if (b) go(+b.dataset.i + 1); });

/* -------------------------------------------------------------------------
   DIBUJOS: al poner la clase "is-play" cada trazo entra en su momento
   ------------------------------------------------------------------------- */

function play(slide) {
  const sc = slide.querySelector('.pi-scene');
  if (!sc) return;
  sc.classList.remove('is-play');
  void sc.offsetWidth;   // reinicia la animación desde cero
  sc.classList.add('is-play');
}

/* -------------------------------------------------------------------------
   RETO
   ------------------------------------------------------------------------- */

const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
let state = [];   // por situación: { ok }

function buildReto() {
  state = QS.map(() => ({ ok: false }));
  $('piPlay').hidden = false;
  $('piPoster').hidden = $('piReset').hidden = $('piDone').hidden = true;
  $('piQs').innerHTML = QS.map((q, i) => `
    <div class="pi-q" data-q="${i}">
      <p class="pi-qt">${q.t}</p>
      <div class="pi-ops" role="group" aria-label="Productos">
        ${PRODS.map((p, j) => `<button type="button" class="pi-op" style="--c:${p.c}" data-j="${j}">${p.n}</button>`).join('')}
      </div>
      <p class="pi-fb" aria-live="polite"></p>
    </div>`).join('');
}

// El cartel se abre con un botón: así alcanza a leer la última explicación
$('piDone').addEventListener('click', () => {
  $('piPlay').hidden = true;
  $('piPoster').hidden = $('piReset').hidden = false;
  $('piReto').scrollTop = 0;
  $('piPoster').focus({ preventScroll: true });   // el lector de pantalla lee el aviso
});
$('piReset').addEventListener('click', () => { buildReto(); $('piReto').scrollTop = 0; });

$('piQs').addEventListener('click', (e) => {
  const b = e.target.closest('.pi-op');
  if (!b) return;
  const box = b.closest('.pi-q'), i = +box.dataset.q, j = +b.dataset.j, st = state[i], fb = box.querySelector('.pi-fb');
  if (st.ok) return;
  if (j === QS[i].a) {
    st.ok = true;
    b.classList.add('is-ok');
    box.querySelectorAll('.pi-op').forEach((x) => { x.disabled = true; });
    fb.className = 'pi-fb is-ok';
    fb.innerHTML = `<b>✓ ¡Correcto!</b> ${cap(PRODS[j].r)}`;
    if (state.every((s) => s.ok)) {
      $('piDone').hidden = false;
      $('piReto').scrollTop = $('piReto').scrollHeight;
      $('piDone').focus({ preventScroll: true });
    }
  } else {
    b.classList.remove('is-bad'); void b.offsetWidth; b.classList.add('is-bad');
    fb.className = 'pi-fb is-bad';
    fb.innerHTML = `<b>✗ Casi.</b> Recuerda: ${PRODS[j].r} Intenta de nuevo.`;
  }
});

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.pi-slide')];
let current = 0;
$('piNav').innerHTML = slides.map((s, i) => `<button type="button" class="pi-dot" aria-label="${i + 1}. ${s.dataset.title}" title="${s.dataset.title}"></button>`).join('');
const dots = [...document.querySelectorAll('.pi-dot')];
dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  play(slides[i]);
  $('piCount').textContent = `${i + 1} / ${slides.length}`;
  $('piPrev').disabled = i === 0;
  $('piNext').disabled = i === slides.length - 1;
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === i);
    if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
}

$('piPrev').addEventListener('click', () => go(current - 1));
$('piNext').addEventListener('click', () => go(current + 1));
$('piStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

buildReto();
go(0);
