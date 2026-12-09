# Bear's Word Quest（熊熊的單字大冒險）備份

給妹妹若涵的英文拼字冒險遊戲。熊熊原畫：若涵；遊戲設計與製作：葛立康（仙人掌爸爸）。© 2026 葛立康 · CC BY-NC-ND 4.0

這個分支（`bear-word-quest-backup`）只放備份，不影響 GitHub Pages 上的仙人掌勇者（main 分支）。

- `stable/`：每個大功能完成後的穩定版（單一 HTML，直接用瀏覽器打開就能玩）
  - v0.1 繪本版第 1 章（已改方向）
  - v0.2 像素冒險、點地圖移動、補缺字母
  - v0.3 加入 4 個小遊戲
  - v0.4 32 格高解析度地圖、溫暖配色
  - v0.5 角色和物品全部 32×32 原生像素重畫
  - v0.7 換成 edge-tts 預錄的 mp3 語音（682 句，mp3 放在網站的 bear-word-quest/voice/）
  - v0.6.1 修正：iPad 玩到一半沒聲音；拼完的字中途離開要重拼
  - v0.6 第 2 章「螃蟹船長的海灣」：3 個區域、12 個新單字、3 個新小遊戲（加法、比大小、字首寶箱）
- `source/`：原始碼（`src.html` 裡的 `__BEAR_IMG__` 會換成若涵熊熊原畫的 base64）、32×32 美術、小遊戲模組、熊熊原畫
- `design/`：Gemini 設計的第 2、3 章關卡
- `tests/`：Playwright 自動通關測試（`quest2.py` 一路打到第 2 章通關）
- `source/avoid.py`：產生「干擾字母不會拼出別的字」的對照表
- `voice-tools/`：配音工具（TSV、make_bear_voice.py、bat）；`source/lines.py` 會從遊戲原始碼列出所有台詞
