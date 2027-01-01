/*! 仙人掌勇者 Cactus Quest ABC ｜ 企劃與製作：仙人掌爸爸 ｜ 勇者原畫：仙人掌國王（7歲） ｜ 程式・美術・音樂・配音：AI 協助製作 ｜ © 2026 仙人掌爸爸（Cactus Dad） 版權所有 ｜ CC BY-NC-ND 4.0 */
const PG={page:0},PG_PAGES=[{icon:"📖",title:"寫給爸爸媽媽",html:()=>`
    <p>有一天，我的兒子畫了一個仙人掌國王，得意洋洋地講著仙人掌王國的故事。我想，如果能把這個圖案變成遊戲角色，他一定會很開心。</p>
    <p>我也發現，他平常聽英文故事、用英文描述東西都不錯，對閱讀英文繪本卻很沒耐心，主要是因為認識的單字還不夠多。我不想用逼的，於是做了這款遊戲，希望他在「想玩下去」的心情裡，主動認識更多英文單字。</p>
    <p class="pgnote">🎯 適合 <b>7–9 歲、有一點英文基礎</b> 的孩子，畫面和用詞都照這個年紀設計。</p>
    <div class="pgsignrow"><p class="pgsign">—— 仙人掌爸爸</p><canvas id="pgHero" width="64" height="64"></canvas></div>`},{icon:"🗡️",title:"遊戲怎麼教單字",html:()=>`
    <ul>
      <li><b>拼出單字就是攻擊：</b>母音 A E I O U 無限使用，子音要靠打怪、開寶箱收集，缺字母時可以用 ★萬用字母。孩子要自己從腦中想出能拼的字——這就是最有效的「主動回想」。</li>
      <li><b>越長的字越強：</b>5 個字母以上「會心一擊」×1.5，7 個以上「大絕招」×2.5，鼓勵挑戰長字。</li>
      <li><b>鼓勵用新字：</b>第一次用的字有「新字加成」；同一個短字（3～4 個字母）一天用到第 ${FULL_USES+1} 次，傷害減半；超過 ${MAX_USES} 次，怪物會「看穿」，隔天重新計算，孩子自然會換字。5 個字母以上不限次數。每個字練習 ${MASTER_AT} 次會得到 ⭐。</li>
      <li><b>打中弱點：</b>每隻怪物都有弱點（例如某種詞性或字母），要動腦挑字。</li>
      <li><b>越後面越有挑戰：</b>第 3 關起怪物血量變多，要用長一點的字才打得快；第 5 關起會出現「💪 強化」怪物；第 7 關起有「🛡️ 護盾」怪物，只有符合規則的字（例如 S 開頭、形容詞）才打得破。打倒它們會多拿字母。</li>
      <li><b>調查和任務：</b>在地圖上調查東西、找寶物、照英文線索解謎，學到的字會收進物品圖鑑。</li>
    </ul>`},{icon:"🌱",title:"讓孩子自己學的工具",tab:"自己學的工具",html:()=>`
    <ul>
      <li>📖 <b>寶典（K）：</b>拼過的字都收在這裡，可以聽發音、看例句；一個字<b>分幾天</b>練到 8 次，就會標上「⭐ 記住了」（同一天最多算 2 次，隔幾天再練，記得比較牢）。上方的 <b>🔍 搜尋</b>可以打 sh、ee 這種字母組合或中文，找出所有學過的字，遇到護盾怪時特別好用。</li>
      <li>🌟 <b>收集星：</b>每一區收集到 60%、80%、100% 的單字，各拿一顆星，寶典和傳送陣上都看得到。孩子達到魔王門檻後，常常急著去下一關；可以鼓勵他「先把這一區的星星集滿」，多收集的字在打怪和魔王考驗時都用得上。</li>
      <li>🕯️ <b>光之女神露米娜：</b>每一區的祭壇都能學那一區的新字。</li>
      <li>📅 <b>每日任務（Y）：</b>每天 3 個小目標，完成可以開寶箱，培養「每天玩一點」的習慣。</li>
      <li>👑 <b>魔王與過招：</b>要先學會足夠的本區單字（第 1 關 15 個，每關多 2 個），並完成主線任務，才能挑戰魔王。魔王會考英文題（也會複習前一區的字）；答錯時會顯示正確拼法，那一題最後會再考一次。打敗後變成朋友，可以找他「過招練習」，答錯不會受傷。</li>
      <li>🎓 <b>魔法師小考：</b>挑戰越多次，題目越難。</li>
      <li>🏛️ <b>神話之塔（破關後）：</b>60 層、7 個神話區，有閱讀、聽力、句子重組等進階題型，還有套裝和收藏卡。</li>
      <li>🌊 <b>第二章（破關後）：</b>標題畫面或王座廳的古老海圖，可以帶著自己的勇者出海，認識情緒、守護大海。</li>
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
      <li>💾 <b>存檔：</b>進度存在這台電腦的瀏覽器裡，清除瀏覽器資料會不見。打開遊戲中的「🎒 背包」→「💾 存檔」，可以「下載存檔」或複製「🔑 存檔引繼碼」（一串文字）保存起來；換電腦時在開始畫面按「讀取存檔」就能接著玩。</li>
      <li>⌨️ <b>裝置：</b>建議用有鍵盤的電腦（打字拼字最順），平板也能玩。</li>
      <li>🔊 <b>聲音：</b>請開聲音，單字和句子都有發音。</li>
      <li>🔒 <b>安心：</b>不用註冊帳號、沒有廣告、沒有內購。</li>
    </ul>`},{icon:"📊",title:"孩子的學習紀錄",html:()=>pgRecord()}];function pgRecord(){let l=null;try{l=readSave()}catch{}if(!l)return'<p style="text-align:center;margin-top:60px;font-size:40px">🌱</p><p style="text-align:center">孩子玩過第一章以後，這裡會出現他的學習紀錄。</p><p class="pgsmall" style="text-align:center">（紀錄來自這台電腦上的第一章存檔）</p>';const t=[...new Set([...l.book||[],...l.free||[]])],i=Object.values(l.mastery||{}).filter(s=>s>=MASTER_AT).length,p=REGION_ORDER.filter(s=>l.bossDown&&l.bossDown[s]).length,c=Object.keys(l.seen||{}).length,a=l.tower&&l.tower.best||0,d=Object.keys(l.cards||{}).length,e=l.daily&&l.daily.days||0,n=(l.titles||[]).length,g=(l.book||[]).slice(-8).reverse().map(s=>`<span class="pgw">${s}<small>${(ALL_WORDS[s]||{}).zh||""}</small></span>`).join(""),o=(s,v,u,b="",r)=>`<div class="pgst"><div class="pgsi">${s}</div><div><div class="pgsv">${u}</div><div class="pgsl">${v}${b?`<br><small>${b}</small>`:""}</div>${r!=null?`<div class="pgbar"><b style="width:${Math.max(3,Math.min(100,r))}%"></b></div>`:""}</div></div>`;return`<div class="pggrid">
    ${o("📖","收集的單字",t.length+" 個",`⭐ 已經記住 ${i} 個`,t.length?i/t.length*100:null)}
    ${o("🔍","調查發現的字",c+" 個")}
    ${o("👑","打敗的魔王",p+" / 10",l.swordAwake?"🗡️ 仙人掌之劍已覺醒（破關）":"",p*10)}
    ${o("⭐","勇者等級","Lv "+(l.level||1),`🏅 稱號 ${n} 個`)}
    ${o("📅","每日任務",e?`累積 ${e} 天`:"還沒開始")}
    ${o("🏛️","神話之塔",a?`最高第 ${a} 層`:"破關後開放",`🃏 收藏卡 ${d} 張`,a?a/TOWER_FLOORS.length*100:null)}
  </div>
  ${g?`<div class="pgsec">最近收進寶典的字</div><div class="pgws">${g}</div>`:""}
  <p class="pgsmall">💡 可以請孩子挑幾個字念給你聽、說說意思，或用這些字造一個句子。</p>`}const PGP=()=>PG.pages||PG_PAGES;function openParentGuide(l){PG.page=Math.max(0,Math.min(PGP().length-1,l??PG.page));const t=PGP()[PG.page],i=PGP().length,p=!!PG.pages,c=e=>e.split(/[：（]/)[0],a=PGP().map((e,n)=>`<button class="pgtab ${n===PG.page?"on":""}" data-pg="${n}"><span class="pgti">${e.icon}</span><span>${e.tab||c(e.title)}</span></button>`).join("");openModal("pguide",PG.title||"👨‍👩‍👧 給家長的導讀",`
    <div class="pgbook"><div class="pgtabs">${a}</div>
    <div class="pgpaper">
      <div class="pghd"><div class="pgmed">${t.icon}</div><div class="pgh">${t.title}</div><div class="pgno">第 ${PG.page+1} / ${i} 頁</div></div>
      <div class="pgbody">${t.html()}</div>
      <div class="pgnav"><button class="pgbtn" data-pg="${PG.page-1}" ${PG.page?"":"disabled"}>← 上一頁</button>
        <div class="pgprog">${PGP().map((e,n)=>`<i class="${n===PG.page?"on":""}"></i>`).join("")}</div>
        ${PG.page<i-1?`<button class="pgbtn gold" data-pg="${PG.page+1}">下一頁 →</button>`:'<button class="pgbtn gold" data-pg="close">✔ 看完了</button>'}</div>
    </div></div>`),$("modal").classList.add("pg"),$("modal").classList.toggle("pg2",p);const d=document.getElementById("pgHero");if(d&&typeof drawHero=="function")try{const e=d.getContext("2d");e.imageSmoothingEnabled=!1,e.clearRect(0,0,64,64),drawHero(e,12,16,40/TILE,0,"down")}catch{}}document.addEventListener("click",l=>{const t=l.target.closest("[data-pg]");if(!(!t||modalKind!=="pguide")){if(l.preventDefault(),t.dataset.pg==="close"){$("modal").classList.remove("pg","pg2"),closeModal();return}SFX.select&&SFX.select(),openParentGuide(+t.dataset.pg)}}),document.addEventListener("keydown",l=>{modalKind==="pguide"&&(l.key==="ArrowRight"?(l.preventDefault(),l.stopPropagation(),openParentGuide(PG.page+1)):l.key==="ArrowLeft"?(l.preventDefault(),l.stopPropagation(),openParentGuide(PG.page-1)):l.key==="Escape"&&$("modal").classList.remove("pg","pg2"))},!0);{const l=$("btnMusic");if(l){l.style.gridColumn="",l.style.width="",l.style.justifySelf="";const t=document.createElement("button");t.className="pbtn small",t.id="btnGuide",t.textContent="👨‍👩‍👧 給家長的導讀",l.insertAdjacentElement("afterend",t),t.addEventListener("click",()=>{t.blur(),PG.pages=null,PG.title=null,openParentGuide(0)})}}{const l=closeModal,t=openModal;closeModal=function(){return $("modal").classList.remove("pg","pg2"),l.apply(this,arguments)},openModal=function(i){return i!=="pguide"&&$("modal").classList.remove("pg","pg2"),t.apply(this,arguments)}}
