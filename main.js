(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* one consistent line-icon set (Lucide paths, ISC licence) instead of emojis */
  const I = {
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    edit: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    type: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4"/>',
    calendar: '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8Z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 10.5l-6.1 1.7L12 18l-1.9-5.8L4 10.5l6.1-1.7z"/>',
    arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || ''}</svg>`;
  $$('[data-i]').forEach((el) => { el.innerHTML = svg(el.dataset.i); });

  /* nav: solid on scroll, mobile menu, active link, progress bar */
  const nav = $('.nav'), bar = $('.progress');
  const links = $$('.nav nav a[href^="#"]');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 30);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    let cur = '';
    links.forEach((a) => { const s = $(a.getAttribute('href')); if (s && s.offsetTop - 140 <= y) cur = a; });
    links.forEach((a) => a.classList.toggle('on', a === cur));
    // timeline line grows with scroll
    const tl = $('.timeline');
    if (tl) { const r = tl.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height)); $('.line span').style.height = p * 100 + '%'; }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('.menu').addEventListener('click', () => nav.classList.toggle('open'));
  links.forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target)) nav.classList.remove('open'); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') nav.classList.remove('open'); });

  /* theme toggle (light by default), circular reveal where View Transitions exist */
  const root = document.documentElement, tbtn = $('.theme');
  const setTheme = (t) => { root.dataset.theme = t; localStorage.setItem('theme', t); $('meta[name="theme-color"]').content = t === 'dark' ? '#08091a' : '#f6f5ff'; };
  tbtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduce) return setTheme(next);
    const r = tbtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => setTheme(next)).ready.then(() => {
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] }, { duration: 700, easing: 'cubic-bezier(.2,.75,.2,1)', pseudoElement: '::view-transition-new(root)' });
    });
  });

  /* hero name: letter by letter */
  let ci = 0;
  $$('[data-split]').forEach((el) => {
    const t = el.textContent; el.textContent = ''; el.setAttribute('aria-label', t);
    [...t].forEach((c) => { const s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.textContent = c === ' ' ? ' ' : c; s.style.animationDelay = (0.25 + ci++ * 0.045) + 's'; el.appendChild(s); });
  });
  // one continuous gradient across the gradient word: each letter shows its own slice of it
  const sliceGrad = () => $$('.grad[data-split]').forEach((el) => {
    const w = el.getBoundingClientRect().width;
    $$('.ch', el).forEach((s) => { s.style.backgroundSize = w + 'px 100%'; s.style.backgroundPosition = -s.offsetLeft + 'px 0'; });
  });
  document.fonts.ready.then(sliceGrad); addEventListener('resize', sliceGrad);

  /* section titles: word by word */
  $$('.words').forEach((h) => {
    const words = h.textContent.trim().split(/\s+/); h.textContent = '';
    words.forEach((w, i) => { const o = document.createElement('span'); o.className = 'wd'; const n = document.createElement('span'); n.textContent = w; n.style.setProperty('--i', i); o.appendChild(n); h.appendChild(o); h.appendChild(document.createTextNode(' ')); });
  });

  /* magnetic buttons */
  if (!reduce && matchMedia('(hover: hover)').matches) $$('.btn, .btn-sm').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* hero photo parallax */
  const pic = $('.hero-pic');
  if (pic && !reduce && matchMedia('(hover: hover)').matches) $('.hero').addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    pic.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  /* spotlight border: every surface knows where the cursor is */
  if (matchMedia('(hover: hover)').matches) $$('.tile, .pcard, .box, .plat, .band, .cmsx-panel').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));
  // the CMS panel is created below, so bind it after
  const bindGlow = (c) => c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });

  /* GEO tile: the AI answer types itself, again and again */
  $$('.typing').forEach((el) => {
    const full = el.dataset.text; let i = 0, started = false;
    // reserve the height of the full answer so typing never pushes the page
    const fit = () => { el.style.minHeight = ''; const keep = el.textContent; el.textContent = full; el.style.minHeight = el.offsetHeight + 'px'; el.textContent = keep; };
    el.style.display = 'block'; fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
    const run = () => { el.textContent = full.slice(0, i); if (i < full.length) { i++; setTimeout(run, 28); } else setTimeout(() => { i = 0; run(); }, 3500); };
    if (reduce) { el.textContent = full; return; }
    new IntersectionObserver(([e], o) => { if (e.isIntersecting && !started) { started = true; o.disconnect(); run(); } }, { threshold: .4 }).observe(el);
  });

  /* fekra CMS: turn the cards into an interactive explorer (auto-plays, pauses on hover) */
  $$('.cms').forEach((cms) => {
    const items = $$('.cm', cms).map((c) => ({ ic: $('.cm-ic', c).innerHTML, t: $('h4', c).textContent, d: $('p:not(.easy)', c).textContent, ez: $('.easy', c).textContent }));
    const box = document.createElement('div'); box.className = 'cmsx reveal';
    const list = document.createElement('div'); list.className = 'cmsx-list'; list.setAttribute('role', 'tablist');
    const panel = document.createElement('div'); panel.className = 'cmsx-panel'; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-live', 'polite');
    const btns = items.map((it, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab');
      b.innerHTML = `<span class="e"></span><span class="t"></span><span class="pg"></span>`; $('.e', b).innerHTML = it.ic; $('.t', b).textContent = it.t; b.title = it.t;
      b.addEventListener('click', () => { show(i); restart(); }); list.appendChild(b); return b;
    });
    const tones = ['var(--a1)', 'var(--a2)', 'var(--a3)', 'var(--a4)'];
    let cur = -1, timer;
    function show(i) {
      cur = i; btns.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
      btns[i].querySelector('.pg').style.animation = 'none'; void btns[i].offsetWidth; btns[i].querySelector('.pg').style.animation = '';
      panel.style.setProperty('--tone', tones[i % 4]);
      const it = items[i];
      panel.innerHTML = `<div class="swap"><div class="big"></div><h4></h4><p class="d"></p><p class="ez"><b>Made easier</b><span></span></p></div><div class="num">${String(i + 1).padStart(2, '0')}</div>`;
      $('.big', panel).innerHTML = it.ic; $('h4', panel).textContent = it.t; $('.d', panel).textContent = it.d; $('.ez span', panel).textContent = it.ez;
      // scroll only the tab strip sideways; never the page (scrollIntoView moved the whole page on phones)
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: btns[i].offsetLeft - (list.clientWidth - btns[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    const DUR = 6000;
    let onScreen = false;
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; box.classList.toggle('off', !onScreen); }, { threshold: .5 }).observe(box);
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (onScreen && !box.classList.contains('paused')) show((cur + 1) % items.length); }, DUR); }
    box.style.setProperty('--dur', DUR / 1000 + 's');
    box.addEventListener('pointerenter', () => box.classList.add('paused'));
    box.addEventListener('pointerleave', () => box.classList.remove('paused'));
    box.append(list, panel); cms.replaceWith(box); bindGlow(panel);
    // the panel keeps the height of its tallest feature, so switching never moves the page
    const fitPanel = () => { panel.style.minHeight = ''; let max = 0; items.forEach((_, k) => { show(k); max = Math.max(max, panel.offsetHeight); }); panel.style.minHeight = max + 'px'; show(cur < 0 ? 0 : cur); };
    let pw = 0; const refit = () => { if (panel.offsetWidth !== pw) { pw = panel.offsetWidth; const c = cur; fitPanel(); show(c < 0 ? 0 : c); } };
    show(0); refit(); document.fonts.ready.then(() => { pw = 0; refit(); }); addEventListener('resize', refit);
    restart(); // .reveal on the box is picked up by the reveal observer below
  });

  /* cursor glow */
  const glow = $('.cursor-glow');
  if (!reduce) addEventListener('pointermove', (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

  /* count-up */
  const fmt = (n) => n.toLocaleString('en-US');
  const count = (el) => {
    const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1800;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + fmt(Math.round(end * e)) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(count);
    if (e.target.matches('[data-count]')) count(e.target);
    io.unobserve(e.target);
  }), { threshold: .18 });
  $$('.reveal, .words').forEach((el) => io.observe(el));
  // counters not inside a .reveal block
  $$('[data-count]').filter((el) => !el.closest('.reveal')).forEach((el) => io.observe(el));

  /* typed roles */
  const typed = $('.typed');
  if (typed) {
    const words = typed.dataset.words.split('|');
    if (reduce) typed.textContent = words[0];
    else {
      let w = 0, i = 0, del = false;
      const step = () => {
        const word = words[w];
        typed.textContent = word.slice(0, i);
        if (!del && i === word.length) { del = true; return setTimeout(step, 1700); }
        if (del && i === 0) { del = false; w = (w + 1) % words.length; }
        i += del ? -1 : 1;
        setTimeout(step, del ? 35 : 70);
      };
      step();
    }
  }

  /* card tilt + spotlight */
  if (!reduce && matchMedia('(hover: hover)').matches) $$('.tilt').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 7}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });

  /* pipeline: light each step in turn */
  const steps = $$('.step');
  if (steps.length && !reduce) { let k = 0; setInterval(() => { steps.forEach((s, i) => s.classList.toggle('lit', i === k)); k = (k + 1) % steps.length; }, 900); }

  /* hero network canvas */
  const cv = $('#net');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let W, H, pts = [], mouse = { x: -999, y: -999 };
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (W * H) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 }));
    };
    let lastW = 0; const onSize = () => { if (cv.clientWidth !== lastW) { lastW = cv.clientWidth; size(); } }; // mobile toolbars fire resize while scrolling
    onSize(); addEventListener('resize', onSize);
    cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
    const draw = () => {
      requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      const cs = getComputedStyle(document.documentElement), nd = cs.getPropertyValue('--net-dot').trim(), nl = cs.getPropertyValue('--net-line').trim();
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += dx / d * .9; p.y += dy / d * .9; }
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(${nl},${(1 - d / 130) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      for (const p of pts) { ctx.fillStyle = `rgba(${nd},.75)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    };
    draw();
  }
})();
