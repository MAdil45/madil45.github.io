const homeLink = document.querySelector('.home-link');
const scene = document.querySelector('.scene');
const links = [...scene.querySelectorAll('nav a')];
const panels = [...document.querySelectorAll('.reading > section')];
const aboutLink = links.find(link => link.hash === '#about');
const main = document.querySelector('main');
let currentPanel;

function showSection() {
  const next = panels.find(panel => '#' + panel.id === location.hash) || panels[0];
  if (next === currentPanel) return;
  currentPanel?.dispatchEvent(new Event('sectionleave'));
  for (const panel of panels) panel.hidden = panel !== next;
  for (const link of [homeLink, ...links]) {
    if (link.hash === '#' + next.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  main.classList.toggle('home-open', next.id === 'intro');
  main.classList.toggle('about-open', next.id === 'about');
  main.classList.toggle('research-open', next.id === 'research' || next.classList.contains('collection-panel'));
  currentPanel = next;
}

function navigate(link) {
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showSection();
}

function clickSection(event) {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(link);
  if (link === homeLink) window.scrollTo(0, 0);
  if (matchMedia('(max-width: 700px)').matches && (link === aboutLink || link.hash === '#research' || currentPanel.classList.contains('collection-panel'))) {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    currentPanel.scrollIntoView({behavior, block: 'start'});
  }
}
homeLink.addEventListener('click', clickSection);
scene.querySelector('nav').addEventListener('click', clickSection);
let wheelDistance = 0;
let lastWheel = -Infinity;
let wheelHandled = false;
scene.addEventListener('wheel', event => {
  if (event.target.closest('.planet, .map-tools') || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  // On short layouts preserve normal page scrolling.
  if (document.documentElement.scrollHeight > innerHeight + 2) return;
  event.preventDefault();
  if (event.timeStamp - lastWheel > 170) {
    wheelHandled = false;
    wheelDistance = 0;
  }
  lastWheel = event.timeStamp;
  if (wheelHandled) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  wheelDistance += event.deltaY * unit;
  if (Math.abs(wheelDistance) < 30) return;
  const index = links.findIndex(link => link.hasAttribute('aria-current'));
  const next = links[index + Math.sign(wheelDistance)];
  if (next) navigate(next);
  wheelHandled = true;
}, { passive: false });

window.addEventListener('hashchange', showSection);
window.addEventListener('popstate', showSection);
document.documentElement.classList.add('enhanced');
showSection();


// Use each rail's existing arrows so wheel and keyboard navigation stay in sync.
function enableWheelSteps(surface, back, forward) {
  let distance = 0;
  let lastEvent = -Infinity;
  let lastStep = -Infinity;
  surface.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
    const button = event.deltaY > 0 ? forward : back;
    if (button.disabled) return;
    event.preventDefault();
    const now = event.timeStamp;
    if (now - lastEvent > 180 || Math.sign(distance) !== Math.sign(event.deltaY)) distance = 0;
    lastEvent = now;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientHeight : 1;
    distance += event.deltaY * unit;
    if (Math.abs(distance) >= 32 && now - lastStep >= 220) {
      button.click();
      lastStep = now;
      distance = 0;
    }
  }, {passive:false});
}
const yearsRail = document.querySelector('.year-track').parentElement;
enableWheelSteps(yearsRail, yearsRail.querySelector('[data-step="-1"]'), yearsRail.querySelector('[data-step="1"]'));
enableWheelSteps(document.querySelector('#feature-cards'), document.querySelector('#feature-prev'), document.querySelector('#feature-next'));
for (const panel of document.querySelectorAll('.collection-panel')) {
  enableWheelSteps(panel.querySelector('.collection-cards'), panel.querySelector('#prev-' + panel.id), panel.querySelector('#next-' + panel.id));
}
