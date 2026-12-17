/* ===== یادآور کلاس‌های من — منطق برنامه ===== */
'use strict';

/* ---------- ثابت‌ها ---------- */
const DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

// ترتیب مهم است: اول روزهای ترکیبی، آخر «شنبه» تنها
const DAY_PATTERNS = [
  [1, /یک[\s\u200c-]*شنبه/],
  [2, /دو[\s\u200c-]*شنبه/],
  [3, /سه[\s\u200c-]*شنبه/],
  [4, /چهار[\s\u200c-]*شنبه/],
  [5, /پنج[\s\u200c-]*شنبه/],
  [6, /جمعه|آدینه/],
  [0, /شنبه/],
];

const EMOJIS = [
  '📚', '🔢', '🎨', '🎵', '🎹', '🎸', '⚽', '🏀', '🏐', '🏊', '🥋', '🤸',
  '♟️', '🔬', '💻', '🤖', '🔤', '🗣️', '📖', '✒️', '🧩', '🎭', '🌍', '🧪',
  '🏃', '🚴', '🎤', '🧘', '🧮', '🩰', '🏓', '🛼', '🎲', '🪁', '🧸', '🦋',
];

const EMOJI_HINTS = [
  ['ریاضی|حساب|جبر|هندسه', '🔢'], ['نقاشی|هنر|طراحی', '🎨'], ['موسیقی|آواز|ارف', '🎵'],
  ['پیانو|(^|\\s)ارگ(\\s|$)', '🎹'], ['گیتار|سه‌تار|سنتور|ویولن|ویلن', '🎸'], ['فوتبال|فوتسال', '⚽'],
  ['بسکتبال', '🏀'], ['والیبال', '🏐'], ['(^|\\s)شنا(\\s|$)', '🏊'], ['کاراته|تکواندو|جودو|کونگ|ووشو|دفاع', '🥋'],
  ['ژیمناستیک', '🤸'], ['شطرنج', '♟️'], ['علوم|آزمایش', '🔬'], ['کامپیوتر|رایانه|برنامه‌نویسی|برنامه نویسی', '💻'],
  ['رباتیک|ربات', '🤖'], ['انگلیسی|زبان|آلمانی|فرانسه', '🔤'], ['قرآن|دینی', '📖'], ['خوشنویسی|خطاطی|(^|\\s)خط(\\s|$)', '✒️'],
  ['قصه|داستان|کتاب|فارسی', '📚'], ['تئاتر|نمایش|بازیگری', '🎭'], ['چرتکه|محاسبات', '🧮'],
  ['باله|رقص', '🩰'], ['پینگ|تنیس', '🏓'], ['دوچرخه', '🚴'], ['سفال|کاردستی', '🧩'], ['اسکیت', '🛼'],
  ['یوگا', '🧘'], ['دویدن|دوومیدانی|دو میدانی|دو و میدانی', '🏃'],
];

const COLORS = ['#ff6b6b', '#ff9f43', '#feca57', '#1dd1a1', '#48dbfb', '#5f8bff', '#a55eea', '#ff78c4'];
const REMIND_OPTIONS = [5, 10, 15, 30, 45, 60, 120];

