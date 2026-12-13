(() => {
  const root = document.getElementById('research');
  const designs = ['Contour atlas','Orbital dial','Satellite filmstrip','Watershed layers','River current','Survey grid','Night constellation','Time ruler','Field notebook','Forecast horizon'];
  const icons = ['▤','▥','≡'];
  const filters = ['All research','Publications','Abstracts'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let design = 0, filter = 0, year = 2026, selected = null, playing = !reduced.matches;
  let elapsed = 0, phase = 0, previous = 0, frame = 0, visible = false;
  root.innerHTML = `<header class="r-head"><div><small>Muhammad Adil</small><h2 id="research-title">Research</h2></div><label>Design preview<select aria-label="Design preview">${designs.map((v,i)=>`<option value="${i}">${i+1} · ${v}</option>`).join('')}</select></label></header>
    <div class="r-layout"><nav class="r-filters" aria-label="Research type">${filters.map((f,i)=>`<button data-filter="${i}"><span aria-hidden="true">${icons[i]}</span>${f}</button>`).join('')}</nav>
    <div class="r-main"><div class="r-stage"><canvas aria-hidden="true"></canvas><div class="r-year"></div></div>
    <div class="r-bar"><span class="r-count"></span><button class="r-play"></button></div><div class="r-works"></div><div class="r-detail" hidden></div></div>
    <div class="r-rail"><span>Year</span><input type="range" orient="vertical" aria-label="Research year" min="0" step="1"><div class="r-stops"></div></div></div>`;
  const get = s=>root.querySelector(s);
  const range=get('input'), canvas=get('canvas'), detail=get('.r-detail');
  const pool=()=>researchRecords.filter(r=>!filter || r.type===(filter===1?'Publication':'Abstract'));
  const years=()=>[...new Set(pool().map(r=>r.year))].sort((a,b)=>b-a);
  function controls(){
    get('.r-play').textContent=playing?'Ⅱ  Pause':'▷  Play';
    get('.r-play').setAttribute('aria-label',playing?'Pause timeline':'Play timeline');
    root.classList.toggle('r-paused',!playing);
  }
  function render(){
    const available=years(), records=pool().filter(r=>r.year===year);
    root.dataset.design=design;
    root.querySelectorAll('[data-filter]').forEach((b,i)=>b.setAttribute('aria-pressed',i===filter));
    range.max=Math.max(1,available.length-1);range.value=available.indexOf(year);
    range.disabled=available.length===1; range.setAttribute('aria-valuetext',String(year));
    get('.r-stops').innerHTML=available.map(y=>`<button aria-pressed="${year===y}" data-year="${y}">${y}</button>`).join('');
    get('.r-year').innerHTML=`<b>${year}</b><span>${filters[filter]}</span>`;
    get('.r-count').textContent=records.length+(records.length===1?' work':' works')+' · '+year;
    get('.r-works').innerHTML=records.map(r=>`<button class="r-work" data-work="${researchRecords.indexOf(r)}" aria-expanded="${r===selected}"><small>${r.type} · ${r.venue}</small><strong>${r.label}</strong><i aria-hidden="true">↗</i></button>`).join('');
    detail.hidden=!selected;
    if(selected){
      detail.innerHTML=`<figure><figcaption>Method schematic</figcaption>${selected.steps.map(s=>`<div>${s}</div>`).join('')}</figure><article><small>${selected.venue} · ${year}</small><h3>${selected.title}</h3><p>${selected.summary}</p><a href="${selected.url}" target="_blank" rel="noopener">Read ${selected.type==='Abstract'?'abstract':'article'} ↗</a></article>`;
    }
    controls(); drawLandscape(canvas,design,phase);
  }
  function chooseYear(y){
    year=y;selected=null;elapsed=0;render();
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-filter')){
      filter=Number(b.dataset.filter);chooseYear(years().includes(year)?year:years()[0]);
    } else if(b.hasAttribute('data-year')){
      playing=false;chooseYear(Number(b.dataset.year));get(`[data-year="${year}"]`).focus();
    } else if(b.hasAttribute('data-work')){
      const record=researchRecords[Number(b.dataset.work)];
      playing=false;selected=selected===record?null:record;render();
      get(`[data-work="${b.dataset.work}"]`).focus({preventScroll:true});
      if(selected)detail.scrollIntoView({block:'nearest'});
    } else if(b.matches('.r-play')){
      playing=!playing;elapsed=0;if(playing){selected=null;render();}else controls();
    }
  });
  range.oninput=()=>{playing=false;chooseYear(years()[Number(range.value)]);};
  get('select').onchange=e=>{design=Number(e.target.value);phase=0;playing=!reduced.matches;chooseYear(years()[0]);};
  function tick(now){
    const delta=previous?Math.min(now-previous,100):0;previous=now;
    if(playing){
      elapsed+=delta;phase+=delta/1000;
      if(elapsed>=6500 && !get('.r-works').contains(document.activeElement)){
        const options=years();
        if(options.length>1)chooseYear(options[(options.indexOf(year)+1)%options.length]);
        elapsed=0;
      }
      drawLandscape(canvas,design,phase);
    }
    frame=requestAnimationFrame(tick);
  }
  function observe(){
    cancelAnimationFrame(frame);previous=0;
    if(visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;observe();}).observe(root);
  new ResizeObserver(()=>drawLandscape(canvas,design,phase)).observe(canvas);
  reduced.addEventListener('change',()=>{playing=!reduced.matches&&!selected;controls();});
  document.addEventListener('visibilitychange',observe);
  render();
})();
