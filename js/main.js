// Ferren portfolio: 3D stage, close-up strip, chips, details bento, gallery, lightbox, commission plans, FAQ,
// optional ambient music and the screentone background.
// The page has a strict Content-Security-Policy: no inline scripts or styles and no innerHTML.
document.documentElement.classList.add('js');

// ---------------------------------------------------------------------------
// CONTENT. Edit here.
// ---------------------------------------------------------------------------

// Every finished piece the artist shared in #staff-chat (images prepared by tools/prepare_art.py).
// `mature: true` shows the piece blurred until the visitor clicks it.
// `views` adds extra views of the same piece in the large viewer (a close-up or another version).
const ARTWORKS = [
  { id: 'illustration-03', cat: 'illustration', w: 1083, h: 1506,
    alt: 'Man in a long black coat seated in front of red curtains, the word commissions painted behind him',
    views: [['illustration-03-detail', 'Close-up']] },
  { id: 'manga-03', cat: 'manga', w: 1280, h: 1700,
    alt: 'Black and white scene: a man and a woman in white riding a horse through a misty forest',
    views: [['manga-03-detail', 'Close-up']] },
  { id: 'illustration-11', cat: 'illustration', w: 1280, h: 1613,
    alt: 'Grinning woman with glowing eyes and a beaded headdress, in red light' },
  { id: 'adopt-02', cat: 'adopt', w: 1563, h: 1504,
    alt: 'Adopt design: silver-haired hooded character with twin sickles, with head studies and a glowing demon mask' },
  { id: 'illustration-04', cat: 'illustration', w: 1280, h: 1252,
    alt: 'Man in a fur hat with a golden eagle, painted against a grey sky' },
  { id: 'manga-06', cat: 'manga', w: 1280, h: 1816,
    alt: 'Black and white warrior with long white hair and a fur hat',
    views: [['manga-06-colour', 'Colour version']] },
  { id: 'illustration-08', cat: 'illustration', w: 1280, h: 1179,
    alt: 'Blond man with blood running down his face, touching his cheek' },
  { id: 'illustration-02', cat: 'illustration', w: 2000, h: 1297,
    alt: 'Woman swinging a blood-red creature with a chainsaw figure beside her, the word commission behind them, on a peach background' },
  { id: 'manga-04', cat: 'manga', w: 1212, h: 1184,
    alt: 'Black and white portrait with screentone: a man with long curly hair under a wide fur hat' },
  { id: 'adopt-01', cat: 'adopt', w: 1374, h: 1479,
    alt: 'Adopt design: pale-haired character in a black harness, corset and studded belts, shown close up and full body' },
  { id: 'illustration-09', cat: 'illustration', w: 1280, h: 1592,
    alt: 'Dark-haired man with glowing eyes, half under red water' },
  { id: 'illustration-10', cat: 'illustration', w: 1280, h: 1224,
    alt: 'Woman with long black hair and green eyes looking over her shoulder' },
  { id: 'manga-02', cat: 'manga', w: 1613, h: 1550,
    alt: 'Black and white manga-style illustration: a woman in a fur hat holding an embroidered patterned scarf' },
  { id: 'illustration-07', cat: 'illustration', w: 1125, h: 1813, mature: true,
    alt: 'Long-haired woman with claws holding a net of skulls, on a red background' },
  { id: 'illustration-06', cat: 'illustration', w: 1280, h: 1698,
    alt: 'Pale young man with a black flower in his mouth, on a deep blue background' },
  { id: 'manga-01', cat: 'manga', w: 1300, h: 1510,
    alt: 'Black and white manga-style portrait with screentone: a bearded man in a fur hat and an armoured collar' },
  { id: 'illustration-05', cat: 'illustration', w: 1270, h: 1214, mature: true,
    alt: 'Two figures in a close embrace, painted in warm tones' },
  { id: 'illustration-01', cat: 'illustration', w: 1456, h: 1508,
    alt: 'Horned character in a black bucket hat with piercings and a cut-out black outfit, on a mint and grey textured background' },
  { id: 'manga-05', cat: 'manga', w: 975, h: 1771,
    alt: 'Black and white sketch of a woman with long braids, with screentone texture' },
  { id: 'ych-03', cat: 'ych', w: 2000, h: 1352, sketch: true,
    alt: 'Coloured sketch of two characters close together on a red background' },
  { id: 'ych-02', cat: 'ych', w: 2000, h: 1340, sketch: true,
    alt: 'Rough sketch of two characters close together on a dark red background' },
  { id: 'ych-01', cat: 'ych', w: 2000, h: 1139, sketch: true,
    alt: 'Pencil sketch of a girl with wavy hair next to a roaring big cat' },
];

