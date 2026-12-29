// All behaviour for the site. No libraries.
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const $ = (s, el = document) => el.querySelector(s);
const root = document.documentElement;
// On a slow connection the page gives up on animations before this file arrives. Bring them back if the visitor is still near the top.
if (!root.classList.contains('motion') && !matchMedia('(prefers-reduced-motion: reduce)').matches && scrollY < innerHeight / 2) {
  $$('[data-reveal]').forEach((el) => el.getBoundingClientRect().top < innerHeight && el.classList.add('in'));
  root.classList.add('motion');
}
const motion = root.classList.contains('motion');
const clamp = (n) => Math.min(1, Math.max(0, n));
const seg = (p, a, b) => clamp((p - a) / (b - a));
window.__ready = true;

/* Reveal once on entering the screen */
if (motion) {
  const show = (el) => { el.classList.add('in'); io.unobserve(el); };
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show(e.target)), { rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal], [data-count]').forEach((el) => io.observe(el));
  // Shifted items at the very end of a page can sit below the last scroll position.
  addEventListener('scroll', () => {
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8) $$('[data-reveal]:not(.in), [data-count]:not(.in)').forEach(show);
  }, { passive: true });
}

/* Effects tied to scroll position */
if (motion) {
  const pinned = matchMedia('(min-width: 992px) and (min-height: 640px)');
  const items = [];
  // smooth: 1 follows the scroll exactly, .08 trails gently behind it
  const add = (el, apply, smooth = 1) => el && items.push({ el, apply, smooth, now: null });

  const services = $('[data-services]');
  if (services) {
    const rows = $$('.svc-row', services).map((row) => ({ head: $('h3', row), body: $('.svc-body', row) }));
    // open from, open by, close from, close by: the first starts open and the last stays open, so a project always shows
    const times = [[-1, 0, 0.35, 0.45], [0.35, 0.45, 0.5, 0.55], [0.5, 0.55, 0.6, 0.65], [0.6, 0.65, 2, 3]];
    add(services, (p) => rows.forEach(({ head, body }, i) => {
      if (!pinned.matches) { body.style.height = head.style.transform = ''; return; }
      const t = times[i] || times[3];
      const open = seg(p, t[0], t[1]) * (1 - seg(p, t[2], t[3]));
      body.style.height = `calc(var(--svc-open) * ${open.toFixed(4)})`;
      head.style.transform = `scale(${(1 + open * 0.1).toFixed(4)})`;
    }), 0.08);
  }
  add($('[data-philosophy]'), (p) => $$('.ph-line').forEach((l, i) => l.style.setProperty('--t', seg(p, [0.15, 0.305, 0.455][i], [0.3, 0.45, 0.65][i]).toFixed(4))));
  $$('[data-tilt]').forEach((el) => add(el, (p) => {
    const t = seg(p, 0, 0.5), u = 1 - t;
    el.firstElementChild.style.transform = t === 1 ? '' : `perspective(1400px) translateY(${u * 20}%) rotateX(${u * -10}deg) scale(${0.75 + t * 0.25})`;
  }, 0.08));
  // On smaller screens the rows travel less and settle sooner, so no text is cut off while it is being read.
  const narrow = matchMedia('(max-width: 1199px)');
  add($('[data-awards]'), (p) => $$('.award').forEach((el, i) => {
    const k = narrow.matches ? 0.5 : 1;
    const t = seg(p, ([0, 0.15, 0.25, 0.35][i] ?? 0.35) * k, ([0.4, 0.5, 0.6, 0.7][i] ?? 0.7) * k);
    el.style.transform = `translateX(${(1 - t) * ([50, 50, 70, 80][i] ?? 80) * k}%)`;
  }), 0.08);
  $$('[data-zoom]').forEach((el) => add(el, (p) => { const from = +el.dataset.zoom; el.firstElementChild.style.transform = `scale(${(from - p * (from - 1)).toFixed(4)})`; }));
  add($('[data-timeline]'), (p) => $$('.step').forEach((s, i) => s.style.setProperty('--t', seg(p, [0, 0.28, 0.4, 0.5][i], [0.01, 0.32, 0.44, 0.55][i]))));

  let running = false, last = 0;
  const frame = (time) => {
    const dt = Math.min(64, time - last || 16.7); last = time;
    const vh = innerHeight;
    let busy = false;
    const reads = items.map((it) => it.el.getBoundingClientRect());
    items.forEach((it, i) => {
      const target = clamp((vh - reads[i].top) / (vh + reads[i].height));
      const k = it.now === null ? 1 : 1 - (1 - it.smooth) ** (dt / 16.7);
      const next = it.now === null ? target : it.now + (target - it.now) * k;
      const done = Math.abs(target - next) < 0.0004;
      const value = done ? target : next;
      if (value !== it.now || it.dirty) it.apply((it.now = value));
      it.dirty = false;
      busy ||= !done;
    });
    running = busy;
    if (busy) requestAnimationFrame(frame);
  };
  const kick = () => { if (!running) { running = true; last = 0; requestAnimationFrame(frame); } };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { items.forEach((i) => (i.dirty = true)); kick(); });
  kick();
}

/* Mobile menu */
const burger = $('.burger');
if (burger) {
  const menu = $('#menu');
  const set = (open) => { burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menu.classList.toggle('open', open); menu.inert = !open; };
  set(false);
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) set(false); });
  matchMedia('(min-width: 992px)').addEventListener('change', () => set(false));
}

