function initializeCollection(noun, records) {
  const section = document.getElementById(noun + 's');
  const track = section.querySelector('.collection-cards');
  const preview = section.querySelector('.collection-preview');
  const previous = section.querySelector('#prev-' + section.id);
  const next = section.querySelector('#next-' + section.id);
  const labels = {
    geos2py: ['Tools', 'Data'], chla: ['Models', 'Analysis', 'Data'],
    emulators: ['Models', 'Analysis', 'Visualization'], sound: ['Tools', 'Visualization'],
    usage: ['Tools'], landsat: ['Tools', 'Data'], energy: ['Forecasting', 'Models', 'Analysis'],
    diabetes: ['Models', 'Analysis'], face: ['Models', 'Visualization'], emoji: ['Models']
  };
  const years = records.map(p => p.year);
  const options = {
    year: Array.from({length: Math.max(...years) - Math.min(...years) + 1}, (_,i) => String(Math.max(...years) - i)),
    category: ['Tools', 'Forecasting', 'Models', 'Data', 'Analysis', 'Visualization'].filter(category => records.some(p => labels[p.id]?.includes(category)))
  };
  const filters = {year: 'All', category: 'All'};
  const search = section.querySelector('.collection-search');
  const toggle = section.querySelector('.collection-filter-toggle');
  const drawer = section.querySelector('.collection-filters');
  function setFiltersOpen(open) {
    drawer.inert = !open;
    section.classList.toggle('filters-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setFiltersOpen(drawer.inert));
  search.addEventListener('input', filterCards);
  let selected;
  const imagePath = p => p.id === 'geos2py' ? 'assets/research/geos2py.webp' : 'design-concepts/projects/media/' + p.image + '.webp';
  function resource(p, [label, path]) {
    const repo = 'https://github.com/MAdil45/' + p.repo;
    const url = path.startsWith('https:') ? path : path.startsWith('#') ? repo + path : repo + '/blob/' + (p.branch || 'main') + '/' + path;
    return '<a target="_blank" rel="noopener" href="' + url + '">' + label + ' ↗</a>';
  }
  function display(p, hasMatches) {
    selected = p;
    for (const card of track.querySelectorAll('.project-card')) card.setAttribute('aria-pressed', String(card.dataset.project === p?.id));
    if (!p) {
      preview.innerHTML = '<div class="collection-empty"><svg class="icon" aria-hidden="true"><use href="#icon-layers"></use></svg><strong>' +
        (hasMatches ? 'Select a ' + noun + ' to preview</strong><span>Choose a card for its summary, keywords, and links.</span>' :
        'No matching ' + noun + 's</strong><button class="clear-filters">Clear filters</button>') + '</div>';
      return;
    }
    const links = p.repo ? [[noun === 'workshop' ? 'Workshop repository' : 'Open Project', 'https://github.com/MAdil45/' + p.repo], p.resource, p.extra] : [p.resource, p.extra];
    const keywords = p.keywords;
    preview.innerHTML = '<div class="collection-detail"><div><small>' + p.year + ' · ' + p.kind + '</small><h3>' + p.title + '</h3><p>' + p.purpose + ' ' + (p.id === 'geos2py' ? '' : p.output) + '</p><ul aria-label="Keywords">' +
      keywords.map(k => '<li>' + k + '</li>').join('') + '</ul><div class="project-links">' +
      links.filter(Boolean).map(l => resource(p,l)).join('') + '</div></div>' + (p.image ?
      '<figure><a target="_blank" rel="noopener" href="' + imagePath(p) + '"><img src="' + imagePath(p) + '" alt="' + p.caption + '"></a><figcaption>' + p.caption + '</figcaption></figure>' : '') + '</div>';
  }
  function arrows() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  const teasers = {
    geos2py: 'Find Sentinel-2 imagery for a study area.',
    sound: 'Control desktop audio and monitor levels.',
    chla: 'Estimate chlorophyll-a from satellite reflectance.',
    usage: 'Track usage limits and reset times.',
    emulators: 'Model chlorophyll-a and trophic state in Missisquoi Bay.',
    landsat: 'Map surface temperatures from Landsat imagery.',
    energy: 'Forecast hourly electricity demand.',
    diabetes: 'Model diabetes risk from clinical measurements.',
    face: 'Track facial landmarks in live video.',
    emoji: 'Predict an emoji from a sentence.'
  };
  function makeCard(p) {
    const card = document.createElement('button');
    card.className = 'project-card feature-card';
    card.dataset.project = p.id;
    card.setAttribute('aria-label', 'Preview ' + p.title);
    card.setAttribute('aria-controls', preview.id);
    const thumb = '<span class="project-thumb thumb-' + p.id + '">' +
      (p.image ? '<img alt="" src="' + imagePath(p) + '">' : '<i aria-hidden="true">' + p.mark + '</i>') + '</span>';
    card.innerHTML = '<span class="feature-front">' + thumb + '<strong>' + p.title + '</strong></span>' +
      '<span class="feature-expanded">' + thumb + '<span class="feature-copy"><strong>' + p.title +
      '</strong><span class="feature-teaser">' + teasers[p.id] + '</span><span class="feature-action">Details →</span></span></span>';
    return card;
  }
  let pageSize = 0;
  function groupCards() {
    const size = track.clientWidth >= 580 ? 3 : track.clientWidth >= 440 ? 2 : 1;
    if (size === pageSize || !track.clientWidth) return;
    pageSize = size;
    const cards = Array.from(track.querySelectorAll('.project-card'));
    const pages = document.createDocumentFragment();
    for (let i = 0; i < cards.length; i += size) {
      const page = document.createElement('div');
      page.className = size === 1 ? 'project-page single-card' : 'project-page';
      page.append(...cards.slice(i, i + size));
      pages.append(page);
    }
    track.replaceChildren(pages);
  }
  function highlight(card) {
    track.querySelector('.highlighted')?.classList.remove('highlighted');
    card?.classList.add('highlighted');
  }
  track.addEventListener('pointermove', event => {
    const card = event.target.closest('.project-card');
    if (event.pointerType !== 'touch' && card && !card.classList.contains('highlighted')) highlight(card);
  });
  track.addEventListener('pointerleave', () => highlight(null));
  track.addEventListener('focusin', event => highlight(event.target.closest('.project-card')));
  track.addEventListener('focusout', () => highlight(null));
  function filterCards() {
    for (const box of section.querySelectorAll('[data-filter]')) {
      const value = filters[box.dataset.filter];
      for (const btn of box.querySelectorAll('button[value]')) btn.setAttribute('aria-pressed', String(btn.value === value));
    }
    const query = search.value.trim().toLowerCase();
    const matches = records.filter(p => p.title.toLowerCase().includes(query) && (filters.year === 'All' || String(p.year) === filters.year) &&
      (filters.category === 'All' || (labels[p.id] || []).includes(filters.category)));
    section.querySelector('[role="status"]').textContent = matches.length + ' ' + noun + (matches.length === 1 ? '' : 's');
    track.replaceChildren(...matches.map(makeCard));
    pageSize = 0;
    groupCards();
    track.scrollLeft = 0;
    display(matches.includes(selected) ? selected : null, matches.length > 0);
    arrows();
  }
  const icons = {
    All: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    Tools: '<path d="M13 6a6 6 0 0 0-7 7l-4 5 3 3 6-6a6 6 0 0 0 8-8l-4 4-3-3 4-4z"/>',
    Forecasting: '<path d="M3 20V9m5 11v-6m5 6V9m5 11v-9M3 9l5 2 5-6 6 1"/>',
    Models: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
    Data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v13c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0"/>',
    Analysis: '<path d="M3 3v17h18M6 15l5-6 4 3 6-7"/>',
    Visualization: '<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/>'
  };
  for (const box of section.querySelectorAll('[data-filter]')) {
    const key = box.dataset.filter;
    const title = key === 'year' ? 'Year' : 'Category';
    const chips = ['All', ...options[key]].map(value => {
      const icon = key === 'category' ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + icons[value] + '</svg>' : '';
      return '<button value="' + value + '">' + icon + value + '</button>';
    });
    box.innerHTML = '<span>' + title + '</span><div class="rail-wrap"><button class="rail-prev" aria-label="Scroll ' + key + ' options left">‹</button><div class="filter-rail" role="group" aria-label="' + title + '">' +
      chips.join('') + '</div><button class="rail-next" aria-label="Scroll ' + key + ' options right">›</button></div>';
    const rail = box.querySelector('.filter-rail');
    const back = box.querySelector('.rail-prev');
    const forward = box.querySelector('.rail-next');
    function updateRail() {
      back.disabled = rail.scrollLeft < 2;
      forward.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    }
    rail.addEventListener('scroll', updateRail, {passive:true});
    new ResizeObserver(updateRail).observe(rail);
    box.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button === back || button === forward) {
        rail.scrollBy({left:(button === back ? -1 : 1) * rail.clientWidth * .8});
      } else {
        filters[key] = button.value;
        filterCards();
      }
    });
  }
  function scrollCards(direction) {
    track.scrollBy({left: direction * (track.firstElementChild?.offsetWidth + 12 || 0),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  previous.onclick = () => scrollCards(-1);
  next.onclick = () => scrollCards(1);
  track.addEventListener('scroll', arrows, {passive:true});
  new ResizeObserver(() => { groupCards(); arrows(); }).observe(track);
  track.addEventListener('click', e => {
    const card = e.target.closest('[data-project]');
    if (card) display(records.find(p => p.id === card.dataset.project), true);
  });
  function clearFilters() {
    filters.year = filters.category = 'All';
    search.value = '';
    filterCards();
  }
  section.addEventListener('sectionleave', () => {
    selected = null;
    for (const rail of drawer.querySelectorAll('.filter-rail')) rail.scrollTo({left: 0, behavior: 'instant'});
    setFiltersOpen(false);
    clearFilters();
  });
  preview.addEventListener('click', e => {
    if (e.target.matches('.clear-filters')) {
      clearFilters();
      track.querySelector('.project-card')?.focus();
    }
  });
  filterCards();
}

initializeCollection('project', [...projects].sort((a,b) => Number(b.id === 'geos2py') - Number(a.id === 'geos2py')));
initializeCollection('workshop', workshops);
