'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const hero = $('.hero');
const bar = $('.bar');
const viewer = $('.viewer');
const audio = $('audio');
const pad = number => String(number).padStart(2, '0');
const wrap = (n, length) => (n + length) % length;
const photoPath = name => 'assets/photos/' + name + '.webp';
let arabic = false;
const t = pair => pair[Number(arabic)];

$('#year').textContent = new Date().getFullYear();
const cairoTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: true
});
function clock() { $('.place time').textContent = cairoTime.format(Date.now()); }
clock();
setInterval(clock, 10000);

// Navigation and scroll-linked motion
const navItems = $$('.nav a');
const menu = $('.menu-btn');
const small = matchMedia('(max-width:760px)');
function setMenu(open) {
  root.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  $('main').inert = $('footer').inert = open;
  bar.classList.remove('away');
}
menu.onclick = () => setMenu(!root.classList.contains('menu-open'));
small.addEventListener('change', () => setMenu(false));
bar.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
const ticker = $('.ticker');
ticker.after(ticker.cloneNode(true));
const art = $('.art');
const intro = $('.intro');
let lastY = scrollY;
let scheduled = false;
function onScroll() {
  scheduled = false;
  const y = Math.max(0, scrollY);
  const height = hero.offsetHeight;
  bar.classList.toggle('compact', y > 56);
  if (Math.abs(y - lastY) > 5 || !y) {
    bar.classList.toggle('away', y > lastY && y > height * .8);
    lastY = y;
  }
  if (y < height + 80 && !reduced.matches) {
    art.style.setProperty('--float', y * .29 + 'px');
    intro.style.setProperty('--drift', y * .12 + 'px');
  }
  const point = window.innerHeight * .4;
  const current = navItems.filter(link => $(link.hash).getBoundingClientRect().top <= point).pop();
  for (const link of navItems) {
    if (link === current && $('#contact').getBoundingClientRect().top > point) {
      link.setAttribute('aria-current', 'location');
    } else link.removeAttribute('aria-current');
  }
}
function scheduleScroll() {
  if (!scheduled) requestAnimationFrame(onScroll);
  scheduled = true;
}
window.addEventListener('scroll', scheduleScroll, {passive:true});
window.addEventListener('resize', scheduleScroll);
onScroll();

let x = 0, y = 0, targetX = 0, targetY = 0, moving = false;
function followPointer() {
  x += (targetX - x) * .075;
  y += (targetY - y) * .075;
  art.style.setProperty('--x', x.toFixed(2) + 'px');
  art.style.setProperty('--y', y.toFixed(2) + 'px');
  moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .1;
  if (moving) requestAnimationFrame(followPointer);
}
hero.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType !== 'mouse') return;
  targetX = (event.clientX / innerWidth - .5) * -25;
  targetY = (event.clientY / innerHeight - .5) * -18;
  if (!moving) followPointer();
});
hero.addEventListener('pointerleave', () => {
  targetX = targetY = 0;
  if (!moving) followPointer();
});

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('in-view');
    reveal.unobserve(entry.target);
  }
}, {threshold:.07});
$$('[data-reveal]').forEach(element => reveal.observe(element));

function swipe(area, change) {
  let start;
  area.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  area.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.45 * Math.abs(end.clientY - start.clientY)) {
      change(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive:true});
}

