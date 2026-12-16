(() => {
  const root = document.documentElement, sw = document.querySelector('.season'), top = document.querySelector('.top'), mbar = document.querySelector('.mbar');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => { const z = root.dataset.season === 'zima'; sw.setAttribute('aria-checked', z); document.querySelector('meta[name=theme-color]').content = z ? '#0c2229' : '#12281c'; air.reset(); };

  // фото нового сезона подгружаем до смены, чтобы круг не открывал пустые места
  const ready = s => Promise.race([
    Promise.all([...document.querySelectorAll('img.' + s + ', .strip.' + s + ' img')].filter(i => { const r = i.closest('section').getBoundingClientRect(); return r.top < innerHeight * 1.2 && r.bottom > -200; })
      .map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); })), new Promise(r => setTimeout(r, 900))]);
  let busy = false;
  sw.addEventListener('click', async () => {
    if (busy) return; busy = true;
    const s = root.dataset.season === 'zima' ? 'leto' : 'zima';
    await ready(s);
    const b = sw.getBoundingClientRect();
    root.style.setProperty('--tx', b.left + b.width / 2 + 'px'); root.style.setProperty('--ty', b.top + b.height / 2 + 'px');
    const apply = () => { root.dataset.season = s; sync(); sw.dispatchEvent(new Event('season')); };
    if (document.startViewTransition && !calm.matches) { const t = document.startViewTransition(apply); t.finished.finally(() => { busy = false; }); }
    else { apply(); busy = false; }
  });

  // зимой снег, летом тополиный пух и вечерние мошки в свете заката
  const air = (() => {
    const c = document.querySelector('.air'), x = c.getContext('2d'); let W, H, p = [], on = true, raf = 0, last = 0;
    const size = () => { const d = Math.min(devicePixelRatio, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const reset = () => { const z = root.dataset.season === 'zima', n = z ? Math.round(Math.min(170, W / 8)) : Math.round(Math.min(34, W / 30));
      p = Array.from({ length: n }, () => { const k = Math.random(); return { x: Math.random() * W, y: z ? Math.random() * H : H * (.3 + Math.random() * .6), r: z ? .7 + k * k * 3 : .8 + k * 1.4, v: z ? 16 + k * 42 : 3 + k * 7, f: Math.random() * 6.3, z }; }); };
    const frame = t => {
      raf = 0; const dt = Math.min(.05, (t - last) / 1000); last = t; x.clearRect(0, 0, W, H);
      for (const o of p) {
        o.f += dt * (o.z ? .9 : 1.5); o.x += Math.sin(o.f) * (o.z ? 11 : 16) * dt; o.y += (o.z ? o.v : Math.cos(o.f * .7) * o.v) * dt;
        if (o.y > H + 5) { o.y = -5; o.x = Math.random() * W; }
        x.globalAlpha = o.z ? .3 + o.r / 6 : .25 + .4 * (1 + Math.sin(o.f * 2)) / 2; x.fillStyle = o.z ? '#fff' : '#ffe9b0'; x.beginPath(); x.arc(o.x, o.y, o.r, 0, 7); x.fill();
      }
      if (on) raf = requestAnimationFrame(frame);
    };
    const run = () => { if (on && !raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; run(); }).observe(c);
    new ResizeObserver(() => { size(); reset(); }).observe(c);
    size(); reset(); run(); return { reset };
  })();

  const scroll = () => { top.classList.toggle('solid', scrollY > 60); mbar.classList.toggle('on', scrollY > innerHeight * .9); };
  addEventListener('scroll', scroll, { passive: true }); scroll(); sync();

  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    const s = [...document.querySelectorAll('.strip')].find(e => e.offsetParent); s.scrollBy({ left: +b.dataset.go * innerWidth * .6, behavior: calm.matches ? 'auto' : 'smooth' });
  });
  // акция: сама считает оставшиеся дни и исчезает после срока
  document.querySelectorAll('[data-until]').forEach(e => {
    const end = new Date(e.dataset.until + 'T23:59'), n = Math.floor((end - new Date()) / 864e5), d = e.querySelector('.pr-d');
    if (n < 0) { e.hidden = true; return; }
    if (!n) { d.querySelector('b').remove(); d.querySelector('span').textContent = 'Сегодня последний день'; d.hidden = false; return; }
    const w = n % 10 === 1 && n % 100 !== 11 ? ['остался', 'день'] : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ['осталось', 'дня'] : ['осталось', 'дней'];
    d.querySelector('b').textContent = n; d.querySelector('span').textContent = w[1] + ' ' + w[0]; d.hidden = false;
  });

  // листание фото домиков: стрелки, миниатюры, свайп
  const sliders = [...document.querySelectorAll('.house')].map(h => {
    const tr = h.querySelector('.sl-track'), num = h.querySelector('.sl-n'), vis = s => [...h.querySelectorAll(s)].filter(e => !e.classList.contains(root.dataset.season === 'zima' ? 'leto' : 'zima'));
    const imgs = () => vis('.sl-track img'); let cur = 0, near = false;
    const load = () => { if (near) { const l = imgs(), n = l.length; [cur, cur + 1, cur - 1].forEach(i => { l[(i + n) % n].loading = 'eager'; }); } };
    // лента сдвигается целиком на одно фото, без прокрутки браузера: на телефоне ничего не дёргается
    const go = (i, jump) => {
      const n = imgs().length, to = (i + n) % n;
      tr.classList.toggle('still', !!jump || Math.abs(to - cur) > 1); cur = to; tr.style.transform = `translate3d(${-100 * to}%,0,0)`;
      num.textContent = to + 1 + ' / ' + n; vis('.th button').forEach((b, k) => b.setAttribute('aria-current', k === to)); load();
    };
    h.querySelector('.prev').onclick = () => go(cur - 1); h.querySelector('.next').onclick = () => go(cur + 1);
    h.querySelectorAll('.th button').forEach(b => b.onclick = () => go(vis('.th button').indexOf(b)));
    tr.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(cur + d); } });
    // свайп пальцем или мышью
    let g = null;
    tr.addEventListener('dragstart', e => e.preventDefault());
    tr.addEventListener('pointerdown', e => { if (e.isPrimary && !e.button) g = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0, on: false }; else g = null; });
    tr.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return;
      const d = e.clientX - g.x;
      if (!g.on) { if (Math.abs(d) < 8 || Math.abs(d) < Math.abs(e.clientY - g.y)) return; g.on = true; tr.setPointerCapture(g.id); tr.classList.add('still'); }
      g.d = d; const edge = (!cur && d > 0) || (cur === imgs().length - 1 && d < 0);
      tr.style.transform = `translate3d(calc(${-100 * cur}% + ${edge ? d / 4 : d}px),0,0)`;
    });
    const end = e => {
      if (!g || e.pointerId !== g.id) return; const { on, d } = g; g = null; if (!on) return;
      const to = cur + (e.type === 'pointerup' && Math.abs(d) > 45 ? -Math.sign(d) : 0); go(Math.max(0, Math.min(imgs().length - 1, to)));
    };
    tr.addEventListener('pointerup', end); tr.addEventListener('pointercancel', end);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { near = true; load(); o.disconnect(); } }, { rootMargin: '600px' }).observe(h);
    const reset = () => go(0, true); reset();
    return reset;
  });
  sw.addEventListener('season', () => sliders.forEach(f => f()));
})();
