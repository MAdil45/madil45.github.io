// Local tiles keep the first view independent of a network connection, even on file://.
(() => {
  const container = document.querySelector('#earth-map');
  const planet = container.parentElement;
  const tools = document.querySelector('.map-tools');
  const imageryCredit = tools.querySelector('.imagery-credit');
  const mapDataCredit = tools.querySelector('.map-data-credit');
  const sentinelCredit = tools.querySelector('#sentinel-credit');
  const vermontCredit = tools.querySelector('#vermont-credit');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const home = [-110, 19];
  const regionZoom = 4;
  const detailZoom = 7;
  const labelZoom = 4;
  const aerialZoom = 12;
  const vermontBounds = [-73.48, 42.71, -71.43, 45.04];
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
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      earth: {type: 'raster', tiles: ['earth://{z}/{x}/{y}'], tileSize: 512, maxzoom: 3}
    },
    layers: [{id: 'earth', type: 'raster', source: 'earth', paint: {'raster-fade-duration': 0}}]
  };

  let map;
  try {
    map = new maplibregl.Map({
      container, style, center: home, zoom: minimumZoom(), minZoom: minimumZoom(),
      maxZoom: 19, maxPitch: 0, dragRotate: false, touchPitch: false,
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
    }, map.getLayer('street-lines') ? 'street-lines' : undefined);
  }

  function addVermontImagery() {
    map.addSource('vermont', {
      type: 'raster', tileSize: 256, minzoom: aerialZoom, maxzoom: 20,
      bounds: vermontBounds,
      tiles: ['https://maps.vcgi.vermont.gov/arcgis/rest/services/EGC_services/IMG_VCGI_CLR_WM_CACHE/ImageServer/tile/{z}/{y}/{x}']
    });
    map.addLayer({
      id: 'vermont', type: 'raster', source: 'vermont', minzoom: aerialZoom,
      paint: {'raster-opacity': ['interpolate', ['linear'], ['zoom'], aerialZoom, 0, aerialZoom + 1, 1]}
    }, map.getLayer('street-lines') ? 'street-lines' : undefined);
  }

  function addMapLabels() {
    map.addSource('map-labels', {type: 'vector', url: 'https://tiles.openfreemap.org/planet'});
    map.addLayer({
      id: 'street-lines', type: 'line', source: 'map-labels', 'source-layer': 'transportation', minzoom: 13,
      filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'service']]],
      layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {
        'line-color': '#fff2cf',
        'line-opacity': ['interpolate', ['linear'], ['zoom'], 13, 0, 16, 0.65],
        'line-width': ['interpolate', ['linear'], ['zoom'], 13, 0.75, 19, 3]
      }
    });

    function addLabels(id, sourceLayer, minzoom, size, options = {}, filter = ['all']) {
      map.addLayer({
        id, type: 'symbol', source: 'map-labels', 'source-layer': sourceLayer, minzoom, filter,
        layout: {
          'text-field': ['coalesce', ['get', 'name'], ['get', 'name:latin']],
          'text-font': ['Noto Sans Regular'],
          'text-size': size,
          ...options
        },
        paint: {'text-color': '#fff8e9', 'text-halo-color': '#152b24', 'text-halo-width': 1.4}
      });
    }

    addLabels('street-names', 'transportation_name', 13, 12, {'symbol-placement': 'line', 'symbol-spacing': 180});
    addLabels('local-names', 'place', 9, 12, {},
      ['in', ['get', 'class'], ['literal', ['village', 'suburb', 'neighbourhood', 'quarter', 'hamlet']]]);
    addLabels('town-names', 'place', 6, 13, {}, ['==', ['get', 'class'], 'town']);
    addLabels('city-names', 'place', labelZoom, 15, {}, ['==', ['get', 'class'], 'city']);
    addLabels('region-names', 'place', labelZoom, 13, {},
      ['in', ['get', 'class'], ['literal', ['country', 'state']]]);
    map.setLayerZoomRange('region-names', labelZoom, 8);
  }

  function inVermontView() {
    const view = map.getBounds();
    const [west, south, east, north] = vermontBounds;
    return view.getWest() <= east && view.getEast() >= west &&
      view.getSouth() <= north && view.getNorth() >= south;
  }

  function updateVermontCredit() {
    vermontCredit.hidden = map.getZoom() <= aerialZoom || !inVermontView();
  }

  function updateDetail() {
    const zoom = map.getZoom();
    planet.style.setProperty('--limb', Math.max(0, 1 - (zoom - minimumZoom())));
    if (!ready) return;
    if (zoom >= regionZoom && !map.getSource('regional')) addRegionalImagery();
    if (zoom >= detailZoom && !map.getSource('shoreline')) addShorelineImagery();
    if (zoom >= aerialZoom && !map.getSource('vermont')) addVermontImagery();
    if (zoom >= labelZoom && !map.getSource('map-labels')) addMapLabels();
    mapDataCredit.hidden = imageryCredit.hidden = zoom < labelZoom;
    sentinelCredit.hidden = zoom < detailZoom;
    updateVermontCredit();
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
  map.on('moveend', updateVermontCredit);
  map.on('resize', () => {
    map.setMinZoom(minimumZoom());
    if (mode === 'spinning') map.jumpTo({zoom: minimumZoom()});
  });
  motion.addEventListener('change', syncSpin);
  document.addEventListener('visibilitychange', syncSpin);
})();
