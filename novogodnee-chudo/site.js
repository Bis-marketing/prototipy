'use strict';

// Счётчик «До Нового года N дней» в шапке
(function () {
  const now = new Date();
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const days = Math.ceil((newYear - now) / 864e5);
  const word = days % 10 === 1 && days % 100 !== 11 ? 'день'
    : days % 10 >= 2 && days % 10 <= 4 && (days % 100 < 10 || days % 100 >= 20) ? 'дня' : 'дней';
  document.querySelectorAll('[data-days]').forEach(element => {
    element.textContent = 'До Нового года ' + days + ' ' + word;
  });
})();
