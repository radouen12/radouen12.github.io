(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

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
    size(); addEventListener('resize', size);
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
