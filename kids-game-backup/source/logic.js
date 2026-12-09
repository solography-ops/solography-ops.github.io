/* ---------- 互動（各章共用） ---------- */
const scrWords = (id=S.screen) => OBJS[id].filter(o=>o.word && !o.showIf);
const wordsLeft = () => scrWords().filter(o=>!S.done[o.id]).length;
function wordsQuest(label, spr){ const ws=scrWords(), left=ws.filter(o=>!S.done[o.id]); if(!left.length) return null; return [spr||left[0].spr, `${label}: ${ws.length-left.length}/${ws.length}`]; }
function bossQuest(spr,label){ const o=OBJS[S.screen].find(o=>o.boss), b=o.boss; if(S.flags[b.flag]) return [spr,'You did it!'];
  const n=b.words.filter((_,i)=>S.done[b.key+'_'+i]).length; return [spr, `${label}: ${n}/${b.words.length}`]; }
function buildObjs(){
  return OBJS[S.screen].filter(o=>!o.showIf||S.flags[o.showIf]).map(o=>{ const c=Object.assign({},o);
    if(o.move && S.flags[o.move.flag]){ c.x=o.move.x; c.y=o.move.y; }
    if(((o.becomes&&!o.stay)||o.gateObj) && S.done[o.id]) c.gone=true; return c; });
}
async function interact(o){
  if(o.npc){ await talk(o.talk()); if(o.after) o.after(); updateHud(); return; }
  if(o.mini) return sideQuest(o);
  if(o.boss) return bossFight(o);
  if(o.word && !objDone(o)){
    const r = await puzzle(o.word, o.missing||1);
    if(r==='closed') return;
    S.done[o.id]=true; save(); burstAt(o.x, o.y);
    if(o.becomes) SFX.poof();
    if(o.thanks) await talk(o.thanks);
    if(o.becomes && !o.stay){ o.flyT=performance.now(); await wait(900); }
    if(o.clear) return chapterClear(o.clear);
    await checkAllWords(); updateHud();
  }
}
async function checkAllWords(){
  const a=SCREENS[S.screen].allWords; if(!a || S.flags[a.flag] || wordsLeft()) return;
  await talk(a.lines); S.flags[a.flag]=true; save(); if(a.door) SFX.door();
  objs=buildObjs(); buildTiles();
}
const SIDE = {
  paint:{ who:'bunny', first:['Hi Bear! The crow took the colors from my flowers, too.','Can you help me paint them?'], after:'Thank you! My garden is so colorful now!', again:'Do you want to paint my flowers again?' },
  basket:{ who:'pig', first:['Welcome to my shop! I am packing presents for the party.','Can you help me pick the right ones?'], after:'Thank you, Bear! You are a great helper!', again:'Do you want to help in my shop again?' },
  bfly:{ who:'butterfly', first:['Hello Bear! My friends are hiding in the meadow.','Can you find them?'], after:'You found all my friends! Thank you!', again:'Do you want to play hide and seek again?' },
  shape:{ who:'bear', first:['A big stone door! It has shape holes.'], after:'The door is open! The crow\'s tower is next.', again:'' },
  bakery:{ who:'chef', first:['Hi Bear! Help me count treats for my shop!','Add them up and tell me how many!'], after:'Thank you! You are great at adding!', again:'Do you want to count treats again?' },
  bigsmall:{ who:'turtle', first:['Hello, Bear. Look at these things on the beach!','Can you find big and small?'], after:'Wonderful! You have sharp eyes!', again:'Shall we play big and small again?' },
  letters:{ who:'parrot', first:['Squawk! Sort the treasure by the first letter!','Put each thing in the right chest!'], after:'Squawk! You know your letters!', again:'Squawk! Sort more treasure?' }
};
async function sideQuest(o){
  const q=SIDE[o.mini], first=!S.done[o.id];
  await talk(first ? q.first.map(t=>[q.who,t]) : [[q.who,q.again]]);
  const r=await MINIGAMES[o.mini]();
  if(r!=='done') return;
  if(first){ S.done[o.id]=true; save(); if(o.gateObj){ o.gone=true; burstAt(o.x,o.y,['#9a9aa8','#cfcde0','#fff']); } }
  await talk([[q.who,q.after]]); updateHud();
}
async function bossFight(o){
  const b=o.boss;
  if(S.flags[b.flag]) return talk(b.done);
  await talk(b.pre);
  for(let i=0;i<b.words.length;i++){
    if(S.done[b.key+'_'+i]) continue;
    const r = await puzzle(b.words[i], 2);
    if(r==='closed') return;
    S.done[b.key+'_'+i]=true; save(); o.hurtT=performance.now(); SFX.hit(); burstAt(o.x, o.y-1, b.colors);
    if(i<b.words.length-1) await talk([[b.who, b.taunts[i]]]);
  }
  S.flags[b.flag]=true; save(); updateHud();
  await talk(b.post);
  if(b.clear) return chapterClear(b.clear);
  objs=buildObjs(); SFX.door(); updateHud();
}
function chapterClear(n){
  busy=true; SFX.win(); S.pendingClear=n; S.flags['ch'+n+'clear']=true; save();
  const next=CHAPTERS[n+1];
  const ov=document.createElement('div'); ov.className='overlay'; ov.id='clearOv'; ov.innerHTML=`<div class="dark" style="padding:36px 60px;text-align:center">
    <div class="logo" style="font-size:72px">CHAPTER ${n}<br>CLEAR!</div>
    <div style="font-size:34px;margin:14px 0 24px">You learned <b style="color:#ffd23a">${S.words.length}</b> words!</div>
    <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap">${next?`<button class="btn green" id="cNext">Chapter ${n+1} ▶</button>`:''}<button class="btn blue" id="cBook">📖 Word Book</button><button class="btn" id="cTitle">Title</button></div>
    ${next?'':'<div style="font-size:24px;margin-top:20px;opacity:.8">Chapter '+(n+1)+' is coming soon...</div>'}</div>`;
  stage.appendChild(ov);
  say(`Chapter ${NUMW[n]} clear! You learned ${S.words.length} words!`);
  ov.querySelector('#cBook').onclick=()=>{ SFX.tap(); openBook(); };
  ov.querySelector('#cTitle').onclick=()=>{ SFX.tap(); ov.remove(); showTitle(); };
  if(next) ov.querySelector('#cNext').onclick=()=>{ SFX.tap(); ov.remove(); startChapter(n+1); };
}
async function startChapter(n){
  busy=true; const c=CHAPTERS[n]; delete S.pendingClear; S.chapter=n; S.screen=c.start.screen; S.x=c.start.x; S.y=c.start.y; save();
  const ov=document.createElement('div'); ov.className='overlay'; ov.style.background='#1d1b22';
  ov.innerHTML=`<div style="text-align:center"><div class="logo" style="font-size:56px">CHAPTER ${n}</div><div class="logo" style="font-size:80px;color:#fff">${c.title}</div></div>`;
  stage.appendChild(ov); SFX.word(); enterScreen();
  await say(`Chapter ${NUMW[n]}. ${c.title}.`); await wait(1200);
  await ov.animate([{opacity:1},{opacity:0}],{duration:FAST?10:500,fill:'forwards'}).finished; ov.remove(); busy=false;
  await enterLines(S.screen);
}
async function enterLines(id){ const scr=SCREENS[id]; if(scr.enter && !S.flags['seen_'+id]){ S.flags['seen_'+id]=true; save(); await talk(scr.enter); } updateHud(); }
