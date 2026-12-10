'use strict';

const calendarDesigns = {
  "personal": [
    {
      "id": "gold-portrait",
      "name": "Золотой праздник",
      "paper": "gilded",
      "alt": "Портрет на фоне ёлки с золотыми украшениями",
      "sheet": "gifts/calendar-quality/gold-portrait-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "nutcracker",
      "name": "Щелкунчик",
      "paper": "royal",
      "alt": "Праздничный портрет с Щелкунчиком и игрушками",
      "sheet": "gifts/calendar-quality/nutcracker-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "snow-lanterns",
      "name": "Снежные фонарики",
      "paper": "frost",
      "alt": "Зимний портрет среди фонариков и заснеженных домиков",
      "sheet": "gifts/calendar-quality/snow-lanterns-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "elf-workshop",
      "name": "Мастерская эльфов",
      "paper": "ribbon",
      "alt": "Детский портрет в мастерской эльфов",
      "sheet": "gifts/calendar-quality/elf-workshop-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    }
  ],
  "thematic": [
    {
      "id": "santa-calendar",
      "name": "Селфи с Дедом Морозом",
      "paper": "frost",
      "alt": "Ребёнок и Дед Мороз рядом с ёлкой",
      "orientation": "portrait",
      "sheet": "gifts/calendar-quality/santa-calendar-print-v4.webp",
      "width": 2480,
      "height": 3508
    }
  ],
  "family": [
    {
      "id": "family-fireplace-tall",
      "name": "Рождество у камина",
      "paper": "berry",
      "alt": "Родители и двое детей у ёлки и камина",
      "sheet": "gifts/calendar-quality/family-fireplace-tall-larger-photo-v6.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "family-warmth-tall",
      "name": "Семейное тепло · зелёная лента",
      "paper": "spruce",
      "alt": "Три поколения семьи рядом с ёлкой",
      "sheet": "gifts/calendar-quality/family-warmth-tall-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "christmas-children-tall",
      "name": "Рождество с детьми",
      "paper": "royal",
      "audience": "children",
      "alt": "Девочка и мальчик с подарком на фоне ёлки",
      "sheet": "gifts/calendar-quality/christmas-children-tall-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "family-warmth-wide",
      "name": "Семейное тепло",
      "paper": "ribbon",
      "orientation": "landscape",
      "alt": "Большая семья у новогодней ёлки",
      "sheet": "gifts/calendar-quality/family-warmth-wide-print-v4.webp",
      "width": 3508,
      "height": 2480
    },
    {
      "id": "family-fireplace-wide",
      "name": "Семейный вечер у камина",
      "paper": "berry",
      "orientation": "landscape",
      "alt": "Родители и дети стоят рядом с ёлкой у камина",
      "sheet": "gifts/calendar-quality/family-fireplace-wide-print-v4.webp",
      "width": 3508,
      "height": 2480
    },
    {
      "id": "christmas-children-wide",
      "name": "Уютное Рождество",
      "paper": "berry",
      "orientation": "landscape",
      "audience": "children",
      "alt": "Девочка и мальчик сидят у ёлки с подарком",
      "sheet": "gifts/calendar-quality/christmas-children-wide-print-v4.webp",
      "width": 3508,
      "height": 2480
    },
    {
      "id": "burgundy-family",
      "name": "Бордовый семейный портрет",
      "paper": "berry",
      "alt": "Семья в бордовом праздничном оформлении",
      "sheet": "gifts/calendar-quality/burgundy-family-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    },
    {
      "id": "generations",
      "name": "Несколько поколений",
      "paper": "ribbon",
      "alt": "Семейный портрет с детьми, родителями, бабушкой и дедушкой",
      "sheet": "gifts/calendar-quality/generations-print-v4.webp",
      "width": 2480,
      "height": 3508,
      "orientation": "portrait"
    }
  ]
};

for (const [category, designs] of Object.entries(latestCalendarDesigns)) {
  calendarDesigns[category].push(...designs);
}

for (const category of Object.keys(calendarDesigns)) {
  calendarDesigns[category].unshift(...recentCalendarDesigns.filter(design => design.category === category));
}

const calendarDisplayOrder = {
  "personal": [
    "collection-final-02-snowy-winter",
    "latest-red-coat",
    "collection-collection2-04-blue-winter-magic",
    "gold-portrait",
    "snow-lanterns",
    "nutcracker",
    "elf-workshop",
    "latest-gold-portrait",
    "latest-blue-sweater"
  ],
  "thematic": [
    "latest-red-hat",
    "collection-collection2-03-baby-bunny",
    "collection-collection2-01-red-gold-goat",
    "baby-bow-v",
    "collection-final-04-fairy-goat",
    "collection-collection2-06-baby-golden-lights",
    "baby-knits-v",
    "baby-giftbox-v",
    "latest-goat-pink",
    "latest-goat-tree",
    "latest-gift-baby",
    "collection-collection3-03-pink-winter",
    "latest-goat-square",
    "baby-bow-h",
    "collection-final-05-little-wonder",
    "baby-knits-h",
    "latest-vest-baby",
    "baby-giftbox-h",
    "baby-paper-h"
  ],
  "family": [
    "family-festive-portrait",
    "grandmother-christmas-portrait",
    "grandmother-winter-landscape",
    "grandmother-emerald-landscape",
    "collection-final-01-warm-hugs",
    "burgundy-family",
    "collection-collection3-05-family-white-goat",
    "collection-final-03-golden-christmas",
    "collection-final-06-our-family",
    "collection-collection3-04-cozy-winter-family",
    "collection-collection2-05-grandparents",
    "family-fireplace-tall",
    "latest-mom-kids",
    "collection-collection3-02-pillow-fun",
    "family-warmth-tall",
    "older-brother-baby",
    "christmas-children-tall",
    "latest-mom-daughter",
    "generations",
    "latest-winter-couple",
    "latest-goat-family",
    "collection-collection2-02-winter-family",
    "family-warmth-wide",
    "collection-collection3-01-mother-son-burgundy",
    "christmas-children-wide",
    "family-fireplace-wide"
  ]
};

for (const [category, order] of Object.entries(calendarDisplayOrder)) {
  const rank = new Map(order.map((id, index) => [id, index]));
  calendarDesigns[category].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
}

const featuredCalendarIds = {
  personal: 'collection-collection2-04-blue-winter-magic',
  thematic: 'latest-red-hat',
  family: 'collection-collection3-05-family-white-goat'
};

// Each month is a window onto the same transparent PNG, measured in source pixels.
const monthGrid = {
  width: 3508, height: 2480,
  x: 128, y: 255, monthWidth: 742, monthHeight: 604,
  columnStep: 838, rowStep: 727
};

function setMonthSource(tile, month) {
  const {width, height, x, y, monthWidth, monthHeight, columnStep, rowStep} = monthGrid;
  const column = month % 4;
  const row = Math.floor(month / 4);
  tile.style.setProperty('--month-x', (x + column * columnStep) / (width - monthWidth) * 100 + '%');
  tile.style.setProperty('--month-y', (y + row * rowStep) / (height - monthHeight) * 100 + '%');
}

function createMonthStrip() {
  const strip = document.createElement('span');
  strip.className = 'calendar-months';
  for (let month = 0; month < 12; month += 1) {
    const tile = document.createElement('span');
    tile.className = 'calendar-month';
    setMonthSource(tile, month);
    strip.append(tile);
  }
  return strip;
}

function setCalendarLabel(sheet, design, decorative) {
  if (decorative) {
    sheet.setAttribute('aria-hidden', 'true');
    return;
  }
  sheet.setAttribute('role', 'img');
  const format = design.orientation === 'landscape' ? 'Горизонтальный' : 'Вертикальный';
  sheet.setAttribute('aria-label', design.alt + '. ' + format + ' календарь на 2027 год, 12 месяцев.');
}

function referenceMonthDays(month) {
  const firstDay = new Date(Date.UTC(2027, month, 1)).getUTCDay();
  const leading = (firstDay + 6) % 7;
  const length = new Date(Date.UTC(2027, month + 1, 0)).getUTCDate();
  return [...'Пн Вт Ср Чт Пт Сб Вс'.split(' '), ...Array.from({length: 42}, (_, index) => {
    const day = index - leading + 1;
    return day > 0 && day <= length ? String(day) : '';
  })];
}

// Thumbnails are requested only after their gallery becomes active.
function makeCalendarImage(design, source, fullSize = false) {
  const image = document.createElement('img');
  const thumbnail = calendarThumbnails[design.id];
  image.dataset.calendarSrc = fullSize ? source : (thumbnail?.src ?? source);
  image.alt = '';
  image.loading = 'eager';
  image.decoding = 'async';
  image.width = thumbnail?.width ?? design.width ?? design.artwork?.width;
  image.height = thumbnail?.height ?? design.height ?? design.artwork?.height;
  image.style.aspectRatio = image.width + ' / ' + image.height;
  image.addEventListener('load', () => {
    image.dataset.calendarState = 'loaded';
    const paper = image.closest('.calendar-paper');
    if (paper) { paper.dataset.loadState = 'loaded'; paper.setAttribute('aria-busy', 'false'); }
  });
  image.addEventListener('error', () => {
    image.dataset.calendarState = 'error';
    const paper = image.closest('.calendar-paper');
    if (paper) { paper.dataset.loadState = 'error'; paper.setAttribute('aria-busy', 'false'); }
    image.dispatchEvent(new CustomEvent('calendar-image-error', {bubbles: true}));
  });
  return image;
}

function activateCalendarImages(root) {
  const images = [...root.querySelectorAll('img[data-calendar-src]')].filter(image => !image.closest('[hidden]'));
  images.forEach((image, index) => {
    if (image.dataset.calendarState === 'loading' || image.dataset.calendarState === 'loaded') return;
    image.dataset.calendarState = 'loading';
    image.fetchPriority = index < 6 ? 'high' : 'low';
    const paper = image.closest('.calendar-paper');
    if (paper) { paper.dataset.loadState = 'loading'; paper.setAttribute('aria-busy', 'true'); }
    image.src = image.dataset.calendarSrc;
  });
}

function createReferenceCalendar(design, decorative, fullSize = false) {
  const {width, height, dates, rows, tint} = design.artwork;
  const sheet = document.createElement('span');
  sheet.className = 'reference-calendar';
  sheet.style.setProperty('--reference-date-paper', tint);
  if (design.orientation === 'landscape') sheet.classList.add('reference-calendar--landscape');
  setCalendarLabel(sheet, design, decorative);

  const image = makeCalendarImage(design, 'gifts/' + design.id + '.jpg', fullSize);
  sheet.append(image);

  // The original illustration and all month titles remain visible around the verified dates.
  rows.forEach(([top, bottom], row) => {
    dates.forEach(([left, right], column) => {
      const tile = document.createElement('span');
      tile.className = 'reference-calendar-dates';
      tile.style.left = left / width * 100 + '%';
      tile.style.top = top / height * 100 + '%';
      tile.style.width = (right - left) / width * 100 + '%';
      tile.style.height = (bottom - top) / height * 100 + '%';
      for (const value of referenceMonthDays(row * dates.length + column)) {
        const cell = document.createElement('span');
        cell.textContent = value;
        tile.append(cell);
      }
      sheet.append(tile);
    });
  });
  return sheet;
}

function createCalendarContent(design, decorative = false, fullSize = false) {
  if (design.sheet) {
    const sheet = document.createElement('span');
    sheet.className = 'reference-calendar verified-calendar';
    if (design.orientation === 'landscape') sheet.classList.add('reference-calendar--landscape');
    setCalendarLabel(sheet, design, decorative);
    const image = makeCalendarImage(design, design.sheet, fullSize);
    sheet.append(image);
    return sheet;
  }
  if (design.artwork) return createReferenceCalendar(design, decorative, fullSize);
  const sheet = document.createElement('span');
  sheet.className = 'calendar-sheet calendar-sheet--' + design.paper;
  setCalendarLabel(sheet, design, decorative);

  const frame = document.createElement('span');
  frame.className = 'calendar-art-frame';
  const art = makeCalendarImage(design, 'gifts/' + design.id + '.jpg', fullSize);
  art.className = 'calendar-art';
  frame.append(art);

  const divider = document.createElement('span');
  divider.className = 'calendar-divider';
  const center = document.createElement('span');
  if (design.artYear) center.className = 'calendar-star';
  else center.textContent = '2027';
  divider.append(center);

  sheet.append(frame, divider, createMonthStrip());
  return sheet;
}

// Every thumbnail uses the same ISO A-series paper proportions without stretching the image.
function createCalendarSheet(design, decorative = false, fullSize = false) {
  const landscape = design.orientation === 'landscape';
  const paper = document.createElement('span');
  paper.className = 'calendar-paper' + (landscape ? ' calendar-paper--landscape' : '');
  paper.dataset.loadState = 'pending';
  paper.setAttribute('aria-busy', 'true');
  const content = createCalendarContent(design, decorative, fullSize);
  content.style.width = '100%';
  content.style.height = '100%';
  content.style.maxWidth = 'none';
  paper.append(content);
  return paper;
}

document.querySelectorAll('[data-calendar-preview]').forEach(container => {
  const category = container.dataset.calendarPreview;
  const design = calendarDesigns[category].find(item => item.id === featuredCalendarIds[category]);
  container.append(createCalendarSheet(design, container.closest('[role="img"]') !== null));
  activateCalendarImages(container);
});

const sample = document.querySelector('[data-calendar-sample]');
if (sample) {
  const requested = new URLSearchParams(location.search).get('design') ?? featuredCalendarIds.personal;
  const design = Object.values(calendarDesigns).flat().find(item => item.id === requested) ??
    calendarDesigns.personal.find(item => item.id === featuredCalendarIds.personal);
  document.querySelector('h1').textContent = design.name;
  document.title = design.name + ' · Календарь на 2027 год';
  if (design.artwork || design.sheet) {
    const landscape = design.orientation === 'landscape';
    document.querySelector('.calendar-sample-heading p').textContent =
      (landscape ? 'Горизонтальный А4 · 297 × 210 мм' : 'Вертикальный А4 · 210 × 297 мм') + '. Все месяцы на одном листе.';
    sample.classList.toggle('calendar-sample-frame--landscape', landscape);
    document.querySelector('.calendar-sample').classList.toggle('calendar-sample--landscape', landscape);
  }
  sample.append(createCalendarSheet(design, false, true));
  activateCalendarImages(sample);
}
