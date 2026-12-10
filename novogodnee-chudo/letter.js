'use strict';

const form = document.getElementById('letter-form');
const canvas = document.getElementById('letter-canvas');
const context = canvas.getContext('2d');
const example = document.getElementById('letter-example');
const caption = document.getElementById('letter-caption');
const status = document.getElementById('letter-status');
const download = document.getElementById('letter-download');
const readable = document.getElementById('letter-readable');
const transcript = document.getElementById('letter-transcript');
const fields = {
  name: document.getElementById('letter-name'),
  age: document.getElementById('letter-age'),
  hobby: document.getElementById('letter-hobby'),
  wish: document.getElementById('letter-wish')
};
const paper = new Image();
paper.src = 'letter/background.jpg';

const scriptFont = '"Marck Script", Georgia, serif';
const bodyFont = '"Letter Literata", Georgia, serif';
const center = canvas.width / 2;
const textWidth = 664;

let artworkReady = false;
let artworkFailed = false;
let exporting = false;

function clean(value) {
  return value.trim().replace(/\s+/gu, ' ');
}

// Прочерки, точки и «нет» в необязательном поле считаем пустым ответом,
// чтобы в письме не появилось «твоей мечте «-»».
function meaningfulWish(value) {
  const text = clean(value);
  if (!/[\p{L}\p{N}]/u.test(text)) return '';
  if (/^(нет|не знаю|ничего|пока нет|без мечты|не надо|не нужно)[.!]*$/iu.test(text)) return '';
  return text;
}

function readFields() {
  const values = Object.fromEntries(
    Object.entries(fields).map(([key, field]) => [key, clean(field.value)])
  );
  values.wish = meaningfulWish(values.wish);
  const required = [values.name, values.age, values.hobby];
  return required.every(Boolean) && fields.age.validity.valid ? values : null;
}

function ageText(value) {
  const age = Number(value);
  const last = age % 10;
  const lastTwo = age % 100;
  let unit = 'лет';
  if (lastTwo < 11 || lastTwo > 14) {
    if (last === 1) unit = 'год';
    else if (last >= 2 && last <= 4) unit = 'года';
  }
  return age + ' ' + unit;
}

function composeLetter(data) {
  return {
    greeting: 'Привет, ' + data.name + '!',
    paragraphs: [
      'Пишет тебе Дед Мороз из своей снежной сказки. Тебе уже ' + ageText(data.age) + '! Это замечательное время для новых открытий.',
      'В моей зимней книге я прочитал про твоё любимое занятие «' + data.hobby + '». Пусть у тебя будет побольше времени для всего, что приносит радость.',
      data.wish
        ? 'А ещё я узнал о твоей мечте «' + data.wish + '». Пусть Новый год принесёт добрые сюрпризы и приблизит её исполнение!'
        : 'Пусть Новый год принесёт тебе добрые сюрпризы, а все твои мечты обязательно сбудутся!'
    ],
    farewell: 'С Новым годом!',
    signature: 'Твой Дед Мороз'
  };
}

