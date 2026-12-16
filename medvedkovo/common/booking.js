/* Бронирование: общая логика для обоих вариантов.
   Цены и условия: сайт базы и группа ВК, 15.12.2026. Заявки в прототипе никуда не отправляются. */
(() => {
  const N = ' ';
  const HOUSES = {
    dom: { name: 'Домик с баней', area: '40' + N + 'м²', price: 4000, base: 3, max: 5, in: '14:00', out: '11:00', dep: 'Залог 2' + N + '000' + N + '₽' },
    kot: { name: 'Семейный коттедж', area: '140' + N + 'м²', price: 6500, base: 6, max: 14, in: '15:00', out: '12:00', dep: 'Залог от 3' + N + '000' + N + '₽' },
  };
  const BANYA = { price: 3000, base: 4, hours: 4, extra: 500 };
  const EX_ADULT = 1000, EX_KID = 500;
  const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const MGEN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  const DAY = 864e5;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const same = (a, b) => a && b && a.getTime() === b.getTime();
  const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, N) + N + '₽';
  const fmt = d => d.getDate() + N + MGEN[d.getMonth()];
  const plural = (n, f) => f[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 1 : 2];
  const nightsWord = n => n + N + plural(n, ['сутки', 'суток', 'суток']);
  const guestsWord = n => n + N + plural(n, ['гость', 'гостя', 'гостей']);

  const state = { mode: 'dom', in: null, out: null, adults: 2, kids: 0, babies: 0, banya: false, hours: 4, part: 'Вечер',
    month: new Date(today.getFullYear(), today.getMonth(), 1) };
  const subs = [];
  const set = p => { Object.assign(state, p); fix(); subs.forEach(f => f()); };
  const fix = () => { if (state.mode === 'banya') state.out = null; };

  const isPeak = d => { // ночь на выходной или новогодние дни: цена по запросу
    const w = d.getDay(), m = d.getMonth(), n = d.getDate();
    return w === 5 || w === 6 || (m === 11 && n >= 30) || (m === 0 && n <= 8);
  };
  const banyaCost = people => BANYA.price + Math.max(0, people - BANYA.base) * BANYA.extra + (state.hours - BANYA.hours) * BANYA.extra;

  function quote() {
    const people = state.adults + state.kids, lines = [];
    if (state.mode === 'banya') {
      lines.push(['Баня, до 4 часов и до 4 гостей', BANYA.price]);
      const g = Math.max(0, people - BANYA.base), h = state.hours - BANYA.hours;
      if (g) lines.push(['Ещё ' + guestsWord(g), g * BANYA.extra]);
      if (h) lines.push(['Продление, ' + h + N + 'ч', h * BANYA.extra]);
      return { lines, total: banyaCost(people), peak: state.in && [0, 6].includes(state.in.getDay()), ready: !!state.in };
    }
    const H = HOUSES[state.mode];
    const n = state.in && state.out ? Math.round((state.out - state.in) / DAY) : 0;
    const k = n || 1;
    const exA = Math.max(0, state.adults - H.base);
    const exK = Math.max(0, state.kids - Math.max(0, H.base - state.adults));
    const perDay = H.price + exA * EX_ADULT + exK * EX_KID;
    lines.push([H.name + (n ? ', ' + nightsWord(n) : ', сутки'), H.price * k]);
    if (exA + exK) lines.push(['Доплата: ещё ' + guestsWord(exA + exK), (exA * EX_ADULT + exK * EX_KID) * k]);
    let total = perDay * k, promo = false;
    if (n >= 3) {
      const y = state.in.getFullYear();
      if (state.in >= new Date(y, 9, 1) && state.out <= new Date(y, 11, 30)) { promo = true; total -= perDay; lines.push(['Акция 3=2: третьи сутки в подарок', -perDay]); }
    }
    if (state.banya) { const b = banyaCost(people); total += b; lines.push(['Русская баня, до 4 часов', b]); }
    let peak = false;
    for (let i = 0; i < n; i++) if (isPeak(add(state.in, i))) peak = true;
    return { lines, total, peak, promo, n, ready: n > 0, over: people > H.max };
  }

  function pick(d) {
    if (state.mode === 'banya') return set({ in: d, out: null });
    if (!state.in || state.out || d <= state.in) set({ in: d, out: null });
    else set({ out: d });
  }

  function calendar(root, months) {
    const draw = () => {
      const focused = root.contains(document.activeElement) ? document.activeElement.dataset.k : null;
      const minM = new Date(today.getFullYear(), today.getMonth(), 1);
      let h = '<div class="cal-nav"><button type="button" data-k="prev" aria-label="Предыдущий месяц"' + (state.month <= minM ? ' disabled' : '') + '><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<button type="button" data-k="next" aria-label="Следующий месяц"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="cal-months">';
      for (let i = 0; i < months; i++) {
        const m = new Date(state.month.getFullYear(), state.month.getMonth() + i, 1);
        const shift = (m.getDay() + 6) % 7, last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
        h += '<div class="cal-month"><p class="cal-title">' + MONTHS[m.getMonth()] + ' ' + m.getFullYear() + '</p><div class="cal-grid"><i>пн</i><i>вт</i><i>ср</i><i>чт</i><i>пт</i><i>сб</i><i>вс</i>' + '<span></span>'.repeat(shift);
        for (let n = 1; n <= last; n++) {
          const d = new Date(m.getFullYear(), m.getMonth(), n), off = d < today;
          const c = [];
          if (same(d, state.in)) c.push('is-in'); if (same(d, state.out)) c.push('is-out');
          if (state.in && state.out && d > state.in && d < state.out) c.push('is-mid');
          if (state.in && state.out) c.push('has-range');
          if ([0, 6].includes(d.getDay())) c.push('is-we');
          const on = c.includes('is-in') || c.includes('is-out');
          h += '<button type="button" data-k="' + d.getTime() + '" class="' + c.join(' ') + '"' + (off ? ' disabled' : '') + ' aria-pressed="' + on + '" aria-label="' + fmt(d) + '">' + n + '</button>';
        }
        h += '</div></div>';
      }
      root.innerHTML = h + '</div>';
      if (focused) root.querySelector('[data-k="' + focused + '"]')?.focus({ preventScroll: true });
    };
    root.addEventListener('click', e => {
      const b = e.target.closest('button[data-k]'); if (!b) return;
      const k = b.dataset.k;
      if (k === 'prev' || k === 'next') set({ month: new Date(state.month.getFullYear(), state.month.getMonth() + (k === 'next' ? 1 : -1), 1) });
      else pick(new Date(+k));
    });
    subs.push(draw); draw();
  }

  const datesText = () => {
    if (!state.in) return state.mode === 'banya' ? 'Выберите день' : 'Выберите даты';
    if (state.mode === 'banya') return fmt(state.in);
    return state.out ? fmt(state.in) + ' - ' + fmt(state.out) : fmt(state.in) + ' - выезд?';
  };
  const stepper = (key, label, note, min, max) =>
    '<div class="step"><span class="step-l">' + label + (note ? '<small>' + note + '</small>' : '') + '</span>' +
    '<button type="button" data-step="' + key + '" data-d="-1" data-min="' + min + '" data-max="' + max + '" aria-label="' + label + ': меньше"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>' +
    '<output data-val="' + key + '"></output>' +
    '<button type="button" data-step="' + key + '" data-d="1" data-min="' + min + '" data-max="' + max + '" aria-label="' + label + ': больше"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg></button></div>';

  function bindCommon(root) {
    root.addEventListener('click', e => {
      const s = e.target.closest('[data-step]');
      if (s) { const k = s.dataset.step; set({ [k]: Math.min(+s.dataset.max, Math.max(+s.dataset.min, state[k] + +s.dataset.d)) }); }
      const m = e.target.closest('[data-mode]');
      if (m) set({ mode: m.dataset.mode });
    });
    const draw = () => {
      root.querySelectorAll('[data-val]').forEach(o => { o.textContent = state[o.dataset.val]; });
      root.querySelectorAll('[data-step]').forEach(b => { const v = state[b.dataset.step]; b.disabled = +b.dataset.d < 0 ? v <= +b.dataset.min : v >= +b.dataset.max; });
      root.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === state.mode));
      root.querySelectorAll('[data-only]').forEach(x => { x.hidden = (x.dataset.only === 'banya') !== (state.mode === 'banya'); });
    };
    subs.push(draw); draw();
  }

  function quick(root) {
    root.innerHTML =
      '<div class="q-field q-mode"><label for="q-mode">Что бронируем</label><select id="q-mode"><option value="dom">Домик с баней, до 5 гостей</option><option value="kot">Коттедж, до 14 гостей</option><option value="banya">Только баня</option></select></div>' +
      '<div class="q-field q-dates"><span id="q-dl">Даты</span><button type="button" class="q-open" aria-expanded="false" aria-labelledby="q-dl q-dv"><b id="q-dv"></b></button><div class="q-pop" hidden></div></div>' +
      '<div class="q-field q-guests">' + stepper('adults', 'Гости', '', 1, 14) + '</div>' +
      '<button type="button" class="btn q-go"></button>';
    const sel = root.querySelector('select'), open = root.querySelector('.q-open'), pop = root.querySelector('.q-pop');
    sel.onchange = () => set({ mode: sel.value });
    const show = v => { pop.hidden = !v; open.setAttribute('aria-expanded', v); };
    open.onclick = () => show(pop.hidden);
    document.addEventListener('click', e => { if (!pop.hidden && e.isTrusted && !e.composedPath().includes(pop) && !e.composedPath().includes(open)) show(false); });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { show(false); open.focus(); } });
    calendar(pop, 1); bindCommon(root);
    root.querySelector('.q-go').onclick = () => { if (!quote().ready) return show(true); show(false); go(); };
    const draw = () => {
      sel.value = state.mode; root.querySelector('#q-dv').textContent = datesText();
      const q = quote(); root.querySelector('.q-go').textContent = q.ready ? (q.peak ? 'От ' : '') + rub(q.total) + ', дальше' : 'Узнать цену';
      if (q.ready && !pop.hidden) setTimeout(() => show(false), 260);
    };
    subs.push(draw); draw();
  }

  function full(root) {
    root.innerHTML =
      '<div class="b-main"><div class="b-modes" role="group" aria-label="Что бронируем">' +
      '<button type="button" data-mode="dom"><b>Домик с баней</b><span>до 5 гостей, от ' + rub(4000) + '</span></button>' +
      '<button type="button" data-mode="kot"><b>Коттедж</b><span>до 14 гостей, от ' + rub(6500) + '</span></button>' +
      '<button type="button" data-mode="banya"><b>Только баня</b><span>4 часа, от ' + rub(3000) + '</span></button></div>' +
      '<div class="b-cal"></div>' +
      '<div class="b-steps">' + stepper('adults', 'Взрослые', '', 1, 14) + stepper('kids', 'Дети', 'от 3 лет', 0, 10) +
      '<div data-only="dom">' + stepper('babies', 'Малыши', 'до 3 лет, бесплатно', 0, 4) + '</div>' +
      '<div data-only="banya">' + stepper('hours', 'Часы', 'минимальный тариф до 4 часов', 4, 10) + '</div></div>' +
      '<label class="b-check" data-only="dom"><input type="checkbox" id="b-banya"><span>Истопить русскую баню<small>от ' + rub(3000) + ', до 4 часов. Травяной чай и ароматное саше в подарок</small></span></label>' +
      '<fieldset class="b-part" data-only="banya"><legend>Когда удобно</legend>' + ['Утро', 'День', 'Вечер'].map(p => '<label><input type="radio" name="part" value="' + p + '"' + (p === 'Вечер' ? ' checked' : '') + '><span>' + p + '</span></label>').join('') + '</fieldset></div>' +
      '<form class="b-side" novalidate><p class="b-head"></p><p class="b-when"></p><div class="b-warn" role="status"></div><dl class="b-lines"></dl><p class="b-total"><span>Предварительно</span><b></b></p><p class="b-note"></p>' +
      '<div class="b-f"><label for="b-name">Как вас зовут</label><input id="b-name" name="name" autocomplete="name"><em class="err"></em></div>' +
      '<div class="b-f"><label for="b-tel">Телефон</label><input id="b-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7"><em class="err"></em></div>' +
      '<button class="btn" type="submit">Отправить заявку</button><p class="b-demo">Это прототип: заявка никуда не уходит.</p></form>';
    calendar(root.querySelector('.b-cal'), 2); bindCommon(root);
    const $ = s => root.querySelector(s), form = $('form');
    $('#b-banya').onchange = e => set({ banya: e.target.checked });
    root.querySelectorAll('[name=part]').forEach(r => r.onchange = () => set({ part: r.value }));
    $('.b-warn').addEventListener('click', e => { if (e.target.closest('button')) set({ mode: 'kot' }); });
    const draw = () => {
      const q = quote(), b = state.mode === 'banya', H = HOUSES[state.mode];
      $('#b-banya').checked = state.banya;
      $('.b-head').textContent = b ? 'Русская баня на дровах' : H.name + ', ' + H.area;
      $('.b-when').textContent = !state.in ? datesText() + ' в календаре' : b ? fmt(state.in) + ', ' + state.part.toLowerCase() : state.out ? 'Заезд ' + fmt(state.in) + ' с ' + H.in + ', выезд ' + fmt(state.out) + ' до ' + H.out : 'Заезд ' + fmt(state.in) + '. Теперь выберите день выезда';
      const key = q.over ? state.mode : '';
      if ($('.b-warn').dataset.key !== key) {
        $('.b-warn').dataset.key = key;
        $('.b-warn').innerHTML = !q.over ? '' : state.mode === 'dom' ? 'В домике помещаются 5 гостей. Вашей компании подойдёт коттедж. <button type="button">Выбрать коттедж</button>' : 'В коттедже помещаются 14 гостей. Для большей компании позвоните: подберём два дома.';
      }
      $('.b-lines').innerHTML = q.lines.map(l => '<div><dt>' + l[0] + '</dt><dd>' + (l[1] < 0 ? '-' + N + rub(-l[1]) : rub(l[1])) + '</dd></div>').join('');
      $('.b-total b').textContent = (q.peak || !q.ready ? 'от ' : '') + rub(q.total);
      $('.b-note').textContent = (q.peak ? 'В выходные и праздники цена выше, администратор назовёт точную сумму. ' : '') + (b ? 'Полотенца, простыни, шапочки и тапочки включены.' : H.dep + ', возвращается после выезда. Баня оплачивается отдельно.');
    };
    subs.push(draw); draw();
    const err = (id, t) => { const i = $(id); i.setAttribute('aria-invalid', !!t); i.parentNode.querySelector('.err').textContent = t; return !!t; };
    form.addEventListener('input', e => e.target.id && err('#' + e.target.id, ''));
    form.onsubmit = e => {
      e.preventDefault();
      const q = quote(), tel = form.tel.value.replace(/\D/g, '');
      if (!q.ready) { $('.b-when').classList.remove('shake'); void $('.b-when').offsetWidth; $('.b-when').classList.add('shake'); $('.b-cal').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      if (q.over) return $('.b-warn').scrollIntoView({ block: 'center', behavior: 'smooth' });
      const a = err('#b-name', form.name.value.trim() ? '' : 'Напишите имя, чтобы мы знали, как обращаться');
      const t = err('#b-tel', tel.length >= 11 ? '' : 'Проверьте номер: нужно 11 цифр');
      if (a || t) return (a ? $('#b-name') : $('#b-tel')).focus();
      const when = $('.b-when').textContent, head = $('.b-head').textContent, sum = $('.b-total b').textContent;
      form.innerHTML = '<div class="b-done" tabindex="-1"><svg viewBox="0 0 48 48"><path d="M10 25l10 10 19-22"/></svg><h3>Заявка собрана</h3><p></p><p>На настоящем сайте администратор получит её и позвонит, чтобы подтвердить даты и цену.</p><button type="button" class="btn">Собрать другую</button></div>';
      form.querySelector('p').textContent = head + '. ' + when + '. ' + sum + '.';
      subs.splice(subs.indexOf(draw), 1);
      form.querySelector('.b-done').focus(); form.querySelector('button').onclick = () => location.reload();
    };
  }

  // окно бронирования поверх сайта: та же форма переезжает в окно и возвращается на место
  const dlg = document.querySelector('#b-dlg');
  if (dlg) {
    const form = document.querySelector('#booking'), home = form.parentNode;
    dlg.querySelector('.b-x').onclick = () => dlg.close();
    let down = null; dlg.addEventListener('pointerdown', e => { down = e.target; });
    dlg.addEventListener('click', e => { if (e.target === dlg && down === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { home.append(form); home.style.minHeight = ''; document.documentElement.classList.remove('locked'); });
    dlg.openBooking = () => { if (dlg.open) return; home.style.minHeight = home.offsetHeight + 'px'; dlg.append(form); document.documentElement.classList.add('locked'); dlg.showModal(); dlg.scrollTop = 0; };
  }
  function go() { if (dlg) return dlg.openBooking(); document.querySelector('#bron')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault(); const m = b.dataset.book; set(m === '+banya' ? { mode: state.mode === 'banya' ? 'dom' : state.mode, banya: true } : m ? { mode: m } : {}); go();
  });
  const q = document.querySelector('#quick'), f = document.querySelector('#booking');
  if (q) quick(q); if (f) full(f);
  window.Booking = { state, set, subscribe: f => subs.push(f), rub, banyaCost };
})();
