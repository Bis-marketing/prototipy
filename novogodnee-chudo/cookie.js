'use strict';

// Плашка про cookie и Яндекс Метрику. После «Понятно» больше не показывается.
(function () {
  const KEY = 'cookie-notice-ok';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { /* без localStorage показываем каждый раз */ }

  const style = document.createElement('style');
  style.textContent =
    '.cookie-notice{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:50;max-width:44rem;margin:auto;' +
    'display:flex;gap:1rem;align-items:center;flex-wrap:wrap;padding:.9rem 1.1rem;border-radius:1rem;' +
    'background:var(--shade,#0b225a);color:#e9f4ff;box-shadow:0 .6rem 2rem rgba(11,34,90,.35);font-size:.92rem;line-height:1.45}' +
    '.cookie-notice p{margin:0;flex:1 1 18rem;color:#e9f4ff}.cookie-notice a{color:#fff}' +
    '.cookie-notice button{font:inherit;font-weight:650;padding:.55rem 1.2rem;border-radius:999px;border:0;cursor:pointer;' +
    'background:var(--gold,#bfe7ff);color:#102b60}' +
    '.cookie-notice button:focus-visible{outline:3px solid #fff;outline-offset:2px}';
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'cookie-notice';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Уведомление о cookie');
  box.innerHTML =
    '<p>Мы используем cookie и&nbsp;Яндекс Метрику, чтобы считать посещаемость сайта. ' +
    'Подробнее&nbsp;- в&nbsp;<a href="privacy.html">политике конфиденциальности</a>.</p>' +
    '<button type="button">Понятно</button>';
  box.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* ничего */ }
    box.remove();
  });
  document.body.appendChild(box);
})();
