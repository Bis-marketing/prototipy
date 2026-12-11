'use strict';

const byId = id => document.getElementById(id);

const story = [
  {name: 'Пока ты спал', src: 'gifts/while-you-slept.jpg', alt: 'Дед Мороз на переднем плане, позади ребёнок спит в кровати'},
  {name: 'Вечер у ёлки', src: 'gifts/by-the-tree.jpg', alt: 'Мальчик в тёмном жилете стоит рядом с Дедом Морозом у ёлки'},
  {name: 'В резном кресле', src: 'gifts/armchair.jpg', alt: 'Девочка в красном платье с игрушкой сидит рядом с Дедом Морозом'},
  {name: 'У тёплого камина', src: 'gifts/by-the-fire.jpg', alt: 'Малыш в красной шапочке сидит рядом с Дедом Морозом у камина'},
  {name: 'Праздничный портрет', src: 'gifts/holiday-portrait.jpg', alt: 'Девочка в золотистом платье и Дед Мороз позируют рядом'},
  {name: 'Серебряный посох', src: 'gifts/silver-staff.jpg', alt: 'Мальчик в бабочке и Дед Мороз с серебряным посохом'},
  {name: 'Подарок у ёлки', src: 'gifts/gift-by-the-tree.jpg', alt: 'Малышка в светлом платье держит подарок рядом с Дедом Морозом'},
  {name: 'Снеговик у зимнего окна', src: 'gifts/snowman-by-the-window.jpg', alt: 'Малыш держит плюшевого снеговика рядом с Дедом Морозом у зимнего окна'},
  {name: 'На коленях у Деда Мороза', src: 'gifts/on-santas-lap.jpg', alt: 'Малыш с плюшевым мишкой сидит на коленях у Деда Мороза'}
];

const photoSet = {title: 'Выберите три разных сюжета', templates: story, limit: 3};
const bundlePhotoSet = {title: 'Выберите два разных фотосюжета', templates: story, limit: 2};
const bundlePortrait = {title: 'Первый календарь: «Зимний портрет»', templates: calendarDesigns.personal, limit: 1, formats: true, category: 'personal'};
const thematicDesign = {title: 'Выберите один сюжет календаря', templates: calendarDesigns.thematic, limit: 1, formats: true, category: 'thematic'};
const products = {
  one: {
    title: 'Одно фото с Дедом Морозом',
    price: 249,
    choices: [{title: 'Выберите один сюжет', templates: story, limit: 1}]
  },
  three: {
    title: 'Три фото с Дедом Морозом',
    price: 549,
    choices: [photoSet]
  },
  basic: {
    title: 'Календарь «Зимний портрет»',
    description: 'Готовое фото ребёнка в выбранном оформлении.',
    price: 199,
    choices: [{title: 'Выберите один дизайн', templates: calendarDesigns.personal, limit: 1, formats: true, category: 'personal'}]
  },
  santa: {
    title: 'Новогодний календарь',
    description: 'Новая праздничная сцена с вашим ребёнком.',
    price: 299,
    choices: [thematicDesign]
  },
  family: {
    title: 'Календарь «Наша семья»',
    description: 'Ваше общее семейное фото в выбранном оформлении.',
    price: 399,
    photoLabel: 'Общее фото семьи',
    choices: [{title: 'Выберите формат и дизайн', templates: calendarDesigns.family, limit: 1, formats: true, category: 'family'}]
  },
  night: {
    title: 'Дед Мороз приходил, пока ты спал',
    description: 'Короткое видео, в котором Дед Мороз тихо говорит в камеру.',
    price: 790,
    photoLabel: 'Фото спящего ребёнка'
  },
  video: {
    title: 'Именное видеопоздравление',
    description: 'Дед Мороз читает письмо у камина. Фото ребёнка видно в рамке.',
    price: 990,
    personalized: true
  },
  bundle: {
    title: 'Новогодний набор',
    description: 'Два фото с Дедом Морозом, «Зимний портрет», «Новогодний календарь», именное видео у камина и письмо от Деда Мороза.',
    price: 1669,
    personalized: true,
    choices: [bundlePhotoSet, bundlePortrait, {...thematicDesign, title: 'Второй календарь: «Новогодний календарь»'}]
  }
};

