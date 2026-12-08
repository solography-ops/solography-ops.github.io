/*! 仙人掌勇者 Cactus Quest ABC ｜ 遊戲設計與製作：葛立康 ｜ 勇者原畫：葛大路 ｜ © 2026 葛立康 版權所有 ｜ CC BY-NC-ND 4.0 */
const PG={page:0},PG_PAGES=[{icon:"📖",title:"寫給爸爸媽媽",html:()=>`
    <p>有一天，我的兒子畫了一個仙人掌國王，得意洋洋地講著仙人掌王國的故事。我想，如果能把這個圖案變成遊戲角色，他一定會很開心。</p>
    <p>我也發現，他平常聽英文故事、用英文描述東西都不錯，對閱讀英文繪本卻很沒耐心，主要是因為認識的單字還不夠多。我不想用逼的，於是做了這款遊戲，希望他在「想玩下去」的心情裡，主動認識更多英文單字。</p>
    <p class="pgnote">🎯 適合 <b>7–9 歲、有一點英文基礎</b> 的孩子，畫面和用詞都照這個年紀設計。</p>
    <p class="pgsign">—— 仙人掌爸爸</p>`},{icon:"🗡️",title:"遊戲怎麼教單字",html:()=>`
    <ul>
      <li><b>拼出單字就是攻擊：</b>母音 A E I O U 無限使用，子音要靠打怪、開寶箱收集，缺字母時可以用 ★萬用字母。孩子要自己從腦中想出能拼的字——這就是最有效的「主動回想」。</li>
      <li><b>越長的字越強：</b>5 個字母以上「會心一擊」×1.5，7 個以上「大絕招」×2.5，鼓勵挑戰長字。</li>
      <li><b>鼓勵用新字：</b>第一次用的字有「新字加成」；同一個字一天用太多次，怪物會「看穿」，孩子自然會換字。</li>
      <li><b>打中弱點：</b>每隻怪物都有弱點（例如某種詞性或字母），要動腦挑字。</li>
      <li><b>調查和任務：</b>在地圖上調查東西、找寶物、照英文線索解謎，學到的字會收進物品圖鑑。</li>
    </ul>`},{icon:"🌱",title:"讓孩子自己學的工具",html:()=>`
    <ul>
      <li>📖 <b>寶典（K）：</b>拼過的字都收在這裡，可以聽發音、看例句；一個字練到夠多次，就會標上「⭐ 記住了」。</li>
      <li>🕯️ <b>光之女神露米娜：</b>每一區的祭壇都能學那一區的新字。</li>
      <li>📅 <b>每日任務（Y）：</b>每天 3 個小目標，完成可以開寶箱，培養「每天玩一點」的習慣。</li>
      <li>👑 <b>魔王與過招：</b>每一區的魔王會考英文題；打敗後變成朋友，可以找他「過招練習」，答錯不會受傷。</li>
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
    </ul>`},{icon:"📊",title:"孩子的學習紀錄",html:()=>pgRecord()}];function pgRecord(){let t=null;try{t=readSave()}catch{}if(!t)return'<p style="text-align:center;margin-top:40px">孩子玩過第一章以後，這裡會出現他的學習紀錄。</p><p class="pgsmall" style="text-align:center">（紀錄來自這台電腦上的第一章存檔）</p>';const l=[...new Set([...t.book||[],...t.free||[]])],p=Object.values(t.mastery||{}).filter(e=>e>=MASTER_AT).length,s=REGION_ORDER.filter(e=>t.bossDown&&t.bossDown[e]).length,a=Object.keys(t.seen||{}).length,o=t.tower&&t.tower.best||0,r=Object.keys(t.cards||{}).length,n=t.daily&&t.daily.days||0,c=(t.titles||[]).length,g=(t.book||[]).slice(-8).reverse().map(e=>`<span class="pgw">${e}<small>${(ALL_WORDS[e]||{}).zh||""}</small></span>`).join(""),i=(e,b,f,d="")=>`<div class="pgst"><div class="pgsi">${e}</div><div><div class="pgsv">${f}</div><div class="pgsl">${b}${d?`<br><small>${d}</small>`:""}</div></div></div>`;return`<div class="pggrid">
    ${i("📖","收集的單字",l.length+" 個",`⭐ 已經記住 ${p} 個`)}
    ${i("🔍","調查發現的字",a+" 個")}
    ${i("👑","打敗的魔王",s+" / 10",t.swordAwake?"🗡️ 仙人掌之劍已覺醒（破關）":"")}
    ${i("⭐","勇者等級","Lv "+(t.level||1),`🏅 稱號 ${c} 個`)}
    ${i("📅","每日任務",n?`累積 ${n} 天`:"還沒開始")}
    ${i("🏛️","神話之塔",o?`最高第 ${o} 層`:"破關後開放",`🃏 收藏卡 ${r} 張`)}
  </div>
  ${g?`<div class="pgsec">最近收進寶典的字</div><div class="pgws">${g}</div>`:""}
  <p class="pgsmall">💡 可以請孩子挑幾個字念給你聽、說說意思，或用這些字造一個句子。</p>`}const PGP=()=>PG.pages||PG_PAGES;function openParentGuide(t){PG.page=Math.max(0,Math.min(PGP().length-1,t??PG.page));const l=PGP()[PG.page],p=PGP().map((s,a)=>`<button class="pgdot ${a===PG.page?"on":""}" data-pg="${a}" title="${s.title}">${s.icon}</button>`).join("");openModal("pguide",PG.title||"👨‍👩‍👧 給家長的導讀",`<style>
    #modal.pg{width:600px;max-width:94%} #modal.pg .pgbody{max-height:336px;overflow-y:auto;padding-right:4px} #modal.pg2 .pgbody{font-size:14px;line-height:1.62} #modal.pg2 .pgbody li{margin:3px 0}
    .pgbody{line-height:1.75;font-size:15px;min-height:290px} .pgbody p{margin:6px 0} .pgbody ul{margin:4px 0;padding-left:18px} .pgbody li{margin:5px 0}
    .pgh{font-size:19px;font-weight:bold;color:#ffd84a;margin-bottom:6px} .pgnote{background:#ffffff14;border-radius:8px;padding:6px 10px} .pgsign{text-align:right;color:#bfe8ff;margin-top:10px}
    .pgsmall{font-size:12.5px;color:#c6cdf0;line-height:1.6;margin-top:10px!important}
    .pgnav{display:flex;align-items:center;justify-content:space-between;margin-top:8px;gap:6px} .pgdots{display:flex;gap:4px}
    .pgdot{border:2px solid #5a64a0;background:#141a38;border-radius:999px;width:34px;height:30px;cursor:pointer;font-size:15px} .pgdot.on{border-color:#ffd84a;background:#2a3060}
    .pggrid{display:grid;grid-template-columns:1fr 1fr;gap:8px} .pgst{display:flex;gap:8px;align-items:center;background:#ffffff10;border-radius:10px;padding:7px 10px}
    .pgsi{font-size:24px} .pgsv{font-size:17px;font-weight:bold;color:#ffd84a} .pgsl{font-size:13px;color:#dfe4ff;line-height:1.3} .pgsl small{color:#9fb3e8}
    .pgsec{margin-top:10px;font-weight:bold;color:#bfe8ff} .pgws{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
    .pgw{background:#2a3060;border-radius:8px;padding:2px 8px;font-family:Verdana,sans-serif} .pgw small{margin-left:5px;color:#c6cdf0;font-family:"Noto Sans TC",sans-serif}
    </style>
    <div class="pgbody"><div class="pgh">${l.icon} ${l.title}</div>${l.html()}</div>
    <div class="pgnav"><button class="pbtn small" data-pg="${PG.page-1}" ${PG.page?"":'disabled style="opacity:.4"'}>← 上一頁</button>
      <div class="pgdots">${p}</div>
      ${PG.page<PGP().length-1?`<button class="pbtn small gold" data-pg="${PG.page+1}">下一頁 →</button>`:'<button class="pbtn small" data-pg="close">✔ 看完了</button>'}</div>`),$("modal").classList.add("pg"),$("modal").classList.toggle("pg2",!!PG.pages)}document.addEventListener("click",t=>{const l=t.target.closest("[data-pg]");if(!(!l||modalKind!=="pguide")){if(t.preventDefault(),l.dataset.pg==="close"){$("modal").classList.remove("pg","pg2"),closeModal();return}SFX.select&&SFX.select(),openParentGuide(+l.dataset.pg)}}),document.addEventListener("keydown",t=>{modalKind==="pguide"&&(t.key==="ArrowRight"?(t.preventDefault(),t.stopPropagation(),openParentGuide(PG.page+1)):t.key==="ArrowLeft"?(t.preventDefault(),t.stopPropagation(),openParentGuide(PG.page-1)):t.key==="Escape"&&$("modal").classList.remove("pg","pg2"))},!0);{const t=$("btnMusic");if(t){t.style.gridColumn="",t.style.width="",t.style.justifySelf="";const l=document.createElement("button");l.className="pbtn small",l.id="btnGuide",l.textContent="👨‍👩‍👧 給家長的導讀",t.insertAdjacentElement("afterend",l),l.addEventListener("click",()=>{l.blur(),PG.pages=null,PG.title=null,openParentGuide(0)})}}
