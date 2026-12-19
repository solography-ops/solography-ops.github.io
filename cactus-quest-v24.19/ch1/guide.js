/*! 仙人掌勇者 Cactus Quest ABC ｜ 遊戲設計與製作：仙人掌爸爸 ｜ 勇者原畫：仙人掌國王（7歲） ｜ © 2026 仙人掌爸爸（Cactus Dad） 版權所有 ｜ CC BY-NC-ND 4.0 */
const PG={page:0},PG_PAGES=[{icon:"📖",title:"寫給爸爸媽媽",html:()=>`
    <p>有一天，我的兒子畫了一個仙人掌國王，得意洋洋地講著仙人掌王國的故事。我想，如果能把這個圖案變成遊戲角色，他一定會很開心。</p>
    <p>我也發現，他平常聽英文故事、用英文描述東西都不錯，對閱讀英文繪本卻很沒耐心，主要是因為認識的單字還不夠多。我不想用逼的，於是做了這款遊戲，希望他在「想玩下去」的心情裡，主動認識更多英文單字。</p>
    <p class="pgnote">🎯 適合 <b>7–9 歲、有一點英文基礎</b> 的孩子，畫面和用詞都照這個年紀設計。</p>
    <div class="pgsignrow"><p class="pgsign">—— 仙人掌爸爸</p><canvas id="pgHero" width="64" height="64"></canvas></div>`},{icon:"🗡️",title:"遊戲怎麼教單字",html:()=>`
    <ul>
      <li><b>拼出單字就是攻擊：</b>母音 A E I O U 無限使用，子音要靠打怪、開寶箱收集，缺字母時可以用 ★萬用字母。孩子要自己從腦中想出能拼的字——這就是最有效的「主動回想」。</li>
      <li><b>越長的字越強：</b>5 個字母以上「會心一擊」×1.5，7 個以上「大絕招」×2.5，鼓勵挑戰長字。</li>
      <li><b>鼓勵用新字：</b>第一次用的字有「新字加成」；同一個字一天用太多次，怪物會「看穿」，孩子自然會換字。</li>
      <li><b>打中弱點：</b>每隻怪物都有弱點（例如某種詞性或字母），要動腦挑字。</li>
      <li><b>越後面越有挑戰：</b>第 3 關起怪物血量變多，要用長一點的字才打得快；第 5 關起會出現「💪 強化」怪物；第 7 關起有「🛡️ 護盾」怪物，只有符合規則的字（例如 S 開頭、形容詞）才打得破。打倒它們會多拿字母。</li>
      <li><b>調查和任務：</b>在地圖上調查東西、找寶物、照英文線索解謎，學到的字會收進物品圖鑑。</li>
    </ul>`},{icon:"🌱",title:"讓孩子自己學的工具",tab:"自己學的工具",html:()=>`
    <ul>
      <li>📖 <b>寶典（K）：</b>拼過的字都收在這裡，可以聽發音、看例句；一個字練到夠多次，就會標上「⭐ 記住了」。上方的 <b>🔍 搜尋</b>可以打 sh、ee 這種字母組合或中文，找出所有學過的字，遇到護盾怪時特別好用。</li>
      <li>🌟 <b>收集星：</b>每一區收集到 60%、80%、100% 的單字，各拿一顆星，寶典和傳送陣上都看得到。孩子達到魔王門檻後，常常急著去下一關；可以鼓勵他「先把這一區的星星集滿」，多收集的字在打怪和魔王考驗時都用得上。</li>
      <li>🕯️ <b>光之女神露米娜：</b>每一區的祭壇都能學那一區的新字。</li>
      <li>📅 <b>每日任務（Y）：</b>每天 3 個小目標，完成可以開寶箱，培養「每天玩一點」的習慣。</li>
      <li>👑 <b>魔王與過招：</b>要先學會足夠的本區單字（第 1 關 15 個，每關多 2 個），並完成主線任務，才能挑戰魔王。魔王會考英文題（也會複習前一區的字）；答錯時會顯示正確拼法，那一題最後會再考一次。打敗後變成朋友，可以找他「過招練習」，答錯不會受傷。</li>
      <li>🎓 <b>魔法師小考：</b>挑戰越多次，題目越難。</li>
      <li>🏛️ <b>神話之塔（破關後）：</b>60 層、7 個神話區，有閱讀、聽力、句子重組等進階題型，還有套裝和收藏卡。</li>
    </ul>`},{icon:"👨‍👩‍👧",title:"怎麼陪孩子玩",html:()=>`
    <ul>
      <li><b>每天 15–30 分鐘，天天玩一點</b>，比假日一次玩很久更有效。</li>
      <li><b>前幾次坐在旁邊，</b>請孩子把英文念出來。</li>
      <li><b>卡住時先別幫忙打字，</b>問他：「寶典裡有沒有可以用的字？」</li>
      <li><b>多稱讚努力，少糾正答案。</b>拼錯了，就說「差一點！再試一次」。</li>
      <li><b>讓孩子當小老師：</b>請他教你今天學到的字。</li>
    </ul>
    <p class="pgsmall">📚 為什麼是「每天一小段」？研究發現，同樣的單字分成幾次練習，比一次練完記得更牢（間隔效應，例如 Goossens 等人 2012 年針對小學三年級的研究）；語言學習 App Duolingo 也以「每天至少 15 分鐘」為目標。美國兒科醫學會（AAP）建議 6 歲以上的孩子使用螢幕要有固定的時間限制，不要取代睡眠和運動，並鼓勵家長陪著一起用。</p>`},{icon:"🔧",title:"給家長的小提醒",html:()=>`
    <ul>
      <li>💾 <b>存檔：</b>進度存在這台電腦的瀏覽器裡，清除瀏覽器資料會不見。打開遊戲中的「🎒 背包」，可以「下載存檔」或複製「🔑 存檔引繼碼」（一串文字）保存起來；換電腦時在開始畫面按「讀取存檔」就能接著玩。</li>
      <li>⌨️ <b>裝置：</b>建議用有鍵盤的電腦（打字拼字最順），平板也能玩。</li>
      <li>🔊 <b>聲音：</b>請開聲音，單字和句子都有發音。</li>
      <li>🔒 <b>安心：</b>不用註冊帳號、沒有廣告、沒有內購。</li>
    </ul>`},{icon:"📊",title:"孩子的學習紀錄",html:()=>pgRecord()}];function pgRecord(){let a=null;try{a=readSave()}catch{}if(!a)return'<p style="text-align:center;margin-top:60px;font-size:40px">🌱</p><p style="text-align:center">孩子玩過第一章以後，這裡會出現他的學習紀錄。</p><p class="pgsmall" style="text-align:center">（紀錄來自這台電腦上的第一章存檔）</p>';const e=[...new Set([...a.book||[],...a.free||[]])],t=Object.values(a.mastery||{}).filter(p=>p>=MASTER_AT).length,d=REGION_ORDER.filter(p=>a.bossDown&&a.bossDown[p]).length,g=Object.keys(a.seen||{}).length,l=a.tower&&a.tower.best||0,n=Object.keys(a.cards||{}).length,o=a.daily&&a.daily.days||0,i=(a.titles||[]).length,s=(a.book||[]).slice(-8).reverse().map(p=>`<span class="pgw">${p}<small>${(ALL_WORDS[p]||{}).zh||""}</small></span>`).join(""),r=(p,x,f,c="",b)=>`<div class="pgst"><div class="pgsi">${p}</div><div><div class="pgsv">${f}</div><div class="pgsl">${x}${c?`<br><small>${c}</small>`:""}</div>${b!=null?`<div class="pgbar"><b style="width:${Math.max(3,Math.min(100,b))}%"></b></div>`:""}</div></div>`;return`<div class="pggrid">
    ${r("📖","收集的單字",e.length+" 個",`⭐ 已經記住 ${t} 個`,e.length?t/e.length*100:null)}
    ${r("🔍","調查發現的字",g+" 個")}
    ${r("👑","打敗的魔王",d+" / 10",a.swordAwake?"🗡️ 仙人掌之劍已覺醒（破關）":"",d*10)}
    ${r("⭐","勇者等級","Lv "+(a.level||1),`🏅 稱號 ${i} 個`)}
    ${r("📅","每日任務",o?`累積 ${o} 天`:"還沒開始")}
    ${r("🏛️","神話之塔",l?`最高第 ${l} 層`:"破關後開放",`🃏 收藏卡 ${n} 張`,l?l/60*100:null)}
  </div>
  ${s?`<div class="pgsec">最近收進寶典的字</div><div class="pgws">${s}</div>`:""}
  <p class="pgsmall">💡 可以請孩子挑幾個字念給你聽、說說意思，或用這些字造一個句子。</p>`}const PGP=()=>PG.pages||PG_PAGES;function openParentGuide(a){PG.page=Math.max(0,Math.min(PGP().length-1,a??PG.page));const e=PGP()[PG.page],t=PGP().length,d=!!PG.pages,g=o=>o.split(/[：（]/)[0],l=PGP().map((o,i)=>`<button class="pgtab ${i===PG.page?"on":""}" data-pg="${i}"><span class="pgti">${o.icon}</span><span>${o.tab||g(o.title)}</span></button>`).join("");openModal("pguide",PG.title||"👨‍👩‍👧 給家長的導讀",`<style>
    /* 📖 家長導讀：皮革封面＋羊皮紙內頁的小冊子（12/10 美化） */
    #modal.pg{background:linear-gradient(160deg,#6b4423,#4a2c14 55%,#3a220f);border:3px solid #e8c878;box-shadow:0 0 0 3px #2a1608,inset 0 0 0 3px #8a5a2c,inset 0 0 40px rgba(0,0,0,.45),0 6px 0 3px rgba(0,0,0,.3);padding:10px 14px}
    #modal.pg2{background:linear-gradient(160deg,#1f5a6a,#14404f 55%,#0e2f3c);border-color:#bfe8e0;box-shadow:0 0 0 3px #08222c,inset 0 0 0 3px #2e7a86,inset 0 0 40px rgba(0,0,0,.45),0 6px 0 3px rgba(0,0,0,.3)}
    #modal.pg #mtitle{display:inline-block;margin:0 0 6px 8px;padding:2px 22px;font-size:16px;color:#3a220f;background:linear-gradient(#ffe7a0,#e8b64a);border:2px solid #fff3c8;box-shadow:0 0 0 2px #5a3412,0 3px 0 2px rgba(0,0,0,.3);border-radius:4px;clip-path:polygon(0 0,100% 0,calc(100% - 10px) 50%,100% 100%,0 100%,10px 50%);letter-spacing:1px}
    #modal.pg2 #mtitle{background:linear-gradient(#e6fbf6,#8fd6cc);color:#0e2f3c;box-shadow:0 0 0 2px #0e3a46,0 3px 0 2px rgba(0,0,0,.3)}
    #modal.pg{display:flex;flex-direction:column;overflow:hidden} #modal.pg #mbody{flex:1;min-height:0} #modal.pg #mclose{position:absolute;right:14px;top:10px;float:none} #modal.pg #mtitle{align-self:flex-start}
    .pgbook{display:grid;grid-template-columns:138px 1fr;height:100%} .pgpaper{min-height:0}
    .pgtabs{display:flex;flex-direction:column;gap:5px;padding-top:10px}
    .pgtab{display:flex;align-items:center;gap:6px;text-align:left;font:inherit;font-size:12.5px;white-space:nowrap;font-weight:bold;cursor:pointer;color:#f3e2c0;background:linear-gradient(90deg,#7a4a22,#5c3618);border:2px solid #a8763e;border-right:none;border-radius:8px 0 0 8px;padding:5px 7px;margin-right:-2px;transition:transform .15s,background .15s}
    .pgtab:hover{transform:translateX(-3px);background:linear-gradient(90deg,#8e5a2a,#6a401c)}
    .pgtab.on{color:#5a2e0c;background:#fbf2dc;border-color:#e8c878;transform:translateX(-6px);box-shadow:-3px 2px 0 rgba(0,0,0,.25);z-index:2;position:relative}
    .pgti{font-size:14px}
    #modal.pg2 .pgtab{color:#dff6f2;background:linear-gradient(90deg,#2a6f7c,#1c5562);border-color:#5fa8b2} #modal.pg2 .pgtab.on{color:#0f4a56;background:#f0f9f7;border-color:#bfe8e0}
    .pgpaper{position:relative;display:flex;flex-direction:column;color:#3a2a18;border-radius:4px 10px 10px 4px;padding:10px 16px 8px 22px;
      background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.55),transparent 60%),repeating-linear-gradient(0deg,rgba(150,110,50,.045) 0 1px,transparent 1px 4px),linear-gradient(90deg,#e9d6ae,#fbf2dc 4%,#f7ead0 96%,#e6d0a4);
      box-shadow:inset 0 0 0 2px #e8c878,inset 0 0 30px rgba(150,100,40,.25),4px 5px 0 rgba(0,0,0,.3)}
    #modal.pg2 .pgpaper{color:#173a42;background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.6),transparent 60%),repeating-linear-gradient(0deg,rgba(40,110,120,.05) 0 1px,transparent 1px 4px),linear-gradient(90deg,#cfe8e4,#f0f9f7 4%,#e8f5f2 96%,#c8e2dd);box-shadow:inset 0 0 0 2px #bfe8e0,inset 0 0 30px rgba(40,110,120,.22),4px 5px 0 rgba(0,0,0,.3)}
    .pgpaper:before{content:'';position:absolute;left:8px;top:14px;bottom:14px;width:2px;background:repeating-linear-gradient(#c99a5a 0 6px,transparent 6px 12px);opacity:.6}
    #modal.pg2 .pgpaper:before{background:repeating-linear-gradient(#6fb0b8 0 6px,transparent 6px 12px)}
    .pghd{display:flex;align-items:center;gap:10px;padding-bottom:6px;margin-bottom:6px;border-bottom:2px dashed rgba(140,90,30,.35)}
    #modal.pg2 .pghd{border-bottom-color:rgba(40,110,120,.35)}
    .pgmed{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:18px;background:radial-gradient(circle at 35% 30%,#fff6c8,#f0c24a 55%,#b9821c);border:3px solid #7a4a14;box-shadow:0 3px 0 rgba(0,0,0,.25)}
    #modal.pg2 .pgmed{background:radial-gradient(circle at 35% 30%,#ffffff,#9fe0d6 55%,#3a9aa6);border-color:#145a66}
    .pgh{flex:1;font-size:18px;font-weight:bold;color:#7a3410;letter-spacing:1px} #modal.pg2 .pgh{color:#0f5a66}
    .pgno{font-size:12px;color:#9a7444;font-weight:bold;white-space:nowrap} #modal.pg2 .pgno{color:#3f8a94}
    .pgbody{flex:1;overflow-y:auto;line-height:1.62;font-size:14px;padding-right:6px;animation:pgin .28s ease-out}
    #modal.pg2 .pgbody{font-size:13.5px;line-height:1.62}
    @keyframes pgin{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
    .pgbody::-webkit-scrollbar{width:8px} .pgbody::-webkit-scrollbar-thumb{background:#c9a26a;border-radius:4px}
    .pgbody p{margin:6px 0} .pgbody b{color:#6a2c08} #modal.pg2 .pgbody b{color:#0d4f5a} .pgbody i{color:#7a4a14}
    .pgbody ul{list-style:none;margin:4px 0;padding-left:4px} .pgbody li{position:relative;margin:6px 0;padding-left:22px}
    .pgbody li:before{content:'✦';position:absolute;left:2px;top:0;color:#c98a1a} #modal.pg2 .pgbody li:before{content:'◆';color:#2e9aa6;font-size:12px;top:3px}
    .pgnote{background:rgba(255,226,140,.45);border:2px solid rgba(201,138,26,.45);border-radius:10px;padding:7px 12px!important}
    #modal.pg2 .pgnote{background:rgba(160,225,215,.4);border-color:rgba(46,154,166,.45)}
    .pgsmall{font-size:12.5px;color:#6e5a40;line-height:1.6;margin-top:10px!important} #modal.pg2 .pgsmall{color:#3e6a70}
    .pgsignrow{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:10px}
    .pgsign{color:#7a4a14;font-weight:bold;font-size:16px;margin:0!important} #modal.pg2 .pgsign{color:#0f5a66}
    #pgHero{width:52px;height:52px;image-rendering:pixelated;background:radial-gradient(circle,#fff4d0,#f0d8a0 70%);border:2px solid #c99a5a;border-radius:50%}
    .pgnav{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:6px;padding-top:6px;border-top:2px dashed rgba(140,90,30,.3)}
    .pgprog{display:flex;gap:6px} .pgprog i{width:9px;height:9px;border-radius:50%;background:#d8c09a;border:1px solid #a8824e} .pgprog i.on{background:#c98a1a;border-color:#7a4a14;transform:scale(1.25)}
    #modal.pg2 .pgprog i{background:#bcdcd8;border-color:#6fa8ae} #modal.pg2 .pgprog i.on{background:#2e9aa6;border-color:#145a66}
    .pgbtn{font:inherit;font-weight:bold;font-size:13px;cursor:pointer;border-radius:8px;padding:4px 12px;color:#fff8e6;background:linear-gradient(#a8692a,#7a4514);border:2px solid #5a3008;box-shadow:0 3px 0 #3a1e04}
    .pgbtn:active{transform:translateY(2px);box-shadow:0 1px 0 #3a1e04} .pgbtn[disabled]{opacity:.35;cursor:default}
    .pgbtn.gold{color:#4a2a06;background:linear-gradient(#ffe68a,#e8a82a);border-color:#8a5a0c;box-shadow:0 3px 0 #6a4206}
    #modal.pg2 .pgbtn{background:linear-gradient(#3a8a96,#1f5f6c);border-color:#0e3a46;box-shadow:0 3px 0 #08262e} #modal.pg2 .pgbtn.gold{color:#0b3440;background:linear-gradient(#d8fff6,#7fd2c6);border-color:#1f6a76;box-shadow:0 3px 0 #14505a}
    .pggrid{display:grid;grid-template-columns:1fr 1fr;gap:6px 8px}
    .pgst{display:flex;gap:10px;align-items:center;background:rgba(255,250,235,.75);border:2px solid #e0c48e;border-left:6px solid #c98a1a;border-radius:10px;padding:3px 10px}
    #modal.pg2 .pgst{background:rgba(245,255,252,.75);border-color:#a8d8d2;border-left-color:#2e9aa6}
    .pgsi{font-size:20px} .pgst>div:last-child{flex:1;min-width:0}
    .pgsv{font-size:15px;font-weight:bold;color:#7a3410} #modal.pg2 .pgsv{color:#0f5a66}
    .pgsl{font-size:12.5px;color:#5a4428;line-height:1.3} .pgsl small{color:#8a7050} #modal.pg2 .pgsl{color:#2e5258} #modal.pg2 .pgsl small{color:#4f7a80}
    .pgbar{height:7px;border-radius:4px;background:#e6d3ae;margin-top:4px;overflow:hidden} .pgbar b{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#f0c24a,#d9781c)}
    #modal.pg2 .pgbar{background:#cfe6e2} #modal.pg2 .pgbar b{background:linear-gradient(90deg,#8fe0d0,#2e9aa6)}
    .pgsec{margin-top:12px;font-weight:bold;color:#7a3410} #modal.pg2 .pgsec{color:#0f5a66}
    .pgws{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}
    .pgw{background:#fffaf0;border:2px solid #e0c48e;border-radius:8px;padding:1px 9px;font-family:Verdana,sans-serif;color:#5a2e0c;font-weight:bold} .pgw small{margin-left:5px;color:#8a7050;font-weight:normal;font-family:"Noto Sans TC",sans-serif}
    #modal.pg2 .pgw{background:#f6fffd;color:#0f4a56}
    </style>
    <div class="pgbook"><div class="pgtabs">${l}</div>
    <div class="pgpaper">
      <div class="pghd"><div class="pgmed">${e.icon}</div><div class="pgh">${e.title}</div><div class="pgno">第 ${PG.page+1} / ${t} 頁</div></div>
      <div class="pgbody">${e.html()}</div>
      <div class="pgnav"><button class="pgbtn" data-pg="${PG.page-1}" ${PG.page?"":"disabled"}>← 上一頁</button>
        <div class="pgprog">${PGP().map((o,i)=>`<i class="${i===PG.page?"on":""}"></i>`).join("")}</div>
        ${PG.page<t-1?`<button class="pgbtn gold" data-pg="${PG.page+1}">下一頁 →</button>`:'<button class="pgbtn gold" data-pg="close">✔ 看完了</button>'}</div>
    </div></div>`),$("modal").classList.add("pg"),$("modal").classList.toggle("pg2",d);const n=document.getElementById("pgHero");if(n&&typeof drawHero=="function")try{const o=n.getContext("2d");o.imageSmoothingEnabled=!1,o.clearRect(0,0,64,64),drawHero(o,12,16,40/TILE,0,"down")}catch{}}document.addEventListener("click",a=>{const e=a.target.closest("[data-pg]");if(!(!e||modalKind!=="pguide")){if(a.preventDefault(),e.dataset.pg==="close"){$("modal").classList.remove("pg","pg2"),closeModal();return}SFX.select&&SFX.select(),openParentGuide(+e.dataset.pg)}}),document.addEventListener("keydown",a=>{modalKind==="pguide"&&(a.key==="ArrowRight"?(a.preventDefault(),a.stopPropagation(),openParentGuide(PG.page+1)):a.key==="ArrowLeft"?(a.preventDefault(),a.stopPropagation(),openParentGuide(PG.page-1)):a.key==="Escape"&&$("modal").classList.remove("pg","pg2"))},!0);{const a=$("btnMusic");if(a){a.style.gridColumn="",a.style.width="",a.style.justifySelf="";const e=document.createElement("button");e.className="pbtn small",e.id="btnGuide",e.textContent="👨‍👩‍👧 給家長的導讀",a.insertAdjacentElement("afterend",e),e.addEventListener("click",()=>{e.blur(),PG.pages=null,PG.title=null,openParentGuide(0)})}}{const a=closeModal,e=openModal;closeModal=function(){return $("modal").classList.remove("pg","pg2"),a.apply(this,arguments)},openModal=function(t){return t!=="pguide"&&$("modal").classList.remove("pg","pg2"),e.apply(this,arguments)}}