const dialog = byId('order');
const choices = byId('choices');
const status = byId('order-status');
const photoInput = byId('child-photo');
const nameInput = byId('child-name');
const praiseInput = byId('child-praise');
const giftInput = byId('child-gift');
const bundleLetterFields = byId('bundle-letter-fields');
const bundleLetterInputs = [...bundleLetterFields.querySelectorAll('input, textarea')];
const bundleLetterRequired = bundleLetterInputs.filter(field => field.required);
const consentInputs = [byId('consent-offer'), byId('consent-data')];

// Увеличенный просмотр письма
const zoomDialog = byId('zoom');
const zoomImage = byId('zoom-image');
document.querySelectorAll('[data-zoom]').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    zoomImage.src = trigger.dataset.zoom;
    zoomDialog.showModal();
  });
});
zoomDialog.addEventListener('click', event => {
  if (event.target === zoomDialog) zoomDialog.close();
});


let selectedGroups = [];

function templateImage(template) {
  const img = document.createElement('img');
  img.src = template.src;
  img.alt = '';
  return img;
}

function renderStoryPreview(template) {
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.className = 'story-preview';
  preview.setAttribute('aria-label', 'Выбрать сюжет «' + template.name + '»');
  const img = templateImage(template);
  img.loading = 'lazy';
  img.width = 960;
  img.height = 1200;
  img.alt = template.alt;
  const caption = document.createElement('span');
  caption.textContent = template.name;
  preview.append(img, caption);
  preview.addEventListener('click', () => openOrder(byId('photo-order').dataset.order, template.name));
  return preview;
}

byId('story-previews').append(...story.map(renderStoryPreview));

if ('IntersectionObserver' in window) {
  const minimumVisible = 0.4;
  const previewObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < minimumVisible) continue;
      entry.target.classList.add('preview-in-view');
      previewObserver.unobserve(entry.target);
    }
  }, {threshold: minimumVisible});
  document.querySelectorAll('[data-preview-motion]').forEach(preview => previewObserver.observe(preview));
}

function appendTemplatesGrid(container, templates, className = '') {
  const grid = document.createElement('div');
  grid.className = 'template-grid';
  if (className) grid.classList.add(className);
  container.append(grid);
  return {grid, templates};
}

function createCalendarGalleries(gallery, templates, category, groupIndex, preselected) {
  gallery.className = 'calendar-family-gallery';
  const formats = document.createElement('div');
  formats.className = 'options calendar-formats';
  formats.setAttribute('role', 'group');
  formats.setAttribute('aria-label', 'Формат календаря');
  const hasBothFormats = templates.some(template => template.orientation === 'landscape');
  if (hasBothFormats) gallery.append(formats);

  const galleries = [];
  const controls = [];
  const orientations = [
    {id: 'portrait', name: 'Вертикальные'},
    {id: 'landscape', name: 'Горизонтальные'}
  ];
  const selectedTemplate = templates.find(template => template.name === preselected);
  const preferred = selectedTemplate?.orientation ?? 'portrait';
  const initialFormat = templates.some(template => (template.orientation ?? 'portrait') === preferred)
    ? preferred : (templates[0].orientation ?? 'portrait');
  for (const format of orientations) {
    const matches = templates.filter(template => (template.orientation ?? 'portrait') === format.id);
    if (!matches.length) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = format.name + ' · ' + matches.length;
    button.setAttribute('aria-pressed', String(format.id === initialFormat));
    button.setAttribute('aria-controls', 'calendars-' + groupIndex + '-' + format.id);
    formats.append(button);

    const pane = document.createElement('div');
    pane.id = 'calendars-' + groupIndex + '-' + format.id;
    pane.hidden = format.id !== initialFormat;
    gallery.append(pane);
    controls.push({button, pane});

    galleries.push(appendTemplatesGrid(pane, matches, format.id === 'landscape' ? 'template-grid--wide' : ''));
    button.addEventListener('click', () => {
      for (const control of controls) {
        const active = control.button === button;
        control.button.setAttribute('aria-pressed', String(active));
        control.pane.hidden = !active;
      }
      activateCalendarImages(pane);
    });
  }
  return galleries;
}