function wrapText(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? line + ' ' + word : word;
    if (context.measureText(next).width <= width) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const letter of word) {
      if (line && context.measureText(line + letter).width > width) {
        lines.push(line);
        line = '';
      }
      line += letter;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawOrnament(y) {
  context.strokeStyle = '#9b552c';
  context.lineWidth = 2.4;
  context.beginPath();
  context.moveTo(center - 133, y);
  context.bezierCurveTo(center - 86, y - 17, center - 43, y + 13, center - 16, y);
  context.moveTo(center + 16, y);
  context.bezierCurveTo(center + 43, y + 13, center + 86, y - 17, center + 133, y);
  context.stroke();
  context.fillStyle = '#97231d';
  context.beginPath();
  context.moveTo(center, y - 8);
  context.lineTo(center + 7, y);
  context.lineTo(center, y + 8);
  context.lineTo(center - 7, y);
  context.closePath();
  context.fill();
}

function drawLetter(letter) {
  context.drawImage(paper, 0, 0, canvas.width, canvas.height);
  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';

  let titleSize = 89;
  context.font = titleSize + 'px ' + scriptFont;
  while (titleSize > 62 && context.measureText(letter.greeting).width > textWidth) {
    titleSize -= 2;
    context.font = titleSize + 'px ' + scriptFont;
  }
  const titleLines = wrapText(letter.greeting, textWidth);
  const titleLeading = titleSize * .91;
  context.fillStyle = '#8a1717';
  titleLines.forEach((line, index) => {
    context.fillText(line, center, 555 + index * titleLeading);
  });
  const ornamentY = 592 + (titleLines.length - 1) * titleLeading;
  drawOrnament(ornamentY);

  const start = ornamentY + 75;
  let bodySize = 43;
  let paragraphs;
  let leading;
  let spacing;
  let textHeight;
  do {
    context.font = bodySize + 'px ' + bodyFont;
    leading = bodySize * 1.37;
    spacing = bodySize * .73;
    paragraphs = letter.paragraphs.map(paragraph => wrapText(paragraph, textWidth));
    textHeight = paragraphs.reduce((total, lines) => total + lines.length * leading, 0) +
      (paragraphs.length - 1) * spacing;
    if (start + textHeight <= 1520 || bodySize <= 28) break;
    bodySize -= 1;
  } while (true);

  context.fillStyle = '#432513';
  let y = start;
  for (const lines of paragraphs) {
    for (const line of lines) {
      context.fillText(line, center, y);
      y += leading;
    }
    y += spacing;
  }
  const farewellY = Math.min(1630, Math.max(1435, y + 5));
  drawOrnament(farewellY - 61);
  context.fillStyle = '#8a1717';
  context.font = '58px ' + scriptFont;
  context.fillText(letter.farewell, center, farewellY);
  context.font = '70px ' + scriptFont;
  context.fillText(letter.signature, center, farewellY + 79);
}

function showText(letter) {
  const lines = [letter.greeting, ...letter.paragraphs, letter.farewell, letter.signature];
  transcript.replaceChildren(...lines.map(line => {
    const paragraph = document.createElement('p');
    paragraph.textContent = line;
    return paragraph;
  }));
}

function updatePreview() {
  const data = readFields();
  const showLetter = Boolean(data && artworkReady);
  download.disabled = !showLetter || exporting;
  example.hidden = showLetter;
  canvas.hidden = !showLetter;
  readable.hidden = !showLetter;
  caption.textContent = showLetter ? 'Ваше письмо от Деда Мороза' : 'Пример письма для Машеньки';
  if (!showLetter) {
    transcript.replaceChildren();
    status.textContent = artworkReady
      ? 'Заполните имя, возраст и любимое занятие, чтобы скачать своё письмо.'
      : 'Подготавливаем оформление письма…';
    if (artworkFailed) status.textContent = 'Не удалось загрузить оформление письма. Обновите страницу и попробуйте ещё раз.';
    return;
  }
  const letter = composeLetter(data);
  drawLetter(letter);
  showText(letter);
  status.textContent = 'Письмо готово к скачиванию.';
}

form.addEventListener('input', updatePreview);

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = readFields();
  if (!data || !artworkReady || exporting) return;
  exporting = true;
  download.disabled = true;
  const safeName = data.name.replace(/[\\/:*?"<>|]/g, '-');
  canvas.toBlob(blob => {
    exporting = false;
    download.disabled = !readFields();
    if (!blob) {
      status.textContent = 'Не удалось подготовить файл. Попробуйте скачать ещё раз.';
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Письмо от Деда Мороза - ' + safeName + '.png';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = 'PNG передан браузеру для скачивания.';
  }, 'image/png');
});

const fontsReady = Promise.allSettled([
  document.fonts.load('89px "Marck Script"', 'Дед Мороз'),
  document.fonts.load('43px "Letter Literata"', 'Письмо № 1')
]);

Promise.all([paper.decode(), fontsReady]).then(() => {
  artworkReady = true;
  updatePreview();
}).catch(() => {
  artworkFailed = true;
  updatePreview();
});
