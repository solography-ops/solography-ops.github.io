## 1. 第 3 章故事大綱與結局

**章節名稱：Chapter 3: The Frost Yeti's Peak（雪人王子的雪山）**

* **故事大綱**：
1. 小熊和 Letter Crow 照著螃蟹船長送的藏寶圖，來到白雪皚皚的 **Pine Village**。
2. 一隻怕冷又害羞的 **Frost Yeti（冰霜雪人）** 聽說「單字有溫暖的力量」，不小心把村莊和湖邊的單字全凍成冰塊，想搬回家蓋一座暖呼呼的冰屋。
3. 失去單字後，村裡的壁爐點不著、雪橇也動不了，動物們冷得直發抖。
4. 小熊先在 Pine Village 幫居民解凍 4 個單字讓村子暖起來，再前往山腰的 Frozen Lake。
5. 在 Frozen Lake，小熊修好 4 個單字，融化通往山頂冰宮的巨大冰門。
6. 進入 Yeti's Palace 後，小熊和 Frost Yeti 進行三回合「單字對決」（每題缺 2 個字母），幫牠把凍住的單字全部解開。


* **結局**：
Frost Yeti 輸了之後抱著肩膀發抖，小聲說牠只是太冷了、好想找人一起取暖。小熊修好宮殿最深處的大禮物盒單字 `gift`，打開送給牠一條超大的紅白條紋毛線圍巾！Frost Yeti 開心地戴上圍巾，點亮宮殿的暖爐，邀請小熊、烏鴉和雪山上的所有動物一起開熱可可派對。

---

## 2. 三個區域設計

### 區域一：Pine Village（松樹雪村）

* **氣氛描述**：鋪滿白雪的溫馨小木屋村落，路邊有覆雪的松樹與點著暖黃燈光的窗戶，充滿童話冬日的冒險氣息。

```text
TTTTTTTTTTTTTTTTTTTT
T..RRR....RRR......T
T..hdh....hdh..,,,.T
T...=......=.......T
T...============...T
T...=..........====E
T...=..,,,.....=...T
T...=..,,,.....=...T
T...============...T
T......,,,,........T
TTTTTTTTTTTTTTTTTTTT

```

* **出口列表**：
* `(19, 5)` → 通往 **Frozen Lake** `(1, 5)`（需修完本區 4 個單字，雪橇犬才會讓路）


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `npc_crow_3` | Letter Crow（帶路夥伴） | `(4, 4)` | NPC | — |
| `word_coat` | 結冰的大衣（紅 `?`） | `(4, 3)` | word | `coat` |
| `word_sock` | 門口的毛線襪（紅 `?`） | `(11, 3)` | word | `sock` |
| `word_sled` | 動不了的木雪橇（紅 `?`） | `(4, 8)` | word | `sled` |
| `word_fire` | 熄滅的營火堆（紅 `?`） | `(15, 8)` | word | `fire` |
| `mini_penguin` | Chilly Penguin（小企鵝，藍 `!`） | `(16, 2)` | mini | — |
| `npc_husky` | Guide Husky（領路哈士奇） | `(18, 5)` | NPC | — |

* **解完後的變化**：
修完 4 個單字後，營火堆燃起溫暖的橘紅色火光、木屋煙囪開始冒出白煙，Guide Husky 會開心地往旁邊讓開到 `(18, 4)`，開啟通往 Frozen Lake 的道路。
* **所有對話**：
* **Letter Crow（開場）**: `"Brr! Frost Yeti freezes our words! Let us warm up the village!"`
* **Guide Husky（未解完）**: `"It is too cold ahead. Fix four words first, Bear!"`
* **Guide Husky（解完後）**: `"So warm now! The path to Frozen Lake is open!"`
* **Chilly Penguin（支線）**: `"Brr! Help me put on my warm winter clothes!"`



---

### 區域二：Frozen Lake（冰封之湖）

