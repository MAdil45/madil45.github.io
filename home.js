(() => {
  const cards = document.querySelector('#feature-cards');
  const dialog = document.querySelector('#feature-detail');
  const prev = document.querySelector('#feature-prev');
  const next = document.querySelector('#feature-next');

  function publication(image, label, teaser) {
    const paper = researchRecords.find(record => record.figure?.image === image);
    return {...paper, label, teaser, image: 'assets/research/' + image,
      caption: paper.figure.caption + ' ' + paper.figure.credit,
      action: 'View Publication'};
  }
  function project(id, label, teaser, image) {
    const work = projects.find(record => record.id === id);
    return {...work, label, teaser, image, type: 'Project',
      summary: id === 'geos2py' ? work.purpose : work.purpose + ' ' + work.output,
      action: work.repo ? 'Open Project' : 'View AGU abstract',
      url: work.repo ? 'https://github.com/MAdil45/' + work.repo : work.resource[1]};
  }
  const works = [
    publication('lake-forecasts.webp', 'Lake Champlain bloom forecasts', 'Satellite observations help forecast bloom intensity classes up to 14 days ahead.'),
    publication('water-emulators.webp', 'Machine-learning emulators', 'Six emulators trace how climate and nutrient management affect water quality.'),
    project('geos2py', 'GeoS2Py', 'A Python tool in development for finding Sentinel-2 imagery by study area.', 'assets/research/geos2py.webp'),
    project('chla', 'Sentinel-2 chlorophyll', 'Estimate chlorophyll-a from satellite reflectance and field samples.', 'design-concepts/projects/media/chla.webp')
  ];

  let opener;
  let returning = false;
  function showDetails(work, card) {
    opener = card;
    returning = false;
    dialog.querySelector('.feature-body').innerHTML = `
      <div><small>${work.year} · ${work.type}</small><h2 id="feature-title">${work.title}</h2>
      <p>${work.summary}</p><ul class="home-tags" aria-label="Keywords">
      ${work.keywords.map(word => '<li>' + word + '</li>').join('')}</ul>
      <a class="feature-action" href="${work.url}" target="_blank" rel="noopener">${work.action} ↗</a></div>
      <figure><img src="${work.image}" alt=""><figcaption>${work.caption}</figcaption></figure>`;
    cards.inert = true;
    dialog.show();
    dialog.scrollTop = 0;
  }
  for (const work of works) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'feature-card';
    button.setAttribute('aria-label', 'Details for ' + work.label);
    button.setAttribute('aria-haspopup', 'dialog');
    const figure = `<img src="${work.image}" alt="">`;
    button.innerHTML = `<span class="feature-front">${figure}<strong>${work.label}</strong></span>
      <span class="feature-expanded">${figure}<span class="feature-copy"><strong>${work.label}</strong>
      <span class="feature-teaser">${work.teaser}</span><span class="feature-action">Details →</span></span></span>`;
    button.addEventListener('click', () => showDetails(work, button));
    cards.append(button);
  }

  function highlight(active) {
    for (const card of cards.children) card.classList.toggle('highlighted', card === active);
  }
  // Layout changes can move card edges underneath a stationary pointer.
  // Only deliberate pointer movement or keyboard focus selects a new card.
  cards.addEventListener('pointermove', event => {
    const card = event.target.closest('.feature-card');
    if (card && event.pointerType !== 'touch') highlight(card);
  });
  cards.addEventListener('pointerleave', () => highlight(null));
  cards.addEventListener('focusin', event => highlight(event.target.closest('.feature-card')));
  cards.addEventListener('focusout', event => {
    if (!cards.contains(event.relatedTarget)) highlight(null);
  });

  dialog.addEventListener('close', () => {
    cards.inert = false;
    if (opener && !opener.hidden && dialog.closest('#intro').offsetWidth && ![prev, next].includes(document.activeElement)) opener.focus({preventScroll:true});
  });
  function returnToCards() {
    const slide = dialog.getAnimations().find(animation => animation.animationName === 'research-in');
    if (!slide) {
      dialog.close();
      return;
    }
    if (returning) return;
    returning = true;
    slide.reverse();
    slide.finished.then(() => dialog.close(), () => {
      // A motion preference change can cancel the slide during the return.
      if (dialog.open && !dialog.getAnimations().length) dialog.close();
    });
  }
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    returnToCards();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      returnToCards();
    }
  });
  for (const control of [prev, next]) {
    control.addEventListener('click', () => { if (dialog.open) dialog.close(); });
  }
  new MutationObserver(() => {
    if (dialog.open && dialog.closest('#intro').hidden) dialog.close();
  }).observe(dialog.closest('#intro'), {attributes:true, attributeFilter:['hidden']});

  let start = 0;
  function update() {
    const count = cards.clientWidth >= 580 ? 3 : cards.clientWidth >= 440 ? 2 : 1;
    start = Math.min(start, works.length - count);
    Array.from(cards.children).forEach((card, i) => { card.hidden = i < start || i >= start + count; });
    prev.disabled = start === 0;
    next.disabled = start + count >= works.length;
    cards.classList.toggle('single-card', count === 1);
  }
  prev.addEventListener('click', () => { start--; update(); });
  next.addEventListener('click', () => { start++; update(); });
  new ResizeObserver(update).observe(cards);
  update();
})();