const THEMES = {
  sky: {
    name: 'آسمان آبی', mascot: '🐻', decor: ['☁️', '🎈', '🐦', '🌤️', '🪁'],
    vars: { '--bg1': '#8ec5fc', '--bg2': '#e0c3fc', '--primary': '#4f8cff', '--primary-2': '#8ab6ff', '--accent': '#ffd166',
      '--card': 'rgba(255,255,255,.86)', '--card-solid': '#ffffff', '--text': '#243b53', '--muted': '#6b7f95' },
  },
  forest: {
    name: 'جنگل سبز', mascot: '🦊', decor: ['🌳', '🍄', '🦋', '🌿', '🐞'],
    vars: { '--bg1': '#a8e063', '--bg2': '#56ab2f', '--primary': '#2e8b57', '--primary-2': '#5cc27a', '--accent': '#ffd166',
      '--card': 'rgba(255,255,255,.88)', '--card-solid': '#ffffff', '--text': '#1f3d2b', '--muted': '#5c7a68' },
  },
  candy: {
    name: 'شکرپنیری', mascot: '🦄', decor: ['🍭', '🍬', '🧁', '💖', '🍩'],
    vars: { '--bg1': '#ffb6d9', '--bg2': '#c3a6ff', '--primary': '#ff5fa2', '--primary-2': '#ff8fc2', '--accent': '#ffe066',
      '--card': 'rgba(255,255,255,.88)', '--card-solid': '#ffffff', '--text': '#4a2b4f', '--muted': '#8a6a90' },
  },
  ocean: {
    name: 'اقیانوس', mascot: '🐬', decor: ['🐠', '🐚', '🌊', '🐙', '🦀'],
    vars: { '--bg1': '#43e5c6', '--bg2': '#2193b0', '--primary': '#0e7c9c', '--primary-2': '#36a9c9', '--accent': '#ffcf5c',
      '--card': 'rgba(255,255,255,.88)', '--card-solid': '#ffffff', '--text': '#0f3b4a', '--muted': '#4f7784' },
  },
  sunny: {
    name: 'آفتابی', mascot: '🐥', decor: ['🌻', '☀️', '🍋', '🐝', '🌼'],
    vars: { '--bg1': '#ffe259', '--bg2': '#ffa751', '--primary': '#ff8c00', '--primary-2': '#ffb14a', '--accent': '#4fc3f7',
      '--card': 'rgba(255,255,255,.88)', '--card-solid': '#ffffff', '--text': '#4a3000', '--muted': '#8a6a30' },
  },
  rainbow: {
    name: 'رنگین‌کمان', mascot: '🐸', decor: ['🌈', '🎨', '🎉', '🦜', '🎈'],
    vars: { '--bg1': '#ff9a9e', '--bg2': '#fbc2eb', '--bg3': '#a6c1ee', '--primary': '#ff6b6b', '--primary-2': '#feca57', '--accent': '#1dd1a1',
      '--card': 'rgba(255,255,255,.88)', '--card-solid': '#ffffff', '--text': '#3a2a4a', '--muted': '#7a6a8a' },
  },
  space: {
    name: 'فضا', mascot: '👽', dark: true, decor: ['⭐', '🚀', '🪐', '🌙', '✨'],
    vars: { '--bg1': '#1b1f4b', '--bg2': '#0b0c2a', '--primary': '#7c5cff', '--primary-2': '#a58bff', '--accent': '#ffd166',
      '--card': 'rgba(40,44,90,.85)', '--card-solid': '#262a5c', '--text': '#f1f3ff', '--muted': '#b3b8e0' },
  },
};

/* ---------- ابزارهای کوچک ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toFa = (value) => String(value).replace(/\d/g, (d) => FA_DIGITS[d]);
const toEn = (value) => String(value)
  .replace(/[۰-۹]/g, (d) => FA_DIGITS.indexOf(d))
  .replace(/[٠-٩]/g, (d) => AR_DIGITS.indexOf(d));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const faDay = (date) => (date.getDay() + 1) % 7; // شنبه = ۰ ... جمعه = ۶
const pad2 = (n) => String(n).padStart(2, '0');
const dateKey = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
const toMin = (time) => {
  const [h, m] = String(time || '0:0').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
};
const fmtTime = (time) => (time ? toFa(time) : '');
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

function loadJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    toast('حافظه پر شده! چند عکس را حذف کن 🙏');
    return false;
  }
}

function faDateLabel(date) {
  try {
    return new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
  } catch {
    return DAYS[faDay(date)];
  }
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'صبح بخیر';
  if (hour < 16) return 'ظهر بخیر';
  if (hour < 20) return 'عصر بخیر';
  return 'شب بخیر';
}

function remainLabel(diffMinutes) {
  if (diffMinutes < 60) return `${toFa(diffMinutes)} دقیقه دیگه`;
  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;
  return `${toFa(hours)} ساعت${minutes ? ' و ' + toFa(minutes) + ' دقیقه' : ''} دیگه`;
}

function guessEmoji(name) {
  for (const [pattern, emoji] of EMOJI_HINTS) {
    if (new RegExp(pattern).test(name)) return emoji;
  }
  return '📚';
}

/* ---------- وضعیت برنامه ---------- */
let classes = loadJSON('rc_classes', []);
let settings = Object.assign(
  { theme: 'sky', remindDefault: 15, sound: true, childName: '', notified: {} },
  loadJSON('rc_settings', {}),
);
let currentView = 'today';
let selectedDay = faDay(new Date());
let editingId = null;
let formState = { emoji: '📚', color: COLORS[5], day: 0, photo: null };
let parsedLines = [];
let swReg = null;
let toastTimer = null;

function persist() {
  return saveJSON('rc_classes', classes) && saveJSON('rc_settings', settings);
}

