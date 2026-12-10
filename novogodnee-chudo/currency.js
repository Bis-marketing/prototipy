'use strict';

// Переключатель валют. Основная валюта - рубли.
// Цены в долларах заданы вручную (круглые «магазинные» цены), а не пересчитываются по курсу.
// Чтобы поменять цену в долларах, исправьте число справа от рублёвой цены.
const USD_PRICES = {
  149: 1.99,   // письмо, календарь «Зимний портрет»
  199: 2.49,   // 1 фото с Дедом Морозом
  249: 2.99,   // новогодний календарь
  349: 4.49,   // календарь «Наша семья»
  449: 5.49,   // 3 фото с Дедом Морозом
  790: 9.99,   // видео «Пока ты спал»
  990: 12.49,  // именное видеопоздравление
  1490: 18.99  // новогодний набор
};
// Набор: сумма по отдельности = 2 фото + «Зимний портрет» + новогодний календарь + именное видео + письмо
const BUNDLE_PARTS_RUB = [199, 199, 149, 249, 990, 149];

const CURRENCY_KEY = 'novogodnee-chudo-currency';
const usdTotal = BUNDLE_PARTS_RUB.reduce((sum, rub) => sum + USD_PRICES[rub], 0);
const rubTotal = BUNDLE_PARTS_RUB.reduce((sum, rub) => sum + rub, 0);
const DERIVED = {
  'bundle-separate': {RUB: rubTotal, USD: usdTotal},
  'bundle-saving': {RUB: rubTotal - 1490, USD: usdTotal - USD_PRICES[1490]}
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
