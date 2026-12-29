// The street beside the headline: one building per app, in greys. Selecting an app fades the other two.
{
const cv = document.querySelector('#scene'), box = cv.parentElement, page = cv.getContext('2d');
const layer = document.createElement('canvas'), ink = layer.getContext('2d');
let g = page;    // where r() draws
const calm = matchMedia('(prefers-reduced-motion:reduce)'), darkMq = matchMedia('(prefers-color-scheme:dark)');
const solo = cv.dataset.app;    // an app's own page shows only its building
const G = 126, H = 134, MIN = solo ? 150 : 304;    // ground line, scene height, narrowest scene
const DAY = { near:'#e3e2de', leaf:'#d0cec9', trunk:'#bcbab4', ink:'#1c1b1a', face:'#f7f6f4', shade:'#dcdad5', pale:'#eae8e4', dark:'#a3a19b', deep:'#7f7d77', grey:'#c3c1bb',
  sign:'#1c1b1a', white:'#fcfcfb', glass:'#55534e', door:'#55534e', front:'#1c1b1a', back:'#a3a19b', disc:'#ecebe7', pit:'#dfddd8', ground:'#1c1b1a' };
const NIGHT = { near:'#292826', leaf:'#383633', trunk:'#383633', ink:'#0a0a09', face:'#a8a69f', shade:'#7b7973', pale:'#cbc9c2', dark:'#4a4844', deep:'#383633', grey:'#66645f',
  sign:'#0a0a09', white:'#f0efec', glass:'#f0efec', door:'#f0efec', front:'#f0efec', back:'#66645f', disc:'#f0efec', pit:'#cbc9c2', ground:'#66645f' };
let C = DAY;
const palette = () => { const t = document.documentElement.dataset.theme; C = (t ? t === 'dark' : darkMq.matches) ? NIGHT : DAY; };
const r = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(Math.round(x),Math.round(y),w,h); };
const FONT = { H:'101101111101101', U:'101101101101111', L:'100100100100111', A:'111101111101101', O:'111101101101111', P:'111101111100100',
  I:'111010010010111', N:'111101101101101', S:'111100111001111', K:'101101110101101', E:'111100110100111', R:'111101110101101', M:'1000111011101011000110001' };
const text = (s, x, y, f) => { for (const ch of s) { const b = FONT[ch], w = b.length/5; [...b].forEach((v,i) => +v && r(x+i%w,y+(i/w|0),1,1,f)); x += w+1; } };