const CATEGORY = { illustration: 'Illustration', adopt: 'Adopt', ych: 'YCH', manga: 'Manga style' };

// Close-ups cut from finished pieces (art/detail/*.jpg), each opening its piece. Every close-up appears once.
// [image, piece it comes from]
const DETAIL = (name, piece) => ({ src: `art/detail/${name}.jpg`, piece });
const VIEW = (name, piece) => ({ src: `art/thumb/${name}.jpg`, piece });

const CHIPS = [
  [DETAIL('belts', 'adopt-01'), DETAIL('creature', 'illustration-02'), DETAIL('eagle', 'illustration-04')],
  [DETAIL('fur', 'manga-01'), DETAIL('green-eye', 'illustration-10'), DETAIL('flower', 'illustration-06')],
];
const REEL = [
  VIEW('illustration-03-detail', 'illustration-03'), DETAIL('beads', 'illustration-11'), VIEW('manga-03-detail', 'manga-03'),
  DETAIL('water', 'illustration-09'), VIEW('manga-06-colour', 'manga-06'), DETAIL('blood', 'illustration-08'),
];
const BENTO = [
  { ...DETAIL('skulls', 'illustration-07'), size: 'big', label: 'Skulls, in red' },
  { ...DETAIL('horse', 'manga-03'), label: 'Forest ride' },
  { ...DETAIL('gaze', 'manga-04'), label: 'Screentone' },
];

// Shown above the gallery when a filter is picked (the artist's own notes from #staff-chat).
const FILTER_NOTES = {
  illustration: "Full illustrations of the client's characters, or artwork of the client's skins.",
  ych: 'Work-in-progress sketches for now. Finished YCH examples are coming soon.',
};

// Commission types. Prices are not set yet: fill `usd` and/or `robux` with text when the artist decides,
// for example usd: '$25', robux: '2,500 Robux'. While both are null the card shows "On request".
// As soon as any price is filled in, a USD / Robux switch appears above the cards.
const PLANS = [
  { title: 'Full illustration', art: 'art/detail/eagle.jpg',
    text: 'Your character, or your Roblox skin, as a full-fledged illustration.', usd: null, robux: null },
  { title: 'Adopts', art: 'art/detail/mask.jpg',
    text: 'Original characters designed by the artist, ready to be adopted.', usd: null, robux: null },
  { title: 'YCH', art: 'art/thumb/ych-03.jpg',
    text: 'Your Character Here: a ready-made composition with your character drawn in.', usd: null, robux: null },
  { title: 'Manga style', art: 'art/detail/scarf.jpg',
    text: 'Black and white, manga-inspired artwork with screentone and texture.', usd: null, robux: null },
];

// Multi-art packs (cheaper per piece than single orders). Add rows when the artist sets them,
// for example { label: '3 artworks', usd: '...', robux: '...' }.
const PACKS = [];

