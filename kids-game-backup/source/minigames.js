/* =====================================================================
   🎮 小遊戲（從《熊熊的繪本大冒險》改成像素風）
   paint 兔子的花園｜bfly 蝴蝶草地｜shape 形狀石門｜basket 小豬的商店
   ===================================================================== */
const COLOR_HEX = {red:'#e8463c',orange:'#ff9324',yellow:'#ffd23a',green:'#45bf55',blue:'#3d8bff',purple:'#9a55e0',pink:'#ff6fb0'};
const COLORS = Object.keys(COLOR_HEX), SHAPES = ['circle','square','triangle','star','heart'];
const COLOR_WORDS = COLORS, SHAPE_WORDS = ['circle','square','triangle','heart'];   // star 已經在主線
const T_FLOWER = ["......kkkk......","..kk.kcccck.kk..",".kcck.kcck.kcck.",".kccckkcckkccck.","..kcccyyyyccck..","...kkcyyyyckk...","..kcccyyyyccck..",".kccckkcckkccck.",
  ".kcck.kcck.kcck.","..kk.kcccck.kk..","......kkkk......",".......kG.......","....kk.kG.kk....","...kGGkkGkGGk...","....kkGGGGkk....",".......kG......."];
const T_POT = ["................","..kkkkkkkkkkkk..",".kggggggggggggk.",".kkkkkkkkkkkkkk.","..kcccccccccck..","..kcwcccccccck..","..kcwcccccccck..","..kcccccccccck..",
  "..kcccccccccck..","...kcccccccck...","...kcccccccck...","....kkkkkkkk....","................","................","................","................"];
const T_BFLY = ["................","...k........k...","....k......k....",".kkk.k....k.kkk.","kcccck.kk.kcccck","kcwccckkkkcccwck","kccccckkkkccccck",".kcccckkkkcccck.",
  "..kkkkkkkkkkkk..",".kccckkkkkkccck.","kcccck.kk.kcccck","kccck..kk..kccck",".kkk...kk...kkk.","................","................","................"];
const COLSPR = {};
function colSpr(tpl, name, hex){ const k=name+hex; if(!COLSPR[k]) COLSPR[k]=buildSprite(tpl,false,{c:hex}); return COLSPR[k]; }
function shapeSpr(shape, hex, hole){
  const k='sh'+shape+hex+(hole?1:0); if(COLSPR[k]) return COLSPR[k];
  const ins=(u,v)=>{ switch(shape){
    case 'circle': return u*u+v*v<=0.8;
    case 'square': return Math.abs(u)<=.78&&Math.abs(v)<=.78;
    case 'triangle': return v<=.78 && v>=-.86 && Math.abs(u)<=(v+.86)*.56;
    case 'heart': { const x=u*1.25, y=-v*1.25+.3; return Math.pow(x*x+y*y-1,3)-x*x*y*y*y<=0; }
    case 'star': { let inside=false; const P=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?.4:.95; P.push([Math.cos(a)*r, Math.sin(a)*r+.06]); }
      for(let i=0,j=9;i<10;j=i++){ const [xi,yi]=P[i],[xj,yj]=P[j]; if(((yi>v)!==(yj>v)) && (u<(xj-xi)*(v-yi)/(yj-yi)+xi)) inside=!inside; } return inside; } } };
  const G=[]; for(let y=0;y<16;y++){ G[y]=[]; for(let x=0;x<16;x++) G[y][x]=ins((x+.5)/8-1,(y+.5)/8-1); }
  const rows=G.map((r,y)=>r.map((v,x)=>{ if(!v) return '.'; const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!(G[y+b]&&G[y+b][x+a])); return edge?'k':(hole?'H':'c'); }).join(''));
  if(!hole){ const r=rows[4].split(''); for(let i=0;i<16;i++) if(r[i]==='c'){ r[i+1]==='c'&&(r[i+1]='w'); break; } rows[4]=r.join(''); }
  return COLSPR[k]=buildSprite(rows,false,{c:hex,H:'#3a2412'});
}
function px(sprite, size){ const c=document.createElement('canvas'); c.width=sprite.width; c.height=sprite.height; c.className='px';
  const x=c.getContext('2d'); x.imageSmoothingEnabled=false; x.drawImage(sprite,0,0); c.style.width=c.style.height=size+'px'; return c; }
