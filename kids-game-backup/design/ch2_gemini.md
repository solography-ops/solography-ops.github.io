已確認所有設計限制：

* **操作與友善度**：僅使用點擊與拖曳、大按鈕、無失敗與 Game Over、答錯僅晃動提示，單區 3～5 分鐘、整章 10～15 分鐘。
* **單字與選項**：全為 3～5 字母具體名詞（可畫成 16×16 像素圖），避開第 1 章已用單字，且干擾字母不會拼出其他合法英文單字。
* **對話與地圖**：全英文簡單現在式、每句 12 字以內；地圖嚴格遵守 20×11 字元規格，物件皆置於可走格且鄰近有路。

---

## 1. 第 2 章故事大綱與結局

**章節名稱：Chapter 2: The Pirate Crab's Cove（螃蟹船長的海灣）**

* **故事大綱**：
1. 成為好朋友的 Letter Crow 飛來找小熊求救，說海邊的 Sunny Harbor 出事了。
2. 一隻愛亮晶晶東西的 **Captain Crab（螃蟹船長）**，以為英文單字是發光的寶藏，把港口和沙灘上的單字字母全夾走了。
3. 沒有了字母，港口的船出不了海、麵包店也開不了門，沙灘上的動物們都好困擾。
4. 小熊先在 Sunny Harbor 幫水手與居民修好 4 個單字，接著沿著海岸前往 Shell Beach。
5. 在 Shell Beach，小熊修好 4 個單字並找回開啟石門的鑰匙，打開通往海盜洞穴的大門。
6. 進入 Crab's Cave 後，小熊和螃蟹船長展開三回合的「單字對決」，每回合要補齊 2 個缺掉的字母。


* **結局**：
螃蟹船長輸了以後垂頭喪氣，說牠其實只是想要一個「閃亮亮的秘密寶藏」。小熊修好洞穴深處寶箱的最後一個單字 `crown`，打開寶箱分了一頂閃亮小皇冠給牠，螃蟹船長開心地笑了，並送給小熊一張通往「雪山王國（第 3 章）」的藏寶圖。

---

## 2. 三個區域設計

### 區域一：Sunny Harbor（陽光港口）

* **氣氛描述**：陽光明媚的海邊小鎮，有紅屋頂麵包店、木頭碼頭與湛藍海水，充滿出發去冒險的輕快感。

```text
TTTTTTTTTTTTTTTTTTTT
T..RRR...RRR.......T
T..hdh...hdh..,,,..T
T...=.....=...,,,..T
T...===========....T
T...=.........=====E
T...=..,,,....=....T
T...======....=....T
T........=....=....T
TWWWWW...=....=WWWWT
TWWWWWWWWWWWWWWWWWWT

```

* **出口列表**：
* `(19, 5)` → 通往 **Shell Beach** `(1, 5)`（需修完本區 4 個單字，水手水獺才會讓開）


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `npc_crow_1` | Letter Crow（帶路夥伴） | `(4, 4)` | NPC | — |
| `word_cake` | 麵包店招牌蛋糕（紅 `?`） | `(4, 3)` | word | `cake` |
| `word_milk` | 門口的牛奶瓶（紅 `?`） | `(10, 3)` | word | `milk` |
| `word_boat` | 碼頭邊的小木船（紅 `?`） | `(9, 9)` | word | `boat` |
| `word_bell` | 港口的銅鐘（紅 `?`） | `(14, 9)` | word | `bell` |
| `mini_baker` | Baker Bunny（麵包師兔子，藍 `!`） | `(15, 2)` | mini | — |
| `npc_otter` | Sailor Otter（水手水獺） | `(18, 5)` | NPC | — |