* **氣氛描述**：晶瑩剔透的冰湖占據中央，湖畔長著冬花與松樹，北邊山壁有一座被厚冰鎖住的石門，通往山頂的冰晶宮殿。

```text
TTTTTTTTTTXEXXTTTTTT
T..,,,....XGX......T
T.........===......T
T...WWWWWW..=......T
T..WWWWWWWW.=..,,,.T
E==WWWWWWWW.=======T
T.=WWWWWWWW.=......T
T.==WWWWWW..=..,,,.T
T..==========......T
T.....,,,,.........T
TTTTTTTTTTTTTTTTTTTT

```

* **出口列表**：
* `(0, 5)` → 返回 **Pine Village** `(18, 5)`
* `(11, 0)` → 通往 **Yeti's Palace** `(9, 9)`（`G` 冰門位於 `(11, 1)`，修完本區 4 個單字後融化開啟）


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `word_snow` | 發光的雪堆（紅 `?`） | `(3, 2)` | word | `snow` |
| `word_pine` | 掛滿冰晶的小松樹（紅 `?`） | `(16, 2)` | word | `pine` |
| `word_deer` | 被雪卡住的小馴鹿（紅 `?`） | `(16, 5)` | word | `deer` |
| `word_ice` | 湖邊的大冰塊（紅 `?`） | `(6, 8)` | word | `ice` |
| `mini_seal` | Baby Seal（小海豹，藍 `!`） | `(16, 7)` | mini | — |
| `npc_snowman` | Friendly Snowman（雪人守衛） | `(10, 2)` | NPC | — |

* **解完後的變化**：
小馴鹿脫困後原地開心地跳躍；4 個單字都修好後，一道溫暖金光射向 `(11, 1)` 的冰門 `G`，冰層碎裂融化，露出通往山頂的入口。
* **所有對話**：
* **Friendly Snowman（未解完）**: `"The ice gate is frozen shut. Fix four words by the lake!"`
* **Friendly Snowman（解完後）**: `"The ice melts! Frost Yeti waits inside the palace!"`
* **Little Deer（修好 `deer` 後）**: `"Thank you, Bear! Frost Yeti is not mean, just very cold!"`
* **Baby Seal（支線）**: `"Arf! Help me sort what is hot and what is cold!"`



---

### 區域三：Yeti's Palace（雪人冰宮）

* **氣氛描述**：閃閃發亮的冰藍色石頭宮殿，兩排對稱的冰柱映著星光，中央站著毛茸茸的大雪人，後方放著一個巨大的蝴蝶結禮物盒。

```text
XXXXXXXXXXXXXXXXXXXX
XXSSSSSSSSSSSSSSSSXX
XSSSPSSSSSSSSSSPSSSX
XSSSSSSSSSSSSSSSSSSX
XSSSPSSSSSSSSSSPSSSX
XSSSSSSSSSSSSSSSSSSX
XSSSPSSSSSSSSSSPSSSX
XSSSSSSSSSSSSSSSSSSX
XXSSSSSSS==SSSSSSSXX
XXXSSSSSS==SSSSSSXXX
XXXXXXXXXEXXXXXXXXXX

```

* **出口列表**：
* `(9, 10)` → 返回 **Frozen Lake** `(11, 2)`


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `boss_yeti` | Frost Yeti（魔王，紅 `?`） | `(9, 3)` | boss | `scarf`, `glove`, `soup` |
| `word_gift` | 大禮物盒（打贏魔王後出現紅 `?`） | `(9, 1)` | word | `gift` |
| `npc_crow_4` | Letter Crow（加油夥伴） | `(7, 7)` | NPC | — |
| `mini_fox` | Snow Fox（白雪狐狸，藍 `!`） | `(13, 7)` | mini | — |