function makeGrid(group, preselected) {
  const heading = document.createElement('h3');
  heading.textContent = group.title;
  const gallery = document.createElement('div');
  choices.append(heading, gallery);
  const calendarGroup = group.templates[0]?.paper;
  const grids = group.formats
    ? createCalendarGalleries(gallery, group.templates, group.category, choices.children.length, preselected)
    : [appendTemplatesGrid(gallery, group.templates)];

  const previewLink = document.createElement('a');
  if (calendarGroup) {
    previewLink.className = 'quiet-link calendar-order-preview';
    previewLink.hidden = true;
    previewLink.target = '_blank';
    previewLink.rel = 'noopener';
    previewLink.textContent = 'Открыть выбранный календарь крупно';
    previewLink.addEventListener('click', event => {
      event.preventDefault();
      openSample(previewLink.href);
    });
    choices.append(previewLink);
  }

  const retryImages = document.createElement('button');
  retryImages.type = 'button';
  retryImages.className = 'calendar-image-retry';
  retryImages.textContent = 'Повторить загрузку изображений';
  retryImages.hidden = true;
  gallery.addEventListener('calendar-image-error', () => { retryImages.hidden = false; });
  retryImages.addEventListener('click', () => {
    gallery.querySelectorAll('img[data-calendar-state="error"]').forEach(image => {
      image.removeAttribute('src');
      image.dataset.calendarState = 'pending';
    });
    retryImages.hidden = true;
    activateCalendarImages(gallery);
  });
  gallery.append(retryImages);

  const picks = new Set();
  for (const {grid, templates} of grids) {
    templates.forEach(template => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'template';
      const selectionName = template.id ? template.name + (group.formats && group.templates.some(item => item.name === template.name && item !== template) ? (template.orientation === 'landscape' ? ' (горизонтальный)' : ' (вертикальный)') : '') : template.name;
      const isSelected = selectionName === preselected;
      button.setAttribute('aria-pressed', String(isSelected));
      if (isSelected) picks.add(selectionName);
      const preview = template.paper ? createCalendarSheet(template, true) : templateImage(template);
      const name = document.createElement('span');
      name.textContent = template.name;
      button.append(preview, name);
      grid.append(button);

      button.addEventListener('click', () => {
        if (picks.has(selectionName)) {
          picks.delete(selectionName);
          button.setAttribute('aria-pressed', 'false');
        } else {
          if (picks.size === group.limit) {
            if (group.limit > 1) {
              status.textContent = 'Снимите отметку с одного сюжета, чтобы выбрать другой.';
              return;
            }
            gallery.querySelector('.template[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
            picks.clear();
          }
          picks.add(selectionName);
          button.setAttribute('aria-pressed', 'true');
        }
        if (calendarGroup) {
          previewLink.hidden = picks.size === 0;
          const params = new URLSearchParams({design: template.id});
          previewLink.href = 'calendar-sample.html?' + params;
        }
        status.textContent = calendarGroup && picks.size > 0
          ? 'Выбран вариант «' + selectionName + '».'
          : 'Выбрано: ' + picks.size + ' из ' + group.limit + '.';
      });
    });
  }

  const selectedTemplate = group.templates.find(template => picks.has(template.name));
  if (calendarGroup && selectedTemplate) {
    previewLink.hidden = false;
    previewLink.href = 'calendar-sample.html?' + new URLSearchParams({design: selectedTemplate.id});
  }
  return {title: group.title, limit: group.limit, picks};
}

const photoButtons = document.querySelectorAll('[data-photo]');
photoButtons.forEach(button => button.addEventListener('click', () => {
  photoButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  const orderButton = byId('photo-order');
  orderButton.dataset.order = button.dataset.photo;
  orderButton.textContent = button.dataset.photo === 'three' ? 'Выбрать три сюжета' : 'Выбрать сюжет';
}));

