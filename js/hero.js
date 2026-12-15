"use strict";
/*
  Hero multiplano para o OSA.
  Porta em JS puro (sem React/GSAP) do algoritmo do "Multiplane Scroll Hero"
  (21st.dev/@automateflows/components/multiplane-scroll-hero), cena "Shoreline" (finish: "push"):
  - a camada 0 (céu) fica fixa; as demais entram em janelas escalonadas, vindas de um deslocamento próprio,
    com escala, blur e opacidade, e vão ficando nítidas (focusAt);
  - depois do poster montado a câmera faz um "push-in" final;
  - a rolagem passa por um suavizador (glide); stage com altura grande e viewport sticky.
  Ordem das camadas em index.html: da mais distante para a mais próxima.
*/
(() => {
  const stage = document.querySelector('.msh');
  if (!stage) return;
  const WU = .55, BF = .4, Y1 = .5, SM = .1, CM = -.04, OM = .2, PS = .06;
  const unit = v => Math.max(0, Math.min(1, v));
  const ease = (v, a, b) => { const t = unit((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  const vp = stage.querySelector('.msh-viewport'), cam = stage.querySelector('.msh-camera');
  const layers = [...cam.children], intro = document.getElementById('mshIntro'), poster = document.getElementById('mshPoster');
  const viewBtn = document.getElementById('mshView'), viewTxt = document.getElementById('mshViewTxt'), viewIco = document.getElementById('mshViewIco');
  const header = document.querySelector('header');

  /* Deslocamento inicial por camada (índice 0 = céu, fixo). x,y em %, scale, blur em px,
     focusAt = progresso em que a camada fica totalmente nítida. */
  const FROM = [null,
    { x: -6,  y: 12, scale: 1.30, blur: 4,  focusAt: .45 },  // montanhas
    { x: -20, y: 5,  scale: 1.08, blur: 5,  focusAt: .27 },  // borgo
    { x: -14, y: 13, scale: 1.14, blur: 5 },                 // castelo
    { x: 5,   y: 30, scale: 1.16, blur: 5 },                 // mulher
    { x: 12,  y: 20, scale: 1.24, blur: 9 },                 // tecido
    { x: -10, y: -10, scale: 1.40, blur: 14 }];              // folhas (mais próximas)
  const N = layers.length - 1;

  function entryWindow(i, n) { const u = (BF - CM) / (n + SM), a = CM + i * u; return [a, Math.min(BF, a + u * (1 + SM))]; }

  function pose(el, i, n, p, from) {
    const h = i / Math.max(1, n - 1), [d, m] = entryWindow(i, n), g = p * (BF / Y1), v = i === n - 2;
    const T = ease(g, d, v ? BF : m);
    const x = from.focusAt != null ? ease(p, from.focusAt - .12, from.focusAt) : T;
    const S = (from.blur || 0) * (1 - x);
    el.style.filter = S > .05 ? `blur(${S.toFixed(2)}px)` : '';
    if (T === 1 && x === 1) { el.style.transform = 'none'; el.style.opacity = '1'; return; }
    const Y = 1 - T;
    const G = Y * (from.x ?? -(.35 + h * 1.35));
    const L = Y * (from.y ?? 12 + h * 77);
    const B = from.scale ?? 1.035 + h * .12;
    const Z = 1 + (1 - x) * (B - 1);
    el.style.transform = `translate3d(${G.toFixed(3)}%,${L.toFixed(3)}%,0) scale(${Z.toFixed(5)})`;
    el.style.opacity = unit(T / OM).toFixed(4);
  }

  let last = -1, atEnd;
  function paint(p) {
    p = Math.abs(p - WU) < 5e-4 ? WU : unit(p);
    if (p === last) return;
    last = p;
    for (let k = 1; k < layers.length; k++) pose(layers[k], k - 1, N, p, FROM[k]);
    const et = ease(p, WU, 1);
    cam.style.transform = et > 0 ? `scale(${(1 + .24 * et).toFixed(5)})` : '';
    stage.style.setProperty('--msh-progress', p.toFixed(5));
    stage.dataset.phase = p < Y1 ? 'entry' : 'poster';
    intro.classList.toggle('gone', p > .22);
    const po = ease(p, .5, .62);
    stage.style.setProperty('--msh-poster', po.toFixed(4));
    poster.classList.toggle('off', po < .01);
    const end = p > .985;
    if (end !== atEnd) {
      atEnd = end;
      viewTxt.textContent = end ? 'Rivedi' : 'Vedi la composizione';
      viewIco.classList.toggle('replay', end);
    }
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let hh = 80;
  function measure() { hh = header.offsetHeight || 80; stage.style.setProperty('--hh', hh + 'px'); }
  function target() {
    const r = stage.getBoundingClientRect(), dist = Math.max(1, stage.offsetHeight - vp.clientHeight);
    return unit((hh - r.top) / dist);
  }

  let cur = -1, want = 0, raf = 0, t0 = 0;
  function glide(t) {
    const dt = Math.min(.1, (t - t0) / 1e3); t0 = t;
    cur += (want - cur) * (1 - .5 ** (dt / PS));
    if (Math.abs(want - cur) < 2e-4) cur = want;
    paint(cur);
    raf = cur === want ? 0 : requestAnimationFrame(glide);
  }
  function follow() {
    want = target();
    if (cur < 0) { cur = want; paint(cur); return; }
    if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(glide); }
  }
  function seek(p) {
    const r = stage.getBoundingClientRect(), dist = Math.max(1, stage.offsetHeight - vp.clientHeight);
    scrollTo({ top: r.top + scrollY - hh + unit(p) * dist, behavior: reduce.matches ? 'auto' : 'smooth' });
  }
  function setup() {
    measure();
    cancelAnimationFrame(raf); raf = 0;
    if (reduce.matches) { delete stage.dataset.pinned; cur = want = WU; last = -1; paint(WU); return; }
    stage.dataset.pinned = 'true'; last = -1; cur = -1; follow();
  }

  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', () => { measure(); follow(); });
  reduce.addEventListener('change', setup);
  viewBtn.addEventListener('click', () => seek(atEnd ? 0 : WU));
  setup();
})();
