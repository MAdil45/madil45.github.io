// Local tiles keep the first view independent of a network connection, even on file://.
(() => {
  const container = document.querySelector('#earth-map');
  const planet = container.parentElement;
  const tools = document.querySelector('.map-tools');
  const imageryCredit = tools.querySelector('.imagery-credit');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const home = [-110, 19];
  const regionZoom = 4;
  const detailZoom = 7;
  const main = document.querySelector('main');

  function onRightSideClick(resume) {
    main.addEventListener('click', event => {
      const page = main.getBoundingClientRect();
      if (event.clientX < page.left + page.width / 2) return;
      if (event.target.closest('.planet, nav, .map-tools') || !window.getSelection().isCollapsed) return;
      resume();
    });
  }

  function minimumZoom() {
    // Perspective sphere tangent to the circular window (default vertical FOV 36.87°).
    const radius = container.clientWidth / 2;
    const distance = container.clientHeight * 1.5;
    const ratio = radius / distance;
    const worldRadius = radius * (ratio + Math.hypot(1, ratio));
    return Math.log2(2 * Math.PI * worldRadius / 512) + 0.015;
  }

  maplibregl.addProtocol('earth', async ({url}) => {
    const encoded = earthTiles[url.slice('earth://'.length)];
    if (!encoded) throw new Error('Unavailable globe tile');
    return {data: Uint8Array.from(atob(encoded), char => char.charCodeAt(0)).buffer};
  });

  const style = {
    version: 8,
    projection: {type: 'globe'},
    sources: {
      earth: {type: 'raster', tiles: ['earth://{z}/{x}/{y}'], tileSize: 512, maxzoom: 3}
    },
    layers: [{id: 'earth', type: 'raster', source: 'earth', paint: {'raster-fade-duration': 0}}]
  };

  let map;
  try {
    map = new maplibregl.Map({
      container, style, center: home, zoom: minimumZoom(), minZoom: minimumZoom(),
      maxZoom: 15, maxPitch: 0, dragRotate: false, touchPitch: false,
      attributionControl: false, canvasContextAttributes: {antialias: true}
    });
  } catch {
    // Keep the original lightweight presentation on devices without WebGL 2.
    const animation = document.createElement('video');
    animation.poster = 'assets/earth-poster.jpg';
    animation.src = 'assets/earth.mp4';
    animation.preload = 'none';
    animation.muted = animation.loop = animation.playsInline = true;
    container.replaceChildren(animation);
    const toggle = tools.querySelector('button');
    const label = () => { toggle.textContent = animation.paused ? 'Play globe' : 'Pause globe'; };
    toggle.addEventListener('click', () => {
      if (animation.paused) animation.play().catch(label);
      else animation.pause();
    });
    animation.addEventListener('play', label);
    animation.addEventListener('pause', label);
    label();
    tools.hidden = false;
    planet.title = 'Interactive exploration needs WebGL 2.';
    planet.setAttribute('aria-label', planet.title);
    onRightSideClick(() => { if (!motion.matches) animation.play().catch(label); });
    if (!motion.matches) animation.play().catch(label);
    motion.addEventListener('change', () => { if (motion.matches) animation.pause(); });
    return;
  }
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.getCanvas().setAttribute('aria-label', 'Explore Earth. Drag or use arrow keys to pan. Scroll, pinch, or use plus and minus to zoom.');
  let mode = 'spinning';
  let ready = false;
  let frame = 0;
  let returnFrame = 0;
  let previousTime = 0;

  function spin(time) {
    frame = 0;
    if (mode !== 'spinning' || motion.matches || document.hidden) return;
    if (previousTime) {
      const center = map.getCenter();
      center.lng += Math.min(time - previousTime, 64) * 0.006;
      map.setCenter(center);
    }
    previousTime = time;
    frame = requestAnimationFrame(spin);
  }

  function syncSpin() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    if (ready && mode === 'spinning' && !motion.matches && !document.hidden) frame = requestAnimationFrame(spin);
  }

  function explore() {
    if (mode === 'exploring') return;
    cancelAnimationFrame(returnFrame);
    mode = 'exploring';
    syncSpin();
    tools.hidden = false;
  }
  for (const type of ['pointerdown', 'wheel', 'keydown']) {
    container.addEventListener(type, explore, {capture: true, passive: true});
  }

  // The regional mosaic stays underneath transparent or unavailable detail tiles.
  function addRegionalImagery() {
    map.addSource('regional', {
      type: 'raster', tileSize: 256, maxzoom: 8,
      tiles: ['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg']
    });
    map.addLayer({
      id: 'regional', type: 'raster', source: 'regional', minzoom: regionZoom,
      paint: {'raster-opacity': ['interpolate', ['linear'], ['zoom'], regionZoom, 0, regionZoom + 1, 1]}
    });
  }

  function addShorelineImagery() {
    map.addSource('shoreline', {
      type: 'raster', tileSize: 256, maxzoom: 14,
      tiles: ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg']
    });
    map.addLayer({
      id: 'shoreline', type: 'raster', source: 'shoreline', minzoom: detailZoom,
      paint: {'raster-opacity': ['interpolate', ['linear'], ['zoom'], detailZoom, 0, detailZoom + 1, 1]}
    });
  }

  function updateDetail() {
    const zoom = map.getZoom();
    planet.style.setProperty('--limb', Math.max(0, 1 - (zoom - minimumZoom())));
    if (!ready) return;
    if (zoom >= regionZoom && !map.getSource('regional')) addRegionalImagery();
    if (zoom >= detailZoom && !map.getSource('shoreline')) addShorelineImagery();
    imageryCredit.hidden = zoom < detailZoom;
    if (imageryCredit.hidden) imageryCredit.open = false;
  }

  function finishReturn() {
    mode = 'spinning';
    tools.hidden = true;
    syncSpin();
  }

  function resume() {
    if (mode !== 'exploring') return;
    map.stop();
    const overview = minimumZoom();
    if (map.getZoom() <= overview + 1) {
      finishReturn();
      return;
    }

    // Keep the middle of the exposed hemisphere on screen throughout the pullback.
    const rect = container.getBoundingClientRect();
    const visibleMidX = (Math.max(0, rect.left) + Math.min(innerWidth, rect.right)) / 2 - rect.left;
    // Convert the scaled screen position into the fixed-size map viewport.
    const mapX = visibleMidX * container.clientWidth / rect.width;
    const anchor = map.unproject([mapX, container.clientHeight / 2]);
    const offset = [mapX - container.clientWidth / 2, 0];
    const from = map.getZoom();
    const start = performance.now();
    mode = 'returning';
    function pullBack(time) {
      const t = motion.matches ? 1 : Math.min(1, (time - start) / 1900);
      const progress = t * t * (3 - 2 * t);
      // Reproject the same location each frame as the flat close-up becomes a sphere.
      map.easeTo({center: anchor, offset, zoom: from + (overview - from) * progress, duration: 0});
      if (t < 1) returnFrame = requestAnimationFrame(pullBack);
      else finishReturn();
    }
    returnFrame = requestAnimationFrame(pullBack);
  }

  onRightSideClick(resume);
  tools.querySelector('button').addEventListener('click', () => {
    map.getCanvas().focus({preventScroll: true});
    resume();
  });
  map.on('load', () => { ready = true; updateDetail(); syncSpin(); });
  map.on('zoom', updateDetail);
  map.on('resize', () => {
    map.setMinZoom(minimumZoom());
    if (mode === 'spinning') map.jumpTo({zoom: minimumZoom()});
  });
  motion.addEventListener('change', syncSpin);
  document.addEventListener('visibilitychange', syncSpin);
})();