// A single polygon wipes across the new frame in staggered strips.
const thumbs = $$('.thumbs button');
let activeSlide = 0;
let request = 0;
function shutter(progress, reverse) {
  const points = ['0% 0%'];
  for (let i = 0; i < 6; i++) {
    const fraction = Math.max(0, Math.min(1, progress * 1.46 - i * .092));
    const edge = (1 - (1 - fraction) ** 3) * 100;
    const top = reverse ? 100 - edge : edge;
    points.push(i * 100 / 6 + '% ' + top + '%', (i + 1) * 100 / 6 + '% ' + top + '%');
  }
  points.push('100% 0%');
  return 'polygon(' + points.join(',') + ')';
}
async function showSlide(index, reverse) {
  const ticket = ++request;
  const selection = wrap(index, thumbs.length);
  const name = thumbs[selection].dataset.photo;
  activeSlide = selection;
  thumbs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selection)));
  $('#current').textContent = pad(selection + 1);
  $('#hero-status').textContent = t(photoDescriptions[name]);
  const image = new Image();
  image.src = photoPath(name);
  try { await image.decode(); } catch { /* The CSS background can retry the request. */ }
  if (ticket !== request) return;
  const next = document.createElement('div');
  next.className = 'scene ' + name;
  next.style.setProperty('--photo', 'url("' + photoPath(name) + '")');
  const old = art.lastElementChild;
  art.replaceChildren(old, next);
  if (!reduced.matches) {
    const keyframes = Array.from({length:31}, (_, i) => ({clipPath:shutter(i / 30, reverse)}));
    const revealFrame = reverse ? old : next;
    if (reverse) old.style.zIndex = '1';
    const wipe = revealFrame.animate(keyframes, {duration:850, easing:'cubic-bezier(.45,0,.35,1)'});
    await wipe.finished;
  }
  old.remove();
}
function stepSlide(step) { showSlide(activeSlide + step, step < 0); }
thumbs.forEach((button, index) => button.onclick = () => {
  if (index !== activeSlide) showSlide(index, index < activeSlide);
});
$('.slider .prev').onclick = () => stepSlide(-1);
$('.slider .next').onclick = () => stepSlide(1);
swipe(hero, stepSlide);

// Projects
const grid = $('.projects');
const filters = $$('.filters button');
const more = $('.more');
const initialCount = 6;
let filter = 'all';
let expanded = false;
function filteredWork() {
  return portfolio.filter(item => filter === 'all' || (item.vimeo ? 'film' : 'photo') === filter);
}
function projectCard(item, index) {
  const card = document.createElement('button');
  const film = Boolean(item.vimeo);
  const title = t(item.title);
  const verb = film ? t(['Play', 'شغّل']) : t(['View', 'اعرض']);
  const image = film ? 'assets/films/' + item.vimeo + '.webp' : photoPath(item.photos[0]);
  const mark = film ? '<use href="#play"/>' :
    '<path d="M7 3h14v14H7zM3 7v14h14" stroke="currentColor" stroke-width="1.8" fill="none"/>';
  card.className = 'project';
  card.innerHTML = '<span class="cover"><img loading="lazy" alt="">' +
    '<span class="meta" dir="ltr"><svg viewBox="0 0 24 24">' + mark + '</svg>' +
    (film ? item.duration : pad(item.photos.length)) + '</span><span class="open"></span></span>' +
    '<span class="caption"><span></span><small></small></span>';
  card.querySelector('img').src = image;
  card.querySelector('.open').textContent = verb;
  card.querySelector('.caption span').textContent = title;
  card.querySelector('small').textContent = t(item.category);
  card.style.setProperty('--delay', (index % (innerWidth > 980 ? 3 : 2)) * 70 + 'ms');
  card.onclick = () => openProject(item);
  const cover = card.querySelector('.cover');
  cover.onpointermove = event => {
    if (event.pointerType !== 'mouse') return;
    const rect = cover.getBoundingClientRect();
    cover.style.setProperty('--u', event.clientX - rect.left + 'px');
    cover.style.setProperty('--v', event.clientY - rect.bottom + 'px');
  };
  reveal.observe(card);
  return card;
}
function renderProjects() {
  const items = filteredWork();
  for (const card of grid.children) reveal.unobserve(card);
  grid.replaceChildren(...items.slice(0, expanded ? items.length : initialCount).map(projectCard));
  more.hidden = items.length <= initialCount;
  more.setAttribute('aria-expanded', String(expanded));
  more.firstElementChild.textContent = expanded ? t(['Show less','اعرض أقل']) : t(['All projects','كل الأعمال']);
  $('#remaining').textContent = expanded ? '' : '(' + items.length + ')';
  for (const tab of filters) tab.setAttribute('aria-pressed', String(tab.dataset.kind === filter));
}
for (const tab of filters) tab.onclick = () => {
  filter = tab.dataset.kind;
  expanded = false;
  renderProjects();
};
more.onclick = () => {
  expanded = !expanded;
  renderProjects();
  if (expanded) {
    grid.children[initialCount].focus({preventScroll:true});
    grid.children[initialCount].scrollIntoView({block:'center'});
  } else $('#work').scrollIntoView();
};

