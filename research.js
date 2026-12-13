(() => {
  const panel = document.querySelector('#research');
  const track = panel.querySelector('.year-track');
  const filters = panel.querySelector('.kind-filter');
  const list = panel.querySelector('.record-list');
  const detail = panel.querySelector('.paper-window');
  const body = panel.querySelector('.research-body');
  let selected;
  const formatCount = new Intl.NumberFormat('en').format;
  if(Number.isInteger(scholarCitations.total)){
    panel.querySelector('#citation-total').textContent = formatCount(scholarCitations.total);
    panel.querySelector('.scholar-total').title = 'Google Scholar citations as of '+scholarCitations.checked;
  }
  function graphicalSummary(record){
    const figure = record.figure;
    const path = 'assets/research/'+figure.image;
    const credit = figure.source
      ? `<a href="${figure.source}" target="_blank" rel="noopener">${figure.credit}</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>`
      : 'Original schematic';
    return `<figure class="research-graphic">
      <a class="graphic-image" href="${path}" target="_blank" rel="noopener" aria-label="Open full-size graphic for ${record.title}">
        <img src="${path}" alt="${figure.caption}"><span aria-hidden="true">⤢</span>
      </a>
      <figcaption>${figure.caption}<small>${credit}</small></figcaption>
    </figure>`;
  }
  function citationBadge(record){
    if(record.type !== 'Publication' && !Number.isInteger(record.citations))return '';
    const search = 'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+record.title+'"');
    const label = Number.isInteger(record.citations)
      ? formatCount(record.citations)+(record.citations === 1 ? ' citation' : ' citations')
      : 'Citations on Scholar ↗';
    return `<a class="paper-citations" href="${record.scholarUrl || search}" target="_blank" rel="noopener">${label}</a>`;
  }
  const newest = new Date().getFullYear();
  let year = newest;
  let type = 'All';
  const paths = {
    All: '<use href="#icon-layers"/>',
    Publication: '<path d="M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8m-8 4h6"/>',
    Abstract: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v4m-5 0h10"/>'
  };
  const icon = kind => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+paths[kind]+'</svg>';
  const badge = kind => '<span class="kind '+kind.toLowerCase()+'">'+kind+'</span>';
  for(let y = newest; y >= 2018; y--) {
    const button = document.createElement('button');
    button.textContent = y;
    button.dataset.year = y;
    track.append(button);
  }
  for(const [kind,label] of [['All','All'],['Publication','Publications'],['Abstract','Abstracts']]){
    const button = document.createElement('button');
    button.dataset.kind = kind;
    button.innerHTML = icon(kind)+label;
    filters.append(button);
  }
  function closeDetail(restoreFocus = false){
    detail.hidden = true;
    body.classList.remove('show-detail');
    if(selected){
      selected.setAttribute('aria-expanded','false');
      if(restoreFocus)selected.focus();
      selected = null;
    }
  }
  function render(){
    closeDetail();
    for(const button of track.children) button.setAttribute('aria-pressed',Number(button.dataset.year)===year);
    for(const button of filters.children) button.setAttribute('aria-pressed',button.dataset.kind===type);
    panel.querySelector('[data-step="-1"]').disabled = year===newest;
    panel.querySelector('[data-step="1"]').disabled = year===2018;
    panel.querySelector('.chosen-year').textContent = year;
    const works = researchRecords.filter(r=>r.year===year && (type==='All'||r.type===type));
    body.classList.toggle('has-records', works.length > 0);
    body.style.setProperty('--visible-count', Math.min(works.length,3));
    list.scrollTop = 0;
    list.innerHTML = works.map(r=>`<li><button class="record" aria-expanded="false" aria-controls="research-detail" data-record="${researchRecords.indexOf(r)}">${badge(r.type)}<strong class="full-title">${r.title}</strong><strong class="short-title">${r.label}</strong><em>${r.venue}, ${year}</em><span class="open-arrow" aria-hidden="true">→</span></button></li>`).join('');
    panel.querySelector('.empty-year').textContent = works.length ? '' : `No ${type==='All'?'works':type.toLowerCase()+'s'} listed for ${year}.`;
  }
  function chooseYear(y){
    year=y;render();
    const button=track.querySelector('[aria-pressed="true"]');
    track.scrollTo({left:button.offsetLeft-(track.clientWidth-button.clientWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  track.onclick=e=>{if(e.target.dataset.year)chooseYear(Number(e.target.dataset.year));};
  panel.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>chooseYear(year-Number(b.dataset.step)));
  filters.onclick=e=>{
    const b=e.target.closest('button'); if(b){type=b.dataset.kind;render();}
  };
  list.onclick=e=>{
    const b=e.target.closest('[data-record]'); if(!b)return;
    const r=researchRecords[Number(b.dataset.record)];
    if(selected)selected.setAttribute('aria-expanded','false');
    selected=b;
    b.setAttribute('aria-expanded','true');
    detail.querySelector('.paper-content').innerHTML=`
      <div class="paper-meta">${badge(r.type)} · ${r.year} ${citationBadge(r)}</div><h3 id="paper-title">${r.title}</h3><em>${r.venue}, ${r.year}</em>
      <div class="paper-columns">${graphicalSummary(r)}
      <div><h4>Key takeaways</h4><ul>${r.takeaways.map(t=>`<li>${t}</li>`).join('')}</ul></div></div>
      <div class="keywords" aria-label="Keywords">${r.keywords.map(k=>`<span>${k}</span>`).join('')}</div>
      <footer><a href="${r.url}" target="_blank" rel="noopener">${r.type==='Publication'?'View publication':'Conference record'} ↗</a><a href="${r.abstractUrl||r.url}" target="_blank" rel="noopener">Read abstract ↗</a></footer>`;
    detail.hidden=false;
    body.classList.add('show-detail');
    detail.scrollTop=0;
    detail.querySelector('.paper-back').focus({preventScroll:true});
    detail.scrollIntoView({block:'nearest'});
  };
  detail.querySelector('.paper-back').onclick=()=>closeDetail(true);
  panel.addEventListener('keydown',event=>{
    if(event.key==='Escape' && selected)closeDetail(true);
  });
  new MutationObserver(()=>{
    if(panel.hidden){closeDetail();return;}
    type='All';chooseYear(newest);
  }).observe(panel,{attributes:true,attributeFilter:['hidden']});
  render();
})();