function openOrder(productId, preselected) {
  const product = products[productId];
  byId('order-title').textContent = product.title;
  byId('order-desc').textContent = product.description ?? '';
  byId('order-price').dataset.rub = product.price;
  byId('order-price').textContent = formatPrice(product.price);
  byId('photo-label').textContent = product.photoLabel ?? 'Фото ребёнка';

  status.textContent = '';
  choices.replaceChildren();
  selectedGroups = (product.choices ?? []).map(group => makeGrid(group, preselected));
  choices.hidden = selectedGroups.length === 0;
  byId('order-photo').hidden = false;
  byId('video-fields').hidden = !product.personalized;
  bundleLetterFields.hidden = productId !== 'bundle';
  [photoInput, nameInput, praiseInput, giftInput, ...bundleLetterInputs].forEach(input => { input.value = ''; });
  consentInputs.forEach(input => { input.checked = false; });
  emailInput.value = '';
  resetJourney();
  currentProductId = productId;
  dialog.showModal();
  activateCalendarImages(choices);
  dialog.scrollTop = 0;
  byId('order-title').focus({preventScroll: true});
}

document.querySelectorAll('[data-order]').forEach(button => {
  button.addEventListener('click', () => openOrder(button.dataset.order));
});

byId('order-demo').addEventListener('click', () => {
  const incomplete = selectedGroups.find(group => group.picks.size !== group.limit);
  if (incomplete) {
    status.textContent = incomplete.title + '.';
    return;
  }
  if (!photoInput.files.length) {
    status.textContent = 'Добавьте тестовое изображение.';
    photoInput.focus();
    return;
  }
  if (!byId('video-fields').hidden && (!nameInput.value.trim() || !praiseInput.value.trim())) {
    status.textContent = 'Укажите имя ребёнка и за что его похвалить.';
    (!nameInput.value.trim() ? nameInput : praiseInput).focus();
    return;
  }
  if (!bundleLetterFields.hidden) {
    const incompleteField = bundleLetterRequired.find(field => !field.value.trim() || !field.validity.valid);
    if (incompleteField) {
      status.textContent = 'Для письма укажите возраст ребёнка и любимое занятие.';
      incompleteField.focus();
      return;
    }
  }
  const missingConsent = consentInputs.find(input => !input.checked);
  if (missingConsent) {
    status.textContent = 'Отметьте согласие с офертой и согласие на обработку персональных данных.';
    missingConsent.focus();
    return;
  }
  if (!emailInput.value.trim() || !emailInput.validity.valid) {
    status.textContent = 'Укажите почту: на неё придут готовые файлы.';
    emailInput.focus();
    return;
  }
  status.textContent = '';
  startJourney();
});

/* Демо пути покупателя: оплата → готовим → готово */
const emailInput = byId('order-email');
const journey = byId('journey');
const orderForm = byId('order-form');
let currentProductId = null;
let journeyTimer = null;

function showStep(step) {
  journey.querySelectorAll('.journey-panel').forEach(panel => { panel.hidden = panel.dataset.panel !== step; });
  const order = ['pay', 'work', 'done'];
  journey.querySelectorAll('.journey-steps li').forEach(item => {
    const diff = order.indexOf(item.dataset.step) - order.indexOf(step);
    item.classList.toggle('is-done', diff < 0);
    item.classList.toggle('is-current', diff === 0);
    if (diff === 0) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
  });
  dialog.scrollTop = 0;
}

function resetJourney() {
  clearInterval(journeyTimer);
  journey.hidden = true;
  orderForm.hidden = false;
  byId('order-price').hidden = false;
  byId('order-desc').hidden = false;
}

function selectedImages() {
  const images = [...choices.querySelectorAll('.template[aria-pressed="true"] img')]
    .map(img => img.currentSrc || img.src || img.dataset.src)
    .filter(Boolean);
  if (images.length) return images;
  const card = document.querySelector('[data-order="' + currentProductId + '"]')?.closest('.card');
  const poster = card?.querySelector('video')?.poster || card?.querySelector('img')?.src;
  return poster ? [poster] : [];
}

function startJourney() {
  const product = products[currentProductId];
  orderForm.hidden = true;
  byId('order-desc').hidden = true;
  byId('order-price').hidden = true;
  journey.hidden = false;
  byId('pay-title').textContent = product.title;
  byId('pay-email').textContent = emailInput.value.trim();
  byId('pay-sum').textContent = formatPrice(product.price);
  showStep('pay');
  byId('pay-demo').focus({preventScroll: true});
}

