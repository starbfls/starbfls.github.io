import { setupRoomNavigation } from './room-navigation.js';
setupRoomNavigation('starlight');

const scene = document.querySelector('#starlight-scene');
const dust = document.querySelector('#star-dust');
let seed = 41;
function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
for (let index = 0; index < 34; index++) {
  const star = document.createElement('span');
  star.style.left = `${random() * 100}%`;
  star.style.top = `${random() * 77}%`;
  star.style.setProperty('--drift-duration', `${7 + random() * 5}s`);
  star.style.setProperty('--drift-delay', `${-random() * 8}s`);
  dust.append(star);
}
const stops = [
  { place: '回廊入口', caption: '沿着拱架，向星光深处走一走。' },
  { place: '拱架之间', caption: '每一道拱门，都替夜色留下一束光。' },
  { place: '星光深处', caption: '慢一些，看星星在脚边停留。' },
  { place: '回廊尽头', caption: '到了。就在这里，安静待一会儿。' },
];
let step = 0;
const forward = document.querySelector('#walk-forward');
const back = document.querySelector('#walk-back');
function walk(next) {
  step = Math.max(0, Math.min(stops.length - 1, next));
  scene.dataset.step = String(step);
  scene.style.setProperty('--walk-scale', String(1 + step * 0.085));
  document.querySelector('#walk-place').textContent = stops[step].place;
  document.querySelector('#walk-caption').textContent = stops[step].caption;
  back.disabled = step === 0;
  forward.textContent = step === stops.length - 1 ? '回到入口' : '慢慢向前';
}
forward.addEventListener('click', () => walk(step === stops.length - 1 ? 0 : step + 1));
back.addEventListener('click', () => walk(step - 1));
window.addEventListener('keydown', (event) => {
  if (
    document.querySelector('.room-switcher[open]') ||
    event.target?.closest?.('button,a,summary,input,textarea')
  )
    return;
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    walk(step + 1);
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    walk(step - 1);
  }
});
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('#starlight-motion');
let flowing = false;
function updateMotion() {
  if (preference.matches) flowing = false;
  scene.classList.toggle('is-flowing', flowing);
  toggle.setAttribute('aria-pressed', String(flowing));
  toggle.textContent = flowing ? '让星光静止' : '让星光流动';
  toggle.disabled = preference.matches;
}
toggle.addEventListener('click', () => {
  flowing = !flowing;
  updateMotion();
});
preference.addEventListener('change', updateMotion);
updateMotion();
walk(0);
