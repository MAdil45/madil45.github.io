// Decorative timeline landscapes. Coordinates use a 720 × 210 design space.
function drawLandscape(canvas, design, time) {
  const ctx = canvas.getContext('2d');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
  }
  ctx.setTransform(canvas.width / 720, 0, 0, canvas.height / 210, 0, 0);
  ctx.clearRect(0, 0, 720, 210);
  ctx.strokeStyle = '#34695788';
  ctx.fillStyle = '#477c60';
  ctx.lineWidth = 1;
  const wave = Math.sin(time * .28);
  function path(points) {
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.stroke();
  }
  function ring(x,y,rx,ry,angle=0) {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2); ctx.stroke();
  }
  function dot(x,y,r) {
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  function curve(f) {
    path(Array.from({length:145}, (_,i) => [i*5, f(i*5)]));
  }
  switch (design) {
    case 0: // Nested lake contours
      for (const cx of [40,710]) for (let k=0;k<16;k++) {
        const r=28+k*12;
        path(Array.from({length:121},(_,i)=>{
          const a=i*Math.PI/60, d=r*(1+.13*Math.sin(3*a+wave*.18)+.09*Math.cos(5*a));
          return [cx+d*Math.cos(a),105+d*.84*Math.sin(a)];
        }));
      }
      break;
    case 1: // Elliptical orbital paths
      for(let i=0;i<6;i++) {
        ring(360,110,115+43*i,33+10*i,-.20);
        const a=time*.09+i, x=(115+43*i)*Math.cos(a),y=(33+10*i)*Math.sin(a);
        dot(360+x*Math.cos(.2)+y*Math.sin(.2),110-x*Math.sin(.2)+y*Math.cos(.2),3);
      }
      break;
    case 2: // Waterfall of satellite observation strips
      for(let i=-5;i<32;i++) {
        const x=i*30+wave*6;
        ctx.fillStyle=['#b2c7a7','#d4dbb7','#aacdc1','#e9e2c9'][Math.abs(i)%4];
        ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+22,0);ctx.lineTo(x-58,210);ctx.lineTo(x-80,210);ctx.fill();
      }
      break;
    case 3: // Layers of a catchment
      for(let i=0;i<7;i++) {
        ctx.fillStyle=['#b6ccbb','#adc6b1','#97b7a4','#86aa95','#729d88','#658e7b','#527e71'][i];
        ctx.beginPath();ctx.moveTo(0,210);
        for(let x=0;x<=720;x+=4)ctx.lineTo(x,92+i*16+20*Math.sin(x/83+i*.55+wave*.16)+12*Math.sin(x/41));
        ctx.lineTo(720,210);ctx.fill();
      }
      break;
    case 4: // Parallel flowing streamlines
      for(let i=-4;i<23;i++) curve(x=>i*12+30*Math.sin(x/93+time*.13)+19*Math.cos(x/125+i*.11));
      break;
    case 5: // Survey grid with a moving scan line
      for(let x=0;x<720;x+=18)for(let y=0;y<210;y+=18)dot(x,y,.8);
      for(let i=0;i<4;i++) ring(120,112,24+i*23,24+i*23);
      path([[120,112],[120+105*Math.cos(time*.3),112+105*Math.sin(time*.3)]]);
      break;
    case 6: // Constellation of connected observations
      ctx.strokeStyle='#9fc5ac88';ctx.fillStyle='#d2e8bf';
      for(let i=0;i<55;i++) {
        const x=(i*137)%720,y=(i*73)%209+4*Math.sin(time*.3+i);
        dot(x,y,1.4+i%3*.6);
        if(i%4)path([[x,y],[x+35,y-19],[x+70,y+8]]);
      }
      break;
    case 7: // Instruments and graduations
      for(let i=0;i<75;i++){
        const x=i*10+wave*4, size=i%5===0?26:10;
        path([[x,55-size],[x,55]]);path([[x,155],[x,155+size]]);
      }
      path([[0,55],[720,55]]);path([[0,155],[720,155]]);
      break;
    case 8: // Layered paper folios
      for(let i=0;i<7;i++) {
        ctx.save();ctx.translate(360,180-i*18);ctx.rotate((i-3)*.024+wave*.012);
        ctx.fillStyle=i%2?'#d4dfc9':'#ebeedf';
        ctx.fillRect(-240,-42,480,110);ctx.strokeRect(-240,-42,480,110);ctx.restore();
      }
      break;
    case 9: // Converging observation swaths
      for(let i=-12;i<23;i++)path([[360+i*5,85],[i*65+wave*5,210]]);
      for(let i=0;i<9;i++)path([[0,87+i*i*2],[720,87+i*i*2]]);
      ring(360,83,67,67);ring(360,83,77,77);
      break;
  }
}