* **解完後的變化**：
打贏三回合後，Frost Yeti 停止發抖並退到 `(11, 3)` 讓出路；修好 `gift` 後，禮物盒打開飛出一條大圍巾繞在雪人脖子上，冰宮轉為溫暖的柔光色調，進入第 3 章過關慶祝畫面。
* **所有對話**：
* **Letter Crow（進場）**: `"There is Frost Yeti! You are so brave, Bear!"`
* **Frost Yeti（開戰前）**: `"Brr! I need warm words! Can you spell them?"`
* **Frost Yeti（每回合答對）**: `"Ooh! That word feels so warm!"`
* **Frost Yeti（戰敗後）**: `"You win, Bear! I am sorry. I just feel so cold."`
* **Frost Yeti（打開禮物後）**: `"A warm scarf for me? Thank you, Bear! Let us have cocoa!"`
* **Snow Fox（支線）**: `"Hi Bear! Match the snowballs that sound the same!"`



---

## 3. 新的單字表（共 12 個主線單字）

| 編號 | 單字 | 所在區域 | 缺幾個字母 | 題目顯示 | 建議干擾字母（確保不組成他字） |
| --- | --- | --- | --- | --- | --- |
| 1 | `coat` | Pine Village | 1 | `c_at` | `e`, `i`, `u` |
| 2 | `sock` | Pine Village | 1 | `so_k` | `b`, `d`, `p` |
| 3 | `sled` | Pine Village | 1 | `sl_d` | `a`, `o`, `u` |
| 4 | `fire` | Pine Village | 1 | `fi_e` | `b`, `d`, `k` |
| 5 | `snow` | Frozen Lake | 1 | `sn_w` | `a`, `e`, `u` |
| 6 | `pine` | Frozen Lake | 1 | `pi_e` | `b`, `d`, `g` |
| 7 | `deer` | Frozen Lake | 1 | `d_er` | `a`, `i`, `u` |
| 8 | `ice` | Frozen Lake | 1 | `i_e` | `b`, `f`, `g` |
| 9 | `scarf` | Yeti's Palace（魔王第 1 題） | 2 | `sc__f` | 正解 `a, r`；干擾 `e, k` |
| 10 | `glove` | Yeti's Palace（魔王第 2 題） | 2 | `gl__e` | 正解 `o, v`；干擾 `u, k` |
| 11 | `soup` | Yeti's Palace（魔王第 3 題） | 2 | `s__p` | 正解 `o, u`；干擾 `e, k` |
| 12 | `gift` | Yeti's Palace（結局禮物） | 2 | `g__t` | 正解 `i, f`；干擾 `e, k` |

---

## 4. 三個新的支線小遊戲

### 小遊戲 1：Dress the Penguin（幫企鵝穿衣服）

* **位置**：Pine Village（Chilly Penguin）
* **玩法**：畫面上有一隻發抖的小企鵝，旁邊放著冬季衣物。語音會說出要穿什麼衣物在身體的哪個部位，玩家把對的衣物拖到企鵝身上對應的位置，穿上去企鵝就會開心拍拍翅膀。
* **操作方式**：拖曳衣物到企鵝的頭、手、腳或身體。
* **每回合英文語音**：
* `"Put the hat on my head!"`
* `"Put the coat on my body!"`
* `"Put the glove on my hand!"`
* `"Put the sock on my foot!"`


* **學到的單字**：身體部位 `head, body, hand, foot`（搭配複習衣物單字）。
* **需畫像素圖**：大版正面小企鵝（未穿衣與開心兩種表情），衣物直接沿用主線圖。

### 小遊戲 2：Hot or Cold?（冰火分一分）

* **位置**：Frozen Lake（Baby Seal）
* **玩法**：畫面左邊是冒著橘光的壁爐（`HOT`），右邊是藍白色的冰塊區（`COLD`）。中間跳出一個物品並念出英文，玩家判斷它是熱的還是冷的，拖進對應區域。
* **操作方式**：拖曳物品到左邊或右邊大區域。
* **每回合英文語音**：
* `"Fire! Is it hot or cold?"`（答對時念 `"Yes! Fire is hot!"`）
* `"Ice! Is it hot or cold?"`（答對時念 `"Yes! Ice is cold!"`）
* `"Soup! Is it hot or cold?"`
* `"Snow! Is it hot or cold?"`