* **解完後的變化**：
修完 4 個單字後，港口的銅鐘發出「叮噹」聲、小船開始在水面輕輕搖晃，Sailor Otter 會往旁邊退一格到 `(18, 4)`，讓出通往 Shell Beach 的路。
* **所有對話**：
* **Letter Crow（開場）**: `"Captain Crab takes our words! Please help Sunny Harbor!"`
* **Sailor Otter（未解完）**: `"The beach is ahead. Fix four words first, Bear!"`
* **Sailor Otter（解完後）**: `"Great job, Bear! The road to Shell Beach is open!"`
* **Baker Bunny（支線）**: `"Hi Bear! Help me count treats for my shop!"`



---

### 區域二：Shell Beach（貝殼海灘）

* **氣氛描述**：開闊的海岸草地與潮池，四處散落著貝殼與漂流木，東北角有一座被鎖住的古老石門，透出神祕的冒險氣息。

```text
TTTTTTTTTTTTTTXEXXTT
T..,,,....T...XGX..T
T..,,,....T....=...T
T.........F....=...T
T...======F....=...T
E===..........=====T
T.....,,,.....=....T
T.....,,,..====....T
T...WWWW...=.......T
T..WWWWWW..=...,,,.T
TWWWWWWWWWWWWWWWWWWT

```

* **出口列表**：
* `(0, 5)` → 返回 **Sunny Harbor** `(18, 5)`
* `(15, 0)` → 通往 **Crab's Cave** `(9, 9)`（`G` 大門位於 `(15, 1)`，修完本區 4 個單字後自動開啟）


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `word_sun` | 太陽遮陽傘（紅 `?`） | `(4, 2)` | word | `sun` |
| `word_crab` | 被困在泡泡裡的小螃蟹（紅 `?`） | `(8, 6)` | word | `crab` |
| `word_box` | 半埋在土裡的木箱（紅 `?`） | `(13, 8)` | word | `box` |
| `word_key` | 閃閃發光的鑰匙（紅 `?`） | `(17, 3)` | word | `key` |
| `mini_turtle` | Artist Turtle（海龜爺爺，藍 `!`） | `(16, 9)` | mini | — |
| `npc_sign` | 石門旁的指示牌 | `(14, 2)` | NPC | — |

* **解完後的變化**：
小螃蟹從泡泡裡跳出來開心揮螯；修好 `key` 後，一把金色大鑰匙飛向 `(15, 1)` 的石門 `G`，石門發出轟隆聲打開變成可走的通道。
* **所有對話**：
* **Stone Sign（未解完）**: `"The cave gate is locked. Find four words on the beach."`
* **Stone Sign（解完後）**: `"The key works! Captain Crab is inside the cave!"`
* **Little Crab（修好 `crab` 後）**: `"Thank you, Bear! Captain Crab loves shiny things!"`
* **Artist Turtle（支線）**: `"Look at these shells! Can you find big and small?"`



---

### 區域三：Crab's Cave（螃蟹寶藏洞穴）

* **氣氛描述**：點著微光火把的地下石洞，兩側有地下湖與古老石柱，正中央站著戴海盜帽的螃蟹船長，後方是一個發光的金色寶箱。

```text
XXXXXXXXXXXXXXXXXXXX
XWWSSSSSSSSSSSSSSWWX
XWSSSPSSSSSSSSPSSSWX
XSSSSSSSSSSSSSSSSSSX
XSSSPSSSSSSSSSSPSSSX
XSSSSSSSSSSSSSSSSSSX
XSSSPSSSSSSSSSSPSSSX
XWSSSSSSSSSSSSSSSSWX
XWWSSSSSS==SSSSSSWWX
XWWWSSSSS==SSSSSWWWX
XXXXXXXXXEXXXXXXXXXX

```

* **出口列表**：
* `(9, 10)` → 返回 **Shell Beach** `(15, 2)`


* **物件列表**：