const art = w => /^[aeiou]/.test(w)?'an':'a';

function mgOpen(title){
  busy=true; const ov=document.createElement('div'); ov.className='overlay mg'; ov.style.zIndex=75;
  ov.innerHTML=`<div class="dark" style="width:1220px;height:680px;position:relative;padding:14px 20px">
    <div style="font-size:38px;font-weight:900;color:#ffd23a;margin-left:6px">${title}</div>
    <div class="close" style="background:#fffdf5">✕</div>
    <div class="mgarea" style="position:absolute;left:20px;top:70px;width:1168px;height:580px;border-radius:6px;background:#5aa83f;overflow:hidden;
      box-shadow:inset 0 0 0 4px #1d1b22"></div></div>`;
  stage.appendChild(ov);
  ov.closeP=new Promise(r=>{ ov.querySelector('.close').onclick=()=>{ SFX.tap(); stopSpeak(); ov.remove(); busy=false; r(); }; });
  return ov;
}
const raceClose=(ov,p)=>Promise.race([p, ov.closeP.then(()=>null)]);
function mgPut(area, node, x, y, extra=''){ const d=document.createElement('div'); d.style.cssText=`position:absolute;left:${x}px;top:${y}px;${extra}`; d.appendChild(node); area.appendChild(d); return d; }
function mgShake(el){ el.animate([{transform:'translateX(0)'},{transform:'translateX(-12px)'},{transform:'translateX(12px)'},{transform:'translateX(0)'}],{duration:320}); }
function mgSpark(area, x, y, cols){ for(let i=0;i<14;i++){ const s=document.createElement('div'); s.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:16px;height:16px;background:${pick(cols)}`; area.appendChild(s);
  const a=Math.random()*6.28, d=40+Math.random()*90; s.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`,opacity:0}],{duration:600}).onfinish=()=>s.remove(); } }
const ctr = el => [el.offsetLeft+el.offsetWidth/2, el.offsetTop+el.offsetHeight/2];
// 點對才繼續；答錯念出點到的是什麼，兩次錯就閃提示
function mgChoose(opts, wrongLine){
  return new Promise(res=>{ let wrong=0, done=false;
    opts.forEach(o=>{ o.el.style.cursor='pointer'; if(o.ok) o.el.dataset.ok='1';
      o.el.onclick=()=>{ if(done) return;
        if(o.ok){ done=true; opts.forEach(p=>{ p.el.onclick=null; delete p.el.dataset.ok; p.el.classList.remove('mghint'); }); SFX.ok(); res(o); }
        else { SFX.bad(); mgShake(o.el); wrong++; say(wrongLine(o),{noRepeat:true}); if(wrong>=2) opts.find(p=>p.ok).el.classList.add('mghint'); } }; }); });
}
function mgBack(ov){ return ov.closeP; }

async function learnWords(list){
  const fresh=list.filter(w=>!S.words.includes(w)); if(!fresh.length) return;
  fresh.forEach(w=>S.words.push(w)); save(); updateHud(); popBook();
  const t=document.createElement('div'); t.className='dark'; t.style.cssText='position:absolute;left:50%;top:120px;transform:translateX(-50%);z-index:96;padding:16px 30px;font-size:34px;font-weight:900;text-align:center';
  t.innerHTML=`📖 New words!<br><span style="font-family:'Comic Sans MS','Chalkboard SE',sans-serif;color:#ffd23a;font-size:44px">${fresh.join('  ')}</span>`;
  stage.appendChild(t); SFX.word(); await say(`New words: ${fresh.join(', ')}!`); await wait(500); t.remove();
}

