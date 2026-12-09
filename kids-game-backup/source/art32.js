/* =====================================================================
   32×32 原生像素美術：用簡單圖形畫 → 自動描邊 → 自動上亮下暗
   ===================================================================== */
const INKC='#2a1d14';
function tintHex(hex,f){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=(n>>8)&255,b=n&255;
  if(f>0){ r+=(255-r)*f; g+=(255-g)*f; b+=(255-b)*f; } else { r*=1+f; g*=1+f; b*=1+f; }
  return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join(''); }
function grayHex(hex){ if(hex===INKC) return hex; const n=parseInt(hex.slice(1),16), l=Math.round(((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)*.5+95);
  return '#'+[l,l,l].map(v=>v.toString(16).padStart(2,'0')).join(''); }
function art(N, fn, opt={}){
  const G=new Array(N*N).fill(null), K=INKC;
  const g={ N, K,
    px(x,y,c){ x=Math.floor(x); y=Math.floor(y); if(x>=0&&y>=0&&x<N&&y<N) G[y*N+x]=c; },
    rect(x,y,w,h,c){ for(let j=0;j<h;j++) for(let i=0;i<w;i++) g.px(x+i,y+j,c); },
    oval(cx,cy,rx,ry,c){ for(let y=Math.floor(cy-ry);y<=cy+ry;y++) for(let x=Math.floor(cx-rx);x<=cx+rx;x++){ const a=(x+.5-cx)/rx, b=(y+.5-cy)/ry; if(a*a+b*b<=1) g.px(x,y,c); } },
    disc(cx,cy,r,c){ g.oval(cx,cy,r,r,c); },
    poly(P,c){ const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]);
      for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++) for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++){
        let ins=false; const u=x+.5, v=y+.5; for(let i=0,j=P.length-1;i<P.length;j=i++){ const [xi,yi]=P[i],[xj,yj]=P[j]; if(((yi>v)!==(yj>v))&&(u<(xj-xi)*(v-yi)/(yj-yi)+xi)) ins=!ins; }
        if(ins) g.px(x,y,c); } },
    line(x0,y0,x1,y1,c,w=1){ const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2)); for(let i=0;i<=n;i++){ const x=x0+(x1-x0)*i/n, y=y0+(y1-y0)*i/n; w>1?g.disc(x,y,w/2,c):g.px(x,y,c); } },
    get(x,y){ return (x>=0&&y>=0&&x<N&&y<N)?G[y*N+x]:null; }
  };
  fn(g);
  // 描邊
  const O=G.slice();
  if(opt.outline!==false) for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(!G[y*N+x]){
    const nb=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{ const c=g.get(x+a,y+b); return c && c!=='#00000000'; });
    if(nb) O[y*N+x]='O'; }
  // 上亮下暗
  const at=(x,y)=>(x>=0&&y>=0&&x<N&&y<N)?O[y*N+x]:null, edge=c=>!c||c==='O';
  const make=(gray)=>{ const c=document.createElement('canvas'); c.width=c.height=N; const x=c.getContext('2d');
    for(let j=0;j<N;j++) for(let i=0;i<N;i++){ let col=O[j*N+i]; if(!col||col==='#00000000') continue; if(col==='O') col=K;
      if(gray) col=grayHex(col);
      if(col!==K && opt.shade!==false){
        if(edge(at(i,j-1))) col=tintHex(col,.34); else if(edge(at(i,j-2))) col=tintHex(col,.14);
        else if(edge(at(i,j+1))) col=tintHex(col,-.24); else if(edge(at(i,j+2))) col=tintHex(col,-.1);
        else if(edge(at(i-1,j))) col=tintHex(col,.1); else if(edge(at(i+1,j))) col=tintHex(col,-.12);
      }
      x.fillStyle=col; x.fillRect(i,j,1,1); }
    return c; };
  const c=make(false); c.gray=()=>c._g||(c._g=make(true)); return c;
}
/* ---------- 角色與物品 ---------- */
const ART = {};
const eyes=(g,x1,x2,y,r=2)=>{ [x1,x2].forEach(x=>{ g.disc(x,y,r,g.K); g.px(x-1,y-1,'#ffffff'); }); };
ART.bear = () => art(48, g=>{       // 若涵的黑熊：黑身體、白臉、胸前白色 V、一隻手舉起來
  const B='#34343e', W='#fbf8f2';
  g.disc(12,9,6,B); g.disc(36,9,6,B); g.disc(12,9,3,'#8a8a96'); g.disc(36,9,3,'#8a8a96');
  g.line(9,27,4,16,B,8); g.disc(4,15,4.5,B);                 // 舉起的左手
  g.line(39,28,45,31,B,8); g.disc(45,31,4.5,B);              // 伸出的右手
  g.oval(24,36,14,10,B); g.rect(13,40,8,7,B); g.rect(27,40,8,7,B);
  g.oval(24,18,16,14,B);
  g.oval(24,23,9,8,W);                                       // 白色的臉
  g.disc(16,15,4.5,W); g.disc(32,15,4.5,W); g.disc(16,15,2.6,g.K); g.disc(32,15,2.6,g.K); g.px(15,14,'#fff'); g.px(31,14,'#fff');
  g.poly([[21,19],[27,19],[24,23]],g.K);                      // 三角鼻子
  g.line(20,26,22,28,g.K); g.line(22,28,26,28,g.K); g.line(26,28,28,26,g.K);   // 微笑
  g.oval(14.5,25,2.2,1.4,'#f4a6a6'); g.oval(33.5,25,2.2,1.4,'#f4a6a6');
  g.line(18,33,24,40,W,2.4); g.line(30,33,24,40,W,2.4);     // 胸前 V
});
ART.owl = () => art(32, g=>{ const b='#9a6332', B='#e3bc84';
  g.poly([[7,6],[11,10],[6,12]],b); g.poly([[25,6],[21,10],[26,12]],b);
  g.oval(16,18,10,12,b); g.oval(16,21,6.5,8,B);
  for(let y=17;y<28;y+=3) for(let x=12;x<21;x+=4) g.line(x+(y%2),y,x+2+(y%2),y+1,'#c9965a');
  g.disc(11.5,12,4.5,'#fff'); g.disc(20.5,12,4.5,'#fff'); g.disc(12,12.5,2.2,g.K); g.disc(20,12.5,2.2,g.K); g.px(11,11,'#fff'); g.px(19,11,'#fff');
  g.poly([[14.5,15],[17.5,15],[16,18.5]],'#ffb000');
  g.oval(6.5,20,2.5,6,'#7d4e26'); g.oval(25.5,20,2.5,6,'#7d4e26');
  g.rect(11,29,3,2,'#ffb000'); g.rect(18,29,3,2,'#ffb000');
});
ART.cat = () => art(32, g=>{ const o='#ff9a3c', l='#fff1d8';
  g.line(24,24,29,15,o,3); g.disc(29,14,2,o);
  g.oval(15,23,8,7,o); g.oval(15,25,4.5,5,l);
  g.poly([[6,10],[8,2],[12,7]],o); g.poly([[24,10],[22,2],[18,7]],o); g.poly([[8,8],[8.5,4],[11,7]],'#ffb6b6'); g.poly([[22,8],[21.5,4],[19,7]],'#ffb6b6');
  g.oval(15,12,10,8,o);
  g.line(9,7,10,9,'#e07a1c'); g.line(15,5,15,8,'#e07a1c'); g.line(21,7,20,9,'#e07a1c');
  g.oval(15,15,4,2.8,l); eyes(g,11,19,12); g.px(15,13,'#ff7aa0'); g.px(14,13,'#ff7aa0'); g.line(13,15,15,16,g.K); g.line(15,16,17,15,g.K);
  g.rect(10,28,4,3,o); g.rect(17,28,4,3,o);
});
ART.dog = () => art(32, g=>{ const b='#b77a43', l='#f6dfbd', d='#6e4422';
  g.line(24,22,29,17,b,3);
  g.oval(16,23,8,7,b); g.oval(16,25,4.5,5,l);
  g.oval(16,12,9,8,b); g.oval(6.5,13,3,6,d); g.oval(25.5,13,3,6,d);
  g.oval(16,16,5,3.5,l); eyes(g,12,20,11); g.oval(16,14,1.8,1.3,g.K); g.line(16,15,16,17,g.K); g.line(14,17,16,18,g.K); g.line(16,18,18,17,g.K);
  g.rect(15,18,3,3,'#ff7aa0');
  g.rect(10,28,4,3,b); g.rect(18,28,4,3,b);
});
ART.hat = () => art(32, g=>{ const y='#f7c948';
  g.oval(16,21,14,5,y); g.oval(16,14,8,8,y); g.rect(8,14,16,6,y); g.rect(8,16,16,3,'#e8463c'); g.line(9,22,23,22,'#d9a92a');
  g.disc(22,15,2,'#ff6fb0'); g.px(22,15,'#ffd23a');
}, {});
ART.cup = () => art(32, g=>{ const u='#4aa8ff';
  g.oval(16,25,12,3,'#e6e6ee'); g.rect(7,8,16,16,u); g.oval(15,24,8,3,u); g.oval(15,8,8,2.5,'#2a6fc9'); g.oval(15,8,6.5,1.6,'#7a4a24');
  g.rect(23,11,5,9,u); g.rect(24,13,2,5,null);
  g.disc(13,16,3,'#ffffff'); g.disc(17,15,2,'#ffffff');
  g.line(12,4,13,1,'#ffffff'); g.line(17,4,18,1,'#ffffff');
});
ART.frog = () => art(32, g=>{ const G='#4cc35a', L='#b8f0a0';
  g.oval(6,26,5,3,G); g.oval(26,26,5,3,G);
  g.oval(16,20,12,9,G); g.oval(16,23,7,5,L);
  g.disc(9,10,5,G); g.disc(23,10,5,G); g.disc(9,10,3.2,'#fff'); g.disc(23,10,3.2,'#fff'); g.disc(9.5,10.5,1.8,g.K); g.disc(22.5,10.5,1.8,g.K);
  g.line(10,18,16,20,g.K); g.line(16,20,22,18,g.K);
  g.oval(8,18,2,1.2,'#ff9aa8'); g.oval(24,18,2,1.2,'#ff9aa8');
});
ART.fish = () => art(32, g=>{ const u='#4aa8ff';
  g.poly([[4,8],[11,16],[4,24]],'#2f86e0'); g.oval(18,16,11,8,u);
  g.poly([[15,8],[21,3],[22,9]],'#2f86e0'); g.oval(18,20,7,3,'#bfe4ff');
  g.line(13,10,13,22,'#2f86e0'); g.line(15,9,15,23,'#2f86e0');
  g.disc(23,14,2.6,'#fff'); g.disc(23.5,14,1.5,g.K); g.line(27,18,29,17,g.K);
});
ART.duck = () => art(32, g=>{ const y='#ffd23a';
  g.oval(15,22,11,7,y); g.poly([[4,18],[1,14],[6,16]],y);
  g.disc(18,11,7,y); g.poly([[24,11],[30,12],[24,14]],'#ff9324'); g.line(24,12,29,12,'#e0700f');
  g.disc(20,9,1.8,g.K); g.px(19,8,'#fff'); g.oval(13,22,5,3,'#ffe98a'); g.line(9,21,16,23,'#e6b800');
  g.rect(11,29,4,2,'#ff9324'); g.rect(18,29,4,2,'#ff9324');
});
ART.bird = () => art(32, g=>{ const r='#e8463c';
  g.poly([[3,20],[8,15],[9,23]],'#b8302a'); g.oval(15,19,9,7,r); g.disc(20,11,6,r);
  g.oval(15,22,5,4,'#ffd9c9'); g.oval(12,17,5,3,'#b8302a');
  g.poly([[25,10],[30,12],[25,13]],'#ffb000'); g.disc(21,9,1.6,g.K); g.px(20,8,'#fff');
  g.poly([[18,5],[20,2],[21,6]],r); g.line(13,27,12,30,'#ffb000'); g.line(17,27,18,30,'#ffb000');
});
ART.star = () => art(32, g=>{ const P=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?6.5:14.5; P.push([16+Math.cos(a)*r,17+Math.sin(a)*r]); }
  g.poly(P,'#ffd23a'); g.disc(12,16,1.4,g.K); g.disc(20,16,1.4,g.K); g.line(14,19,16,20,g.K); g.line(16,20,18,19,g.K); g.px(11,15,'#fff'); g.px(19,15,'#fff');
});
ART.moon = () => art(32, g=>{ g.disc(16,16,13,'#ffe066'); g.disc(22,12,11,null);
  g.disc(8,17,1.4,g.K); g.line(8,21,10,22,g.K); g.disc(11,9,1.5,'#f2c94c'); g.disc(9,24,1.2,'#f2c94c'); });