| id | 角色 / 物品 | 座標 | 類型 | 對應單字 |
| --- | --- | --- | --- | --- |
| `boss_crab` | Captain Crab（魔王，紅 `?`） | `(9, 3)` | boss | `ring`, `drum`, `lamp` |
| `word_crown` | 金色大寶箱（打贏魔王後出現紅 `?`） | `(9, 1)` | word | `crown` |
| `npc_crow_2` | Letter Crow（加油夥伴） | `(7, 7)` | NPC | — |
| `mini_parrot` | Pirate Parrot（海盜鸚鵡，藍 `!`） | `(13, 7)` | mini | — |

* **解完後的變化**：
打贏 Captain Crab 的三回合對決後，牠的海盜帽會跳起來，原本擋在寶箱前的牠會讓開到 `(11, 3)`；修好寶箱的 `crown` 後，寶箱打開噴出星星特效，洞穴變得明亮，出現慶祝畫面與通往下一章的藏寶圖。
* **所有對話**：
* **Letter Crow（進場）**: `"There is Captain Crab! You can do it, Bear!"`
* **Captain Crab（開戰前）**: `"Aha! These words are my shiny treasure! Try to win!"`
* **Captain Crab（每回合答對）**: `"Whoa! You know your letters!"`
* **Captain Crab（戰敗後）**: `"You win, Bear! I just want a shiny treasure too."`
* **Captain Crab（打開寶箱後）**: `"A crown for me? Thank you, friend! Take this map!"`
* **Pirate Parrot（支線）**: `"Squawk! Sort the treasure by the first letter!"`



---

## 3. 新的單字表（共 12 個主線單字）

| 編號 | 單字 | 所在區域 | 缺幾個字母 | 題目顯示 | 建議干擾字母（確保不組成他字） |
| --- | --- | --- | --- | --- | --- |
| 1 | `cake` | Sunny Harbor | 1 | `ca_e` | `b`, `h`, `j` |
| 2 | `milk` | Sunny Harbor | 1 | `m_lk` | `a`, `e`, `o` |
| 3 | `boat` | Sunny Harbor | 1 | `b_at` | `m`, `p`, `k` |
| 4 | `bell` | Sunny Harbor | 1 | `be_l` | `d`, `f`, `g` |
| 5 | `sun` | Shell Beach | 1 | `su_` | `d`, `f`, `k` |
| 6 | `crab` | Shell Beach | 1 | `cr_b` | `e`, `o`, `u` |
| 7 | `box` | Shell Beach | 1 | `b_x` | `a`, `e`, `i` |
| 8 | `key` | Shell Beach | 1 | `k_y` | `a`, `i`, `u` |
| 9 | `ring` | Crab's Cave（魔王第 1 題） | 2 | `r__g` | 正解 `i, n`；干擾 `a, p` |
| 10 | `drum` | Crab's Cave（魔王第 2 題） | 2 | `d__m` | 正解 `r, u`；干擾 `a, p` |
| 11 | `lamp` | Crab's Cave（魔王第 3 題） | 2 | `l__p` | 正解 `a, m`；干擾 `o, t` |
| 12 | `crown` | Crab's Cave（結局寶箱） | 2 | `cr__n` | 正解 `o, w`；干擾 `a, p` |

---

## 4. 三個新的支線小遊戲

### 小遊戲 1：Bakery Counter（點心鋪數數看）

* **位置**：Sunny Harbor（Baker Bunny）
* **玩法**：兔子說出客人要的數量與點心，畫面下方有滿滿的點心架，玩家要把正確數量的點心放到盤子上，每放一個語音就會數 `"One! Two! Three!"`。
* **操作方式**：點擊或拖曳點心到盤子裡，放夠數量自動過關（放超過會輕輕彈回）。
* **每回合英文語音**：
* `"Give me three cakes, please!"`
* `"Give me two cups of milk!"`
* `"Give me five apples, please!"`


* **學到的單字**：數字 `one, two, three, four, five`（搭配複習 `cake, milk, apple, cup`）。
* **需畫像素圖**：木頭托盤、16×16 點心圖（蛋糕、牛奶、蘋果、杯子，可沿用主線圖）。

### 小遊戲 2：Big & Small Beach（海灘比大小）