byId('pay-back').addEventListener('click', resetJourney);

byId('pay-demo').addEventListener('click', () => {
  const product = products[currentProductId];
  const isVideo = Boolean(product.personalized);
  byId('work-eta').textContent = isVideo
    ? 'Видео готовим до 24 часов. Как только оно будет готово, пришлём письмо на почту.'
    : 'Обычно это занимает до 15 минут, в пиковые дни до 2 часов.';
  const stages = isVideo
    ? ['Проверяем фото и текст поздравления', 'Дед Мороз записывает поздравление', 'Вставляем фото ребёнка в рамку', 'Проверяем качество видео', 'Отправляем на почту']
    : ['Проверяем фото', 'Нейросеть создаёт несколько вариантов', 'Выбираем вариант с лучшим сходством', 'Готовим файл в высоком качестве', 'Отправляем на почту'];
  showStep('work');
  const bar = byId('progress-bar');
  const progress = journey.querySelector('.progress');
  let value = 0;
  clearInterval(journeyTimer);
  const tick = () => {
    value = Math.min(100, value + 2);
    bar.style.width = value + '%';
    progress.setAttribute('aria-valuenow', String(value));
    byId('work-stage').textContent = stages[Math.min(stages.length - 1, Math.floor(value / (100 / stages.length)))] + '…';
    if (value >= 100) {
      clearInterval(journeyTimer);
      setTimeout(finishJourney, 400);
    }
  };
  tick();
  journeyTimer = setInterval(tick, 120);
});

function finishJourney() {
  const email = emailInput.value.trim();
  byId('done-text').textContent = 'Файл отправлен на ' + email + '. Он также сохранён на странице заказа по вашей личной ссылке.';
  const holder = byId('done-images');
  holder.replaceChildren(...selectedImages().map(src => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Пример готового подарка';
    img.width = 960;
    img.height = 1200;
    return img;
  }));
  byId('done-note').textContent = 'В демо показан пример из каталога. В рабочей версии здесь будет подарок с фото вашего ребёнка.';
  showStep('done');
}

byId('done-download').addEventListener('click', () => {
  byId('done-note').textContent = 'В рабочей версии файл скачается на устройство. В демо скачивание отключено.';
});
byId('done-redo').addEventListener('click', () => {
  byId('done-note').textContent = 'В рабочей версии нейросеть сделает новый вариант бесплатно, он появится здесь и придёт на почту.';
});
dialog.addEventListener('close', () => clearInterval(journeyTimer));


/* Образец календаря крупно - поверх окна заказа, с кнопкой «Назад к выбору» */
const sampleDialog = byId('sample');
const sampleFrame = byId('sample-frame');
function openSample(href) {
  const url = new URL(href, location.href);
  url.searchParams.set('embed', '1');
  sampleFrame.src = url.pathname.split('/').pop() + url.search;
  sampleDialog.showModal();
  byId('sample-back').focus();
}
byId('sample-back').addEventListener('click', () => sampleDialog.close());
sampleDialog.addEventListener('click', event => { if (event.target === sampleDialog) sampleDialog.close(); });
sampleDialog.addEventListener('close', () => { sampleFrame.removeAttribute('src'); });

// Кнопка «назад» на телефоне закрывает открытое окно, а не уводит с сайта (11.12.2026)
(function () {
  const modals = ['order', 'sample', 'zoom'].map(byId).filter(Boolean);
  const stack = [];
  let ignorePop = 0;
  modals.forEach(modal => {
    const open = modal.showModal.bind(modal);
    modal.showModal = () => {
      open();
      stack.push(modal);
      history.pushState({modal: modal.id}, '');
    };
    modal.addEventListener('close', () => {
      const index = stack.lastIndexOf(modal);
      if (index < 0) return; // окно уже закрыто кнопкой «назад» телефона
      stack.splice(index, 1);
      ignorePop++;
      history.back();
    });
  });
  addEventListener('popstate', () => {
    if (ignorePop) { ignorePop--; return; }
    const modal = stack.pop();
    if (modal && modal.open) modal.close();
  });
})();
