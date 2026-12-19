// All interactive behaviour. Every page reads and works without it.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

// Nav bar tucks away on scroll down and returns on scroll up.
const bar = $('[data-bar]');
if (bar) {
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    bar.classList.toggle('is-hidden', y > last && y > 240 && !bar.contains(document.activeElement));
    last = y;
  }, { passive: true });
  bar.addEventListener('focusin', () => bar.classList.remove('is-hidden'));
}
// Close the mobile menu after a link is picked.
$$('.menu a').forEach((a) => a.addEventListener('click', () => $('.menu')?.toggleAttribute('open', false)));

// The WhatsApp button steps aside while the footer is on screen, and on phones
// while drawings are on screen, so it never covers a sheet.
const wa = $('.wa');
const foot = $('.foot');
if (wa && foot) {
  const phone = matchMedia('(max-width: 40rem)');
  const over = new Set<Element>();
  const update = () => wa.classList.toggle('is-away', [...over].some((t) => t === foot || phone.matches));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? over.add(e.target) : over.delete(e.target)));
    update();
  });
  [foot, ...$$('[data-wa-away]')].forEach((t) => io.observe(t));
  phone.addEventListener('change', update);
}

// Filter chips: plain anchors without script; with script they filter in place and update the hash.
const chips = $$<HTMLAnchorElement>('[data-filter]');
if (chips.length) {
  const rows = $$('[data-cats]');
  const live = $('[data-filter-count]');
  const apply = (f: string) => {
    chips.forEach((c) => c.setAttribute('aria-current', String(c.dataset.filter === f)));
    rows.forEach((r) => { r.hidden = f !== 'all' && !r.dataset.cats!.split(' ').includes(f); });
    const n = rows.filter((r) => !r.hidden).length;
    if (live) live.textContent = `${n} project${n === 1 ? '' : 's'} shown`;
  };
  chips.forEach((c) => c.addEventListener('click', (e) => {
    e.preventDefault();
    const f = c.dataset.filter!;
    apply(f);
    history.replaceState(null, '', f === 'all' ? `${location.pathname}#work` : c.getAttribute('href')!);
  }));
  const fromHash = chips.find((c) => c.getAttribute('href') === location.hash);
  if (fromHash) apply(fromHash.dataset.filter!);
}

// Tabs (MEK variations, Today and Proposed): without script every panel shows in order.
$$('[data-tabs]').forEach((box) => {
  const tabs = $$<HTMLButtonElement>('[role="tab"]', box);
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);
  box.classList.add('is-live');
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
      panels[j].hidden = i !== j;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const k = e.key;
      const j = k === 'ArrowRight' ? (i + 1) % n : k === 'ArrowLeft' ? (i - 1 + n) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
      if (j >= 0) { e.preventDefault(); select(j, true); }
    });
  });
  select(0);
});

// Before and after slider on a native range input.
$$('[data-compare]').forEach((box) => {
  const r = $<HTMLInputElement>('input[type="range"]', box)!;
  const set = () => box.style.setProperty('--pos', `${r.value}%`);
  r.addEventListener('input', set);
  set();
});

// Lightbox and drawing viewer share one dialog. Links open the raw file without script.
const dlg = $<HTMLDialogElement>('#viewer');
if (dlg) {
  const stage = $('.viewer__stage', dlg)!;
  const img = $<HTMLImageElement>('.viewer__img', dlg)!;
  const cap = $('.viewer__cap', dlg)!;
  const full = $<HTMLAnchorElement>('.viewer__full', dlg)!;
  const zoomBar = $('.viewer__zoom', dlg)!;
  let group: HTMLAnchorElement[] = [];
  let idx = 0, scale = 1, tx = 0, ty = 0;
  const isDrawing = () => dlg.classList.contains('is-drawing');
  const paint = () => { img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`; };
  const reset = () => { scale = 1; tx = 0; ty = 0; paint(); };
  const show = (i: number) => {
    idx = (i + group.length) % group.length;
    const a = group[idx];
    dlg.classList.toggle('is-drawing', a.dataset.kind === 'drawing');
    img.src = a.href;
    img.alt = a.dataset.alt || '';
    cap.innerHTML = a.dataset.caption || '';
    full.href = a.href;
    full.hidden = !isDrawing();
    zoomBar.hidden = !isDrawing();
    $$('.viewer__nav', dlg).forEach((b) => { b.hidden = group.length < 2; });
    reset();
  };
  $$<HTMLAnchorElement>('[data-view]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    group = $$<HTMLAnchorElement>(`[data-view="${a.dataset.view}"]`);
    dlg.showModal();
    show(group.indexOf(a));
  }));
  const zoomBy = (f: number) => {
    scale = Math.min(6, Math.max(1, scale * f));
    if (scale === 1) { tx = 0; ty = 0; }
    paint();
  };
  $('.viewer__close', dlg)!.addEventListener('click', () => dlg.close());
  $('.viewer__prev', dlg)!.addEventListener('click', () => show(idx - 1));
  $('.viewer__next', dlg)!.addEventListener('click', () => show(idx + 1));
  $('[data-zoom="in"]', dlg)!.addEventListener('click', () => zoomBy(1.4));
  $('[data-zoom="out"]', dlg)!.addEventListener('click', () => zoomBy(1 / 1.4));
  $('[data-zoom="reset"]', dlg)!.addEventListener('click', reset);
  dlg.addEventListener('keydown', (e) => {
    if (scale === 1 && e.key === 'ArrowRight') show(idx + 1);
    if (scale === 1 && e.key === 'ArrowLeft') show(idx - 1);
    if (isDrawing() && (e.key === '+' || e.key === '=')) zoomBy(1.4);
    if (isDrawing() && e.key === '-') zoomBy(1 / 1.4);
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // Wheel and pinch zoom, drag to pan (drawings); swipe between pictures (photos).
  stage.addEventListener('wheel', (e) => {
    if (!isDrawing()) return;
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15);
  }, { passive: false });
  const pts = new Map<number, PointerEvent>();
  let startDist = 0, startScale = 1, sx = 0, sy = 0, downX = 0;
  stage.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, e);
    stage.setPointerCapture(e.pointerId);
    sx = e.clientX - tx; sy = e.clientY - ty; downX = e.clientX;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      startDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      startScale = scale;
    }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, e);
    if (!isDrawing()) return;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      scale = Math.min(6, Math.max(1, startScale * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / startDist));
      paint();
    } else if (scale > 1) {
      tx = e.clientX - sx; ty = e.clientY - sy;
      paint();
    }
  });
  const up = (e: PointerEvent) => {
    if (pts.size === 1 && !isDrawing() && group.length > 1) {
      const dx = e.clientX - downX;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    }
    pts.delete(e.pointerId);
  };
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
}
