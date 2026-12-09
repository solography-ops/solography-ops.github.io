# 熊熊的單字大冒險 Bear's Word Quest：把英文台詞做成 mp3（edge-tts）。由「產生熊熊語音.bat」或「試聽熊熊聲音.bat」執行。
import argparse, asyncio, csv, zipfile
from pathlib import Path
import edge_tts

# 角色聲音設定（rate 語速、pitch 音高）— 想換聲音就改這裡，再點「試聽熊熊聲音.bat」聽聽看
VOICE_CONFIG = {
    "narrator": {"voice": "en-US-AvaNeural",         "rate": "-12%", "pitch": "+0Hz"},   # 旁白、題目
    "bear":     {"voice": "en-US-AnaNeural",         "rate": "-8%",  "pitch": "+0Hz"},   # 熊熊（小朋友的聲音）
    "owl":      {"voice": "en-US-AndrewNeural",      "rate": "-12%", "pitch": "-4Hz"},   # 貓頭鷹爺爺
    "crow":     {"voice": "en-US-BrianNeural",       "rate": "+0%",  "pitch": "+10Hz"},  # 烏鴉
    "animal":   {"voice": "en-US-JennyNeural",       "rate": "-5%",  "pitch": "+30Hz"},  # 小動物們
    "bunny":    {"voice": "en-US-EmmaNeural",        "rate": "-5%",  "pitch": "+15Hz"},  # 兔子、兔子麵包師
    "pig":      {"voice": "en-US-AndrewNeural",      "rate": "-5%",  "pitch": "+20Hz"},  # 小豬
    "otter":    {"voice": "en-US-BrianNeural",       "rate": "-5%",  "pitch": "+20Hz"},  # 水手水獺
    "captain":  {"voice": "en-GB-RyanNeural",        "rate": "-8%",  "pitch": "-6Hz"},   # 螃蟹船長
    "turtle":   {"voice": "en-US-ChristopherNeural", "rate": "-18%", "pitch": "-8Hz"},   # 海龜爺爺
    "parrot":   {"voice": "en-US-AriaNeural",        "rate": "+5%",  "pitch": "+35Hz"},  # 鸚鵡
}
HERE = Path(__file__).resolve().parent

async def one(sem, row, out, force=False):
    if not force and out.exists() and out.stat().st_size > 0: return ("skip", row["id"])
    cfg = VOICE_CONFIG.get(row["role"].strip(), VOICE_CONFIG["narrator"])
    async with sem:
        for k in range(3):
            try:
                await edge_tts.Communicate(row["say"].strip(), cfg["voice"], rate=cfg["rate"], pitch=cfg["pitch"]).save(str(out))
                print("OK  ", out.name, row["role"]); return ("ok", row["id"])
            except Exception as e:
                if k == 2: print("FAIL", row["id"], e); return ("fail", row["id"])
                await asyncio.sleep(2)

async def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--sample", action="store_true"); a = ap.parse_args()
    rows = list(csv.DictReader(open(HERE/"bear_voice_lines.tsv", encoding="utf-8-sig", newline=""), delimiter="\t"))
    sem = asyncio.Semaphore(4)
    if a.sample:
        d = HERE/"sample"; d.mkdir(exist_ok=True); seen = set(); jobs = []
        for r in rows:
            if r["role"] not in seen: seen.add(r["role"]); jobs.append(one(sem, r, d/f'{r["role"]}_{r["id"]}.mp3', True))
    else:
        d = HERE/"voice"; d.mkdir(exist_ok=True); jobs = [one(sem, r, d/f'{r["id"]}.mp3') for r in rows]
    res = await asyncio.gather(*jobs)
    bad = [i for s, i in res if s == "fail"]
    print(f"\n完成 {sum(s=='ok' for s,_ in res)} 句，跳過 {sum(s=='skip' for s,_ in res)} 句，失敗 {len(bad)} 句", ("：" + ", ".join(bad)) if bad else "")
    if bad: print("（再點兩下一次 bat，會只補做失敗的句子）")
    if not a.sample and not bad:
        with zipfile.ZipFile(HERE/"bear_voice.zip", "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(d.glob("*.mp3")): z.write(f, f"voice/{f.name}")
        print("已經打包好 bear_voice.zip")

asyncio.run(main())