/* ---------- پیام‌های کوچک ---------- */
function toast(message, ms = 2200) {
  const el = $('#toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}

function openModal(selector) {
  $(selector).classList.add('open');
}

function closeModal(selector) {
  $(selector).classList.remove('open');
}

/* ---------- تم ---------- */
function applyTheme(key) {
  const theme = THEMES[key] || THEMES.sky;
  const root = document.documentElement;
  root.style.removeProperty('--bg3');
  for (const [name, value] of Object.entries(theme.vars)) root.style.setProperty(name, value);
  root.dataset.theme = key;
  root.classList.toggle('dark', !!theme.dark);
  $('meta[name=theme-color]').content = theme.vars['--primary'];

  const decor = $('#bgDecor');
  decor.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const span = document.createElement('span');
    span.textContent = theme.decor[i % theme.decor.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.top = `${Math.random() * 100}%`;
    span.style.fontSize = `${22 + Math.random() * 30}px`;
    span.style.animationDuration = `${8 + Math.random() * 10}s`;
    span.style.animationDelay = `${-Math.random() * 10}s`;
    decor.appendChild(span);
  }
}

/* ---------- رندر ---------- */
function renderAll() {
  renderHeader();
  renderToday();
  renderWeek();
  renderThemes();
  renderSettings();
}

function renderHeader() {
  const theme = THEMES[settings.theme] || THEMES.sky;
  $('#mascot').textContent = theme.mascot;
  const name = settings.childName ? ` ${settings.childName} عزیز` : '';
  $('#greetTitle').textContent = `${greeting()}${name}! 👋`;
  $('#greetSub').textContent = `امروز ${faDateLabel(new Date())} است`;
  const stars = classes.reduce((sum, c) => sum + Object.keys(c.done || {}).length, 0);
  $('#starsBadge').textContent = `⭐ ${toFa(stars)}`;
}

function classCard(c, { doneKey = null, showDay = false } = {}) {
  const done = doneKey && c.done && c.done[doneKey];
  const timeText = `⏰ ${fmtTime(c.start)}${c.end ? ' تا ' + fmtTime(c.end) : ''}`;
  const placeText = c.place ? ` • 📍 ${esc(c.place)}` : '';
  const dayText = showDay ? `${DAYS[c.day]} • ` : '';
  const media = c.photo
    ? `<img class="cls-photo" src="${c.photo}" alt="">`
    : `<div class="cls-emoji">${esc(c.emoji)}</div>`;
  const doneButton = doneKey
    ? `<button class="done-btn" data-done="${c.id}" title="انجام شد">${done ? '⭐' : '☆'}</button>`
    : '';
  return `
    <article class="cls ${done ? 'done' : ''}" style="--c:${c.color}" data-id="${c.id}">
      ${media}
      <div class="cls-body">
        <h3>${esc(c.name)}</h3>
        <p>${dayText}${timeText}${placeText}</p>
        ${c.note ? `<p class="note">📝 ${esc(c.note)}</p>` : ''}
      </div>
      ${doneButton}
    </article>`;
}

function sortedByTime(list) {
  return list.slice().sort((a, b) => toMin(a.start) - toMin(b.start));
}

function renderToday() {
  const now = new Date();
  const today = faDay(now);
  const key = dateKey(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const list = sortedByTime(classes.filter((c) => c.day === today));

  const current = list.find((c) => {
    const start = toMin(c.start);
    const end = c.end ? toMin(c.end) : start + 60;
    return start <= nowMin && nowMin < end;
  });
  const next = list.find((c) => toMin(c.start) > nowMin);
  const hero = $('#hero');

  if (current) {
    hero.innerHTML = `
      <div class="hero-emoji">${esc(current.emoji)}</div>
      <div>
        <div class="hero-label">الان وقتِ کلاسه! 🎒</div>
        <h2>${esc(current.name)}</h2>
        <p>${fmtTime(current.start)}${current.end ? ' تا ' + fmtTime(current.end) : ''}${current.place ? ' • ' + esc(current.place) : ''}</p>
      </div>`;
  } else if (next) {
    const diff = toMin(next.start) - nowMin;
    hero.innerHTML = `
      <div class="hero-emoji">${esc(next.emoji)}</div>
      <div>
        <div class="hero-label">کلاس بعدی</div>
        <h2>${esc(next.name)}</h2>
        <p>${remainLabel(diff)} • ساعت ${fmtTime(next.start)}</p>
      </div>`;
  } else if (list.length) {
    hero.innerHTML = `
      <div class="hero-emoji">🎉</div>
      <div>
        <div class="hero-label">آفرین!</div>
        <h2>کلاس‌های امروز تمام شد</h2>
        <p>حالا وقت بازی و استراحته 😄</p>
      </div>`;
  } else {
    hero.innerHTML = `
      <div class="hero-emoji">😴</div>
      <div>
        <div class="hero-label">امروز</div>
        <h2>کلاسی نداری</h2>
        <p>با دکمهٔ + کلاس اضافه کن</p>
      </div>`;
  }

  $('#todayList').innerHTML = list.length
    ? list.map((c) => classCard(c, { doneKey: key })).join('')
    : `<div class="empty"><span class="big-ico">🧸</span>امروز هیچ کلاسی نداری.<br>روز خوبی داشته باشی!</div>`;

  const canAsk = 'Notification' in window && Notification.permission === 'default';
  $('#notifPrompt').hidden = !canAsk;
}

function renderWeek() {
  const today = faDay(new Date());
  $('#dayChips').innerHTML = DAYS.map((day, i) => `
    <button class="chip ${i === selectedDay ? 'active' : ''} ${i === today ? 'today' : ''}" data-day="${i}">
      ${day}${i === today ? ' 📍' : ''}
    </button>`).join('');
  const list = sortedByTime(classes.filter((c) => c.day === selectedDay));
  $('#weekList').innerHTML = list.length
    ? list.map((c) => classCard(c)).join('')
    : `<div class="empty"><span class="big-ico">🌈</span>${DAYS[selectedDay]} کلاسی نداری.<br>با دکمهٔ + یکی اضافه کن!</div>`;
}

function renderThemes() {
  $('#themeGrid').innerHTML = Object.entries(THEMES).map(([key, t]) => {
    const bg3 = t.vars['--bg3'] ? `, ${t.vars['--bg3']}` : '';
    const active = key === settings.theme;
    return `
      <button class="theme-card ${active ? 'active' : ''}" data-theme="${key}"
              style="background:linear-gradient(160deg,${t.vars['--bg1']},${t.vars['--bg2']}${bg3})">
        <span class="theme-mascot">${t.mascot}</span>
        <span class="theme-name">${t.name}</span>
        <span class="theme-decor">${t.decor.slice(0, 3).join(' ')}</span>
        ${active ? '<span class="theme-check">✔</span>' : ''}
      </button>`;
  }).join('');
}

function renderSettings() {
  $('#sName').value = settings.childName || '';
  $('#sRemind').value = String(settings.remindDefault);
  $('#sSound').checked = !!settings.sound;
  const status = $('#notifStatus');
  const button = $('#btnNotif');
  if (!('Notification' in window)) {
    status.textContent = 'پشتیبانی نمی‌شود';
    button.hidden = true;
  } else if (Notification.permission === 'granted') {
    status.textContent = 'فعال ✅';
    button.hidden = true;
  } else if (Notification.permission === 'denied') {
    status.textContent = 'مسدود شده ❌ (از تنظیمات مرورگر فعال کن)';
    button.hidden = true;
  } else {
    status.textContent = 'غیرفعال';
    button.hidden = false;
  }
}

function showView(name) {
  currentView = name;
  $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${name}`));
  $$('.tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'today') renderToday();
  if (name === 'week') renderWeek();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- فرم کلاس ---------- */
function fillRemindSelect(select) {
  select.innerHTML = REMIND_OPTIONS.map((m) => {
    const label = m >= 60 ? `${toFa(m / 60)} ساعت` : `${toFa(m)} دقیقه`;
    return `<option value="${m}">${label} قبل</option>`;
  }).join('');
}

function renderEmojiGrid() {
  $('#emojiGrid').innerHTML = EMOJIS.map((e) => `
    <button type="button" class="${e === formState.emoji ? 'active' : ''}" data-emoji="${e}">${e}</button>`).join('');
  $('#fEmojiCustom').value = EMOJIS.includes(formState.emoji) ? '' : formState.emoji;
}

function renderColorRow() {
  $('#colorRow').innerHTML = COLORS.map((c) => `
    <button type="button" class="${c === formState.color ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`).join('');
}

function renderFormDays() {
  $('#fDayChips').innerHTML = DAYS.map((d, i) => `
    <button type="button" class="chip ${i === formState.day ? 'active' : ''}" data-fday="${i}">${d}</button>`).join('');
}

function renderPhoto() {
  const img = $('#photoPreview');
  img.hidden = !formState.photo;
  img.src = formState.photo || '';
  $('#btnRemovePhoto').hidden = !formState.photo;
  $('#btnPickPhoto').textContent = formState.photo ? '🖼️ عوض کردن عکس' : '🖼️ انتخاب عکس از گالری';
}

function openForm(id = null, preset = {}) {
  editingId = id;
  const existing = id ? classes.find((c) => c.id === id) : null;
  const data = existing || Object.assign({
    name: '', emoji: '📚', color: COLORS[5], day: faDay(new Date()), start: '', end: '',
    place: '', note: '', remindBefore: settings.remindDefault, photo: null,
  }, preset);

  $('#formTitle').textContent = existing ? '✏️ ویرایش کلاس' : '✨ کلاس جدید';
  $('#fName').value = data.name || '';
  $('#fStart').value = data.start || '';
  $('#fEnd').value = data.end || '';
  $('#fPlace').value = data.place || '';
  $('#fNote').value = data.note || '';
  $('#fRemind').value = String(data.remindBefore ?? settings.remindDefault);
  formState = { emoji: data.emoji || '📚', color: data.color || COLORS[5], day: data.day ?? 0, photo: data.photo || null };
  renderEmojiGrid();
  renderColorRow();
  renderFormDays();
  renderPhoto();
  $('#btnDelete').hidden = !existing;
  openModal('#modalForm');
}

function submitForm(event) {
  event.preventDefault();
  const name = $('#fName').value.trim();
  const start = $('#fStart').value;
  const end = $('#fEnd').value;
  if (!name || !start) {
    toast('اسم کلاس و ساعت شروع را بنویس 😊');
    return;
  }
  if (end && toMin(end) <= toMin(start)) {
    toast('ساعت پایان باید بعد از شروع باشد ⏰');
    return;
  }
  const payload = {
    name, start, end,
    place: $('#fPlace').value.trim(),
    note: $('#fNote').value.trim(),
    remindBefore: Number($('#fRemind').value) || settings.remindDefault,
    emoji: formState.emoji || '📚',
    color: formState.color,
    day: formState.day,
    photo: formState.photo,
  };

  const previous = classes;
  if (editingId) {
    classes = classes.map((c) => (c.id === editingId ? { ...c, ...payload } : c));
  } else {
    classes = [...classes, { id: uid(), done: {}, ...payload }];
  }
  if (!persist()) {
    classes = previous;
    return;
  }
  const wasEditing = !!editingId;
  closeModal('#modalForm');
  renderAll();
  if (!wasEditing) {
    confetti();
    chime();
  }
  toast(wasEditing ? 'ذخیره شد ✅' : 'کلاس اضافه شد 🎉');
}

function deleteClass() {
  if (!editingId) return;
  const target = classes.find((c) => c.id === editingId);
  if (!confirm(`کلاس «${target ? target.name : ''}» حذف شود؟`)) return;
  classes = classes.filter((c) => c.id !== editingId);
  persist();
  closeModal('#modalForm');
  renderAll();
  toast('حذف شد 🗑️');
}

function toggleDone(id) {
  const target = classes.find((c) => c.id === id);
  if (!target) return;
  const key = dateKey(new Date());
  target.done = target.done || {};
  if (target.done[key]) {
    delete target.done[key];
  } else {
    target.done[key] = true;
    confetti(60);
    chime();
    toast('آفرین! یک ستاره گرفتی ⭐');
  }
  persist();
  renderHeader();
  renderToday();
}

/* ---------- عکس ---------- */
function resizeImage(file, maxSize = 720) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('bad image'));
    };
    img.src = url;
  });
}

