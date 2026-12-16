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
    const apply = () => { root.dataset.season = s; try { localStorage.sezon = s; } catch (e) {} sync(); sw.dispatchEvent(new Event('season')); };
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
    let cur = -1, lock = 0;
    const show = i => { if (i === cur) return; cur = i; num.textContent = i + 1 + ' / ' + vis('.sl-track img').length; vis('.th button').forEach((b, k) => b.setAttribute('aria-current', k === i)); const x = vis('.sl-track img')[i + 1]; if (x) x.loading = 'eager'; };
    const go = i => { const n = vis('.sl-track img').length, to = (i + n) % n, far = Math.abs(to - cur) > 1; lock = performance.now() + 700; show(to); tr.scrollTo({ left: to * tr.clientWidth, behavior: far || calm.matches ? 'instant' : 'smooth' }); };
    const upd = () => { if (performance.now() > lock) show(Math.round(tr.scrollLeft / tr.clientWidth)); };
    tr.addEventListener('scrollend', () => { lock = 0; upd(); });
    tr.addEventListener('scroll', upd, { passive: true });
    h.querySelector('.prev').onclick = () => go(cur - 1); h.querySelector('.next').onclick = () => go(cur + 1);
    h.querySelectorAll('.th button').forEach(b => b.onclick = () => go(vis('.th button').indexOf(b)));
    const reset = () => { tr.scrollTo({ left: 0, behavior: 'instant' }); cur = -1; upd(); }; reset();
    return reset;
  });
  sw.addEventListener('season', () => sliders.forEach(f => f()));
})();
