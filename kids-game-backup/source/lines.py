# 列出 Bear's Word Quest 所有會念的英文句子 → bear_voice_lines.tsv（id、role、text、say）
import re, hashlib, csv, json, sys
src=open('/home/claude/bear-quest/src.html',encoding='utf-8').read()
L={}   # text -> role
def add(text, role='narrator'):
    text=text.replace("\\'","'")
    if text not in L: L[text]=role
WHO_ROLE={'bear':'bear','owl':'owl','crow':'crow','cat':'animal','dog':'animal','frog':'animal','fish':'animal','duck':'animal','bird':'animal','lcrab':'animal',
  'butterfly':'animal','bunny':'bunny','chef':'bunny','pig':'pig','otter':'otter','ccrab':'captain','turtle':'turtle','parrot':'parrot','sign':'narrator'}
# 1) 對話 [['who','text']]
for who,q,text in re.findall(r"\[\s*'(\w+)'\s*,\s*(['\"])((?:(?!\2)[^\\]|\\.)*)\2\s*\]", src):
    if who in WHO_ROLE and len(text)>2: add(text, WHO_ROLE[who])
# 2) 小遊戲角色的開場／結束（SIDE）
for m in re.finditer(r"(\w+):\{ who:'(\w+)', first:\[(.*?)\], after:'((?:[^'\\]|\\.)*)', again:'((?:[^'\\]|\\.)*)' \}", src):
    role=WHO_ROLE[m.group(2)]
    for t in re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(3)): add(t, role)
    add(m.group(4), role);
    if m.group(5): add(m.group(5), role)
for t in re.findall(r"taunts:\[(.*?)\]", src):
    for x in re.findall(r"'((?:[^'\\]|\\.)*)'", t): add(x, 'crow' if 'Caw' in x else 'captain')
for n in (2,3,4): add(f'There are {n} words to fix. Look for the red question marks!','owl')
# 3) 固定的 say('...')
for t in re.findall(r"say\('((?:[^'\\]|\\.)*)'", src): add(t)
cap=lambda w:w[0].upper()+w[1:]
spell=lambda w:', '.join(c.upper() for c in w)
NUM=['one','two','three','four','five','six','seven','eight','nine']
m=re.search(r"const ALL_SPR = \{(.*?)\};", src, re.S); PIC=re.findall(r"(\w+):'", m.group(1))
m=re.search(r"const ALL_WORDS = \[(.*?)\];", src, re.S); ALLW=re.findall(r"'(\w+)'", m.group(1))+NUM
TWO=set(re.findall(r"words:\[([^\]]*)\]", src)) ; TWOW=set(w for g in TWO for w in re.findall(r"'(\w+)'",g))|{'crown'}
COL=['red','orange','yellow','green','blue','purple','pink']; SH=['circle','square','triangle','star','heart']
art=lambda w:'an' if w[0] in 'aeiou' else 'a'
add('My word book.'); add('Fix words to fill your word book!')
# 4) 拼字
for w in PIC:
    add(f'{cap(w)}. What letter is missing?'); add(f'{cap(w)}. Which two letters are missing?') if w in TWOW else None
    add(f'{spell(w)}. {cap(w)}!')
for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ': add(f'{c}!'); add(f"That's {c}. Try again!")
# 5) 單字本、新單字
for w in ALLW: add(f'{cap(w)}. {spell(w)}. {cap(w)}.'); add(f'{cap(w)}!')
for n,t in ((1,'The Letter Crow'),(2,"The Pirate Crab's Cove")): add(f'Chapter {NUM[n-1]}. {t}.'); add(f'Chapter {NUM[n-1]} clear! Great job!')
# 6) 小遊戲
for c in COL:
    add(f'Paint this flower {c}.'); add(f'{cap(c)}! Pretty!'); add(f'Find the {c} butterfly.'); add(f'That one is {c}.'); add(f'You found the {c} butterfly!')
    for d in COL:
        if d!=c: add(f"That's {d}. Find {c}.")
for s in SH:
    add(f'Put the {s} in the {s} hole.'); add(f'This is {art(s)} {s}.'); add(f'{cap(art(s))} {s}! It fits!'); add(f"That's the {s} hole.")
    for c in COL: add(f'Which one is the {c} {s}?'); add(f"That's {art(c)} {c} {s}."); add(f'Yes! The {c} {s}!')
for item in ('cake','apple','cup'):
    for a in range(1,5):
        for b in range(1,5):
            add(f"{cap(NUM[a-1])} {item if a==1 else item+'s'} and {NUM[b-1]} more. How many {item}s?")
for a in range(1,5):
    for b in range(1,5): add(f'{cap(NUM[a-1])} plus {NUM[b-1]} is {NUM[a+b-1]}!')
for n in range(1,10): add(f"That's {NUM[n-1]}. Count again!")
OPP={'big':'small','small':'big','tall':'short','short':'tall'}
for adj,item in [('big','crab'),('small','crab'),('big','fish'),('small','fish'),('big','boat'),('small','boat'),('tall','tree'),('short','tree')]:
    add(f'Tap the {adj} {item}!'); add(f'That {item} is {OPP[adj]}. Find the {adj} one!'); add(f'Yes! That {item} is {adj}!')
for w in PIC:
    add(f'{cap(w)}! Which chest?'); add(f'{w[0].upper()} is for {w}!'); add(f'{cap(w)} starts with {w[0].upper()}. Try again!')
for n in range(1,10): add(f'You have {n} word{"s" if n>1 else ""}!') if False else None
# 輸出
rows=[]
for text,role in L.items():
    i='b'+hashlib.sha1((role+'|'+text).encode()).hexdigest()[:8]
    rows.append((i,role,text,text))
with open(sys.argv[1],'w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f,delimiter='\t'); w.writerow(['id','role','text','say']); w.writerows(rows)
json.dump({t:i for i,r,t,_ in rows}, open(sys.argv[2],'w'), ensure_ascii=False, separators=(',',':'))
from collections import Counter; print(len(rows), Counter(r for _,r,_,_ in rows))