async function handleGalleryFile(event) {
  const input = event.target;
  const file = input.files && input.files[0];
  const mode = input.dataset.mode || 'new';
  input.value = '';
  if (!file) return;
  try {
    const photo = await resizeImage(file);
    if (mode === 'form') {
      formState.photo = photo;
      renderPhoto();
    } else {
      closeModal('#sheetAdd');
      openForm(null, { photo });
      toast('حالا اسم و ساعت کلاس را بنویس ✏️');
    }
  } catch {
    toast('این عکس باز نشد 😕');
  }
}

/* ---------- افزودن با متن ---------- */
function parseTime(h, m = '0') {
  const hour = Number(h);
  const minute = Number(m);
  if (hour > 23 || minute > 59) return null;
  return `${pad2(hour)}:${pad2(minute)}`;
}

function parseLine(line) {
  let text = toEn(line).trim();
  if (!text) return null;

  let day = null;
  for (const [index, pattern] of DAY_PATTERNS) {
    if (pattern.test(text)) {
      day = index;
      text = text.replace(pattern, ' ');
      break;
    }
  }

  // ساعت‌ها را با جای‌گذاری فاصلهٔ هم‌طول پیدا می‌کنیم تا ترتیبشان در جمله حفظ شود
  const found = [];
  const blank = (s) => ' '.repeat(s.length);
  const record = (offset, time) => { if (time) found.push({ offset, time }); };
  // ۹:۳۰ یا ۹.۳۰
  text = text.replace(/(\d{1,2})\s*[:：.٫]\s*(\d{1,2})/g, (m, h, mm, offset) => { record(offset, parseTime(h, mm)); return blank(m); });
  // ساعت ۹
  text = text.replace(/ساعت\s*(\d{1,2})/g, (m, h, offset) => { record(offset, parseTime(h)); return blank(m); });
  // ۹ تا …
  text = text.replace(/(\d{1,2})(\s*تا)(?=\s|\d|$)/g, (m, h, rest, offset) => { record(offset, parseTime(h)); return blank(h) + rest; });
  // … تا ۱۰
  text = text.replace(/((?:^|\s)تا\s*)(\d{1,2})(?=\s|$)/g, (m, pre, h, offset) => { record(offset + pre.length, parseTime(h)); return pre + blank(h); });
  // عدد تنها (مثلاً «شنا پنجشنبه ۱۸») فقط وقتی هیچ ساعتی پیدا نشده و عدد شبیه ساعت است
  if (!found.length) {
    text = text.replace(/(?:^|\s)(\d{1,2})(?=\s|$)/, (m, h, offset) => {
      const hour = Number(h);
      if (hour < 6 || hour > 23) return m;
      record(offset, parseTime(h));
      return ' ';
    });
  }
  // «تا» باقی‌مانده و علائم اضافه
  text = text.replace(/(?:^|\s)(تا|از|ساعت)(?=\s|$)/g, ' ').replace(/[،,;؛|-]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!text) return null;
  found.sort((a, b) => a.offset - b.offset);
  let [start, end] = found.map((f) => f.time);
  if (start && end && toMin(end) < toMin(start)) [start, end] = [end, start];
  return {
    name: text,
    day,
    start: start || null,
    end: end || '',
    emoji: guessEmoji(text),
  };
}