* **學到的單字**：溫度相反詞 `hot, cold`（搭配複習 `fire, sun, soup, ice, snow`）。
* **需畫像素圖**：大壁爐圖示、大冰山圖示；物品直接沿用第 2、3 章單字圖。

### 小遊戲 3：Snowball Rhymes（雪球押韻配對）

* **位置**：Yeti's Palace（Snow Fox）
* **玩法**：上方有一顆大雪球，裡面畫著一個前幾章學過的單字圖（例如 `cat`）；下方有 2～3 顆小雪球（例如 `hat`、`dog`）。語音念出所有雪球的字，玩家點出「念起來尾音一樣（押韻）」的那一顆。這是 4～5 歲最棒的英語語音覺識（Rhyming）訓練。
* **操作方式**：純點擊（點中兩顆雪球會滾在一起變成小雪人）。
* **每回合英文語音**：
* `"Cat! Which word sounds like cat?"`（答對時念 `"Cat and hat!"`）
* `"Coat! Which word sounds like coat?"`（答對時念 `"Coat and boat!"`）
* `"Snow! Which word sounds like snow?"`（答對時念 `"Snow and crow!"`）


* **學到的單字**：押韻音組（`-at`, `-oat`, `-ow`），並串聯複習第 1～3 章的單字。
* **需畫像素圖**：雪球外框底圖、配對成功變身的小雪人圖，物品圖全數沿用前幾章素材。

---

## 5. 需要新畫的像素角色和物件清單

**角色（Characters）**

* **Frost Yeti（冰霜雪人）**：毛茸茸的雪白色大雪人，有淺藍色臉頰與圓圓的大眼睛，頭頂有兩隻可愛小彎角（結局會多一條圍巾版本）。
* **Guide Husky（領路哈士奇）**：灰白相間的毛茸茸雪橇犬，戴著紅色保暖項圈，尾巴翹高高。
* **Chilly Penguin（小企鵝）**：圓滾滾的黑白小企鵝，橘色小嘴巴，冷得微微縮著翅膀。
* **Little Deer（小馴鹿）**：淺棕色小鹿，頭上有可愛小鹿角，鼻子紅通通的。
* **Baby Seal（小海豹）**：雪白圓胖的小海豹，有著大大的黑眼睛和短短的小鰭。
* **Friendly Snowman（雪人守衛）**：兩層白雪球疊成的小雪人，有胡蘿蔔鼻子、樹枝手臂和藍色毛帽。
* **Snow Fox（白雪狐狸）**：全身雪白、尾巴蓬鬆如雲朵的小狐狸，耳尖帶一點點淺灰。

**物件（Objects，16×16 像素圖）**

* **coat**：厚實的紅色冬季連帽大衣，袖口有白色毛邊。
* **sock**：紅綠條紋的溫暖長筒毛線襪。
* **sled**：棕色木頭雪橇，底部有彎曲的銀色滑板。
* **fire**：橘黃色跳動的溫暖營火，底下架著兩根交叉木頭。
* **snow**：蓬鬆潔白的小雪堆，上方飄著兩片淺藍色雪花。
* **pine**：深綠色層層疊疊的三角形松樹，樹梢積著白雪。
* **deer**：迷你版棕色馴鹿頭像（用於單字題庫與單字本）。
* **ice**：半透明淺藍色方塊冰，邊緣有白色反光。
* **scarf**：紅白相間的長毛線圍巾，兩端有流蘇。
* **glove**：暖黃色連指毛線手套，手腕處有白色羅紋邊。
* **soup**：白色陶瓷大碗，裝著金黃色濃湯，上方冒出兩條白熱氣。
* **gift**：天藍色正方形大禮物盒，綁著大大的紅色蝴蝶結。