ART.apple = () => art(32, g=>{ const r='#e8463c';
  g.disc(11,18,9,r); g.disc(21,18,9,r); g.oval(16,25,8,4,r); g.line(16,10,17,4,'#7a4a24',2); g.oval(21,6,4,2,'#4cc35a');
  g.oval(9,15,2,3.5,'#ffb3a8'); g.px(9,12,'#fff'); g.px(9,13,'#fff');
});
ART.slime = () => art(32, g=>{ const G='#5ccf6a';
  g.oval(16,22,13,8,G); g.oval(16,14,8,9,G); g.disc(12,11,2.5,'#c4f5b0');
  g.disc(12,19,2.2,g.K); g.disc(20,19,2.2,g.K); g.px(11,18,'#fff'); g.px(19,18,'#fff'); g.line(14,24,18,24,g.K);
});
ART.crow = () => art(32, g=>{ const d='#3d3c52';
  g.poly([[4,22],[10,18],[9,27]],d); g.oval(16,20,10,8,d); g.disc(20,11,7,d);
  g.oval(14,20,6,4,'#5b4f8c'); g.line(10,19,17,22,'#7b6fb0');
  g.poly([[26,10],[31,12],[26,14]],'#ffb000'); g.disc(22,9,2.4,'#fff'); g.disc(22.5,9.5,1.3,g.K);
  g.poly([[18,4],[20,1],[22,5]],d); g.line(14,28,13,31,'#ffb000'); g.line(18,28,19,31,'#ffb000');
});
ART.bunny = () => art(32, g=>{ const w='#ffffff', p='#ffb6c8';
  g.oval(11,7,3,7,w); g.oval(21,7,3,7,w); g.oval(11,7,1.4,5,p); g.oval(21,7,1.4,5,p);
  g.oval(16,24,8,6,w); g.disc(16,16,8,w); eyes(g,12,20,15); g.oval(16,18,1.5,1,'#ff7aa0'); g.line(14,19,16,20,g.K); g.line(16,20,18,19,g.K);
  g.oval(10.5,19,1.8,1.1,p); g.oval(21.5,19,1.8,1.1,p); g.rect(11,29,4,2,w); g.rect(17,29,4,2,w);
});
ART.pig = () => art(32, g=>{ const n='#ffa3c1';
  g.poly([[7,8],[9,2],[13,7]],n); g.poly([[25,8],[23,2],[19,7]],n);
  g.oval(16,22,10,8,n); g.disc(16,13,9,n); g.oval(16,16,4.5,3,'#ff7fa6'); g.disc(14.5,16,.9,g.K); g.disc(17.5,16,.9,g.K);
  eyes(g,11.5,20.5,11,1.8); g.rect(10,29,4,2,n); g.rect(18,29,4,2,n); g.oval(16,25,6,3,'#ffc4d6');
});
ART.sdoor = () => art(32, g=>{ g.rect(2,2,28,29,'#9d99c6'); g.rect(4,4,24,25,'#7a76a3');
  g.disc(10,10,3.5,'#ffd23a'); g.poly([[22,6],[26,14],[18,14]],'#4cc35a'); g.rect(7,18,7,7,'#4aa8ff');
  g.disc(20,19,2.2,'#ff6fb0'); g.disc(24,19,2.2,'#ff6fb0'); g.poly([[18,20],[26,20],[22,25]],'#ff6fb0'); }, {});