function renderTextPreview() {
  const lines = $('#textInput').value.split('\n');
  parsedLines = lines.map(parseLine).filter(Boolean);
  const today = faDay(new Date());
  $('#textPreview').innerHTML = parsedLines.map((p) => {
    const dayLabel = p.day === null ? `<span class="warn">روز نوشته نشده → ${DAYS[today]}</span>` : DAYS[p.day];
    const timeLabel = p.start ? `⏰ ${fmtTime(p.start)}${p.end ? ' تا ' + fmtTime(p.end) : ''}` : '<span class="warn">ساعت نوشته نشده → ۰۸:۰۰</span>';
    return `
      <div class="row">
        <span class="pe">${p.emoji}</span>
        <div class="pt"><b>${esc(p.name)}</b>${dayLabel} • ${timeLabel}</div>
      </div>`;
  }).join('');
  $('#btnTextAdd').disabled = parsedLines.length === 0;
  $('#btnTextAdd').textContent = parsedLines.length ? `✅ افزودن ${toFa(parsedLines.length)} کلاس` : '✅ افزودن همه';
}

function addParsedClasses() {
  if (!parsedLines.length) return;
  const today = faDay(new Date());
  const previous = classes;
  const fresh = parsedLines.map((p, i) => ({
    id: uid(),
    done: {},
    name: p.name,
    emoji: p.emoji,
    color: COLORS[i % COLORS.length],
    day: p.day === null ? today : p.day,
    start: p.start || '08:00',
    end: p.end || '',
    place: '',
    note: '',
    remindBefore: settings.remindDefault,
    photo: null,
  }));
  classes = [...classes, ...fresh];
  if (!persist()) {
    classes = previous;
    return;
  }
  $('#textInput').value = '';
  renderTextPreview();
  closeModal('#modalText');
  renderAll();
  confetti();
  chime();
  toast(`${toFa(fresh.length)} کلاس اضافه شد 🎉`);
}