// Native modal with keyboard, touch, and an external link for the Vimeo player.
let collection, itemIndex, photoIndex;
const media = $('.media');
const playerOrigin = 'https://player.vimeo.com';
let pendingPlayer;
// Keep the poster on screen until Vimeo confirms the player is ready.
function embedFilm(item, title) {
  const player = document.createElement('iframe');
  player.title = title;
  player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  player.allowFullscreen = true;
  player.src = playerOrigin + '/video/' + item.vimeo + '?autoplay=1&dnt=1&playsinline=1';
  $('.vimeo').href = 'https://vimeo.com/' + item.vimeo;
  const overlay = document.createElement('div');
  overlay.className = 'film-placeholder';
  const poster = new Image();
  poster.alt = '';
  poster.src = 'assets/films/' + item.vimeo + '.webp';
  const loading = document.createElement('span');
  loading.setAttribute('role','status');
  loading.textContent = t(['Loading film','جاري تحميل الفيلم']);
  overlay.append(poster, loading);
  player.onload = () => player.contentWindow?.postMessage({method:'ping'}, playerOrigin);
  media.replaceChildren(player, overlay);
  pendingPlayer = setTimeout(() => {
    const link = $('.vimeo').cloneNode(true);
    link.className = '';
    loading.replaceWith(link);
    $('.position').hidden = false;
    $('.position').textContent = pad(itemIndex + 1) + ' / ' + pad(collection.length);
  }, 4800);
}
window.addEventListener('message', event => {
  const player = media.querySelector('iframe');
  if (event.origin !== playerOrigin || !player || event.source !== player.contentWindow) return;
  let message = event.data;
  if (typeof message === 'string') {
    try { message = JSON.parse(message); } catch { return; }
  }
  if (message?.event === 'ready' || message?.method === 'ping') {
    clearTimeout(pendingPlayer);
    media.querySelector('.film-placeholder')?.remove();
    $('.position').hidden = true;
  }
});
function openProject(item) {
  audio.pause();
  collection = filteredWork().filter(work => Boolean(work.vimeo) === Boolean(item.vimeo));
  itemIndex = collection.indexOf(item);
  photoIndex = 0;
  viewer.showModal();
  renderMedia();
}
function renderMedia() {
  clearTimeout(pendingPlayer);
  const item = collection[itemIndex];
  const title = t(item.title);
  $('#view-title').textContent = title;
  $('.vimeo').hidden = !item.vimeo;
  $('.position').hidden = Boolean(item.vimeo);
  if (item.vimeo) {
    embedFilm(item, title);
  } else {
    const photo = new Image();
    const name = item.photos[photoIndex];
    photo.src = photoPath(name);
    photo.alt = t(photoDescriptions[name]);
    media.replaceChildren(photo);
    $('.position').textContent = pad(photoIndex + 1) + ' / ' + pad(item.photos.length);
  }
}
function moveMedia(step) {
  const item = collection[itemIndex];
  photoIndex += step;
  if (item.vimeo || photoIndex < 0 || photoIndex >= item.photos.length) {
    itemIndex = wrap(itemIndex + step, collection.length);
    photoIndex = step > 0 || item.vimeo ? 0 : collection[itemIndex].photos.length - 1;
  }
  renderMedia();
}
$('.viewer .prev').onclick = () => moveMedia(-1);
$('.viewer .next').onclick = () => moveMedia(1);
$('.viewer .close').onclick = () => viewer.close();
viewer.onclose = () => {
  clearTimeout(pendingPlayer);
  media.replaceChildren();
};
swipe(media, moveMedia);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && root.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.tagName === 'INPUT') return;
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
  if (!step) return;
  if (viewer.open) moveMedia(step);
  else if (scrollY < hero.offsetHeight * .5 && !root.classList.contains('menu-open')) stepSlide(step);
});