const FAQ = [
  ['How much does a commission cost?', 'The price depends on how complex the piece is. Open a ticket on Discord with your idea and you get a price for it.'],
  ['Are packs cheaper?', 'Yes. Ordering several artworks in one go costs less per piece than single commissions.'],
  ['What payment methods do you accept?', 'PayPal and Robux.'],
  ['Can you draw my Roblox avatar?', 'Yes. Artwork of your Roblox skin is one of the commission types. Send your username and screenshots of your avatar in the ticket.'],
  ['What is a YCH?', 'YCH means "Your Character Here": a ready-made composition where your character is drawn in.'],
  ['What is an adopt?', 'An original character designed by the artist that you can adopt and make your own.'],
  ['How do I order?', 'Join the Discord, go to #open-a-ticket and click "Open a ticket". Please don\'t send DMs to the owners or the staff.'],
  ['What should I send in the ticket?', null, [
    'The type: full illustration, adopt, YCH or manga style',
    'References of your character, or your Roblox username and screenshots of your skin',
    'How many characters',
    'Pose, expression and mood',
    'Background idea, if you want one',
    'Your deadline, if you have one',
    'How you will pay: PayPal or Robux',
  ]],
  ['Can I repost the art?', 'All artwork belongs to Ferren and all rights are reserved. Please ask before reposting, and never trace or edit the art.'],
];

// ---------------------------------------------------------------------------

const $ = (s, el = document) => el.querySelector(s);
const indexOf = Object.fromEntries(ARTWORKS.map((a, i) => [a.id, i]));
const thumb = (id) => `art/thumb/${id}.jpg`;
const full = (id) => `art/full/${id}.jpg`;
const DISCORD = 'https://discord.gg/yUHukMJtHS';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const revealed = new Set(); // mature pieces the visitor chose to see
const label = (a) => (a.sketch ? 'YCH · Sketch' : CATEGORY[a.cat]);

// Builds an element. Text always goes in as text, never as HTML.
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => { if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); });
  el.append(...children.flat().filter((c) => c != null && c !== false));
  return el;
}
const ART_BUTTON = (attrs, d, ...children) => {
  const b = h('button', { type: 'button', ...attrs }, ...children);
  b.addEventListener('click', () => openLightbox(indexOf[d.piece]));
  return b;
};
const arrow = () => $('.pill .arrow').cloneNode(true);

$('#year').textContent = String(new Date().getFullYear());
document.addEventListener('dragstart', (e) => { if (e.target.tagName === 'IMG') e.preventDefault(); });

// ---------- 3D tilt ----------
// `target` turns towards the pointer while it is over `area`. A spring gives it weight, and the frame loop
// stops as soon as it settles. Mouse only: phones and reduced motion keep the still composition.
function tilt(area, target, max, prefix = '') {
  const pos = { x: 0, y: 0 };
  const vel = { x: 0, y: 0 };
  const goal = { x: 0, y: 0 };
  let raf = 0;
  let last = 0;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    let moving = false;
    ['x', 'y'].forEach((k) => {
      vel[k] += (130 * (goal[k] - pos[k]) - 15 * vel[k]) * dt; // stiffness 130, damping 15
      pos[k] += vel[k] * dt;
      if (Math.abs(goal[k] - pos[k]) > 0.01 || Math.abs(vel[k]) > 0.01) moving = true;
    });
    if (moving) {
      target.style.transform = `${prefix}rotateX(${pos.x.toFixed(3)}deg) rotateY(${pos.y.toFixed(3)}deg)`;
      raf = requestAnimationFrame(frame);
    } else {
      raf = 0;
      if (!goal.x && !goal.y) target.style.transform = '';
    }
  }
  const wake = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  area.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !finePointer.matches || reduceMotion.matches) return;
    const r = area.getBoundingClientRect();
    goal.y = ((e.clientX - r.left) / r.width - 0.5) * 2 * max;
    goal.x = -((e.clientY - r.top) / r.height - 0.5) * 2 * max;
    wake();
  }, { passive: true });
  area.addEventListener('pointerleave', () => { goal.x = 0; goal.y = 0; wake(); });
}
const CARD = 'perspective(900px) ';

// ---------- hero ----------
tilt($('.hero'), $('#stage-in'), 9);
tilt($('.ghostly'), $('.phone'), 7);
document.querySelectorAll('.plate').forEach((b) => b.addEventListener('click', () => openLightbox(indexOf[b.dataset.piece])));