/* ---------- یادآوری ---------- */
async function requestNotifications() {
  if (!('Notification' in window)) {
    toast('این مرورگر اعلان ندارد 😕');
    return;
  }
  const result = await Notification.requestPermission();
  renderSettings();
  renderToday();
  if (result === 'granted') {
    toast('اعلان‌ها فعال شد 🔔');
    notify('یادآور کلاس‌های من', 'اعلان‌ها فعال شد! حالا کلاس‌ها را به‌موقع یادت می‌اندازم 🎒');
  } else {
    toast('اجازه داده نشد 🙁');
  }
}

function notify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const options = {
    body,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    vibrate: [200, 100, 200],
    tag: `rc-${Date.now()}`,
  };
  try {
    if (swReg && swReg.showNotification) swReg.showNotification(title, options);
    else new Notification(title, options);
  } catch {
    /* بعضی مرورگرها اجازه نمی‌دهند */
  }
}

function showBanner(emoji, message) {
  $('#bannerEmoji').textContent = emoji;
  $('#bannerText').textContent = message;
  $('#banner').hidden = false;
  clearTimeout(showBanner.timer);
  showBanner.timer = setTimeout(() => { $('#banner').hidden = true; }, 60000);
}

function fireReminder(c, message) {
  showBanner(c.emoji, message);
  chime();
  notify(`${c.emoji} ${c.name}`, message);
}

