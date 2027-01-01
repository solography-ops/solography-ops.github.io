/*! 仙人掌勇者 Cactus Quest ABC ｜ 企劃與製作：仙人掌爸爸 ｜ 勇者原畫：仙人掌國王（7歲） ｜ 程式・美術・音樂・配音：AI 協助製作 ｜ © 2026 仙人掌爸爸（Cactus Dad） 版權所有 ｜ CC BY-NC-ND 4.0 */
const PG2_PAGES=[{icon:"📖",title:"寫給爸爸媽媽（第二章）",html:()=>`
    <p>第一章，我的兒子靠拼字打倒了十個魔王。到了第二章，仙人掌勇者和雷克斯出海，要找出黑影的秘密，一路上遇到的「敵人」變成了 <b>情緒黑影</b>：恐懼、憤怒、委屈、討厭……這些都是孩子每天真的會碰到的心情。</p>
    <p>我希望他在冒險裡練習兩件事：<b>看見並說出自己的感覺</b>，以及 <b>照顧身邊的大海和動物</b>。英文單字還是主角，只是這次學到的字，有很多是用來說心情、幫助別人的。</p>
    <p class="pgnote">🌊 試玩版包含：王國港口出航 → 海上航行（海坊主）→ 珊瑚島（救海豚、海龜、座頭鯨）→ 海豹公主 Rhea 與老漁夫 → 和賽蓮對決 → 沉船洞窟找 Rhea 妹妹的線索（還有可以選玩的貨物底艙）。</p>
    <p class="pgnote">🗝️ <b>正式版和試玩版：</b>孩子完成第一章以後，標題畫面會出現「🌊 開始第二章」，用 <b>他自己的勇者</b> 出海（等級、字母、寶典、卡片都帶過去），第一章的區域和神話之塔隨時可以用傳送陣回去。出航前要去跟夥伴們道別：露米娜和咩咩一定要，其他五位可以之後再去，每位都會送一份禮物。還沒破關的孩子可以先玩試玩版（用預設角色，進度不會帶到正式版）。看過的劇情，第二次看到時可以按「⏩ 跳過」。</p>
    <div class="pgsignrow"><p class="pgsign">—— 仙人掌爸爸</p><canvas id="pgHero" width="64" height="64"></canvas></div>`},{icon:"🛡️",title:"拼字挑戰升級：照規則拼字",html:()=>`
    <p>第一章大多只要拼出一個字就能攻擊（第 7 關起才有簡單的護盾怪）；第二章的怪物身上都有 <b>護盾</b>，畫面上方會寫出這回合的規則，<b>符合規則的字才打得破</b>。孩子不能再隨便拼一個熟悉的字，得先動腦想一想。</p>
    <ul>
      <li><b>規則種類：</b>開頭字母（P 開頭）、結尾字母、剛好幾個字母、幾個字母以上、字母組合（含 sh）、詞性（動詞）、跟海有關的字。</li>
      <li><b>不會卡關：</b>出規則前，遊戲會先確認孩子手上的字母至少拼得出 3 個符合的字。拼了不符合的字也不會扣字母，只是怪物會趁機攻擊。</li>
      <li><b>要一直換新字：</b>護盾破了就換新規則，同一場戰鬥裡同一個字只能打破一次護盾，孩子自然會去找沒用過的字。</li>
    </ul>
    <p class="pgnote">🔍 <b>這時寶典搜尋就派上用場了：</b>規則是「含 sh」，就在寶典打 <b>sh</b>，學過的字全部列出來；還沒學過的字會用 _ _ s h 提示，鼓勵孩子去冒險把它找回來。想不出字時，引導他「去寶典查查看」，而不是直接告訴他答案。</p>`},{icon:"🧭",title:"情緒學習：說出名字，就能安撫它",html:()=>`
    <ul>
      <li><b>黑影 = 藏起來的情緒：</b>每個黑影都是一種心情變成的。化解它的方法不是消滅，而是 <b>說出它的名字</b>（Name it to tame it），例如 <i>So you are Disgust!</i>，再好好說話、互相道歉。研究發現，把感覺用語言說出來，大腦對負面情緒的反應會變小（Lieberman 等，2007）。</li>
      <li><b>心之羅盤有兩種介面：</b>平常是「影之面」，7 個黑影家族，每個家族由弱到強三圈（例如 annoyed → angry → furious）；寶劍發光時，同一個盤面會變成「光之面」，7 個正面情緒家族（見下一頁）。孩子不用自己猜情緒，看指針指在哪一格就好；答對後，羅盤上的中文會換成英文。</li>
      <li><b>心情題沒有標準答案：</b>遊戲問「你會有什麼感覺？」時，每個選項都會被接住，不會說「錯」，羅盤也會指出孩子選的心情在哪一格。想讓孩子知道：任何感覺都可以有，重要的是怎麼表達。</li>
      <li><b>學會一句保護自己的話：</b>被叫不喜歡的名字時，可以說 <i>I don't like that. Please stop.</i></li>
      <li><b>傳說繪本：</b>收集繪本頁，有英文和朗讀，講戴面具的國王的故事，適合睡前一起看。</li>
    </ul>`},{icon:"☀️",title:"光之面：正面情緒，不是用來蓋掉負面情緒",html:()=>`
    <p>羅盤的光之面和影之面，同一個位置是一對，處理的是同一件事：</p>
    <p style="line-height:1.9">恐懼 ↔ <b>勇氣</b>　焦慮 ↔ <b>安全感</b>　悲傷 ↔ <b>快樂</b>　懊悔 ↔ <b>成就感</b><br>委屈 ↔ <b>愛</b>　憤怒 ↔ <b>寧靜</b>　討厭 ↔ <b>好奇心</b></p>
    <p class="pgsmall">🌟「快樂」那一格要到故事的最後才會亮起來（故事裡的面具王，最後連笑容都藏起來了），試玩版還看不到，不是壞掉喔。</p>
    <ul>
      <li><b>兩種感覺可以同時存在：</b>海坊主戰裡，雷克斯說 <i>I'm still scared… but I am ready.</i>（我還是會怕，可是我準備好了。）勇敢不是不害怕。7～10 歲正是孩子開始理解「同時有兩種相反感覺」的時期（Harter &amp; Buddin，1987）。</li>
      <li><b>不急著把難過換成開心：</b>遊戲裡的黑影是「被釋放」，不是「被打敗」。研究也發現，願意接納負面情緒的人，心理比較健康（Ford 等，2018）。孩子難過時，先陪他說出來就好。</li>
      <li><b>成就感有三個強度：</b>第一次使出雷克斯的三種合體技，或第一次拼出 8、9、10 個字母以上的長字，羅盤會指向成就感家族由弱到強的三格（<i>pleased → proud → triumphant</i>）。可以問孩子：「你剛剛覺得是哪一格？」</li>
      <li><b>英文沒有「委屈」這個字：</b>最接近的是 <i>hurt</i>。可以告訴孩子：委屈不是你的錯，說出 <i>I feel hurt</i> 不是不乖，也不是愛計較。</li>
    </ul>
    <p class="pgsmall">📚 羅盤的設計參考了耕心文教《EQ學園：好人氣養成班》的「情緒光譜環」、Plutchik 情緒輪、Willcox 感覺輪和耶魯大學 RULER 的情緒溫度計，再依「同一個心理需求」配成七對。</p>`},{icon:"🌊",title:"守護大海：讓孩子當幫手",html:()=>`
    <ul>
      <li><b>真實的海洋問題：</b>被廢棄漁網纏住的海豚（學會 <b>FREE</b>）、鼻子卡著吸管的海龜（<b>RESCUE</b>）、受困的座頭鯨（升級成 <b>RELEASE</b>）——這些都是真實世界裡會發生的事。</li>
      <li><b>沒有壞人，只有誤會：</b>老漁夫不是反派。他靠捕魚生活，最後自己剪開網子放走小魚。想讓孩子看到：人和大海可以一起過得好。</li>
      <li><b>從遊戲走回生活：</b>離開珊瑚島前，孩子要選一件「做得到的保護大海小事」。這不是考試，是一個小小的約定。</li>
    </ul>
    <p class="pgnote">💡 孩子選了哪一件，可以在最後一頁「學習紀錄」看到。陪他在生活裡真的做一次，效果最好。</p>`},{icon:"👨‍👩‍👧",title:"怎麼陪孩子玩（第二章）",html:()=>`
    <ul>
      <li><b>聊聊心情題：</b>孩子選完感覺後，可以問「你什麼時候也有這種感覺？」不用評價，聽就好。</li>
      <li><b>把羅盤的字用在生活裡：</b>例如「你現在是 annoyed 還是 angry？」把心情分強弱，孩子比較說得出口，也比較容易冷靜。</li>
      <li><b>找找光之面：</b>孩子害怕或緊張時，可以問「現在有沒有一點點勇敢？」不是要他不怕，而是讓他發現兩種感覺可以一起在。</li>
      <li><b>一起讀繪本：</b>按 <b>R</b> 或「🔊 再聽一次」重聽英文，讓孩子跟著念一句。</li>
      <li><b>第二章的新工具：</b>寶典搜尋（見「拼字挑戰升級」那頁）、按 <b>L</b> 問露米娜的小雕像學新字、雷克斯 × 勇者的合體技、打敗巴比船長後可以找他過招練習。卡住時先讓孩子自己查，再幫忙。</li>
    </ul>
    <p class="pgsmall">⏱️ 時間建議和第一章一樣：每天 15–30 分鐘，在「還想再玩一下」的時候停下來最好。</p>`},{icon:"📊",title:"孩子的學習紀錄（第二章）",html:()=>pg2Record()}],PG2_PLEDGE=["自備水壺，不用吸管","不把垃圾和漁網留在海邊","看到受傷的小動物，找大人幫忙"];function pg2Record(){let i=null;try{const l=readSave();i=l&&l.ch2&&l.ch2.on&&!l.ch2.demo?l:readDemoSave()}catch{try{i=readDemoSave()}catch{}}if(!i||!i.ch2)return'<p style="text-align:center;margin-top:60px;font-size:40px">🌊</p><p style="text-align:center">孩子玩過第二章試玩以後，這裡會出現他的學習紀錄。</p><p class="pgsmall" style="text-align:center">（紀錄來自這台電腦上的試玩版存檔）</p>';const t=i.ch2,b=t.compass||{},a=b.lit||[],u=b.known||[],e=t.coral||{},n=t.wreck||{},c=[...new Set([...i.book||[],...i.free||[]])],v=c.filter(l=>CH2_WORDS.has(l)),p=[e.met&&"🐬",e.turtle&&"🐢",e.whale&&"🐋"].filter(Boolean),o=(t.story||[]).length,$=(t.rex||[]).length,s=(l,d,y,h="",m)=>`<div class="pgst" style="padding:6px 8px"><div class="pgsi">${l}</div><div><div class="pgsv">${y}</div><div class="pgsl">${d}${h?`<br><small>${h}</small>`:""}</div>${m!=null?`<div class="pgbar"><b style="width:${Math.max(3,Math.min(100,m))}%"></b></div>`:""}</div></div>`,r=a.map(l=>HC_FAM[l]).filter(Boolean).map(l=>`<span class="pgw" style="border:1px solid ${l.col}">${l.en}<small>${l.zh}</small></span>`).join(""),g=e.pledge!=null?PG2_PLEDGE[e.pledge]:null;return`<div class="pggrid" style="grid-template-columns:1fr 1fr 1fr;gap:6px">
    ${s("📖","第二章單字",v.length+" 個",`寶典全部 ${c.length} 個`)}
    ${s("🧭","心之羅盤",a.length+" / "+HC_TOTAL+" 個家族",`認得的心情字 ${u.length} 個`,a.length/HC_TOTAL*100)}
    ${s("🐾","救到的動物",p.length+" / 3",p.join(" "),p.length/3*100)}
    ${s("📜","傳說繪本",o+" / 6 頁","",o/6*100)}
    ${s("🦖","雷克斯學會的字",$+" 個")}
    ${s("⚓","沉船洞窟",n.captain?"和巴比船長成為朋友":n.gear||e.stage==="cave"?"探索中":"還沒到",t.sisterClue?"🦭 找到 Rhea 妹妹的線索":"")}
  </div>
  ${g?`<div class="pgsec">🌊 孩子選的保護大海小事</div><div class="pgnote" style="margin-top:4px;padding:3px 10px">「${g}」</div>`:""}
  ${r?`<div class="pgsec">羅盤上亮起的情緒家族</div><div class="pgws">${r}</div>`:""}
  <p class="pgsmall" style="margin-top:6px!important">💡 挑一個心情字問孩子：「你最近什麼時候有這種感覺？」</p>`}function openParentGuide2(){PG.pages=PG2_PAGES,PG.title="👨‍👩‍👧 給家長的話（第二章）",openParentGuide(0)}
