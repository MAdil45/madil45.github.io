(() => {
  // Set the public location and its IANA time zone together.
  const place = { name: 'Burlington, VT', latitude: 44.48, longitude: -73.21, timeZone: 'America/New_York' };
  const station = document.querySelector('.home-station');
  const preview = new URLSearchParams(location.search);
  const main = document.querySelector('main');
  const intro = document.querySelector('#intro');
  const strip = document.querySelector('.theme-strip');
  const desktop = matchMedia('(min-width: 901px)');
  function positionGadgets() {
    if (desktop.matches) main.append(station, strip);
    else {
      intro.prepend(station);
      intro.append(strip);
    }
  }
  positionGadgets();
  desktop.addEventListener('change', positionGadgets);

  function preference(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  const swatches = [...strip.querySelectorAll('[data-color]')];
  const prev = strip.querySelector('.theme-prev');
  const next = strip.querySelector('.theme-next');
  const pageSize = 5;
  let first = 0;
  function showColors(start) {
    first = start;
    swatches.forEach((button, index) => { button.hidden = index < first || index >= first + pageSize; });
    prev.disabled = first === 0;
    next.disabled = first + pageSize >= swatches.length;
  }
  prev.addEventListener('click', () => showColors(Math.max(0, first - pageSize)));
  next.addEventListener('click', () => showColors(Math.min(swatches.length - pageSize, first + pageSize)));
  let distance = 0;
  let lastWheel = 0;
  let stepped = false;
  strip.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey) return;
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (!delta) return;
    if (event.timeStamp - lastWheel > 160 || Math.sign(distance) !== Math.sign(delta)) {
      distance = 0;
      stepped = false;
    }
    lastWheel = event.timeStamp;
    const arrow = delta > 0 ? next : prev;
    if (!stepped && arrow.disabled) return;
    event.preventDefault();
    distance += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (!stepped && Math.abs(distance) >= 28) {
      arrow.click();
      stepped = true;
    }
  }, {passive:false});

  function applyTheme(active) {
    document.documentElement.dataset.theme = active.dataset.color;
    document.documentElement.toggleAttribute('data-dark', active.hasAttribute('data-dark'));
    for (const button of swatches) button.setAttribute('aria-pressed', String(button === active));
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
  }
  const color = preview.get('theme') || preference('portfolio-theme', 'sage');
  const selected = swatches.find(button => button.dataset.color === color) || swatches[0];
  applyTheme(selected);
  showColors(Math.floor(swatches.indexOf(selected) / pageSize) * pageSize);
  strip.hidden = false;
  for (const button of swatches) {
    button.addEventListener('click', () => {
      applyTheme(button);
      remember('portfolio-theme', button.dataset.color);
      if (preview.has('theme')) {
        const url = new URL(location.href);
        url.searchParams.set('theme', button.dataset.color);
        history.replaceState(null, '', url);
      }
    });
  }

  station.hidden = false;
  document.querySelector('#station-place').textContent = place.name;
  const clock = document.querySelector('#station-clock');
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: place.timeZone, hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
  });
  const date = document.querySelector('#station-date');
  const day = new Intl.DateTimeFormat('en-US', {timeZone:place.timeZone, weekday:'short', month:'short', day:'numeric'});
  function tick() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = formatter.format(now);
    date.textContent = day.format(now);
  }
  tick();
  setInterval(tick, 1000);

  const conditions = {
    0:'Clear', 1:'Mostly clear', 2:'Partly cloudy', 3:'Overcast', 45:'Fog', 48:'Freezing fog',
    51:'Light drizzle', 53:'Drizzle', 55:'Heavy drizzle', 56:'Freezing drizzle', 57:'Freezing drizzle',
    61:'Light rain', 63:'Rain', 65:'Heavy rain', 66:'Freezing rain', 67:'Freezing rain',
    71:'Light snow', 73:'Snow', 75:'Heavy snow', 77:'Snow grains', 80:'Rain showers',
    81:'Rain showers', 82:'Heavy showers', 85:'Snow showers', 86:'Heavy snow showers',
    95:'Thunderstorms', 96:'Storms with hail', 99:'Storms with hail'
  };
  const icon = document.querySelector('#weather-icon');
  const output = document.querySelector('#station-weather');
  const temperature = document.querySelector('#temperature');
  const unitButtons = [...station.querySelectorAll('[data-unit]')];
  let unit = preference('portfolio-temp-unit', 'C') === 'F' ? 'F' : 'C';
  let current = null;
  function displayTemperature() {
    for (const button of unitButtons) button.setAttribute('aria-pressed', String(button.dataset.unit === unit));
    temperature.textContent = current ? Math.round(unit === 'F' ? current.temperature_2m * 9 / 5 + 32 : current.temperature_2m) + '°' + unit : '';
  }
  for (const button of unitButtons) {
    button.addEventListener('click', () => {
      unit = button.dataset.unit;
      remember('portfolio-temp-unit', unit);
      displayTemperature();
    });
  }
  displayTemperature();

  function weatherIcon(code, isDay) {
    if (code === 0) return isDay ? 'sun' : 'moon';
    if (code === 1 || code === 2) return isDay ? 'partly-day' : 'partly-night';
    if (code === 3) return 'cloud';
    if (code === 45 || code === 48) return 'fog';
    if (code >= 95) return 'storm';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    return 'rain';
  }
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude, current:'temperature_2m,weather_code,is_day'
  });
  async function updateWeather() {
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, {
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) throw new Error('Weather unavailable');
      const data = await response.json();
      if (!Number.isFinite(data.current?.temperature_2m)) throw new Error('Missing temperature');
      current = data.current;
      const condition = conditions[current.weather_code];
      output.textContent = condition || 'Current weather';
      icon.toggleAttribute('hidden', !condition);
      if (condition) icon.querySelector('use').setAttribute('href', '#weather-' + weatherIcon(current.weather_code, current.is_day));
    } catch {
      current = null;
      output.textContent = 'Weather unavailable';
      icon.setAttribute('hidden', '');
    }
    displayTemperature();
  }
  updateWeather();
  setInterval(updateWeather, 15 * 60 * 1000);
})();