function checkReminders() {
  const now = new Date();
  const today = faDay(now);
  const key = dateKey(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();

  // پاک کردن یادآوری‌های روزهای قبل
  for (const tag of Object.keys(settings.notified)) {
    if (!tag.includes(`|${key}|`)) delete settings.notified[tag];
  }

  let changed = false;
  for (const c of classes.filter((x) => x.day === today)) {
    const start = toMin(c.start);
    const before = Number(c.remindBefore ?? settings.remindDefault);
    const preTag = `${c.id}|${key}|pre`;
    const startTag = `${c.id}|${key}|start`;
    const preTime = start - before;

    if (nowMin >= preTime && nowMin < start && !settings.notified[preTag]) {
      settings.notified[preTag] = true;
      changed = true;
      fireReminder(c, `${remainLabel(start - nowMin)} کلاس ${c.name} شروع می‌شه! آماده شو 🎒`);
    }
    if (nowMin >= start && nowMin < start + 2 && !settings.notified[startTag]) {
      settings.notified[startTag] = true;
      changed = true;
      fireReminder(c, `الان وقت کلاس ${c.name} است! موفق باشی 🌟`);
    }
  }
  if (changed) saveJSON('rc_settings', settings);
}

/* ---------- صدا و جشن ---------- */
function chime() {
  if (!settings.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const t = ctx.currentTime + i * 0.18;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      osc.start(t);
      osc.stop(t + 0.55);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {
    /* بدون صدا ادامه می‌دهیم */
  }
}

function confetti(count = 130) {
  const canvas = $('#confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';
  const parts = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 6 + Math.random() * 8,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vy: 3 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vr: -0.2 + Math.random() * 0.4,
  }));
  const startedAt = performance.now();
  function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of parts) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.w / 2, p.w, p.w * 0.6);
      ctx.restore();
    }
    if (now - startedAt < 1800) requestAnimationFrame(frame);
    else canvas.style.display = 'none';
  }
  requestAnimationFrame(frame);
}

