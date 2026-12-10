'use strict';

(() => {
  const controls = document.querySelector('.snow-controls');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'pismo-snow';
  let preference;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'on' || saved === 'off') preference = saved === 'on';
  } catch {
    // Keep the control usable when browser storage is unavailable.
  }

  const layer = document.createElement('div');
  layer.className = 'snowfall';
  layer.setAttribute('aria-hidden', 'true');
  layer.hidden = true;

  const count = 54;
  for (let index = 0; index < count; index += 1) {
    const flake = document.createElement('span');
    const duration = 6.5 + Math.random() * 5.5;
    const size = index % 3 === 0 ? 7 + Math.random() * 3 : 2.8 + Math.random() * 2.4;
    const x = ((index * 17) % count + Math.random()) / count * 100;
    flake.className = 'snowflake';
    flake.style.setProperty('--snow-x', x + '%');
    flake.style.setProperty('--snow-size', size + 'px');
    flake.style.setProperty('--snow-duration', duration + 's');
    flake.style.setProperty('--snow-delay', (-duration * Math.random()) + 's');
    flake.style.setProperty('--snow-drift', (Math.random() * 64 - 32) + 'px');
    layer.append(flake);
  }

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'snow-toggle';
  toggle.textContent = 'Снег';
  toggle.setAttribute('aria-label', 'Анимация снегопада');

  const isEnabled = () => preference ?? !reducedMotion.matches;

  function update() {
    const enabled = isEnabled();
    toggle.setAttribute('aria-pressed', String(enabled));
    layer.hidden = !enabled || document.hidden;
  }

  toggle.addEventListener('click', () => {
    preference = !isEnabled();
    try {
      localStorage.setItem(storageKey, preference ? 'on' : 'off');
    } catch {
      // The current page still reflects the choice.
    }
    update();
  });
  reducedMotion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  controls.append(toggle);
  document.body.append(layer);
  update();
})();