function win(x, y, w, h) {
  r(x-1,y-1,w+2,h+2,C.ink); r(x,y,w,h,C.glass); r(x+(w>>1),y,1,h,C.ink);
}
function hoop(cx, cy, t, front) {
  const tilt = Math.sin(t*1.6)*4, dx = Math.cos(t*1.6)*3;
  for (let i = 0; i < 180; i++) {
    const a = i/90*Math.PI, s = Math.sin(a); if ((s > 0) !== front) continue;
    const x = cx+dx+Math.cos(a)*41, y = cy+s*8+Math.cos(a)*tilt;
    if (C === NIGHT) r(x,y,3,4,C.ink); r(x,y,3,2,front?C.front:C.back);
  }
}
function tower(x, t) {
  hoop(x+32,G-52,t,false);
  r(x+12,G-86,40,86,C.ink); r(x+13,G-85,38,85,C.face); r(x+42,G-85,9,85,C.shade);
  for (const y of [84,64]) { r(x+13,G-y,38,5,C.dark); r(x+42,G-y,9,5,C.deep); }
  for (let i = 0; i < 16; i++) r(x+12+i,G-87-i,40-i*2,1,i%5===4?C.deep:C.dark);
  r(x+31,G-110,2,8,C.grey);
  win(x+20,G-75,7,7); win(x+33,G-75,7,7);
  r(x+24,G-19,16,19,C.ink); r(x+26,G-17,12,17,C.door); r(x+31,G-17,2,17,C.ink);
  hoop(x+32,G-52,t,true);
  r(x+15,G-33,35,9,C.ink); text('HULAHOOP',x+17,G-31,C.white);
}
function post(x) {
  r(x,G-58,92,58,C.ink); r(x+2,G-56,88,56,C.face); r(x+78,G-56,12,56,C.shade);
  for (let i = 0; i < 44; i++) { const h = i*.6|0; r(x+2+i,G-56,1,h,C.pale); r(x+89-i,G-56,1,h,C.pale); r(x+2+i,G-56+h,2,2,C.ink); r(x+88-i,G-56+h,2,2,C.ink); }
  r(x+38,G-36,16,13,C.ink); r(x+42,G-31,8,3,C.white);
  win(x+11,G-23,14,11); win(x+67,G-23,14,11);
  r(x+37,G-17,18,17,C.ink); r(x+39,G-15,14,15,C.door); r(x+45,G-15,2,15,C.ink);
  r(x+44,G-65,4,7,C.grey); r(x+29,G-78,34,13,C.grey); r(x+30,G-77,32,11,C.ink); text('MINUS',x+35,G-74,C.white);
}
function bottle(x, t) {
  for (let i = 0; i < 38; i++) { const w = i < 8 ? 1 : Math.min(8,2+(i-8)*.7,(39-i)*1.6)|0, s = Math.round(i*.5+Math.sin(t*1.1)*i*.025); r(x+42+s,G-76-i,w+1,1,i%7===3?C.shade:C.pale); }
  r(x+24,G-78,32,10,C.ink); r(x+25,G-77,30,8,C.shade); r(x+25,G-77,30,2,C.face); r(x+28,G-68,24,8,C.ink); r(x+29,G-68,22,8,C.grey);
  [[10,58,60],[5,54,70],[2,48,76]].forEach(a => r(x+a[0],G-a[1],a[2],a[1],C.ink));
  [[12,56,56],[7,52,66],[4,46,72]].forEach(a => r(x+a[0],G-a[1],a[2],a[1],C.grey));
  r(x+66,G-46,10,46,C.dark); r(x+8,G-46,3,28,C.face); r(x+14,G-52,10,2,C.face);
  r(x+18,G-44,44,17,C.ink); r(x+19,G-43,42,15,C.pale); text('INKERI',x+28,G-38,C.ink);
  r(x+32,G-20,16,20,C.ink); r(x+34,G-18,12,18,C.door); r(x+43,G-10,1,2,C.ink);
  win(x+15,G-19,9,8); win(x+55,G-19,9,8);
}
function tree(x, h) {
  r(x-1,G-h+10,3,h-10,C.trunk);
  [[-8,0,18,12],[-6,-5,14,20],[-3,-8,8,26]].forEach(a => r(x+a[0],G-h+a[1],a[2],a[3],C.near));
  [[-5,-3,6,3],[-7,3,4,2],[1,2,4,2]].forEach(a => r(x+a[0],G-h+a[1],a[2],a[3],C.leaf));
}
let vw = 400, scale = 3, xs = [], picked = null, hover = null, seen = true, raf = 0, clock = 1.2, last = 0;
const ids = ['hulahoop','inkeri','minus'];
function draw(t) {
  palette(); page.clearRect(0,0,vw,H);
  const [a,b,c] = xs, only = hover || picked;
  if (solo) {
    tree(15,38); tree(vw-14,46);
    ({ hulahoop:() => tower(a,t), inkeri:() => bottle(b,t), minus:() => post(c) })[solo]();
    r(0,G,vw,1,C.ground); for (let x = 6; x < vw; x += 14) r(x,G+4,6,1,C.grey);
    return;
  }
  for (let y = -12; y <= 12; y++) { const w = Math.round(Math.sqrt(156-y*y)); r(c+46-w,26+y,w*2,1,C.disc); }
  r(c+41,19,5,4,C.pit); r(c+49,28,4,3,C.pit); r(c+40,30,3,2,C.pit);
  tree(a-4,34); tree(b-10,40); tree(c-9,32); tree(c+100,42);
  [() => tower(a,t),() => bottle(b,t),() => post(c)].forEach((building,i) => {
    ink.clearRect(0,0,vw,H); g = ink; building(); g = page;
    page.globalAlpha = only && only !== ids[i] ? .25 : 1; page.drawImage(layer,0,0); page.globalAlpha = 1;
  });
  r(0,G,vw,1,C.ground); for (let x = 6; x < vw; x += 14) r(x,G+4,6,1,C.grey);
}
function tick(now) { raf = 0; clock += Math.min(.05,(now-last)/1000); last = now; draw(clock); run(); }
function run() { if (!raf && seen && !document.hidden && !calm.matches) raf = requestAnimationFrame(tick); }
function size() {
  const w = box.clientWidth; scale = w/MIN; vw = MIN;
  const x0 = 16, gap = 17;
  xs = solo ? [43,35,29] : [x0,x0+64+gap,x0+144+gap*2];
  cv.width = layer.width = vw; cv.height = layer.height = H; cv.style.width = vw*scale+'px'; cv.style.height = H*scale+'px'; draw(clock); run();
}
const hit = e => { const x = (e.clientX-cv.getBoundingClientRect().left)/scale; return ids[xs.findIndex((s,i) => x > s && x < s+[64,80,92][i])] || null; };
const light = id => { if (id !== hover) { hover = id; cv.style.cursor = id ? 'pointer' : ''; draw(clock); } };
if (!solo) { cv.onpointermove = e => e.pointerType === 'mouse' && light(hit(e)); cv.onpointerleave = () => light(null);
cv.onclick = e => { const id = hit(e); if (!id) return; const p = document.querySelector(`#${id} .pick`); p.focus({ preventScroll:true }); p.closest('li').scrollIntoView({ block:'center', behavior:calm.matches ? 'auto' : 'smooth' }); }; }
const follow = () => { const id = document.activeElement.closest?.('.app')?.id || null; if (id !== picked) { picked = id; draw(clock); } };
addEventListener('focusin',follow); addEventListener('focusout',() => setTimeout(follow));
document.addEventListener('visibilitychange',run);
darkMq.addEventListener('change',() => draw(clock));
const mo = new MutationObserver(() => draw(clock)); mo.observe(document.documentElement,{ attributes:true, attributeFilter:['data-theme'] });
const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }); io.observe(cv);
const ro = new ResizeObserver(size); ro.observe(box); size();
}