/* Looping sliders: About images and testimonials */
$$('[data-slider]').forEach((root) => {
  const track = $('.track', root), originals = [...track.children], n = originals.length;
  const centred = root.dataset.slider === 'centre';
  const buttons = $$('[data-go]', root), pause = $('[data-pause]', root), bubble = $('.bubble', root);
  const clone = (el) => { const c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.inert = true; return c; };
  track.prepend(...originals.map(clone));
  track.append(...originals.map(clone));
  const all = [...track.children], speed = +root.dataset.speed;
  let pos = n, timer, seen = false, hover = false, stopped = !motion, busy = false, waiting = null;

  const place = (animate) => {
    const s = all[pos], view = track.parentElement.clientWidth;
    track.style.transition = animate && motion ? `transform ${speed}ms ease` : 'none';
    track.style.transform = `translate3d(${-(s.offsetLeft - (centred ? (view - s.offsetWidth) / 2 : 0))}px,0,0)`;
    all.forEach((el, i) => el.classList.toggle('active', i % n === pos % n));
    buttons.forEach((b, i) => b.setAttribute('aria-current', i === pos % n));
    if (bubble) { const b = buttons[pos % n]; bubble.textContent = b.dataset.name; bubble.style.left = `${b.offsetLeft + b.offsetWidth / 2}px`; }
  };
  const go = (to) => {
    if (busy) { waiting = to; return; } // finish the current move, then go where the visitor asked
    pos = to; place(true);
    if (!motion) { pos = n + (pos % n); return place(false); }
    busy = true;
    setTimeout(() => { busy = false; if (pos < n || pos >= 2 * n) { pos = n + (pos % n); place(false); } if (waiting !== null) { const next = waiting; waiting = null; requestAnimationFrame(() => go(next)); } }, speed + 30);
  };
  const plan = () => { clearInterval(timer); if (seen && !hover && !stopped) timer = setInterval(() => go(pos + 1), +root.dataset.every); };
  const setStopped = (v) => { stopped = v; if (pause) { pause.setAttribute('aria-pressed', v); pause.setAttribute('aria-label', v ? 'Play slides' : 'Pause slides'); } plan(); };

  buttons.forEach((b, i) => b.addEventListener('click', () => { setStopped(true); go(n + i); }));
  pause?.addEventListener('click', () => setStopped(!stopped));
  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; plan(); } });
  root.addEventListener('pointerleave', () => { hover = false; plan(); });
  let x0 = null;
  track.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  track.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) { setStopped(true); go(pos + (d < 0 ? 1 : -1)); } });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(); }).observe(root);
  new ResizeObserver(() => place(false)).observe(track.parentElement);
  setStopped(stopped); place(false);
});

/* Blog slider: native scrolling, moved by the arrows */
$$('[data-scroller]').forEach((root) => {
  const list = $('.scroller', root), [prev, next] = $$('[data-dir]', root);
  const update = () => { prev.disabled = list.scrollLeft < 8; next.disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 8; };
  const move = (d) => list.scrollBy({ left: d * (list.children[1].offsetLeft - list.children[0].offsetLeft), behavior: motion ? 'smooth' : 'auto' });
  prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
  list.addEventListener('scroll', update, { passive: true }); new ResizeObserver(update).observe(list);
});

/* Why Choose cards */
$$('[data-why]').forEach((root) => {
  const cards = $$('.why-card', root);
  const wide = matchMedia('(min-width: 992px)');
  const pick = (card) => cards.forEach((c) => { c.classList.toggle('active', c === card); $('button', c).setAttribute('aria-expanded', !wide.matches || c === card); });
  cards.forEach((c) => c.addEventListener('click', () => pick(c)));
  const reset = () => pick($('.why-card.active', root) || cards[0]);
  wide.addEventListener('change', reset); reset();
});

/* FAQ */
$$('.faq button').forEach((b) => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  $$('button', b.closest('.faq')).forEach((o) => o.setAttribute('aria-expanded', o === b && open));
}));

/* Hover disc that drifts with the cursor */
if (motion && matchMedia('(hover: hover)').matches) {
  $$('[data-drift]').forEach((el) => el.addEventListener('pointermove', (e) => {
    const b = el.getBoundingClientRect(), d = +el.dataset.drift;
    el.style.setProperty('--dx', `${((e.clientX - b.left) / b.width - 0.5) * 2 * d}px`);
    el.style.setProperty('--dy', `${((e.clientY - b.top) / b.height - 0.5) * 2 * d}px`);
  }));
}

/* Looping clips download and play only while they are on screen */
if (motion) {
  const clips = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => (isIntersecting ? target.play().catch(() => {}) : target.pause())));
  $$('video[data-loop]').forEach((v) => clips.observe(v));
}

/* Video window */
const dialog = $('#video');
if (dialog) {
  const frame = $('.video-frame', dialog), id = dialog.dataset.id, clip = $('video', dialog);
  $$('[data-video]').forEach((b) => b.addEventListener('click', () => {
    if (id) frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="Showreel" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    dialog.showModal();
    clip?.play().catch(() => {});
  }));
  dialog.addEventListener('close', () => { if (id) frame.innerHTML = ''; clip?.pause(); });
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-close]')) dialog.close(); });
}

/* Forms */
$$('form[data-form]').forEach((form) => {
  const status = $('.form-status', form), button = $('button[type=submit]', form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const say = (text, ok) => { status.textContent = text; status.dataset.ok = ok; };
    const url = form.dataset.endpoint;
    if (!url) return say(`This form is not connected yet. Please write to ${form.dataset.email} instead.`, false);
    button.disabled = true; say('Sending…', true);
    try {
      const data = new FormData(form), body = Object.fromEntries(data);
      if (data.getAll('services').length) body.services = data.getAll('services').join(', ');
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: form.dataset.form, ...body }) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); say('Thank you. Your message has been sent.', true);
    } catch { say(`Something went wrong. Please try again, or write to ${form.dataset.email}.`, false); }
    button.disabled = false;
  });
});