// 有顏色參數的物件
const ARTC = {
  flower:(c)=>art(32,g=>{ g.line(16,18,16,31,'#3f9b3a',2); g.oval(11,25,4,2,'#5ccf6a'); g.oval(21,27,4,2,'#5ccf6a');
    for(let i=0;i<6;i++){ const a=i*Math.PI/3; g.disc(16+Math.cos(a)*7,12+Math.sin(a)*7,4.6,c); }
    g.disc(16,12,4.2,c==='#ffd23a'?'#ff9324':'#ffd23a'); g.px(15,11,'#fff'); }),
  pot:(c)=>art(32,g=>{ g.rect(5,6,22,4,'#d8d8e2'); g.poly([[6,10],[26,10],[24,28],[8,28]],'#ffffff'); g.poly([[7,11],[25,11],[24,19],[8,19]],c);
    g.disc(10,20,2,c); g.disc(18,21,1.6,c); g.oval(16,7,10,2,c); g.line(24,1,19,8,'#a46a3a',2); g.disc(9,14,1.2,'#ffffff'); }),
  bfly:(c)=>art(32,g=>{ const d=tintHex(c,-.25); g.oval(9,11,8,7,c); g.oval(23,11,8,7,c); g.oval(10,22,6,5,d); g.oval(22,22,6,5,d);
    g.disc(8,10,2.4,'#ffffff'); g.disc(24,10,2.4,'#ffffff'); g.oval(16,16,2,10,g.K); g.line(15,6,11,1,g.K); g.line(17,6,21,1,g.K); })
};

ARTC.shape=(shape,c,hole)=>art(32,g=>{ const col=hole?'#4a3220':c;
  if(shape==='circle') g.disc(16,16,13,col);
  if(shape==='square') g.rect(4,4,24,24,col);
  if(shape==='triangle') g.poly([[16,2.5],[30,28],[2,28]],col);
  if(shape==='heart'){ g.disc(10,11,7.5,col); g.disc(22,11,7.5,col); g.poly([[3,13],[29,13],[16,29]],col); }
  if(shape==='star'){ const P=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?6.5:14.5; P.push([16+Math.cos(a)*r,17+Math.sin(a)*r]); } g.poly(P,col); }
  if(!hole){ const hl=tintHex(c,.55); if(shape==='circle') g.disc(11,10,2.5,hl); else if(shape==='square') g.rect(7,7,4,3,hl); else if(shape==='heart') g.disc(9,9,2,hl); else if(shape==='triangle') g.rect(14,10,2,4,hl); }
}, hole?{shade:false}:{});
