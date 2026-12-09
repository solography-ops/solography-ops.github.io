/* ---------- 地圖與關卡資料（每一章都用同一套格式） ---------- */
// . 地面  , 花／貝殼  = 路／木棧道  T 樹／棕櫚樹  W 水  R 屋頂  h 牆  d 門  F 籬笆  G 大門  S 石地  X 石牆／岩石  P 柱子／火把  E 出口
const SCREENS = {
  village:{ ch:1, name:'Bear Village', theme:'grass', gateFlag:'gate', map:[
    "TTTTTTTTTTTTTTTTTTTT","T..RRR......RRR...,T","T..hdh.,....hdh....T","T...=.........=....T","T,..===============G",
    "T......=...........T","T..FFFF=FFF....WW..T","T..F,,,.,,F...WWWW.T","T..F,,,,,,F....WW..T","T..FFFFFFFF.....,..T","TTTTTTTTTTTTTTTTTTTT"],
    exits:[{x:19,y:4,to:'forest',tx:1,ty:4,need:'gate'}],
    allWords:{ flag:'gate', door:true, lines:[['owl','Hoo hoo! You fixed every word in the village!'],['owl','I will open the gate. The Letter Crow flew into the forest. Go get those letters back!']] },
    quest(){ if(!S.flags.introDone) return ['owl','Talk to Owl']; return wordsQuest('Fix the words') || ['owl','Go to the forest!']; } },
  forest:{ ch:1, name:'Slime Forest', theme:'grass', map:[
    "TTTTTTTTTTTTTTTTTTTT","TTT,.TTTT..TTT.,TTTT","T..,..T,.....T.....T","TTWWTTT.TTTTTTTTTTTT","E==================E",
    "TTTTTTTWWTTTTTTTTTTT","T.....TT...,..TT...T","TT..,.....TTT.....TT","T...TT.........,...T","TTT...TTT..T...TTTTT","TTTTTTTTTTTTTTTTTTTT"],
    exits:[{x:0,y:4,to:'village',tx:18,ty:4},{x:19,y:4,to:'tower',tx:1,ty:4}],
    enter:[['bear','Oh no! The crow turned the animals into slimes!'],['bear','I will fix their words and save them.']],
    allWords:{ flag:'forestClear', lines:[['bear','The animals are safe! Now I need to open the shape door.']] },
    quest(){ return wordsQuest('Save the animals','slime') || (!S.done.sdoor ? ['sdoor','Open the shape door!'] : ['crow','Go to the tower!']); } },
  tower:{ ch:1, name:"Crow's Tower", theme:'tower', map:[
    "XXXXXXXXXXXXXXXXXXXX","XSSSSSSSSSSSSSSSSSSX","XSSSSPSSSSPSSSSSSSSX","XSSSSSSSSSSSSSSSSSSX","ESSSSSSSSSSSSSSSSSSX",
    "XSSSSSSSSSSSSSSSSSSX","XSSSSSSSSSSSSSSSSSSX","XSSSSPSSSSPSSSSSSSSX","XSSSSSSSSSSSSSSSSSSX","XSSSSSSSSSSSSSSSSSSX","XXXXXXXXXXXXXXXXXXXX"],
    exits:[{x:0,y:4,to:'forest',tx:18,ty:4}],
    enter:[['crow','Caw caw! Who is there? This is my tower!']],
    quest(){ return bossQuest('crow','Beat the Crow'); } },
  // ===== 第 2 章：螃蟹船長的海灣（關卡設計：Gemini，整理：Claude） =====
  harbor:{ ch:2, name:'Sunny Harbor', theme:'beach', map:[
    "TTTTTTTTTTTTTTTTTTTT","T..RRR...RRR.......T","T..hdh...hdh..,,,..T","T...=.....=...,,,..T","T...===========....T",
    "T...=.........=====E","T...=..,,,....=....T","T...======....=....T","T........=....=....T","TWWWWW...=....=WWWWT","TWWWWWWWWWWWWWWWWWWT"],
    exits:[{x:19,y:5,to:'beach',tx:1,ty:5}],
    enter:[['crow','Bear! Bear! Please come quickly!'],['crow','Captain Crab takes our words! Please help Sunny Harbor!'],['bear','Do not worry, Crow. I can fix them!']],
    allWords:{ flag:'c2otter', lines:[['otter','Great job, Bear! The road to Shell Beach is open!']] },
    quest(){ return wordsQuest('Fix the words') || ['otter','Go to Shell Beach!']; } },
  beach:{ ch:2, name:'Shell Beach', theme:'beach', gateFlag:'c2gate', map:[
    "TTTTTTTTTTTTTTXEXXTT","T..,,,....T...XGX..T","T..,,,....T....=...T","T.........F....=...T","T...======F....=...T",
    "E===..........=====T","T.....,,,.....=....T","T.....,,,..====....T","T...WWWW...=.......T","T..WWWWWW..=...,,,.T","TWWWWWWWWWWWWWWWWWWT"],
    exits:[{x:0,y:5,to:'harbor',tx:18,ty:5},{x:15,y:0,to:'cave',tx:9,ty:9,need:'c2gate'}],
    enter:[['bear','What a pretty beach! But the words are missing here, too.']],
    allWords:{ flag:'c2gate', door:true, lines:[['bear','The key opens the cave gate!'],['sign','The key works! Captain Crab is inside the cave!']] },
    quest(){ return wordsQuest('Fix the words') || ['ccrab','Go into the cave!']; } },
  cave:{ ch:2, name:"Crab's Cave", theme:'cave', map:[
    "XXXXXXXXXXXXXXXXXXXX","XWWSSSSSSSSSSSSSSWWX","XWSSSPSSSSSSSSPSSSWX","XSSSSSSSSSSSSSSSSSSX","XSSSPSSSSSSSSSSPSSSX",
    "XSSSSSSSSSSSSSSSSSSX","XSSSPSSSSSSSSSSPSSSX","XWSSSSSSSSSSSSSSSSWX","XWWSSSSSS==SSSSSSWWX","XWWWSSSSS==SSSSSWWWX","XXXXXXXXXEXXXXXXXXXX"],
    exits:[{x:9,y:10,to:'beach',tx:15,ty:2}],
    enter:[['crow','There is Captain Crab! You can do it, Bear!']],
    quest(){ if(!S.flags.c2boss) return bossQuest('ccrab','Beat Captain Crab'); return S.done.c2_chest ? ['crown','You did it!'] : ['chest','Open the treasure chest!']; } }
};
const CHAPTERS = { 1:{ title:'The Letter Crow', start:{screen:'village',x:4,y:4} }, 2:{ title:"The Pirate Crab's Cove", start:{screen:'harbor',x:6,y:4} } };
// 物件：word 要修好的單字｜npc 會說話｜mini 小遊戲｜boss 魔王｜becomes 修好後變成｜stay 修好後留在原地｜move 旗標成立後移到新位置｜showIf 旗標成立才出現
const OBJS = {
  village:[ {id:'owl', spr:'owl', x:9, y:5, npc:true, intro:'introDone',
              talk(){ if(!S.flags.introDone) return [['owl','Hoo! Bear, we need your help!'],['owl','The Letter Crow stole letters from our words.'],
                  ['owl','Now the cat, the hat, the dog and the cup are missing letters!'],['owl','Find the red question marks and fix the words. Then I will open the gate.'],['bear','OK! I can do it!']];
                if(!S.flags.gate){ const n=wordsLeft(); return [['owl', n===1 ? 'Only one more word to fix. You can do it!' : `There are ${n} words to fix. Look for the red question marks!`]]; }
                return [['owl','The gate is open. Be brave, Bear!']]; },
              after(){ S.flags.introDone=true; save(); } },
            {id:'bunny', spr:'bunny', x:6, y:7, mini:'paint'}, {id:'pig', spr:'pig', x:16, y:3, mini:'basket'},
            {id:'cat', spr:'cat', x:5, y:8, word:'cat', thanks:[['cat','Meow! My name is back. Thank you!']]},
            {id:'hat', spr:'hat', x:8, y:7, word:'hat', thanks:[['bear','The hat is a hat again!']]},
            {id:'dog', spr:'dog', x:13, y:8, word:'dog', thanks:[['dog','Woof woof! Thank you, Bear!']]},
            {id:'cup', spr:'cup', x:17, y:5, word:'cup', thanks:[['bear','The cup is fixed!']]} ],
  forest: [ {id:'s1', spr:'slime', x:5, y:4, word:'frog', becomes:'frog', thanks:[['frog','Ribbit! Thank you, Bear!']]},
            {id:'s2', spr:'slime', x:9, y:4, word:'fish', becomes:'fish', thanks:[['fish','Blub blub! Thank you, Bear!']]},
            {id:'s3', spr:'slime', x:13, y:4, word:'duck', becomes:'duck', thanks:[['duck','Quack quack! Thank you, Bear!']]},
            {id:'s4', spr:'slime', x:16, y:4, word:'bird', becomes:'bird', thanks:[['bird','Tweet tweet! Thank you, Bear!']]},
            {id:'bfly', spr:'butterfly', x:7, y:3, mini:'bfly'}, {id:'sdoor', spr:'sdoor', x:18, y:4, mini:'shape', gateObj:true} ],
  tower:  [ {id:'crow', spr:'crow', x:15, y:4, big:true, boss:{ flag:'boss', key:'boss', who:'crow', words:['star','moon','apple'], clear:1, colors:['#3b3a4a','#1d1b22','#6a4fa3'],
              pre:[['crow','Caw caw! These letters are mine now!'],['bear','Give them back, Crow!'],['crow','Fix my three hardest words, if you can! Caw!']],
              taunts:['Caw! Lucky guess!','Caw! No way!'],
              post:[['crow','Caw... okay, okay. You win.'],['crow','I am sorry, Bear. I took the letters because I wanted to learn words too.'],['bear','You can learn with me, Crow! Let\'s be friends.'],['crow','Caw! Really? Thank you, Bear!']],
              done:[['crow','Caw! Can I learn words with you, Bear?']] } } ],
  harbor: [ {id:'c2_crow', spr:'crow', x:4, y:4, npc:true, talk(){ return wordsLeft() ? [['crow','Look for the red question marks, Bear!']] : [['crow','Hooray! Let us go to Shell Beach!']]; }},
            {id:'c2_cake', spr:'cake', x:4, y:3, word:'cake', thanks:[['chef','My cake is back! It looks yummy!']]},
            {id:'c2_milk', spr:'milk', x:10, y:3, word:'milk', thanks:[['bear','Fresh milk for the bakery!']]},
            {id:'c2_boat', spr:'boat', x:9, y:9, word:'boat', thanks:[['otter','My boat can sail again! Thank you!']]},
            {id:'c2_bell', spr:'bell', x:14, y:9, word:'bell', thanks:[['bear','Ding dong! The bell rings again!']]},
            {id:'c2_chef', spr:'chef', x:15, y:2, mini:'bakery'},
            {id:'c2_otter', spr:'otter', x:18, y:5, npc:true, move:{flag:'c2otter',x:18,y:4},
              talk(){ return S.flags.c2otter ? [['otter','Have fun at Shell Beach, Bear!']] : [['otter','The beach is ahead. Fix four words first, Bear!']]; }} ],
  beach:  [ {id:'c2_sun', spr:'umbrella', x:4, y:2, word:'sun', thanks:[['bear','The sun is shining again!']]},
            {id:'c2_crab', spr:'crab', x:8, y:6, word:'crab', bubble:true, thanks:[['lcrab','Thank you, Bear! Captain Crab loves shiny things!']]},
            {id:'c2_box', spr:'box', x:13, y:8, word:'box', thanks:[['bear','There are shells inside the box!']]},
            {id:'c2_key', spr:'key', x:17, y:3, word:'key', thanks:[['bear','A shiny gold key!']]},
            {id:'c2_turtle', spr:'turtle', x:16, y:9, mini:'bigsmall'},
            {id:'c2_sign', spr:'sign', x:14, y:2, npc:true, talk(){ return S.flags.c2gate ? [['sign','The key works! Captain Crab is inside the cave!']] : [['sign','The cave gate is locked. Find four words on the beach.']]; }} ],
  cave:   [ {id:'c2_ccrab', spr:'ccrab', x:9, y:3, big:true, move:{flag:'c2boss',x:12,y:3}, boss:{ flag:'c2boss', key:'c2boss', who:'ccrab', words:['ring','drum','lamp'], colors:['#e8463c','#ffd23a','#fff'],
              pre:[['ccrab','Aha! These words are my shiny treasure!'],['bear','Words are for everyone, Captain Crab!'],['ccrab','Then try to win them back!']],
              taunts:['Whoa! You know your letters!','Whoa! You know your letters!'],
              post:[['ccrab','You win, Bear! I just want a shiny treasure too.'],['bear','Look! There is a treasure chest behind you!']],
              done:[['ccrab','Can you open the treasure chest, Bear?']] } },
            {id:'c2_chest', spr:'chest', x:9, y:1, word:'crown', missing:2, becomes:'chestOpen', stay:true, showIf:'c2boss', clear:2,
              thanks:[['ccrab','A crown for me? Thank you, friend!'],['ccrab','Take this treasure map!'],['bear','A map! Where does it go?'],['crow','To the snowy mountains! Let us go, Bear!']]},
            {id:'c2_crow2', spr:'crow', x:7, y:7, npc:true, talk(){ return S.flags.c2boss ? [['crow','You did it, Bear! Open the chest!']] : [['crow','You can do it, Bear! Tap Captain Crab!']]; }},
            {id:'c2_parrot', spr:'parrot', x:13, y:7, mini:'letters'} ]
};
const NUM_WORDS = ['one','two','three','four','five','six','seven','eight','nine'];
const ALL_WORDS = ['cat','hat','dog','cup','frog','fish','duck','bird','star','moon','apple','red','orange','yellow','green','blue','purple','pink','circle','square','triangle','heart',
  'cake','milk','boat','bell','sun','crab','box','key','ring','drum','lamp','crown','big','small','tall','short', ...NUM_WORDS];
function adjSpr(w){ const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
  if(w==='big') x.drawImage(SPR.crab,0,0,32,32); if(w==='small') x.drawImage(SPR.crab,10,18,12,12);
  if(w==='tall') x.drawImage(SPR.palm,6,0,20,32); if(w==='short') x.drawImage(SPR.palm,2,16,28,16); return c; }
function wordSprite(w){ if(ALL_SPR[w]) return SPR[ALL_SPR[w]]; if(COLOR_HEX[w]) return colSpr(T_POT,'pot',COLOR_HEX[w]);
  if(NUM_WORDS.includes(w)) return numSpr(NUM_WORDS.indexOf(w)+1); if(['big','small','tall','short'].includes(w)) return adjSpr(w); return shapeSpr(w, COLOR_HEX.blue); }