/* --- A. 幫花上色 --- */
async function mgPaint(){
  const ov=mgOpen("Bunny's Garden"), area=ov.querySelector('.mgarea'); let closed=false; mgBack(ov).then(()=>closed=true);
  const cols=shuffle(COLORS).slice(0,5), learned=[];
  const flowers=cols.map((c,i)=>{ const d=mgPut(area, px(SPRG.flower||colSpr(T_FLOWER,'fl','#cfcfcf'),160), 50+i*222, 30); return d; });
  await say('Paint the flowers. Listen to the color!');
  for(let i=0;i<5 && !closed;i++){
    const c=cols[i], f=flowers[i]; f.classList.add('mgpulse');
    const ch=shuffle([c,...shuffle(COLORS.filter(x=>x!==c)).slice(0,3)]);
    const pots=ch.map((pc,j)=>mgPut(area, px(colSpr(T_POT,'pot',COLOR_HEX[pc]),136), 190+j*210, 360));
    say(`Paint this flower ${c}.`);
    const got=await raceClose(ov, mgChoose(ch.map((pc,j)=>({el:pots[j], ok:pc===c, name:pc})), o=>`That's ${o.name}. Find ${c}.`));
    if(!got||closed) return 'closed';
    f.classList.remove('mgpulse'); f.firstChild.replaceWith(px(colSpr(T_FLOWER,'fl',COLOR_HEX[c]),160));
    const [x,y]=ctr(f); mgSpark(area,x,y,[COLOR_HEX[c],'#fff']); f.animate([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:400});
    pots.forEach(p=>p.remove()); learned.push(c);
    await say(`${cap(c)}! Pretty!`);
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; await learnWords(learned); return 'done';
}
/* --- B. 找蝴蝶 --- */
async function mgBfly(){
  const ov=mgOpen('Butterfly Meadow'), area=ov.querySelector('.mgarea'); let closed=false; mgBack(ov).then(()=>closed=true);
  const targets=shuffle(['pink','orange','purple',pick(['red','blue','green','yellow'])]), learned=[];
  await say('Find the butterfly I say!');
  const spots=[[60,40],[330,20],[620,50],[890,30],[180,300],[480,280],[790,300]];
  for(let r=0;r<4 && !closed;r++){
    const c=targets[r], cs=shuffle([c,...shuffle(COLORS.filter(x=>x!==c)).slice(0,4)]), sp=shuffle(spots);
    const bs=cs.map((bc,i)=>{ const d=mgPut(area, px(colSpr(T_BFLY,'bf',COLOR_HEX[bc]),150), sp[i][0], sp[i][1]); d.className='mgfloat'; d.style.animationDelay=(-Math.random()*3)+'s'; return d; });
    say(`Find the ${c} butterfly.`);
    const got=await raceClose(ov, mgChoose(cs.map((bc,i)=>({el:bs[i], ok:bc===c, name:bc})), o=>`That one is ${o.name}.`));
    if(!got||closed) return 'closed';
    const [x,y]=ctr(got.el); mgSpark(area,x,y,[COLOR_HEX[c],'#fff']); learned.push(c);
    got.el.style.animation='none'; got.el.animate([{transform:'translateY(0)'},{transform:'translateY(-500px)'}],{duration:800,fill:'forwards'});
    await say(`You found the ${c} butterfly!`); bs.forEach(b=>b.remove());
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; await learnWords(learned); return 'done';
}
/* --- C. 形狀石門（拖曳） --- */
async function mgShape(){
  const ov=mgOpen('The Shape Door'), area=ov.querySelector('.mgarea'); let closed=false; mgBack(ov).then(()=>closed=true);
  area.style.background='#8b8a9a';
  const door=document.createElement('div'); door.style.cssText='position:absolute;left:84px;top:24px;width:1000px;height:230px;background:#6a6880;border:6px solid #1d1b22;box-shadow:inset 0 0 0 6px #4a4760';
  area.appendChild(door);
  const holeOrder=shuffle(SHAPES), holes=holeOrder.map((s,i)=>{ const h=mgPut(area, px(shapeSpr(s,'#000',true),144), 116+i*192, 66); h.dataset.shape=s; return h; });
  const pc=shuffle(COLORS).slice(0,5);
  const pieces=shuffle(SHAPES).map((s,i)=>{ const p=mgPut(area, px(shapeSpr(s,COLOR_HEX[pc[i]]),128), 124+i*192, 380, 'touch-action:none;cursor:grab;z-index:2'); p.dataset.shape=s; p.dataset.hx=124+i*192; p.dataset.hy=380; return p; });
  await say('Put each shape in the hole that matches!');
  let left=5, target=null, demo=true;
  const prompt=()=>{ pieces.forEach(p=>p.classList.remove('mgpulse')); target=pieces.find(p=>!p.dataset.done); if(!target) return;
    target.classList.add('mgpulse'); const s=target.dataset.shape; say(`Put the ${s} in the ${s} hole.`);
    if(demo){ demo=false; const h=holes.find(h=>h.dataset.shape===s); const [x1,y1]=ctr(target),[x2,y2]=ctr(h);
      const hand=document.createElement('div'); hand.textContent='👆'; hand.style.cssText=`position:absolute;left:${x1-20}px;top:${y1}px;font-size:70px;z-index:5;pointer-events:none`; area.appendChild(hand);
      hand.animate([{transform:'translate(0,0)',opacity:0},{transform:'translate(0,0)',opacity:1,offset:.15},{transform:`translate(${x2-x1}px,${y2-y1}px)`,opacity:1,offset:.75},{transform:`translate(${x2-x1}px,${y2-y1}px)`,opacity:0}],{duration:1800,iterations:2}).onfinish=()=>hand.remove(); } };
  const ok = await new Promise(resolve=>{
    ov.closeP.then(()=>resolve(false));
    pieces.forEach(p=>{
      let sx=0, sy=0, ox=0, oy=0, moved=false, drag=false;
      p.addEventListener('pointerdown', e=>{ if(p.dataset.done) return; e.preventDefault(); drag=true; moved=false; try{p.setPointerCapture(e.pointerId);}catch(_){}
        sx=e.clientX; sy=e.clientY; ox=p.offsetLeft; oy=p.offsetTop; p.style.zIndex=4; p.style.transform='scale(1.12)'; SFX.tap(); });
      p.addEventListener('pointermove', e=>{ if(!drag) return; const dx=(e.clientX-sx)/SCALE, dy=(e.clientY-sy)/SCALE; if(Math.abs(dx)+Math.abs(dy)>12) moved=true;
        p.style.left=(ox+dx)+'px'; p.style.top=(oy+dy)+'px'; });
      const end=()=>{ if(!drag) return; drag=false; p.style.transform=''; p.style.zIndex=2; const s=p.dataset.shape;
        const home=()=>{ p.style.left=p.dataset.hx+'px'; p.style.top=p.dataset.hy+'px'; };
        if(!moved){ home(); say(`This is ${art(s)} ${s}.`,{noRepeat:true}); return; }
        const [cx,cy]=ctr(p), hit=holes.find(h=>{ const [hx,hy]=ctr(h); return Math.hypot(hx-cx,hy-cy)<90; });
        if(hit && hit.dataset.shape===s){ p.dataset.done=1; p.classList.remove('mgpulse'); p.style.cursor='default';
          p.style.left=(hit.offsetLeft+8)+'px'; p.style.top=(hit.offsetTop+8)+'px'; SFX.ok(); mgSpark(area,...ctr(hit),['#ffd23a','#fff']); left--;
          say(`${cap(art(s))} ${s}! It fits!`).then(()=>{ if(left===0) resolve(true); else prompt(); });
        } else { home(); SFX.bad(); mgShake(p); say(hit?`That's the ${hit.dataset.shape} hole.`:`Put the ${s} in the ${s} hole.`,{noRepeat:true}); }
      };
      p.addEventListener('pointerup', end); p.addEventListener('pointercancel', end);
    });
    prompt();
  });
  if(!ok || closed) return 'closed';
  SFX.door(); door.animate([{transform:'translateY(0)'},{transform:'translateY(-300px)'}],{duration:900,fill:'forwards'});
  holes.concat(pieces).forEach(el=>el.animate([{transform:'translateY(0)'},{transform:'translateY(-300px)'}],{duration:900,fill:'forwards'}));
  await say('The door is open!'); await wait(400);
  ov.remove(); busy=false; await learnWords(SHAPE_WORDS); return 'done';
}
/* --- D. 小豬的商店：顏色＋形狀 --- */
async function mgBasket(){
  const ov=mgOpen("Pig's Shop"), area=ov.querySelector('.mgarea'); let closed=false; mgBack(ov).then(()=>closed=true);
  area.style.background='#c99a62';
  const basket=mgPut(area, px(buildSprite(["................","....kkkkkkkk....","...k........k...","..k..........k..","kkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBk",
    "kBbBBbBBbBBbBBBk","kBBBBBBBBBBBBBBk",".kBbBBbBBbBBbBk.",".kBBBBBBBBBBBBk.","..kBBBBBBBBBBk..","..kkkkkkkkkkkk.."]),170), 500, 400);
  const learned=[], used=new Set();
  await say('Help me pack the presents. Pick the one I say!');
  for(let r=0;r<4 && !closed;r++){
    let c,s; do{ c=r<3?['pink','orange','purple'][r]:pick(COLORS); s=pick(SHAPES); }while(used.has(c+s)); used.add(c+s);
    const c2=pick(COLORS.filter(x=>x!==c)), s2=pick(SHAPES.filter(x=>x!==s));
    let opts=[[c,s],[c,s2],[c2,s]], ex; do{ ex=[pick(COLORS),pick(SHAPES)]; }while(opts.some(o=>o[0]===ex[0]&&o[1]===ex[1])); opts=shuffle([...opts,ex]);
    const cards=opts.map((o,i)=>{ const d=mgPut(area, px(shapeSpr(o[1],COLOR_HEX[o[0]]),140), 110+i*250, 90, 'background:#fffdf5;border:6px solid #1d1b22;border-radius:10px;padding:20px'); return d; });
    say(`Which one is the ${c} ${s}?`);
    const got=await raceClose(ov, mgChoose(opts.map((o,i)=>({el:cards[i], ok:o[0]===c&&o[1]===s, name:o})), o=>`That's ${art(o.name[0])} ${o.name[0]} ${o.name[1]}.`));
    if(!got||closed) return 'closed';
    const [gx,gy]=ctr(got.el),[bx,by]=ctr(basket);
    got.el.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${bx-gx}px,${by-gy-20}px) scale(.3)`}],{duration:700,easing:'ease-in',fill:'forwards'});
    await wait(700); SFX.ok(); learned.push(c); if(SHAPE_WORDS.includes(s)) learned.push(s);
    await say(`Yes! The ${c} ${s}!`); cards.forEach(cd=>cd.remove());
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; await learnWords([...new Set(learned)]); return 'done';
}
const MINIGAMES = { paint:mgPaint, bfly:mgBfly, shape:mgShape, basket:mgBasket };

/* --- 標題的小遊戲選單 --- */
function showMiniMenu(){
  SFX.tap(); const ov=document.createElement('div'); ov.className='overlay'; ov.style.zIndex=85;
  const items=[['paint',"Bunny's Garden",()=>px(colSpr(T_FLOWER,'fl',COLOR_HEX.pink),90)],['bfly','Butterfly Meadow',()=>px(colSpr(T_BFLY,'bf',COLOR_HEX.purple),90)],
    ['shape','The Shape Door',()=>px(shapeSpr('heart',COLOR_HEX.red),90)],['basket',"Pig's Shop",()=>px(SPR.pig,90)]];
  ov.innerHTML=`<div class="dark" style="padding:26px 40px;position:relative"><div class="close" style="background:#fffdf5">✕</div>
    <div style="font-size:46px;font-weight:900;color:#ffd23a;text-align:center;margin-bottom:18px">MINI GAMES</div><div class="mm" style="display:grid;grid-template-columns:1fr 1fr;gap:20px"></div></div>`;
  const mm=ov.querySelector('.mm');
  items.forEach(([k,name,icon])=>{ const b=document.createElement('button'); b.className='btn'; b.style.cssText='display:flex;align-items:center;gap:16px;min-width:440px;font-size:32px;text-align:left';
    b.appendChild(icon()); b.append(name); b.onclick=async()=>{ SFX.tap(); ov.remove(); $('title').style.display='none'; await MINIGAMES[k](); showTitle(); }; mm.appendChild(b); });
  ov.querySelector('.close').onclick=()=>{ SFX.tap(); ov.remove(); };
  stage.appendChild(ov); say('Mini games!',{noRepeat:true});
}