// ---------- close-up strip ----------
const reel = $('#reel');
REEL.forEach((d) => reel.append(h('li', {}, ART_BUTTON(
  { 'aria-label': `Open the full piece: ${ARTWORKS[indexOf[d.piece]].alt}` }, d,
  h('img', { src: d.src, alt: '', decoding: 'async', loading: 'lazy', height: 420 }),
))));
document.querySelectorAll('[data-reel]').forEach((b) => b.addEventListener('click', () => {
  reel.scrollBy({ left: Number(b.dataset.reel) * reel.clientWidth * 0.6, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
}));

// ---------- chips in the introduction ----------
// Each one goes through its close-ups once, when the introduction comes into view, and then rests.
const chipObserver = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  chipObserver.unobserve(en.target);
  if (reduceMotion.matches) return;
  const chip = en.target;
  const img = $('img', chip);
  const list = CHIPS[Number(chip.dataset.chip)];
  const swap = (k) => setTimeout(async () => {
    const next = new Image();
    next.src = list[k % list.length].src;
    try { await next.decode(); } catch { return; }
    chip.classList.add('is-swapping');
    setTimeout(() => {
      img.src = next.src;
      chip.classList.remove('is-swapping');
      if (k < list.length) swap(k + 1);
    }, 250);
  }, 900 + Number(chip.dataset.chip) * 200);
  swap(1);
}), { threshold: 1 });
document.querySelectorAll('.chip').forEach((c) => chipObserver.observe(c));

// ---------- details bento ----------
const bento = $('#bento');
BENTO.forEach((d, n) => {
  const b = ART_BUTTON({ class: 'bento-tile', 'aria-label': `${d.label}: open the full piece` }, d,
    h('img', { src: d.src, alt: '', loading: 'lazy', decoding: 'async' }), h('span', {}, d.label));
  const cell = h('div', { class: `bento-cell ${d.size ?? ''}`.trim() }, b);
  tilt(cell, b, 5, CARD);
  if (n === 0) bento.prepend(cell); else bento.append(cell);
});

// ---------- gallery ----------
const gallery = $('#gallery');
const cardLabel = (a) => (a.mature && !revealed.has(a.id) ? 'Mature piece, click to view' : `Open: ${a.alt}`);
ARTWORKS.forEach((a, i) => {
  const btn = h('button', { class: 'card-btn', type: 'button', 'aria-label': cardLabel(a) },
    h('img', { src: thumb(a.id), alt: '', width: a.w, height: a.h, loading: 'lazy', decoding: 'async' }),
    h('span', { class: 'card-tag' }, a.mature ? 'Mature piece. Click to view' : label(a)));
  const card = h('figure', { class: `card${a.mature ? ' is-mature' : ''}`, 'data-cat': a.cat }, btn);
  const ratio = a.w / a.h;
  card.style.flex = `${ratio * 100} 1 calc(var(--row) * ${ratio})`;
  btn.addEventListener('click', () => {
    if (a.mature && !revealed.has(a.id)) reveal(i); else openLightbox(i);
  });
  tilt(card, btn, 5, CARD);
  gallery.append(card);
});
function reveal(i) {
  const a = ARTWORKS[i];
  revealed.add(a.id);
  const card = gallery.children[i];
  card.classList.remove('is-mature');
  $('.card-tag', card).textContent = label(a);
  $('.card-btn', card).setAttribute('aria-label', cardLabel(a));
}

let filter = 'all';
const filters = [...document.querySelectorAll('.filter')];
const inFilter = (a, f) => f === 'all' || a.cat === f;
filters.forEach((btn) => {
  btn.append(h('small', {}, String(ARTWORKS.filter((a) => inFilter(a, btn.dataset.filter)).length)));
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    ARTWORKS.forEach((a, i) => { gallery.children[i].hidden = !inFilter(a, filter); });
    $('#filter-note').textContent = FILTER_NOTES[filter] ?? '';
  });
});

// ---------- lightbox ----------
const lb = $('#lightbox');
const stage = $('#lb-stage');
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
let current = 0;
let slide = null;
const all = ARTWORKS.map((_, i) => i);
// Arrows move through the filtered set; a piece opened from a close-up moves through everything.
const navList = () => {
  const list = all.filter((i) => inFilter(ARTWORKS[i], filter));
  return list.includes(current) ? list : all;
};

