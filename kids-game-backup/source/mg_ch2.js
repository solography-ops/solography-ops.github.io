/* --- E. 點心鋪加法（Baker Bunny） --- */
async function mgBakery(){
  const ov=mgOpen('Bakery Counter','wood'), area=ov.querySelector('.mgarea'); let closed=false; ov.closeP.then(()=>closed=true);
  const learned=[];
  await say('Count the treats and add them up!');
  for(let r=0;r<4 && !closed;r++){
    const a=1+rnd(4), b=1+rnd(4), sum=a+b, item=pick(['cake','apple','cup']);
    const plural=n=>n===1?item:item+'s';
    const plate=(n,x)=>{ const d=document.createElement('div'); d.style.cssText=`position:absolute;left:${x}px;top:40px;width:330px;height:250px;background:#fff8e6;border:6px solid #3b2a1a;border-radius:24px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:6px;padding:10px`;
      for(let i=0;i<n;i++) d.appendChild(px(SPR[item],96)); area.appendChild(d); return d; };
    const L=plate(a,40), R=plate(b,560);
    const plus=document.createElement('div'); plus.textContent='+'; plus.style.cssText='position:absolute;left:400px;top:100px;width:150px;text-align:center;font-size:130px;font-weight:900;color:#fff;text-shadow:5px 5px 0 #3b2a1a';
    const eq=document.createElement('div'); eq.textContent='= ?'; eq.style.cssText='position:absolute;left:910px;top:110px;font-size:100px;font-weight:900;color:#fff;text-shadow:5px 5px 0 #3b2a1a';
    area.append(plus,eq);
    const opts=shuffle([sum, ...shuffle([sum-2,sum-1,sum+1,sum+2].filter(n=>n>=1&&n<=9)).slice(0,2)]);
    const tiles=opts.map((n,i)=>{ const t=document.createElement('div'); t.className='tile'; t.style.cssText+=`;position:absolute;left:${300+i*200}px;top:370px;width:150px;height:150px;flex-direction:column;font-size:96px;line-height:.9`;
      t.innerHTML=`${n}<span style="font-size:24px">${NUM_WORDS[n-1]}</span>`; area.appendChild(t); return t; });
    say(`${cap(NUM_WORDS[a-1])} ${plural(a)} and ${NUM_WORDS[b-1]} more. How many ${item}s?`);
    const got=await raceClose(ov, mgChoose(opts.map((n,i)=>({el:tiles[i], ok:n===sum, name:n})), o=>`That's ${NUM_WORDS[o.name-1]}. Count again!`));
    if(!got||closed) return 'closed';
    const all=[...L.children,...R.children];
    for(let i=0;i<all.length;i++){ all[i].animate([{transform:'translateY(0)'},{transform:'translateY(-20px)'},{transform:'translateY(0)'}],{duration:300}); SFX.tap(); await wait(FAST?5:260); }
    eq.textContent='= '+sum; learned.push(NUM_WORDS[sum-1]);
    await say(`${cap(NUM_WORDS[a-1])} plus ${NUM_WORDS[b-1]} is ${NUM_WORDS[sum-1]}!`);
    [L,R,plus,eq,...tiles].forEach(e=>e.remove());
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; await learnWords([...new Set(learned)]); return 'done';
}
/* --- F. 海灘比大小（Turtle） --- */
async function mgBigSmall(){
  const ov=mgOpen('Big and Small','sand'), area=ov.querySelector('.mgarea'); let closed=false; ov.closeP.then(()=>closed=true);
  const pool=shuffle([['big','crab'],['small','crab'],['big','fish'],['small','boat'],['tall','palm'],['short','palm'],['big','boat'],['small','fish']]).slice(0,5);
  if(!pool.some(p=>p[0]==='tall'||p[0]==='short')) pool[4]=pick([['tall','palm'],['short','palm']]);
  const learned=[];
  await say('Listen and tap the right one!');
  for(let r=0;r<pool.length && !closed;r++){
    const [adj,item]=pool[r], opp={big:'small',small:'big',tall:'short',short:'tall'}[adj];
    const mk=(kind)=>{ const c=px(SPR[item],10); const s={big:[260,260],small:[110,110],tall:[150,420],short:[260,150]}[kind];
      c.style.width=s[0]+'px'; c.style.height=s[1]+'px'; return c; };
    const order=shuffle([adj,opp]);
    const els=order.map((k,i)=>{ const c=mk(k), h=parseInt(c.style.height), w=parseInt(c.style.width);
      return mgPut(area, c, (i?820:330)-w/2, 520-h); });
    say(`Tap the ${adj} ${item==='palm'?'tree':item}!`);
    const name=item==='palm'?'tree':item;
    const got=await raceClose(ov, mgChoose(order.map((k,i)=>({el:els[i], ok:k===adj, name:k})), o=>`That ${name} is ${o.name}. Find the ${adj} one!`));
    if(!got||closed) return 'closed';
    const [x,y]=ctr(got.el); mgSpark(area,x,y,['#ffd23a','#fff','#7fc4ff']); learned.push(adj);
    await say(`Yes! That ${name} is ${adj}!`); els.forEach(e=>e.remove());
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; await learnWords([...new Set(learned)]); return 'done';
}
/* --- G. 海盜字母寶箱（Parrot）：拖到開頭字母一樣的寶箱 --- */
async function mgLetters(){
  const ov=mgOpen('Letter Chests','cave'), area=ov.querySelector('.mgarea'); let closed=false; ov.closeP.then(()=>closed=true);
  const words=Object.keys(ALL_SPR), known=words.filter(w=>S.words.includes(w)), base=known.length>=6?known:words;
  const rounds=shuffle(base).slice(0,5);
  await say('Listen to the word. Which chest has its first letter?');
  for(let r=0;r<rounds.length && !closed;r++){
    const w=rounds[r], L=w[0], other=pick(words.map(x=>x[0]).filter(c=>c!==L));
    const letters=shuffle([L,other]);
    const chests=letters.map((c,i)=>{ const d=document.createElement('div'); d.dataset.letter=c;
      d.style.cssText=`position:absolute;left:${i?740:150}px;top:290px;width:280px;height:260px;display:flex;flex-direction:column;align-items:center`;
      const lab=document.createElement('div'); lab.textContent=c.toUpperCase()+' '+c; lab.style.cssText='font-family:"Comic Sans MS","Chalkboard SE",sans-serif;font-size:72px;font-weight:700;color:#3b2a1a;background:#fff8e6;border:5px solid #3b2a1a;border-radius:16px;padding:0 22px;line-height:1.15';
      d.append(lab, px(SPR.chest,180)); area.appendChild(d); return d; });
    const item=mgPut(area, px(SPR[ALL_SPR[w]],150), 509, 40, 'touch-action:none;cursor:grab;z-index:3;background:#fff8e6;border:5px solid #3b2a1a;border-radius:20px;padding:6px');
    item.dataset.word=w; item.classList.add('mgpulse');
    say(`${cap(w)}! Which chest?`);
    const ok=await new Promise(resolve=>{
      ov.closeP.then(()=>resolve(false));
      let sx=0,sy=0,ox=0,oy=0,drag=false,moved=false,wrong=0;
      item.addEventListener('pointerdown',e=>{ e.preventDefault(); drag=true; moved=false; try{item.setPointerCapture(e.pointerId);}catch(_){}
        sx=e.clientX; sy=e.clientY; ox=item.offsetLeft; oy=item.offsetTop; item.classList.remove('mgpulse'); item.style.transform='scale(1.08)'; SFX.tap(); });
      item.addEventListener('pointermove',e=>{ if(!drag) return; const dx=(e.clientX-sx)/SCALE, dy=(e.clientY-sy)/SCALE; if(Math.abs(dx)+Math.abs(dy)>12) moved=true; item.style.left=(ox+dx)+'px'; item.style.top=(oy+dy)+'px'; });
      const end=()=>{ if(!drag) return; drag=false; item.style.transform='';
        const home=()=>{ item.style.left='509px'; item.style.top='40px'; };
        if(!moved){ home(); say(`${cap(w)}!`,{noRepeat:true}); return; }
        const [cx,cy]=ctr(item), hit=chests.find(c=>{ const [hx,hy]=ctr(c); return Math.abs(hx-cx)<170 && Math.abs(hy-cy)<180; });
        if(hit && hit.dataset.letter===L){ SFX.ok(); item.style.left=(hit.offsetLeft+65)+'px'; item.style.top=(hit.offsetTop+60)+'px'; mgSpark(area,...ctr(hit),['#ffd23a','#fff']);
          say(`${L.toUpperCase()} is for ${w}!`).then(()=>resolve(true)); }
        else { home(); SFX.bad(); mgShake(item); wrong++; say(hit?`${cap(w)} starts with ${L.toUpperCase()}. Try again!`:`${cap(w)}! Which chest?`,{noRepeat:true});
          if(wrong>=2) chests.find(c=>c.dataset.letter===L).classList.add('mghint'); }
      };
      item.addEventListener('pointerup',end); item.addEventListener('pointercancel',end);
    });
    if(!ok||closed) return 'closed';
    await wait(300); chests.forEach(c=>c.remove()); item.remove();
  }
  if(closed) return 'closed';
  ov.remove(); busy=false; return 'done';
}