* **位置**：Shell Beach（Artist Turtle）
* **玩法**：沙灘上出現 2～3 個同一種物品，但大小或冷熱明顯不同（例如一大一小兩隻螃蟹、一高一矮兩棵樹），聽語音點出正確的那一個。
* **操作方式**：純點擊（大按鈕）。
* **每回合英文語音**：
* `"Tap the big crab!"`
* `"Tap the small fish!"`
* `"Tap the tall tree!"`
* `"Tap the short tree!"`


* **學到的單字**：形容詞相反詞 `big, small, tall, short`。
* **需畫像素圖**：大／小版本的螃蟹、魚、船、貝殼，以及高／矮版本的棕櫚樹。

### 小遊戲 3：Letter Chest（海盜字母寶箱）

* **位置**：Crab's Cave（Pirate Parrot）
* **玩法**：畫面上有兩個大寶箱，上面分別寫著大大的開頭字母（例如 `B` 和 `S`）。中間跳出一個單字物品並念出英文（如 `"Boat!"`），玩家要把它拖進開頭字母一樣的寶箱。這是為 4～5 歲孩子設計的「自然發音（Phonics）啟蒙」。
* **操作方式**：拖曳物品進寶箱。
* **每回合英文語音**：
* `"Boat! Which chest?"`（答對時念 `"B is for boat!"`）
* `"Sun! Which chest?"`（答對時念 `"S is for sun!"`）
* `"Cake! Which chest?"`（答對時念 `"C is for cake!"`）


* **學到的單字**：強化第 1、2 章單字的字首發音（`B, C, D, K, M, S`）。
* **需畫像素圖**：刻有大寫字母的木頭寶箱（開啟與關閉兩個狀態），物品圖直接沿用第 1、2 章單字圖。

---

## 5. 需要新畫的像素角色和物件清單

**角色（Characters）**

* **Captain Crab（螃蟹船長）**：鮮紅色大螃蟹，頭戴黑色海盜帽（上面畫著一個白色字母 A），舉著兩隻大螯。
* **Sailor Otter（水手水獺）**：棕色可愛水獺，戴著白色水手小帽、繫著藍白條紋領巾。
* **Baker Bunny（麵包師兔子）**：白色垂耳兔，戴著高高的白色廚師帽，圍著粉紅色圍裙。
* **Artist Turtle（海龜爺爺）**：綠色海龜，背上有彩色貝殼裝飾，戴著圓框小眼鏡。
* **Pirate Parrot（海盜鸚鵡）**：亮綠色與黃色羽毛的鸚鵡，一隻眼睛戴著可愛的黑色眼罩。
* **Little Crab（小螃蟹）**：橘紅色迷你螃蟹，被困在半透明的淺藍色大泡泡裡。

**物件（Objects，16×16 像素圖）**

* **cake**：白色奶油底、上面有一顆紅草莓的小蛋糕。
* **milk**：透明玻璃牛奶瓶，裡面裝滿白色牛奶，瓶口有藍色蓋子。
* **boat**：棕色木頭小船，插著一面白色三角形小帆。
* **bell**：閃亮的黃色大銅鐘，上方有紅色蝴蝶結或木頭掛架。
* **sun**：笑瞇瞇的金黃色太陽（地圖上表現為印有太陽圖案的紅白遮陽傘）。
* **box**：咖啡色木頭方箱，四邊有深色木框。
* **key**：復古造型的金黃色大鑰匙，握把是圓形的。
* **ring**：金色戒環，上方鑲著一顆閃亮藍色寶石。
* **drum**：紅白條紋圓筒鼓，旁邊交錯放著兩根小鼓棒。
* **lamp**：阿拉丁風格的金色神燈，壺口飄出一點點微光。
* **crown**：鑲著紅、藍寶石的閃亮黃金小皇冠。
* **Treasure Chest（大寶箱）**：金色包邊的深棕色海盜大寶箱（需畫關閉與打開兩張）。