// Audio remains local and never starts without a user gesture.
const seek = $('.wave input');
const toggle = $('.audio-toggle');
function durationLabel(seconds) {
  return Math.floor(seconds / 60) + ':' + pad(Math.floor(seconds % 60));
}
const bars = peaks.map(peak => {
  const line = document.createElement('i');
  line.style.height = peak + '%';
  $('.wave').append(line);
  return line;
});
function playerProgress() {
  const duration = audio.duration || 38.818;
  seek.max = duration;
  seek.value = audio.currentTime;
  const time = durationLabel(audio.ended ? Math.round(duration) : audio.currentTime);
  $('.times span').textContent = time;
  $('.times span:last-child').textContent = durationLabel(Math.round(duration));
  seek.setAttribute('aria-valuetext', time);
  const heard = audio.currentTime / duration * bars.length;
  bars.forEach((line, i) => line.classList.toggle('heard', i < heard));
}
function playerState() {
  for (const selector of ['.record','.player']) $(selector).classList.toggle('playing', !audio.paused);
  toggle.setAttribute('aria-label', audio.paused ? t(['Play sample','شغّل المقطع']) : t(['Pause sample','إيقاف مؤقت']));
}
function playerError() {
  $('.audio-link').hidden = false;
  playerState();
}
audio.onloadedmetadata = audio.ontimeupdate = playerProgress;
audio.onplay = audio.onpause = playerState;
audio.onerror = playerError;
seek.oninput = () => {
  audio.currentTime = Number(seek.value);
  playerProgress();
};
toggle.onclick = () => {
  if (audio.paused) audio.play().catch(playerError);
  else audio.pause();
};
audio.controls = false;
playerProgress();
if (audio.error) playerError();

// Language selection is stored on this device only.
const language = $('.language');
const copy = $$('[data-ar]').map(node => [node, node.textContent, node.dataset.ar]);
const labels = $$('[data-label-ar]').map(node => [node, node.getAttribute('aria-label'), node.dataset.labelAr]);
function setLanguage(useArabic) {
  arabic = useArabic;
  root.lang = arabic ? 'ar' : 'en';
  root.dir = arabic ? 'rtl' : 'ltr';
  language.lang = arabic ? 'en' : 'ar';
  language.textContent = t(['عربي', 'EN']);
  language.title = t(['العربية','English']);
  for (const [node, en, ar] of copy) node.textContent = t([en,ar]);
  for (const [node, en, ar] of labels) node.setAttribute('aria-label', t([en,ar]));
  document.title = t(['Mahmoud Kane — Photography, Film & Sound', 'محمود كين — تصوير وأفلام وصوت']);
  renderProjects();
  playerState();
  scheduleScroll();
}
language.onclick = () => {
  const section = $$('.hero,.work,.sound,.about,.contact').filter(el => el.getBoundingClientRect().top <= innerHeight * .4).pop();
  const before = section?.getBoundingClientRect().top;
  setLanguage(!arabic);
  if (section) window.scrollBy({top:section.getBoundingClientRect().top - before, behavior:'instant'});
  try { localStorage.setItem('kanewaze-language',root.lang); } catch { /* Private browsing */ }
};
let savedLanguage;
try { savedLanguage = localStorage.getItem('kanewaze-language'); } catch { /* Private browsing */ }
setLanguage(savedLanguage === 'ar');