// Every view gets a new <img>, so a mature piece can never show for a moment without its blur.
function setView(a, viewId) {
  const hidden = Boolean(a.mature && !revealed.has(a.id));
  const size = viewId === a.id ? { width: a.w, height: a.h } : {};
  slide = h('div', { class: `lb-slide${hidden ? ' is-hidden-mature' : ''}` },
    h('img', { src: full(viewId), alt: hidden ? '' : a.alt, draggable: 'false', ...size }));
  if (hidden) {
    const btn = h('button', { class: 'pill pill-white lb-reveal', type: 'button' }, 'View mature piece');
    btn.addEventListener('click', () => {
      reveal(current);
      setView(a, viewId);
      $('.lb-close').focus();
    });
    slide.append(btn);
  }
  stage.replaceChildren(slide);
  // The focused button may have just been replaced: keep the focus inside the viewer.
  if (lb.open && (!lb.contains(document.activeElement) || document.activeElement === lb)) $('.lb-close').focus();
  $('#lb-title').textContent = hidden ? 'Mature piece' : label(a);
  $('#lb-views').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === viewId)));
}

function showArt(i) {
  current = i;
  const a = ARTWORKS[i];
  const views = a.views ? [[a.id, 'Full piece'], ...a.views] : [];
  $('#lb-views').replaceChildren(...views.map(([id, name]) => h('button', { type: 'button', 'data-view': id }, name)));
  setView(a, a.id);
  const list = navList();
  const n = list.indexOf(i);
  $('#lb-count').textContent = `${n + 1} of ${list.length}`;
  [1, -1].forEach((d) => { new Image().src = full(ARTWORKS[list[(n + d + list.length) % list.length]].id); });
}
$('#lb-views').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) setView(ARTWORKS[current], b.dataset.view);
});
function openLightbox(i) {
  showArt(i);
  if (!lb.open) lb.showModal();
}
function step(dir) {
  const list = navList();
  showArt(list[(list.indexOf(current) + dir + list.length) % list.length]);
}
$('.lb-close').addEventListener('click', () => lb.close());
$('.lb-prev').addEventListener('click', () => step(-1));
$('.lb-next').addEventListener('click', () => step(1));
document.addEventListener('keydown', (e) => {
  if (!lb.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

// Swipe: the piece follows the finger, then a flick or a long enough drag moves to the next one.
let drag = null;
let dragged = false;
stage.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  dragged = false;
  if (drag || e.target.closest('button') || (window.visualViewport?.scale ?? 1) > 1.01) return;
  const now = new DOMMatrix(getComputedStyle(slide).transform).m41; // catch it mid-flight
  slide.getAnimations().forEach((x) => x.cancel());
  slide.style.transform = now ? `translateX(${now}px)` : '';
  drag = { id: e.pointerId, x: e.clientX - now, y: e.clientY, dx: now, t: performance.now(), v: 0, on: false, el: slide };
});
stage.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  if (!drag.on) {
    if (Math.abs(dx) < 8) return;
    drag.on = true;
    dragged = true;
    stage.setPointerCapture(e.pointerId);
  }
  const now = performance.now();
  drag.v = (dx - drag.dx) / Math.max(now - drag.t, 8);
  drag.dx = dx;
  drag.t = now;
  drag.el.style.transform = `translateX(${dx}px)`;
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const { dx, el } = drag;
  const v = performance.now() - drag.t < 50 ? drag.v : 0;
  drag = null;
  if (el !== slide) return;
  const back = Math.abs(v) > 0.11 && Math.sign(v) !== Math.sign(dx);
  const go = e.type === 'pointerup' && !back && (Math.abs(v) > 0.3 || Math.abs(dx) > stage.clientWidth * 0.3) && Math.abs(dx) > 8;
  el.style.transform = '';
  if (go) {
    const dir = dx < 0 ? 1 : -1;
    step(dir);
    if (!reduceMotion.matches) {
      slide.animate([{ transform: `translateX(${dir * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: EASE });
    }
  } else if (dx && !reduceMotion.matches) {
    el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 260, easing: EASE });
  }
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);
// A click beside the piece closes the viewer, but not the click that ends a drag.
stage.addEventListener('click', (e) => { if (!dragged && !e.target.closest('img, button')) lb.close(); });

// ---------- commission plans ----------
const hasPrices = [...PLANS, ...PACKS].some((p) => p.usd || p.robux);
let currency = 'usd';
const priceOf = (p) => p[currency] ?? p[currency === 'usd' ? 'robux' : 'usd'];

function renderPlans() {
  $('#plans').replaceChildren(...PLANS.map((p) => {
    const price = priceOf(p);
    const inner = h('div', { class: 'plan-art' }, h('img', { src: p.art, alt: '', loading: 'lazy', decoding: 'async' }));
    const art = h('div', {}, inner);
    tilt(art, inner, 6, CARD);
    return h('article', { class: 'plan' }, art,
      h('h3', {}, p.title),
      h('p', {}, p.text),
      h('div', { class: 'plan-price' }, h('span', {}, 'Price'), h('strong', { class: price ? '' : 'is-pending' }, price ?? 'On request')),
      h('a', { class: 'pill pill-solid', href: DISCORD, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Order on Discord: ${p.title}` }, 'Order on Discord ', arrow()));
  }));
  $('#pack-prices').replaceChildren(...(PACKS.length ? PACKS : [{ label: 'Pack prices', usd: null, robux: null }]).map((p) => (
    h('div', {}, h('dt', {}, p.label), h('dd', {}, priceOf(p) ?? 'Coming soon, ask in a ticket')))));
}
renderPlans();
if (hasPrices) {
  const cur = $('#currency');
  cur.hidden = false;
  cur.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    currency = b.dataset.cur;
    cur.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderPlans();
  });
}

