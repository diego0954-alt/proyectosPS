(() => {
// ====== PERSONALIZA AQUÍ ======
const MUSICA = 'cancion.mp3';
const FRASES = ['En un universo infinito, mi lugar favorito siempre será contigo ✨','Eres la estrella más bonita de toda mi galaxia 💖','Si volviera a elegir, volvería a encontrarte 🌌','Mi destino favorito siempre será coincidir contigo 🌙'];
const PALABRAS = ['Mi cielo','Mi destino','Mi persona favorita','Mi universo','Mi todo','Mi felicidad','Mi lugar seguro','Mi razón de sonreír','Mi estrella','Mi amor','Mi futuro','Mi hogar','Te amo','Alma gemela','Siempre tú','Mi paz'];
const PROMESAS = ['Abrazarte fuerte en los días buenos y aún más en los difíciles.','Elegirte todos los días.','Celebrar contigo cada Navidad.'];
const TITULO = 'Para el amor de mi vida ✨';
const CARTA = `Si pudiera reunir todas las estrellas del cielo y convertirlas en palabras, todavía me faltarían galaxias enteras para explicarte cuánto te amo.

Desde que llegaste a mi vida, cada día tiene más luz, cada silencio se volvió paz y cada sueño lleva tu nombre.

Gracias por tu sonrisa, por tu ternura, por ser mi hogar y mi aventura favorita al mismo tiempo.

No importa cuántos mundos existan en este universo, en cada uno volvería a elegirte.`;
const FIRMA = 'Con todo mi universo, siempre tuyo ❤️';
// ==============================

document.head.insertAdjacentHTML('beforeend', `<style>
#uni{position:fixed;inset:0;height:100dvh;z-index:99;overflow:hidden;background:radial-gradient(circle,#3a1150,#12062a 55%,#03020c);color:#ffe6f4;font:15px 'Playfair Display',serif;touch-action:none;animation:uIn .8s}
#uni canvas{position:absolute;inset:0;width:100%;height:100%}
#uni button{width:auto;padding:0;font:inherit;color:#fff;background:#4a1650cc;border:1px solid #ff8ad066;border-radius:30px;min-width:44px;height:44px;box-shadow:0 0 14px #ff4fb855}
.uc{position:absolute;left:50%;transform:translateX(-50%);width:min(420px,90vw);text-align:center;background:#240c3ccc;border:1px solid #ff8ad066;border-radius:26px;box-shadow:0 0 35px #ff4fb866;padding:18px;animation:uIn .6s}
#uni .bien{top:50%;transform:translate(-50%,-50%)}.bien b{font-size:54px;display:block;filter:drop-shadow(0 0 14px #ff4fb8)}.bien h2{margin:8px 0 12px;color:#ffd0ec}.bien p{margin:12px 0;line-height:1.6}
#uni .bien button{padding:0 28px;background:linear-gradient(90deg,#b832c8,#ff4f93)}
.frase{top:calc(10px + env(safe-area-inset-top));font:700 18px 'Dancing Script',cursive;padding:10px 50px;text-shadow:0 0 10px #ff6fc0;transition:opacity .8s}
.lado{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:10px}
.lado input{writing-mode:vertical-lr;direction:rtl;height:100px;width:24px;padding:0;border:0;background:none;accent-color:#ff6fc0}
.rep{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));width:min(440px,94vw);display:flex;align-items:center;gap:8px;padding:8px;border-radius:40px;background:#240c3ce6;border:1px solid #ff8ad066;font-size:12px}
#uni .rep input{padding:0;border:0;background:none;min-width:0;flex:1;accent-color:#ff6fc0}#uni .rep .vol{flex:0 0 60px}
.carta{top:8%;max-height:80%;overflow-y:auto;touch-action:pan-y;z-index:3;white-space:pre-line;line-height:1.7;font-size:14px}.carta h2,.carta em{display:block;font:700 28px 'Dancing Script',cursive;color:#ffc4e4}.carta em{color:#ffd98a;font-size:22px}
.promesa{bottom:90px;font-size:14px;pointer-events:none}
#uni .salir{position:absolute;top:calc(14px + env(safe-area-inset-top));right:10px;z-index:2}
#uni.limpio .rep,#uni.limpio .frase,#uni.limpio .promesa{display:none}#uni.limpio .lado :not(.ojo){visibility:hidden}
#abrirUni{background:linear-gradient(90deg,#6d28a8,#d6338a);box-shadow:0 0 22px #ff4fb8aa}
@keyframes uIn{from{opacity:0}}
</style>`);
const abrir = document.createElement('button');
abrir.id = 'abrirUni'; abrir.textContent = '✨ Ver Universo';
abrir.hidden = true;
document.getElementById('respuesta').after(abrir);
document.getElementById('si').addEventListener('click', () => { abrir.hidden = false; setTimeout(() => abrir.scrollIntoView({behavior:'smooth',block:'center'}),300); });
const al = (a,b) => a + Math.random()*(b-a);

abrir.onclick = () => {
  if (typeof parar === 'function') parar();
  document.getElementById('nuestra').pause();
  const u = document.createElement('div'); u.id = 'uni';
  u.innerHTML = `<canvas></canvas><button class="salir" aria-label="Volver">✕</button>
  <div class="uc bien"><b>💗</b><h2>Nuestra galaxia del amor</h2><p>Guarda cada estrella, cada suspiro y todo lo que siento por ti dentro de un universo infinito</p><button class="go">✨ Haz clic aquí</button><p><small>Toca para descubrir tu universo</small></p></div>`;
  document.body.append(u); document.body.style.overflow = 'hidden';
  const q = s => u.querySelector(s), c = q('canvas'), x = c.getContext('2d');
  const musica = new Audio(MUSICA); musica.loop = true;
  let W,H,vivo = true,dentro = false,zoom = 1,giro = 0,tilt = .38,toque,t0 = 0,timers = [];
  const medir = () => { const d = Math.min(devicePixelRatio,2); W = u.clientWidth; H = u.clientHeight; c.width = W*d; c.height = H*d; x.setTransform(d,0,0,d,0,0); };
  medir(); addEventListener('resize',medir);
  const estrellas = Array.from({length:700},() => [Math.random(),Math.random(),al(.3,1.6),al(0,7)]);
  const colores = ['#ff77c8','#c77dff','#ff4fa3','#ffd1ee'];
  const disco = Array.from({length:1700},(_,i) => ({r:i<600?al(1.5,1.9):al(1.4,4.5),a:al(0,7),y:al(-.08,.08),s:al(.6,2.2),k:colores[i%4]}));
  const palabras = Array.from({length:34},(_,i) => ({t:PALABRAS[i%PALABRAS.length],r:al(2.3,4.4),a:i*2.4,y:al(-2.6,2.6),f:al(0,7)}));
  let chispas = [], ondas = [], fugaces = [], corazones = [];
  const fugaz = () => fugaces.push({x:al(0,W),y:al(0,H*.4),v:1});
  const polvo = (px,py,n,v) => { for(let i=0;i<n;i++){ const a=al(0,7),s=al(.3,v); chispas.push({x:px,y:py,dx:Math.cos(a)*s,dy:Math.sin(a)*s,v:1}); } };
  const expandir = () => { ondas.push(0,-.25,-.5); polvo(W/2,H/2,90,6); };
  const punto = (px,py,r,k) => { x.fillStyle = k; x.beginPath(); x.arc(px,py,r,0,7); x.fill(); };

  function cuadro(ms){
    if(!vivo) return;
    const t = ms/1000, cx = W/2, cy = H/2, R = Math.min(W,H)*.13*zoom;
    x.clearRect(0,0,W,H);
    estrellas.forEach(([a,b,s,f]) => { x.globalAlpha = .35+.65*Math.abs(Math.sin(t*.7+f)); punto((a*W+giro*s*18+t*s*2+W*9)%W, b*H, s*.8, '#fff'); });
    // constelaciones
    x.globalAlpha = .25; x.strokeStyle = '#cdb8ff'; x.lineWidth = 1;
    [[0,12],[20,32]].forEach(([i,f]) => { x.beginPath(); estrellas.slice(i,i+5).forEach(e => x.lineTo(W*(f/40+e[0]*.2),H*(.14+f/60+e[1]*.12))); x.stroke(); });
    if(dentro){
      const crecer = Math.min(1,(t-(t0||(t0=t)))/2), E = R*(.3+.7*crecer);
      const g = x.createRadialGradient(cx,cy,0,cx,cy,E*3.5); g.addColorStop(0,'#ff6fd0aa'); g.addColorStop(.35,'#9b30d955'); g.addColorStop(1,'#0000');
      x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0,0,W,H);
      const pos = (r,a,y) => { const z = Math.sin(a)*r, p = 7/(7-z*.6); return [cx+Math.cos(a)*r*E*p, cy+(z*tilt+y)*E*p, z, p]; };
      const anillo = detras => disco.forEach(d => { const [px,py,z,p] = pos(d.r, d.a+giro+t*.5/d.r, d.y); if((z<0)!==detras) return; x.globalAlpha = detras?.55:.95; x.fillStyle = d.k; x.fillRect(px,py,d.s*p,d.s*p); });
      anillo(true);
      // planeta con textura que rota
      x.save(); x.globalAlpha = 1; x.shadowColor = '#ff5fc4'; x.shadowBlur = 45; punto(cx,cy,E,'#7a1f6e'); x.clip(); x.shadowBlur = 0;
      for(let i=0;i<26;i++){ const a = i*2.4+t*.35, v = Math.cos(a); if(v<0) continue; x.globalAlpha = .35*v; x.beginPath(); x.ellipse(cx+Math.sin(a)*E,cy+((i*.37)%1.8-.9)*E,E*.28*v,E*.12,.3,0,7); x.fillStyle = colores[i%3]; x.fill(); }
      const s = x.createRadialGradient(cx-E*.3,cy-E*.3,E*.1,cx,cy,E*1.1); s.addColorStop(0,'#ffb0e833'); s.addColorStop(1,'#090015dd'); x.globalAlpha = 1; x.fillStyle = s; x.fillRect(cx-E,cy-E,E*2,E*2); x.restore();
      anillo(false);
      x.textAlign = 'center'; x.globalAlpha = 1; x.shadowColor = '#ff4fb8'; x.shadowBlur = 12; x.fillStyle = '#fff'; x.font = `700 ${E*.34}px serif`; x.fillText('TE AMO ❤️',cx,cy+E*.12);
      palabras.forEach((w,i) => { const [px,py,,p] = pos(w.r, w.a+giro+t*.07, w.y); x.globalAlpha = Math.max(0,Math.min(1,.65+.6*Math.sin(t*.5+w.f))); x.font = `600 ${(7+(i%4)*1.5)*p*Math.sqrt(zoom)}px serif`; x.fillText((i%5?'':'✨ ')+w.t,px,py); });
      x.shadowBlur = 0;
      const o = (t%3)/3; x.strokeStyle = '#ff9ade';
      [o,...ondas].forEach(v => { if(v<0||v>1) return; x.globalAlpha = 1-v; x.lineWidth = 2; x.beginPath(); x.arc(cx,cy,R*(1+v*3.5),0,7); x.stroke(); });
      ondas = ondas.map(v => v+.012).filter(v => v<1);
      if(Math.random()<.15) polvo(cx,cy,1,2.5);
      if(Math.random()<.004) fugaz();
      if(Math.random()<.015) corazones.push({x:al(0,W),y:H,v:1});
    }
    chispas = chispas.filter(p => (p.v-=.012)>0); chispas.forEach(p => { x.globalAlpha = p.v; punto(p.x+=p.dx,p.y+=p.dy,1.8,'#ffc1ec'); });
    fugaces = fugaces.filter(f => (f.v-=.015)>0); fugaces.forEach(f => { f.x+=9; f.y+=4; x.globalAlpha = f.v; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(f.x,f.y); x.lineTo(f.x-70,f.y-31); x.stroke(); });
    corazones = corazones.filter(h => (h.v-=.003)>0); corazones.forEach(h => { x.globalAlpha = h.v*.8; x.font = '16px serif'; x.fillText('💗',h.x,h.y-=1); });
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);

  // arrastrar gira, tocar crea polvo, tocar el planeta lo expande
  c.onpointerdown = e => { toque = {x:e.clientX,y:e.clientY,m:0}; polvo(e.clientX,e.clientY,14,2); };
  c.onpointermove = e => { polvo(e.clientX,e.clientY,1,1); if(!toque) return; const dx = e.clientX-toque.x, dy = e.clientY-toque.y; giro += dx*.006; tilt = Math.max(.1,Math.min(.9,tilt+dy*.003)); toque = {x:e.clientX,y:e.clientY,m:toque.m+Math.abs(dx)+Math.abs(dy)}; };
  c.onpointerup = c.onpointercancel = e => { if(dentro && toque && toque.m<8 && Math.hypot(e.clientX-W/2,e.clientY-H/2) < Math.min(W,H)*.13*zoom) expandir(); toque = null; };

  q('.salir').onclick = () => { vivo = false; musica.pause(); timers.forEach(clearInterval); removeEventListener('resize',medir); document.body.style.overflow = ''; u.remove(); };

  q('.go').onclick = () => {
    musica.play().catch(() => {});
    q('.bien').remove(); expandir(); dentro = true;
    u.insertAdjacentHTML('beforeend', `<div class="uc frase"></div>
    <div class="lado ui" style="left:8px"><button data-a="mas">+</button><input class="z" type="range" min="0.5" max="2.5" step="0.05" value="1" aria-label="Zoom"><button data-a="menos">−</button><button data-a="reset">↺</button></div>
    <div class="lado ui" style="right:8px"><button data-a="carta" aria-label="Carta">💌</button><button data-a="fugaz" aria-label="Estrella fugaz">☄️</button><button data-a="luz" aria-label="Expandir luz">🪐</button><button class="ui ojo" data-a="ojo" aria-label="Ocultar controles">👁</button></div>
    <div class="rep ui"><button data-a="play">⏸</button><input class="prog" type="range" value="0" max="100" aria-label="Progreso"><span class="tiempo">0:00</span><input class="vol" type="range" max="1" step="0.05" value="1" aria-label="Volumen"><button data-a="mudo">🔊</button></div>`);
    let n = 0, m = 0; const f = q('.frase'); f.textContent = FRASES[0];
    timers.push(setInterval(() => { f.style.opacity = 0; setTimeout(() => { f.textContent = FRASES[++n%FRASES.length]; f.style.opacity = 1; },800); },6000));
    timers.push(setInterval(() => { palabras[m%34].t = PALABRAS[(m*7+3)%PALABRAS.length]; m++; },1500));
    timers.push(setInterval(() => { if(q('.carta')) return; u.insertAdjacentHTML('beforeend',`<div class="uc promesa">✨ Promesa estelar:<br>${PROMESAS[m%PROMESAS.length]}</div>`); const p = q('.promesa'); setTimeout(() => p.remove(),5000); },13000));
    const z = q('.z'), poner = v => { zoom = Math.max(.5,Math.min(2.5,v)); z.value = zoom; };
    z.oninput = () => poner(+z.value);
    const acciones = {
      mas:() => poner(zoom+.2), menos:() => poner(zoom-.2), reset:() => { poner(1); giro = 0; tilt = .38; },
      fugaz:() => { fugaz(); fugaz(); fugaz(); }, luz:expandir, ojo:() => u.classList.toggle('limpio'),
      play:() => musica.paused ? musica.play() : musica.pause(),
      mudo:b => { musica.muted = !musica.muted; b.textContent = musica.muted?'🔇':'🔊'; },
      carta:() => { if(q('.carta')) return; u.insertAdjacentHTML('beforeend',`<div class="uc carta"><button data-a="cerrar" aria-label="Cerrar">✕</button><h2></h2><div></div><em></em></div>`); q('.carta h2').textContent = TITULO; q('.carta div').textContent = CARTA; q('.carta em').textContent = FIRMA; },
      cerrar:() => { const k = q('.carta'); k.style.transition = 'opacity .4s'; k.style.opacity = 0; setTimeout(() => k.remove(),400); }
    };
    u.onclick = e => { const b = e.target.closest('[data-a]'); if(b) acciones[b.dataset.a](b); };
    musica.onplay = () => q('[data-a=play]').textContent = '⏸';
    musica.onpause = () => { const b = q('[data-a=play]'); if(b) b.textContent = '▶'; };
    const prog = q('.prog');
    musica.ontimeupdate = () => { const s = musica.currentTime|0; prog.value = s/musica.duration*100||0; q('.tiempo').textContent = `${s/60|0}:${String(s%60).padStart(2,'0')}`; };
    prog.oninput = () => { if(musica.duration) musica.currentTime = prog.value/100*musica.duration; };
    q('.vol').oninput = e => musica.volume = e.target.value;
  };
};
})();
