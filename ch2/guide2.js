/*! 仙人掌勇者 Cactus Quest ABC ｜ 遊戲設計與製作：葛立康 ｜ 勇者原畫：葛大路 ｜ © 2026 葛立康 版權所有 ｜ CC BY-NC-ND 4.0 */
const PG2_PAGES=[{icon:"📖",title:"寫給爸爸媽媽（第二章）",html:()=>`
    <p>第一章，我的兒子靠拼字打倒了十個魔王。到了第二章，仙人掌勇者和雷克斯出海，要找出黑影的秘密，一路上遇到的「敵人」變成了 <b>情緒黑影</b>：害怕、生氣、委屈、討厭……這些都是孩子每天真的會碰到的心情。</p>
    <p>我希望他在冒險裡練習兩件事：<b>看見並說出自己的感覺</b>，以及 <b>照顧身邊的大海和動物</b>。英文單字還是主角，只是這次學到的字，有很多是用來說心情、幫助別人的。</p>
    <p class="pgnote">🌊 試玩版包含：王國港口出航 → 海上航行（海坊主）→ 珊瑚島（救海豚、海龜、座頭鯨）→ 海豹公主與老漁夫 → 和賽蓮對決 → 沉船洞窟找海豹公主妹妹的線索。</p>
    <div class="pgsignrow"><p class="pgsign">—— 仙人掌爸爸</p><canvas id="pgHero" width="64" height="64"></canvas></div>`},{icon:"🛡️",title:"拼字挑戰升級：照規則拼字",html:()=>`
    <p>第一章只要拼出一個字就能攻擊；第二章的怪物身上多了 <b>護盾</b>，畫面上方會寫出這回合的規則，<b>符合規則的字才打得破</b>。孩子不能再隨便拼一個熟悉的字，得先動腦想一想。</p>
    <ul>
      <li><b>規則種類：</b>開頭字母（P 開頭）、結尾字母、剛好幾個字母、幾個字母以上、字母組合（含 sh）、詞性（動詞）、跟海有關的字。</li>
      <li><b>不會卡關：</b>出規則前，遊戲會先確認孩子手上的字母至少拼得出 3 個符合的字。拼了不符合的字也不會扣字母，只是怪物會趁機攻擊。</li>
      <li><b>要一直換新字：</b>護盾破了就換新規則，同一場戰鬥裡同一個字只能打破一次護盾，孩子自然會去找沒用過的字。</li>
    </ul>
    <p class="pgnote">🔍 <b>這時寶典搜尋就派上用場了：</b>規則是「含 sh」，就在寶典打 <b>sh</b>，學過的字全部列出來；還沒學過的字會用 _ _ s h 提示，鼓勵孩子去冒險把它找回來。想不出字時，引導他「去寶典查查看」，而不是直接告訴他答案。</p>`},{icon:"🧭",title:"情緒學習：說出名字，就能安撫它",html:()=>`
    <ul>
      <li><b>黑影 = 藏起來的情緒：</b>每個黑影都是一種心情變成的。打敗它的方法不是消滅，而是 <b>說出它的名字</b>（Name it to tame it），例如 <i>So you are Disgust!</i>，再說出理性的話、互相道歉。</li>
      <li><b>心之羅盤：</b>10 個情緒家族 × 3 種強度（例如 annoyed → angry → furious）。孩子答對後，羅盤上的中文會換成英文，幫他學會「我現在有多生氣」的說法。</li>
      <li><b>心情題沒有標準答案：</b>遊戲問「你會有什麼感覺？」時，每個選項都會被接住，不會說「錯」。想讓孩子知道：任何感覺都可以有，重要的是怎麼表達。</li>
      <li><b>學會一句保護自己的話：</b>被叫不喜歡的名字時，可以說 <i>I don't like that. Please stop.</i></li>
      <li><b>傳說繪本：</b>收集繪本頁，有英文和朗讀，講戴面具的國王的故事，適合睡前一起看。</li>
    </ul>`},{icon:"🌊",title:"守護大海：讓孩子當幫手",html:()=>`
    <ul>
      <li><b>真實的海洋問題：</b>被廢棄漁網纏住的海豚（學會 <b>FREE</b>）、鼻子卡著吸管的海龜（<b>RESCUE</b>）、受困的座頭鯨（升級成 <b>RELEASE</b>）——這些都是真實世界裡會發生的事。</li>
      <li><b>沒有壞人，只有誤會：</b>老漁夫不是反派。他靠捕魚生活，最後自己剪開網子放走小魚。想讓孩子看到：人和大海可以一起過得好。</li>
      <li><b>從遊戲走回生活：</b>離開珊瑚島前，孩子要選一件「做得到的保護大海小事」。這不是考試，是一個小小的約定。</li>
    </ul>
    <p class="pgnote">💡 孩子選了哪一件，可以在最後一頁「學習紀錄」看到。陪他在生活裡真的做一次，效果最好。</p>`},{icon:"👨‍👩‍👧",title:"怎麼陪孩子玩（第二章）",html:()=>`
    <ul>
      <li><b>聊聊心情題：</b>孩子選完感覺後，可以問「你什麼時候也有這種感覺？」不用評價，聽就好。</li>
      <li><b>把羅盤的字用在生活裡：</b>例如「你現在是 annoyed 還是 angry？」把心情分強弱，孩子比較說得出口，也比較容易冷靜。</li>
      <li><b>一起讀繪本：</b>按 <b>R</b> 或「🔊 再聽一次」重聽英文，讓孩子跟著念一句。</li>
      <li><b>第二章的新工具：</b>寶典搜尋（見「拼字挑戰升級」那頁）、按 <b>L</b> 問露米娜、學會盾牌和連擊、找巴比船長切磋。卡住時先讓孩子自己查，再幫忙。</li>
    </ul>
    <p class="pgsmall">⏱️ 時間建議和第一章一樣：每天 15–30 分鐘，在「還想再玩一下」的時候停下來最好。</p>`},{icon:"📊",title:"孩子的學習紀錄（第二章）",html:()=>pg2Record()}],PG2_PLEDGE=["自備水壺，不用吸管","不把垃圾和漁網留在海邊","看到受傷的小動物，找大人幫忙"];function pg2Record(){let i=null;try{i=readDemoSave()}catch{}if(!i||!i.ch2)return'<p style="text-align:center;margin-top:60px;font-size:40px">🌊</p><p style="text-align:center">孩子玩過第二章試玩以後，這裡會出現他的學習紀錄。</p><p class="pgsmall" style="text-align:center">（紀錄來自這台電腦上的試玩版存檔）</p>';const t=i.ch2,p=t.compass||{},n=p.lit||[],m=p.known||[],s=t.coral||{},b=t.wreck||{},o=[...new Set([...i.book||[],...i.free||[]])],v=o.filter(l=>CH2_WORDS.has(l)),a=[s.met&&"🐬",s.turtle&&"🐢",s.whale&&"🐋"].filter(Boolean),c=(t.story||[]).length,u=(t.rex||[]).length,e=(l,$,y,r="",h)=>`<div class="pgst" style="padding:6px 8px"><div class="pgsi">${l}</div><div><div class="pgsv">${y}</div><div class="pgsl">${$}${r?`<br><small>${r}</small>`:""}</div>${h!=null?`<div class="pgbar"><b style="width:${Math.max(3,Math.min(100,h))}%"></b></div>`:""}</div></div>`,g=n.map(l=>HC_FAM[l]).filter(Boolean).map(l=>`<span class="pgw" style="border:1px solid ${l.col}">${l.en}<small>${l.zh}</small></span>`).join(""),d=s.pledge!=null?PG2_PLEDGE[s.pledge]:null;return`<div class="pggrid" style="grid-template-columns:1fr 1fr 1fr;gap:6px">
    ${e("📖","第二章單字",v.length+" 個",`寶典全部 ${o.length} 個`)}
    ${e("🧭","心之羅盤",n.length+" / 10 個家族",`認得的心情字 ${m.length} 個`,n.length*10)}
    ${e("🐾","救到的動物",a.length+" / 3",a.join(" "),a.length/3*100)}
    ${e("📜","傳說繪本",c+" / 6 頁","",c/6*100)}
    ${e("🦖","雷克斯學會的字",u+" 個")}
    ${e("⚓","沉船洞窟",b.captain?"和巴比船長成為朋友":b.gear||s.stage==="cave"?"探索中":"還沒到",t.sisterClue?"🦭 找到公主妹妹的線索":"")}
  </div>
  ${d?`<div class="pgsec">🌊 孩子選的保護大海小事</div><div class="pgnote" style="margin-top:4px;padding:3px 10px">「${d}」</div>`:""}
  ${g?`<div class="pgsec">羅盤上亮起的情緒家族</div><div class="pgws">${g}</div>`:""}
  <p class="pgsmall" style="margin-top:6px!important">💡 挑一個心情字問孩子：「你最近什麼時候有這種感覺？」</p>`}function openParentGuide2(){PG.pages=PG2_PAGES,PG.title="👨‍👩‍👧 給家長的話（第二章）",openParentGuide(0)}