// ---------- FAQ ----------
$('#faq-list').append(...FAQ.map(([q, a, list], i) => h('details', { open: i === 0 },
  h('summary', {}, q),
  h('div', { class: 'answer' }, a && h('p', {}, a), list && h('ul', {}, list.map((x) => h('li', {}, x)))))));

// ---------- header + phone menu ----------
const header = $('.top');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
const menu = $('#menu');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.hidePopover?.(); });

// ---------- ambient music ----------
// Generated live in the browser (no audio file): a slow dark pad in D minor with a soft bell melody and reverb.
// It only starts when the visitor presses the button.
const music = (() => {
  let ctx = null;
  let master = null;
  let timer = null;
  let nextChord = 0;
  let nextBell = 0;
  let chordIndex = 0;
  let sleep = null;
  const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
  const CHORDS = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]; // Dm, Bb, Gm, A
  const BELLS = [62, 65, 67, 69, 72, 74, 77];

  function reverb() {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    }
    const conv = ctx.createConvolver();
    conv.buffer = buf;
    return conv;
  }

  let wet;
  function pad(t, notes) {
    notes.forEach((n) => {
      const g = ctx.createGain();
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 650;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 3);
      g.gain.linearRampToValueAtTime(0.0001, t + 10);
      [-7, 7].forEach((cents) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz(n);
        o.detune.value = cents;
        o.connect(f);
        o.start(t);
        o.stop(t + 10.2);
      });
      f.connect(g);
      g.connect(master);
      g.connect(wet);
    });
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.value = hz(notes[0] - 12);
    sg.gain.setValueAtTime(0, t);
    sg.gain.linearRampToValueAtTime(0.09, t + 3);
    sg.gain.linearRampToValueAtTime(0.0001, t + 10);
    sub.connect(sg).connect(master);
    sub.start(t);
    sub.stop(t + 10.2);
  }

  function bell(t) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = hz(BELLS[Math.floor(Math.random() * BELLS.length)]);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.045, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    o.connect(g);
    g.connect(wet);
    g.connect(master);
    o.start(t);
    o.stop(t + 2.7);
  }

  function schedule() {
    const now = ctx.currentTime;
    while (nextChord < now + 1) {
      pad(nextChord, CHORDS[chordIndex % CHORDS.length]);
      chordIndex += 1;
      nextChord += 8;
    }
    while (nextBell < now + 1) {
      bell(nextBell);
      nextBell += 0.7 + Math.random() * 2.2;
    }
  }

  return {
    async start() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);
        wet = ctx.createGain();
        wet.gain.value = 0.9;
        const rv = reverb();
        wet.connect(rv).connect(master);
        nextChord = ctx.currentTime + 0.1;
        nextBell = ctx.currentTime + 2;
      }
      clearTimeout(sleep); // pressed again before the fade-out ended
      await ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2.5);
      nextChord = Math.max(nextChord, ctx.currentTime);
      schedule();
      clearInterval(timer);
      timer = setInterval(schedule, 400);
    },
    stop() {
      if (!ctx) return;
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
      sleep = setTimeout(() => ctx.suspend(), 1300);
    },
  };
})();