/* ---------- پشتیبان ---------- */
function exportBackup() {
  const data = { app: 'reminder-class', version: 1, exportedAt: new Date().toISOString(), classes, settings: { ...settings, notified: {} } };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `class-reminder-backup-${dateKey(new Date())}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('فایل پشتیبان ذخیره شد 💾');
}

function importBackup(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.classes)) throw new Error('bad');
      if (!confirm(`${toFa(data.classes.length)} کلاس از فایل خوانده شد. جایگزین کلاس‌های فعلی شود؟`)) return;
      classes = data.classes;
      if (data.settings) settings = Object.assign(settings, data.settings, { notified: {} });
      persist();
      applyTheme(settings.theme);
      renderAll();
      toast('بازگردانی شد ✅');
    } catch {
      toast('این فایل پشتیبان معتبر نیست 😕');
    }
  };
  reader.readAsText(file);
}

/* ---------- رویدادها ---------- */
function bindEvents() {
  // تب‌ها
  $$('.tabbar button').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));

  // بستن مودال‌ها
  $$('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close]')) modal.classList.remove('open');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal.open').forEach((m) => m.classList.remove('open'));
  });

  // افزودن
  $('#fabAdd').addEventListener('click', () => openModal('#sheetAdd'));
  $('#optManual').addEventListener('click', () => {
    closeModal('#sheetAdd');
    openForm(null, { day: currentView === 'week' ? selectedDay : faDay(new Date()) });
  });
  $('#optPhoto').addEventListener('click', () => {
    const input = $('#fileGallery');
    input.dataset.mode = 'new';
    input.click();
  });
  $('#optText').addEventListener('click', () => {
    closeModal('#sheetAdd');
    renderTextPreview();
    openModal('#modalText');
  });
  $('#fileGallery').addEventListener('change', handleGalleryFile);

  // فرم
  $('#classForm').addEventListener('submit', submitForm);
  $('#btnDelete').addEventListener('click', deleteClass);
  $('#btnPickPhoto').addEventListener('click', () => {
    const input = $('#fileGallery');
    input.dataset.mode = 'form';
    input.click();
  });
  $('#btnRemovePhoto').addEventListener('click', () => {
    formState.photo = null;
    renderPhoto();
  });
  $('#emojiGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-emoji]');
    if (!b) return;
    formState.emoji = b.dataset.emoji;
    renderEmojiGrid();
  });
  $('#fEmojiCustom').addEventListener('input', (e) => {
    const value = e.target.value.trim();
    if (value) {
      formState.emoji = value;
      $$('#emojiGrid button').forEach((b) => b.classList.remove('active'));
    }
  });
  $('#colorRow').addEventListener('click', (e) => {
    const b = e.target.closest('[data-color]');
    if (!b) return;
    formState.color = b.dataset.color;
    renderColorRow();
  });
  $('#fDayChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-fday]');
    if (!b) return;
    formState.day = Number(b.dataset.fday);
    renderFormDays();
  });
  $('#fName').addEventListener('input', (e) => {
    if (editingId) return;
    const guessed = guessEmoji(e.target.value);
    if (guessed !== '📚' && !$('#fEmojiCustom').value) {
      formState.emoji = guessed;
      renderEmojiGrid();
    }
  });

  // متن
  $('#textInput').addEventListener('input', renderTextPreview);
  $('#btnTextAdd').addEventListener('click', addParsedClasses);

  // لیست‌ها (کلیک روی کارت، ستاره، عکس)
  $('#main').addEventListener('click', (e) => {
    const doneBtn = e.target.closest('[data-done]');
    if (doneBtn) {
      toggleDone(doneBtn.dataset.done);
      return;
    }
    const photo = e.target.closest('.cls-photo');
    if (photo) {
      $('#lightboxImg').src = photo.src;
      openModal('#lightbox');
      return;
    }
    const card = e.target.closest('.cls');
    if (card) {
      openForm(card.dataset.id);
      return;
    }
    const chip = e.target.closest('[data-day]');
    if (chip) {
      selectedDay = Number(chip.dataset.day);
      renderWeek();
      return;
    }
    const themeCard = e.target.closest('[data-theme]');
    if (themeCard) {
      settings.theme = themeCard.dataset.theme;
      persist();
      applyTheme(settings.theme);
      renderHeader();
      renderThemes();
      confetti(50);
      toast(`تم «${THEMES[settings.theme].name}» انتخاب شد ${THEMES[settings.theme].mascot}`);
    }
  });

  // تنظیمات
  $('#sName').addEventListener('change', (e) => {
    settings.childName = e.target.value.trim();
    persist();
    renderHeader();
  });
  $('#sRemind').addEventListener('change', (e) => {
    settings.remindDefault = Number(e.target.value);
    persist();
  });
  $('#sSound').addEventListener('change', (e) => {
    settings.sound = e.target.checked;
    persist();
    if (settings.sound) chime();
  });
  $('#btnNotif').addEventListener('click', requestNotifications);
  $('#btnNotifPrompt').addEventListener('click', requestNotifications);
  $('#btnExport').addEventListener('click', exportBackup);
  $('#btnImport').addEventListener('click', () => $('#fileImport').click());
  $('#fileImport').addEventListener('change', importBackup);
  $('#btnClear').addEventListener('click', () => {
    if (!classes.length) {
      toast('کلاسی برای پاک کردن نیست');
      return;
    }
    if (!confirm('همهٔ کلاس‌ها پاک شوند؟ این کار برگشت ندارد!')) return;
    classes = [];
    persist();
    renderAll();
    toast('همه چیز پاک شد 🧹');
  });

  $('#bannerClose').addEventListener('click', () => { $('#banner').hidden = true; });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      checkReminders();
      renderHeader();
      if (currentView === 'today') renderToday();
    }
  });
}

/* ---------- شروع ---------- */
function init() {
  fillRemindSelect($('#fRemind'));
  fillRemindSelect($('#sRemind'));
  applyTheme(settings.theme);
  renderAll();
  bindEvents();
  checkReminders();
  setInterval(() => {
    checkReminders();
    if (currentView === 'today') {
      renderHeader();
      renderToday();
    }
  }, 30000);

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js')
      .then((reg) => { swReg = reg; })
      .catch(() => { /* بدون آفلاین ادامه می‌دهیم */ });
  }
}

document.addEventListener('DOMContentLoaded', init);
