'use strict';

// Переключатель валют. Основная валюта - рубли.
// Цены в долларах заданы вручную (круглые «магазинные» цены), а не пересчитываются по курсу.
// Чтобы поменять цену в долларах, исправьте число справа от рублёвой цены.
// Цены на запуск - решение Ирины 11.12.2026 (см. 10-launch/Структура_сайта.md).
const USD_PRICES = {
  149: 2.49,   // письмо
  199: 2.99,   // календарь «Зимний портрет»
  249: 3.99,   // 1 фото с Дедом Морозом
  299: 4.49,   // новогодний календарь
  399: 5.99,   // календарь «Наша семья»
  549: 7.99,   // 3 фото с Дедом Морозом
  790: 11.49,  // видео «Пока ты спал»
  990: 14.49,  // именное видеопоздравление
  1669: 23.99  // новогодний набор
};
// Набор: сумма по отдельности = 2 фото + «Зимний портрет» + новогодний календарь + именное видео + письмо
const BUNDLE_PRICE_RUB = 1669;
const BUNDLE_PARTS_RUB = [249, 249, 199, 299, 990, 149];

const CURRENCY_KEY = 'novogodnee-chudo-currency';
const usdTotal = BUNDLE_PARTS_RUB.reduce((sum, rub) => sum + USD_PRICES[rub], 0);
const rubTotal = BUNDLE_PARTS_RUB.reduce((sum, rub) => sum + rub, 0);
const DERIVED = {
  'bundle-separate': {RUB: rubTotal, USD: usdTotal},
  'bundle-saving': {RUB: rubTotal - BUNDLE_PRICE_RUB, USD: usdTotal - USD_PRICES[BUNDLE_PRICE_RUB]}
};

function getCurrency() {
  try { return localStorage.getItem(CURRENCY_KEY) === 'USD' ? 'USD' : 'RUB'; } catch { return 'RUB'; }
}

function formatAmount(amount, currency) {
  if (currency === 'USD') return '$' + (Math.round(amount * 100) / 100).toFixed(2);
  return new Intl.NumberFormat('ru-RU').format(amount).replace(/\s/g, ' ') + ' ₽';
}

function formatPrice(rub, currency = getCurrency()) {
  if (currency === 'USD') return formatAmount(USD_PRICES[rub] ?? rub, 'USD');
  return formatAmount(rub, 'RUB');
}

function applyCurrency() {
  const currency = getCurrency();
  document.documentElement.dataset.currency = currency;
  document.querySelectorAll('[data-rub]').forEach(element => {
    element.textContent = (element.dataset.prefix ?? '') + formatPrice(Number(element.dataset.rub), currency);
  });
  document.querySelectorAll('[data-derived-price]').forEach(element => {
    const values = DERIVED[element.dataset.derivedPrice];
    element.textContent = (element.dataset.prefix ?? '') + formatAmount(values[currency], currency);
  });
  document.querySelectorAll('.currency-switch button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.currency === currency));
  });
}

function setCurrency(currency) {
  try { localStorage.setItem(CURRENCY_KEY, currency); } catch { /* приватный режим: просто без запоминания */ }
  applyCurrency();
}

function createCurrencySwitch() {
  const group = document.createElement('div');
  group.className = 'currency-switch';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Валюта оплаты');
  for (const [code, label, name] of [['RUB', '₽', 'Рубли'], ['USD', '$', 'Доллары']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.currency = code;
    button.textContent = label;
    button.title = name;
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => setCurrency(code));
    group.append(button);
  }
  return group;
}

document.querySelectorAll('[data-currency-slot]').forEach(slot => slot.append(createCurrencySwitch()));
applyCurrency();