const soundBtn = $('#sound');
soundBtn.addEventListener('click', async () => {
  const on = soundBtn.getAttribute('aria-pressed') !== 'true';
  soundBtn.setAttribute('aria-pressed', String(on));
  try {
    if (on) await music.start(); else music.stop();
  } catch {
    soundBtn.setAttribute('aria-pressed', 'false');
    soundBtn.setAttribute('aria-label', 'Music unavailable');
    $('.sound-label').textContent = 'Music unavailable';
  }
});

// ---------- screentone background ----------
// Halftone dots (the screentone the artist uses). With a mouse they drift while the visitor is active and come to
// rest a few seconds later. On phones and with reduced motion it is one still drawing.
(function halftone() {
  const canvas = $('#halftone');
  const ctx = canvas.getContext('2d');
  const live = () => finePointer.matches && !reduceMotion.matches && window.innerWidth >= 760;
  const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  let gap = 18;
  let w = 0;
  let hgt = 0;
  let clock = 0; // seconds of drift so far
  let speed = 0;
  let active = 0; // last time the visitor moved or scrolled
  let last = 0;
  let raf = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    hgt = canvas.clientHeight;
    gap = w < 760 ? 13 : 18;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(hgt * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    const s = clock;
    ctx.clearRect(0, 0, w, hgt);
    ctx.fillStyle = 'rgba(115, 12, 30, 0.5)'; // #730c1e
    ctx.beginPath();
    for (let y = gap / 2; y < hgt + gap; y += gap) {
      for (let x = gap / 2; x < w + gap; x += gap) {
        let v = (Math.sin(x * 0.0052 + s * 0.35) + Math.sin(y * 0.0071 - s * 0.27)
          + Math.sin((x + y) * 0.0034 + s * 0.22) + Math.sin(Math.hypot(x - w * 0.5, y) * 0.006 - s * 0.4)) / 4;
        const d = Math.hypot(x - pointer.x, y - pointer.y);
        if (d < 220) v += (1 - d / 220) * 0.55;
        const r = Math.max(0, v - 0.08) * gap * 0.6;
        if (r > 0.35) {
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
    }
    ctx.fill();
  }

  function loop(t) {
    raf = requestAnimationFrame(loop);
    const dt = t - last;
    if (dt < 33) return;
    last = t;
    const goal = t - active < 2500 ? 1 : 0;
    speed += (goal - speed) * 0.06;
    clock += Math.min(dt, 100) / 1000 * speed;
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;
    draw();
    if ((!goal && speed < 0.01) || document.hidden || lb.open || !live()) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  function wake() {
    if (!live() || lb.open) return;
    active = performance.now();
    if (!raf) {
      last = active;
      raf = requestAnimationFrame(loop);
    }
  }

  resize();
  // The phone's address bar changes the height all the time while scrolling: only a new width needs a redraw there.
  window.addEventListener('resize', () => {
    if (canvas.clientWidth !== w || (finePointer.matches && canvas.clientHeight !== hgt)) resize();
  });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (pointer.tx === -9999) { pointer.x = e.clientX; pointer.y = e.clientY; }
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
    wake();
  }, { passive: true });
  window.addEventListener('scroll', wake, { passive: true });
  wake();
}());
