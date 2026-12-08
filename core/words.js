/*! 仙人掌勇者 Cactus Quest ABC ｜ 遊戲設計與製作：葛立康 ｜ 勇者原畫：葛大路 ｜ © 2026 葛立康 版權所有 ｜ CC BY-NC-ND 4.0 */
"use strict";const TILE=32,VIEW_W=640,VIEW_H=480,ZOOM=1.5,HERO_RES=48,HERO_NAME="仙人掌勇者",CREDIT_FOOT='<div class="dim" style="margin-top:10px;padding-top:6px;border-top:1px solid #fff3;font-size:11px;text-align:center">🌵 遊戲設計與製作：葛立康　｜　🎨 勇者原畫：葛大路<br>© 2026 葛立康 版權所有・僅供個人與教學使用，請勿轉載、修改或商業使用（CC BY-NC-ND 4.0）</div>',GAME_VERSION="24.0",SAVE_KEY="cactusRPG_save_v1",HERO_KEY="cactusRPG_hero_v1",TEST_KEY="cactusRPG_test_v1",WORD_BANK_TEXT={castle:`
sword|n.|劍|The king has a big ____.
shield|n.|盾牌|I hold a ____ to stop the arrows.
magic|n.|魔法|The wizard uses ____.
brave|adj.|勇敢的|The little cactus is very ____.
guard|v.|守衛|Soldiers ____ the castle gate.
heal|v.|治療|This potion can ____ you.
stone|n.|石頭|The castle wall is made of ____.
crown|n.|皇冠|The king wears a gold ____.
prince|n.|王子|The ____ rides a white horse.
castle|n.|城堡|We live in a big ____.
tower|n.|塔|The princess looks out of the ____.
gate|n.|大門|Please open the ____.
wall|n.|牆|There is a picture on the ____.
door|n.|門|Knock on the ____.
key|n.|鑰匙|I use a ____ to open the box.
knight|n.|騎士|The ____ has a shiny sword.
horse|n.|馬|The ____ runs very fast.
flag|n.|旗子|Our ____ is green and gold.
map|n.|地圖|Look at the ____ to find the way.
armor|n.|盔甲|The knight wears heavy ____.
bow|n.|弓|He shoots an arrow with a ____.
arrow|n.|箭|The ____ flies to the target.
fight|v.|戰鬥|We ____ the monster together.
win|v.|贏|I want to ____ the game.
help|v.|幫助|Can you ____ me, please?
strong|adj.|強壯的|The knight is big and ____.
safe|adj.|安全的|We are ____ in the castle.
hero|n.|英雄|You are our ____!
dragon|n.|龍|The ____ can breathe fire.
fire|n.|火|The ____ is hot and bright.
gem|n.|寶石|The red ____ is so pretty.
ring|n.|戒指|The queen has a gold ____.
gift|n.|禮物|This ____ is for you.
bell|n.|鈴鐺|The ____ goes ding dong.
hall|n.|大廳|We eat in the big ____.
bed|n.|床|I sleep in my ____.
cook|v.|煮|Mom can ____ yummy soup.
soup|n.|湯|The hot ____ smells good.
bread|n.|麵包|I eat ____ for breakfast.
book|n.|書|I read a ____ every night.
read|v.|讀|I like to ____ stories.
friend|n.|朋友|You are my best ____.
happy|adj.|快樂的|I am ____ today!
proud|adj.|驕傲的|Mom is ____ of me.
warrior|n.|戰士|A ____ fights with a sword.
kingdom|n.|王國|The cactus ____ is big and happy.
victory|n.|勝利|We won! It is a ____!
protect|v.|保護|I will ____ my friends.
treasure|n.|寶藏|We found a box of ____!
princess|n.|公主|The ____ has a pet hedgehog.
boy|n.|男孩|The little ____ wants to be a knight.
men|n.|男人們（man 的複數）|Ten ____ guard the castle gate.
sit|v.|坐|Please ____ down, my king.
hit|v.|打|Do not ____ the wall with your sword.
rug|n.|小地毯|There is a red ____ in the hall.
mat|n.|墊子|Wipe your feet on the ____.
`,farm:`
farm|n.|農場|Cows live on the ____.
plant|v.|種植|Let's ____ some seeds.
apple|n.|蘋果|I eat a red ____.
sweet|adj.|甜的|Candy is very ____.
water|v.|澆水|Please ____ the flowers.
grow|v.|生長|Plants ____ in the sun.
milk|n.|牛奶|I drink ____ every morning.
sheep|n.|綿羊|The ____ says baa.
cow|n.|乳牛|The ____ says moo.
pig|n.|豬|The pink ____ likes mud.
duck|n.|鴨子|The ____ swims in the pond.
goat|n.|山羊|The ____ eats grass.
hen|n.|母雞|The ____ sits on her eggs.
egg|n.|蛋|I eat an ____ for breakfast.
corn|n.|玉米|The ____ is yellow.
seed|n.|種子|A tiny ____ grows into a tree.
soil|n.|泥土|Put the seed in the ____.
barn|n.|穀倉|The horse sleeps in the ____.
field|n.|田野|The cows run in the ____.
fence|n.|籬笆|The sheep stay inside the ____.
carrot|n.|紅蘿蔔|Rabbits love to eat a ____.
potato|n.|馬鈴薯|I like ____ chips.
tomato|n.|番茄|The ____ is red and round.
bean|n.|豆子|A ____ is a small green seed.
pear|n.|梨子|This ____ is very juicy.
grape|n.|葡萄|A ____ is small and purple.
lemon|n.|檸檬|The ____ is yellow and sour.
peach|n.|桃子|The ____ is soft and pink.
honey|n.|蜂蜜|Bees make sweet ____.
bee|n.|蜜蜂|The ____ goes buzz buzz.
grass|n.|草|The ____ is soft and green.
leaf|n.|葉子|A ____ falls from the tree.
feed|v.|餵|Let's ____ the chickens.
pick|v.|摘|We ____ apples from the tree.
wash|v.|洗|Please ____ your hands.
fresh|adj.|新鮮的|The milk is ____.
ripe|adj.|成熟的|The banana is ____ now.
juicy|adj.|多汁的|This orange is so ____.
farmer|n.|農夫|The ____ drives a tractor.
dog|n.|狗|The farm ____ helps the farmer.
basket|n.|籃子|Put the eggs in the ____.
cheese|n.|起司|Mice love ____.
butter|n.|奶油|I put ____ on my bread.
rabbit|n.|兔子|The ____ has long ears.
garden|n.|花園|There are flowers in the ____.
sunny|adj.|晴朗的|It is a ____ day.
harvest|v.|收割|We ____ the corn in fall.
pumpkin|n.|南瓜|A big orange ____ is in the field.
chicken|n.|雞|The ____ lays an egg.
tractor|n.|拖拉機|The farmer drives a red ____.
vegetable|n.|蔬菜|Eat your ____ to be strong!
ox|n.|公牛|The ____ pulls the cart.
rat|n.|老鼠|A ____ is eating the corn.
pet|n.|寵物|My ____ is a little duck.
pot|n.|鍋子|Grandma cooks soup in a big ____.
`,amazon:`
tree|n.|樹|A monkey climbs the ____.
river|n.|河流|Fish swim in the ____.
snake|n.|蛇|The long ____ says hiss.
tiger|n.|老虎|The ____ has black stripes.
green|adj.|綠色的|Leaves are ____.
climb|v.|爬|I can ____ the tree.
rain|n.|雨|The ____ makes the forest wet.
bird|n.|鳥|The ____ can fly.
monkey|n.|猴子|The ____ eats a banana.
frog|n.|青蛙|The ____ jumps into the water.
parrot|n.|鸚鵡|The ____ can talk.
lion|n.|獅子|The ____ is the king of animals.
jungle|n.|叢林|Many animals live in the ____.
forest|n.|森林|We walk in the ____.
vine|n.|藤蔓|The monkey swings on a ____.
fruit|n.|水果|I eat ____ every day.
banana|n.|香蕉|The ____ is long and yellow.
mango|n.|芒果|The ____ is sweet and yellow.
nut|n.|堅果|The squirrel eats a ____.
log|n.|木頭|The frog sits on a ____.
rock|n.|岩石|The lizard hides under a ____.
cave|n.|洞穴|The bear sleeps in a ____.
hill|n.|小山|We run up the ____.
lake|n.|湖|The ____ is blue and calm.
fish|n.|魚|A ____ swims in the river.
ant|n.|螞蟻|The ____ is very small.
spider|n.|蜘蛛|The ____ has eight legs.
bug|n.|蟲|A little ____ is on the leaf.
wild|adj.|野生的|A tiger is a ____ animal.
wet|adj.|濕的|My shoes are ____.
tall|adj.|高的|The tree is very ____.
fast|adj.|快的|The cheetah is very ____.
slow|adj.|慢的|The turtle is ____.
big|adj.|大的|The elephant is ____.
small|adj.|小的|The ant is ____.
run|v.|跑|I can ____ fast.
jump|v.|跳|Frogs ____ high.
swim|v.|游泳|Fish ____ in the water.
hide|v.|躲|Let's ____ behind the tree.
look|v.|看|____ at the pretty bird!
find|v.|找到|Can you ____ the frog?
roar|v.|吼叫|Lions ____ loudly.
turtle|n.|烏龜|The ____ has a hard shell.
explore|v.|探險|Let's ____ the jungle!
monster|n.|怪物|A big ____ is in the cave.
panther|n.|黑豹|The black ____ runs fast.
elephant|n.|大象|The ____ has a long nose.
gorilla|n.|大猩猩|The ____ is big and strong.
crocodile|n.|鱷魚|The ____ has many teeth.
butterfly|n.|蝴蝶|The ____ has pretty wings.
net|n.|網子|I catch fish with a ____.
`,ghost:`
ghost|n.|鬼|The ____ says boo!
dark|adj.|黑暗的|It is ____ at night.
night|n.|夜晚|The moon comes out at ____.
scare|v.|嚇|Ghosts like to ____ people.
light|n.|光|Turn on the ____, please.
spell|n.|咒語|The witch casts a ____.
bat|n.|蝙蝠|A ____ sleeps upside down.
cold|adj.|冷的|Ice is very ____.
moon|n.|月亮|The ____ is round and bright.
star|n.|星星|I see a ____ in the sky.
owl|n.|貓頭鷹|The ____ says hoo hoo.
cat|n.|貓|The black ____ says meow.
witch|n.|女巫|The ____ flies on a broom.
wizard|n.|巫師|The ____ has a long beard.
broom|n.|掃帚|The witch rides a ____.
hat|n.|帽子|The witch has a tall ____.
candle|n.|蠟燭|Light the ____, please.
shadow|n.|影子|I can see my ____.
stairs|n.|樓梯|Walk up the ____ slowly.
mirror|n.|鏡子|I look in the ____.
clock|n.|時鐘|The ____ says tick tock.
cloud|n.|雲|A gray ____ covers the moon.
wind|n.|風|The ____ is blowing.
quiet|adj.|安靜的|Please be ____ in the library.
scary|adj.|可怕的|The story is a little ____.
spooky|adj.|陰森的|The old house is ____.
afraid|adj.|害怕的|Don't be ____ of the dark.
sleep|v.|睡覺|I ____ at nine o'clock.
dream|n.|夢|I had a happy ____.
float|v.|飄浮|Ghosts ____ in the air.
fly|v.|飛|Bats ____ at night.
knock|v.|敲|____ on the door, please.
open|v.|打開|Please ____ the window.
close|v.|關上|Please ____ the door.
black|adj.|黑色的|The bat is ____.
purple|adj.|紫色的|The witch has a ____ hat.
potion|n.|藥水|Drink the magic ____.
wand|n.|魔杖|Wave your magic ____.
secret|n.|祕密|Can you keep a ____?
web|n.|蜘蛛網|The spider makes a ____.
mouse|n.|老鼠|The ____ runs away from the cat.
howl|v.|嚎叫|Wolves ____ at the moon.
vampire|n.|吸血鬼|The ____ has sharp teeth.
lantern|n.|燈籠|Hold the ____ to see in the dark.
mystery|n.|謎|Who took the cake? It is a ____!
haunted|adj.|鬧鬼的|This is a ____ castle.
whisper|v.|小聲說|Let's ____ so we don't wake the baby.
blanket|n.|毯子|I sleep under a warm ____.
midnight|n.|午夜|The clock rings at ____.
invisible|adj.|隱形的|The ghost is ____. I can't see it!
bad|adj.|壞的|The ____ ghost took my hat!
mad|adj.|生氣的|The witch is ____ at the cat.
wig|n.|假髮|The vampire wears a black ____.
`,egypt:`
sand|n.|沙子|The desert has lots of ____.
gold|n.|黃金|The king's ring is made of ____.
tomb|n.|墳墓|The pharaoh sleeps in a ____.
camel|n.|駱駝|A ____ can walk in the desert.
hot|adj.|熱的|The sun is very ____.
sun|n.|太陽|The ____ is bright.
king|n.|國王|The ____ sits on the throne.
dig|v.|挖|Let's ____ for treasure.
desert|n.|沙漠|It is hot in the ____.
mummy|n.|木乃伊|The ____ is wrapped in white cloth.
sphinx|n.|人面獅身像|The ____ has a lion's body.
temple|n.|神殿|The old ____ is very big.
statue|n.|雕像|There is a gold ____ in the temple.
jewel|n.|珠寶|The queen has a shiny ____.
coin|n.|硬幣|I found a gold ____.
box|n.|盒子|What is in the ____?
old|adj.|古老的|This tomb is very ____.
dry|adj.|乾燥的|The desert is hot and ____.
drink|v.|喝|Please ____ some water.
oasis|n.|綠洲|There is water at the ____.
palm|n.|棕櫚樹|A ____ grows by the water.
boat|n.|船|We ride a ____ on the river.
sail|v.|航行|Let's ____ across the river.
dune|n.|沙丘|We climb up the sand ____.
lizard|n.|蜥蜴|The ____ sits on a hot rock.
beetle|n.|甲蟲|The ____ is shiny and blue.
eagle|n.|老鷹|The ____ flies high in the sky.
trip|n.|旅行|We go on a ____ to Egypt.
hidden|adj.|隱藏的|The treasure is ____ in the tomb.
shiny|adj.|閃亮的|The gold is ____.
heavy|adj.|重的|The stone is very ____.
carry|v.|搬|Camels ____ heavy bags.
build|v.|建造|They ____ a big pyramid.
brick|n.|磚塊|The house is made of ____.
sky|n.|天空|The ____ is blue.
puzzle|n.|謎題|Can you solve the ____?
ruby|n.|紅寶石|The ____ is red and shiny.
rope|n.|繩子|Pull the ____!
torch|n.|火把|The ____ lights up the tomb.
shovel|n.|鏟子|I dig with a ____.
cobra|n.|眼鏡蛇|The ____ stands up tall.
pyramid|n.|金字塔|The ____ is very tall.
pharaoh|n.|法老|The ____ was a king of Egypt.
diamond|n.|鑽石|The ____ shines so bright.
ancient|adj.|古代的|This is an ____ map.
thirsty|adj.|口渴的|I am ____. I want water.
picture|n.|圖畫|There is a ____ on the wall.
scorpion|n.|蠍子|The ____ has a long tail.
adventure|n.|冒險|Let's go on an ____!
sunglasses|n.|太陽眼鏡|I wear ____ in the sun.
`,ice:`
snow|n.|雪|The ____ is white and cold.
ice|n.|冰|The pond is covered with ____.
freeze|v.|結冰|Water will ____ in winter.
frozen|adj.|結冰的|The lake is ____.
winter|n.|冬天|It snows in ____.
bear|n.|熊|The white ____ catches fish.
seal|n.|海豹|The ____ swims in the cold sea.
whale|n.|鯨魚|The ____ is very, very big.
wolf|n.|狼|The ____ runs in the snow.
deer|n.|鹿|The ____ has long legs.
coat|n.|外套|Put on your warm ____.
scarf|n.|圍巾|My ____ is red and long.
boots|n.|靴子|I wear ____ in the snow.
glove|n.|手套|I lost my ____.
sock|n.|襪子|I have a warm ____ on my foot.
warm|adj.|溫暖的|The fire is ____.
cool|adj.|涼的|The wind is ____.
white|adj.|白色的|Snow is ____.
blue|adj.|藍色的|The ice looks ____.
slide|v.|滑|Let's ____ down the hill.
skate|v.|溜冰|I can ____ on the ice.
ski|v.|滑雪|We ____ down the mountain.
sled|n.|雪橇|We ride a ____ in the snow.
throw|v.|丟|____ the snowball to me!
ball|n.|球|Let's make a snow ____.
shiver|v.|發抖|I ____ when I am cold.
igloo|n.|冰屋|We live in an ____ made of ice.
north|n.|北方|Penguins don't live in the ____.
storm|n.|暴風雨|Stay inside during the ____.
cocoa|n.|可可|I drink hot ____.
melt|v.|融化|The snowman will ____ in the sun.
drip|v.|滴|Water ____s from the icicle.
fluffy|adj.|蓬鬆的|The snow is soft and ____.
hug|v.|擁抱|Give me a big ____!
fur|n.|毛皮|The bear has thick ____.
tail|n.|尾巴|The fox has a fluffy ____.
paw|n.|腳掌|The bear has a big ____.
footprint|n.|腳印、足跡|I see a bear ____ in the snow.
polar|adj.|極地的|The ____ bear is white.
chilly|adj.|寒冷的|It is ____ today.
snowman|n.|雪人|Let's build a ____!
penguin|n.|企鵝|The ____ can't fly, but it can swim.
sneeze|v.|打噴嚏|Achoo! I ____ when I am cold.
mountain|n.|山|The ____ is covered with snow.
snowflake|n.|雪花|Every ____ is different.
crystal|n.|水晶|The ice looks like a ____.
icicle|n.|冰柱|An ____ hangs from the roof.
slippery|adj.|滑溜的|The ice is ____. Be careful!
blizzard|n.|暴風雪|A big ____ is coming!
reindeer|n.|馴鹿|The ____ pulls the sled.
stocking|n.|聖誕襪|Santa puts a gift in my ____.
mug|n.|馬克杯|I drink cocoa from a ____.
`,candy:`
candy|n.|糖果|I love ____!
cake|n.|蛋糕|We eat ____ at the party.
cookie|n.|餅乾|Can I have a ____?
sugar|n.|糖|Candy is made of ____.
jelly|n.|果凍|The ____ is red and wobbly.
jam|n.|果醬|I put ____ on my bread.
pie|n.|派|Grandma makes apple ____.
donut|n.|甜甜圈|The ____ has a hole in the middle.
muffin|n.|馬芬|I eat a blueberry ____.
gum|n.|口香糖|Don't put ____ under the table.
mint|n.|薄荷|The ____ candy is cool.
waffle|n.|鬆餅|I eat a ____ with syrup.
syrup|n.|糖漿|Pour ____ on the pancake.
cream|n.|奶油|The cake has white ____ on top.
sour|adj.|酸的|The lemon candy is ____.
salty|adj.|鹹的|The chips are ____.
yummy|adj.|好吃的|This cake is so ____!
tasty|adj.|美味的|The soup is ____.
eat|v.|吃|Let's ____ lunch.
bake|v.|烤|Let's ____ some cookies.
mix|v.|攪拌|____ the sugar and the eggs.
share|v.|分享|Let's ____ the candy.
lick|v.|舔|I ____ my lollipop.
bite|v.|咬|Take a ____ of the cookie.
taste|v.|嚐|Can I ____ the cake?
pink|adj.|粉紅色的|The candy is ____.
red|adj.|紅色的|The cherry is ____.
yellow|adj.|黃色的|The lemon is ____.
orange|n.|柳橙|I drink ____ juice.
cherry|n.|櫻桃|There is a ____ on the cake.
berry|n.|莓果|The ____ is small and sweet.
party|n.|派對|Come to my ____!
tooth|n.|牙齒|I lost a ____!
brush|v.|刷|____ your teeth after candy.
treat|n.|點心|This cookie is a special ____.
snack|n.|零食|I eat a ____ after school.
plate|n.|盤子|Put the cake on the ____.
spoon|n.|湯匙|I eat pudding with a ____.
fork|n.|叉子|I eat cake with a ____.
bowl|n.|碗|The ice cream is in a ____.
cupcake|n.|杯子蛋糕|The ____ has a candle on it.
pudding|n.|布丁|The ____ is soft and sweet.
pancake|n.|煎餅|I eat a ____ for breakfast.
present|n.|禮物|I got a birthday ____.
dentist|n.|牙醫|The ____ checks my teeth.
lollipop|n.|棒棒糖|The ____ is round and colorful.
birthday|n.|生日|Happy ____ to you!
sprinkle|n.|彩色糖粒|There is a ____ on my donut.
chocolate|n.|巧克力|I like hot ____.
strawberry|n.|草莓|The ____ is red and sweet.
hungry|adj.|餓的|I am ____. Can I have a cookie?
card|n.|卡片|I made a birthday ____ for Mom.
bun|n.|小圓麵包|I eat a sweet ____ for breakfast.
`,toy:`
toy|n.|玩具|This is my favorite ____.
robot|n.|機器人|The ____ can walk and talk.
doll|n.|娃娃|My ____ has a pink dress.
teddy|n.|泰迪熊|I hug my ____ bear at night.
kite|n.|風箏|My ____ flies high in the sky.
block|n.|積木|I build a tower with a ____.
game|n.|遊戲|Let's play a ____.
car|n.|汽車|The red ____ goes fast.
train|n.|火車|The ____ goes choo choo.
truck|n.|卡車|The big ____ carries boxes.
rocket|n.|火箭|The ____ flies to the moon.
drum|n.|鼓|Bang the ____!
bus|n.|公車|I go to school by ____.
bike|n.|腳踏車|I ride my ____ in the park.
wheel|n.|輪子|A car has four ____s.
button|n.|按鈕|Push the red ____.
spin|v.|旋轉|Watch the top ____!
push|v.|推|____ the door to open it.
pull|v.|拉|____ the rope hard!
play|v.|玩|Let's ____ together.
fix|v.|修理|Dad can ____ my toy.
break|v.|弄壞|Be careful, don't ____ it.
clean|v.|清理|Let's ____ up the room.
tidy|adj.|整齊的|My room is ____.
new|adj.|新的|I have a ____ toy.
broken|adj.|壞掉的|The robot is ____.
fun|adj.|好玩的|This game is ____!
funny|adj.|好笑的|The clown is ____.
noisy|adj.|吵鬧的|The drum is ____.
shop|n.|商店|We buy toys at the ____.
city|n.|城市|The ____ has tall buildings.
street|n.|街道|Look both ways before you cross the ____.
road|n.|馬路|Cars drive on the ____.
park|n.|公園|We play in the ____.
swing|n.|鞦韆|I go high on the ____.
clown|n.|小丑|The ____ has a red nose.
magnet|n.|磁鐵|The ____ picks up the nail.
metal|n.|金屬|The robot is made of ____.
marble|n.|彈珠|I roll a glass ____.
crayon|n.|蠟筆|I draw with a ____.
pen|n.|筆|I write my name with a ____.
paint|v.|畫|Let's ____ a picture.
color|n.|顏色|What ____ do you like?
puppet|n.|木偶|The ____ dances on strings.
battery|n.|電池|The robot needs a new ____.
machine|n.|機器|This ____ makes toys.
sticker|n.|貼紙|I put a ____ on my book.
balloon|n.|氣球|The red ____ floats up.
dinosaur|n.|恐龍|The toy ____ says roar!
airplane|n.|飛機|The ____ flies in the sky.
helicopter|n.|直升機|The ____ goes up and down.
doctor|n.|醫生|The ____ helps sick people.
nurse|n.|護士|The ____ gives me a bandage.
student|n.|學生|I am a ____ at this school.
teacher|n.|老師|My ____ reads us a story.
eraser|n.|橡皮擦|I fix my mistake with an ____.
ride|v.|騎|I ____ my bike to the park.
jet|n.|噴射機|The toy ____ flies very fast.
dot|n.|點|There is a red ____ on the paper.
`,sakura:`
flower|n.|花|The ____ smells nice.
petal|n.|花瓣|A pink ____ falls down.
spring|n.|春天|Flowers bloom in ____.
branch|n.|樹枝|A bird sits on the ____.
pond|n.|池塘|Fish swim in the ____.
bridge|n.|橋|We walk across the ____.
fox|n.|狐狸|The ____ has a fluffy tail.
tea|n.|茶|Grandpa drinks green ____.
cup|n.|杯子|I drink from a ____.
rice|n.|米飯|I eat ____ with chopsticks.
fan|n.|扇子|I use a ____ when it is hot.
kimono|n.|和服|She wears a pretty ____.
breeze|n.|微風|A soft ____ blows.
gentle|adj.|溫柔的|Be ____ with the kitten.
calm|adj.|平靜的|The pond is ____.
kind|adj.|親切的|She is ____ to everyone.
polite|adj.|有禮貌的|Say please. Be ____.
thank|v.|感謝|____ you for your help!
smile|v.|微笑|____ and say cheese!
sing|v.|唱歌|Let's ____ a song.
dance|v.|跳舞|We ____ at the festival.
song|n.|歌|This ____ is beautiful.
paper|n.|紙|Fold the ____ in half.
fold|v.|摺|Let's ____ a paper crane.
crane|n.|鶴|The paper ____ can't fly.
write|v.|寫|I ____ my name.
draw|v.|畫畫|I like to ____ cats.
picnic|n.|野餐|We have a ____ under the tree.
ninja|n.|忍者|The ____ moves quietly.
soft|adj.|柔軟的|The petal is ____.
bloom|v.|開花|The flowers ____ in spring.
fall|v.|落下|The petals ____ like snow.
pretty|adj.|漂亮的|The flower is ____.
family|n.|家人|I love my ____.
slowly|adv.|慢慢地|Walk ____ on the bridge.
softly|adv.|輕輕地|Close the door ____.
today|adv.|今天|____ is a happy day.
wish|v.|許願|I ____ for a puppy.
hope|n.|希望|I have ____.
blossom|n.|花朵|The cherry ____ is pink.
origami|n.|摺紙|Let's make an ____ frog.
sunrise|n.|日出|We watch the ____ in the morning.
rainbow|n.|彩虹|A ____ has seven colors.
umbrella|n.|雨傘|Take an ____. It is raining.
festival|n.|節慶|We dance at the spring ____.
together|adv.|一起|Let's play ____!
peaceful|adj.|和平的|The garden is quiet and ____.
beautiful|adj.|美麗的|The cherry trees are ____.
chopsticks|n.|筷子|I eat noodles with ____.
friendship|n.|友誼|Our ____ is strong.
angry|adj.|生氣的|He is ____ because his kite broke.
sad|adj.|難過的|I feel ____ when my friend moves away.
tired|adj.|累的|I am ____ after the long walk.
dad|n.|爸爸|My ____ takes me to the festival.
father|n.|父親|My ____ is tall and kind.
mother|n.|母親|My ____ makes rice balls for us.
brother|n.|兄弟|My little ____ likes cherry blossoms.
sister|n.|姊妹|My big ____ can fold paper cranes.
grandfather|n.|爺爺、外公|My ____ tells old stories.
grandmother|n.|奶奶、外婆|My ____ grows beautiful flowers.
kiss|n.|親吻|Mom gives me a good night ____.
`,chess:`
chess|n.|西洋棋|Let's play ____ together.
queen|n.|皇后|The ____ is the strongest piece.
rook|n.|城堡（車）|The ____ moves in a straight line.
pawn|n.|士兵（兵）|A ____ moves one step forward.
check|v.|將軍|I ____ your king!
smart|adj.|聰明的|You are so ____!
board|n.|棋盤|Put the pieces on the ____.
move|v.|移動|It is your turn to ____.
bishop|n.|主教|The ____ moves on the diagonal.
piece|n.|棋子|Each player has sixteen ____s.
square|n.|方格|The board has many ____s.
turn|n.|輪到|It is my ____ now.
think|v.|思考|____ before you move.
plan|n.|計畫|I have a good ____.
lose|v.|輸|It is OK to ____ sometimes.
team|n.|隊伍|We are on the same ____.
player|n.|玩家|Each ____ gets a turn.
rule|n.|規則|Follow the ____s of the game.
line|n.|直線|The pawns stand in a ____.
row|n.|排|There are eight pieces in a ____.
step|n.|步|Take one ____ forward.
attack|v.|攻擊|The knight will ____ the queen.
trap|n.|陷阱|Watch out! It is a ____!
escape|v.|逃脫|The king must ____!
wise|adj.|有智慧的|The old owl is ____.
clever|adj.|聰明的|That was a ____ move!
fair|adj.|公平的|Let's play a ____ game.
honest|adj.|誠實的|Always be ____.
brain|n.|大腦|Use your ____!
idea|n.|主意|I have a great ____!
count|v.|數|Let's ____ to ten.
number|n.|數字|Seven is my lucky ____.
six|n.|六|A bug has ____ legs.
ten|n.|十|I have ____ fingers.
left|n.|左邊|Turn to the ____.
right|n.|右邊|Turn to the ____.
front|n.|前面|The pawns are in ____.
back|n.|後面|The king stays in the ____.
hand|n.|手|Raise your ____.
shake|v.|握（手）|Let's ____ hands after the game.
learn|v.|學習|I ____ new words every day.
teach|v.|教|Can you ____ me chess?
capture|v.|吃掉（捕獲）|My knight can ____ your pawn.
defense|n.|防守|A good ____ keeps the king safe.
victory|n.|勝利|Checkmate! ____!
careful|adj.|小心的|Be ____ with your queen.
patient|adj.|有耐心的|A good player is ____.
village|n.|村莊|The chess ____ is quiet.
champion|n.|冠軍|She is the chess ____.
practice|v.|練習|I ____ chess every day.
strategy|n.|策略|You need a good ____ to win.
checkmate|n.|將死|____! The game is over.
one|n.|一|The king moves ____ square at a time.
two|n.|二|Each player has ____ rooks.
three|n.|三|I won ____ games in a row!
four|n.|四|A square has ____ sides.
five|n.|五|I have ____ fingers on one hand.
seven|n.|七|There are ____ days in a week.
eight|n.|八|A chess board has ____ rows.
nine|n.|九|My cousin is ____ years old.
eleven|n.|十一|A soccer team has ____ players.
twelve|n.|十二|There are ____ months in a year.
thirteen|n.|十三|Ten plus three is ____.
fourteen|n.|十四|Two times seven is ____.
fifteen|n.|十五|Ten plus five is ____.
`},WORD_BANK={};for(const e in WORD_BANK_TEXT)WORD_BANK[e]=WORD_BANK_TEXT[e].trim().split(`
`).map(a=>a.trim()).filter(a=>a&&!a.startsWith("//")).map(a=>{const[_,n,t,o]=a.split("|").map(s=>(s||"").trim());return{word:_.toLowerCase(),pos:n,zh:t,ex:o||"I know the word ____.",region:e}});const ALL_WORDS={};for(const e in WORD_BANK)for(const a of WORD_BANK[e])ALL_WORDS[a.word]||(ALL_WORDS[a.word]=a);const isUlt=e=>e.length>=7,EXTRA_WORDS_TEXT=`
the and for are but not you all any can had her was one our out day get has him his how man new now old see two way who boy did its let put say she too use
about after again also always another answer away back because been before being below best better between both bring call came carry change clean close
come could cut does done down draw drink each earth eight even every eye fall far fast few find first five fly food four from full funny gave give goes going
good got grow hand hard have help here high hold home hot house hurt into just keep kind know laugh large last later learn left life light like line list
little live long look made make many may might more most move much must myself name near need never next night only open other over own part people pick
place plant play please point pretty pull read right round said same school seven shall show sing sit six sleep small some soon sound start stop such sure
take tell ten thank that their them then there these they thing think this those three through today together told took try turn under until upon very walk
want warm wash watch water well went were what when where which while white why will wish with word work world would write year yellow yes your
ant arm aunt baby bag ball band bank bark bath beach bear beard bed bee bell belt bike bird bit boat body bone book boot box brain bread bridge brother bus
cake camp candy cap car card cat chair chalk cheese chin city class clock cloud coat coin cook corn cow crab cup dad dance desk dog doll door dress drum duck
ear egg elf face fan farm feet fence fire fish flag floor flower foot fork frog fruit game garden gate gift girl glass goat grape grass hair ham hat head hen
hill hole horse ink jam jar jet juice key kid king kite kitten lamp leg lemon lion lip lunch map mask meat milk mom moon mouse mouth mud nail neck nest nose
nut owl page pan pants park pen pencil pet pie pig pin pizza plate pond pool pot puppy queen rain rat ring road rock roof room rope rose sail salt sand seed
sheep ship shirt shoe shop sink sister skirt sky snake snow sock sofa soup spoon star step stick stone store street sun swing table tail tea teeth tent tiger
toe tooth top towel town toy train tree truck tub van vest wall web well wheel whale wind window wing wolf yard zoo zebra
apple banana bean berry butter carrot cherry chicken chip cookie cream donut grape honey jelly lettuce mango melon noodle onion orange pasta peach pear
pepper potato rice salad sandwich sauce snack soda steak sugar sushi taco tomato waffle yogurt dinner breakfast candle
act add ask bake bark beat bend bite blow boil bounce break brush build burn buy catch chase chew chop clap climb color count crawl cry dig dive dream dress
drop dry eat enjoy fill fix float fold follow found frown fry hang hate hear hide hike hop hug hum hunt join jump kick kiss knit knock lick lift listen lock
mix nap paint pass pat plan pour pray print push race rest ride ring rip roar rock roll rub run sail save scare scream shake share shine shout skate ski skip
slide smell smile sneeze snore spell spill spin splash stand stay sting stir swim talk taste teach tear throw tickle touch travel trip trust tug type visit
wait wake wave weep whistle win wink wipe yawn yell zip
able angry bad big bitter black blue bold brave bright broken brown busy calm careful cheap cheerful clever cloudy cold cool crazy cute dark deep dirty easy
empty fair fat fine flat free fresh friendly fun funny gentle glad gold golden good gray great green happy heavy helpful hungry huge icy jolly kind large
lazy lonely loud lovely lucky mad messy mild neat nice noisy odd orange pink plain polite poor proud purple quick quiet rainy red rich ripe rough round rude
sad safe salty scary sharp shiny short shy sick silly silver simple slow smart smooth soft sour spicy square sticky stormy strange strong sunny super sweet
tall tasty thick thin tidy tiny tired ugly warm weak wet wide wild windy wise wrong young
gently kindly loudly quickly quietly sadly slowly softly happily nicely really today tomorrow yesterday always often never sometimes outside inside
kitchen bedroom bathroom library dining hall living garage attic basement office classroom playground hospital market museum bakery restaurant
treasure forge throne tower armor helmet sword shield knight dragon castle palace wizard magic potion crystal jewel crown cape cloak banner torch
family father mother sister brother grandma grandpa uncle cousin friend teacher doctor nurse farmer pilot police chef baker driver singer artist
animal puppy kitten bunny pony lamb calf chick piglet duckling turkey parrot penguin panda koala monkey camel donkey rabbit turtle spider beetle
butterfly ladybug dolphin octopus shark seal squid starfish jellyfish shell ocean wave island river lake forest jungle desert mountain valley volcano
spring summer autumn winter season weather sunshine rainbow thunder lightning storm cloud fog ice frost snowman sled
morning noon afternoon evening night week month birthday holiday party picnic festival present surprise
red orange yellow green blue purple pink brown black white gray silver
zero one two three four five six seven eight nine ten eleven twelve twenty hundred
head hair face eyes ears nose mouth teeth tongue neck shoulder arm elbow hand finger thumb knee foot toes heart
pencil eraser ruler crayon marker paper scissors glue notebook backpack lunchbox computer tablet phone screen music song piano guitar violin flute
ball bat glove goal team race score medal prize winner player coach soccer tennis
`,EXTRA_SET=new Set(EXTRA_WORDS_TEXT.split(/\s+/).map(e=>e.trim().toLowerCase()).filter(e=>/^[a-z]{3,}$/.test(e))),EXTRA_ZH_TEXT="able:能夠的 about:關於 act:表演 add:加 after:在…之後 afternoon:下午 again:再一次 all:全部 also:也 always:總是 and:和 angry:生氣的 animal:動物 another:另一個 answer:答案 any:任何 are:是 arm:手臂 artist:畫家 ask:問 attic:閣樓 aunt:阿姨 autumn:秋天 away:離開 baby:嬰兒 backpack:背包 bad:壞的 bag:袋子 baker:麵包師傅 bakery:麵包店 band:樂團 bank:銀行 banner:旗幟 bark:狗叫 basement:地下室 bath:洗澡 bathroom:浴室 beach:海灘 beard:鬍子 beat:打敗 because:因為 bedroom:臥室 been:是（過去分詞） before:在…之前 being:正在是 below:在下面 belt:腰帶 bend:彎曲 best:最好的 better:更好的 between:在…之間 bit:一點點 bitter:苦的 blow:吹 body:身體 boil:煮沸 bold:大膽的 bone:骨頭 boot:靴子 both:兩個都 bounce:彈跳 boy:男孩 breakfast:早餐 bright:明亮的 bring:帶來 brother:哥哥／弟弟 brown:棕色 bunny:小兔子 burn:燃燒 busy:忙碌的 but:但是 buy:買 calf:小牛 call:叫 came:來了 camp:露營 can:可以 cap:帽子 cape:披風 card:卡片 catch:接住 chair:椅子 chalk:粉筆 change:改變 chase:追 cheap:便宜的 cheerful:開心的 chef:廚師 chew:咀嚼 chick:小雞 chin:下巴 chip:洋芋片 chop:切 clap:拍手 class:班級 classroom:教室 cloak:斗篷 cloudy:多雲的 coach:教練 come:來 computer:電腦 could:可以（過去式） cousin:表兄弟姊妹 crab:螃蟹 crawl:爬 crazy:瘋狂的 cry:哭 cut:剪 cute:可愛的 dad:爸爸 day:天 deep:深的 desk:書桌 did:做了 dining:用餐 dinner:晚餐 dirty:髒的 dive:潛水 doctor:醫生 does:做 dog:狗 dolphin:海豚 done:完成的 donkey:驢子 down:向下 dress:洋裝 driver:司機 drop:掉下 duckling:小鴨 each:每一個 ear:耳朵 ears:耳朵（複數） earth:地球 easy:簡單的 eight:八 elbow:手肘 eleven:十一 elf:小精靈 empty:空的 enjoy:享受 eraser:橡皮擦 even:甚至 evening:傍晚 every:每一個 eye:眼睛 eyes:眼睛（複數） face:臉 far:遠的 fat:胖的 father:父親 feet:腳（複數） few:很少 fill:裝滿 fine:很好的 finger:手指 first:第一 five:五 flat:平的 floor:地板 flute:長笛 fog:霧 follow:跟隨 food:食物 foot:腳 for:為了 forge:打鐵鋪 found:找到了 four:四 free:自由的 friendly:友善的 from:從 frost:霜 frown:皺眉 fry:油炸 full:滿的 garage:車庫 gave:給了 gently:輕輕地 get:得到 girl:女孩 give:給 glad:高興的 glass:玻璃杯 glue:膠水 goal:目標 goes:去 going:正在去 golden:金色的 good:好的 got:得到了 grandma:奶奶 grandpa:爺爺 gray:灰色 great:很棒的 guitar:吉他 had:有過 hair:頭髮 ham:火腿 hang:掛 happily:快樂地 hard:困難的 has:有 hate:討厭 have:有 head:頭 hear:聽見 heart:心 helmet:頭盔 helpful:有幫助的 her:她的 here:這裡 high:高的 hike:健行 him:他 his:他的 hold:拿著 hole:洞 holiday:假日 home:家 hop:跳 hospital:醫院 house:房子 how:如何 huge:巨大的 hum:哼歌 hundred:一百 hungry:餓的 hunt:打獵 hurt:受傷 icy:結冰的 ink:墨水 inside:在裡面 into:進入 island:島 its:它的 jar:罐子 jellyfish:水母 jet:噴射機 join:加入 jolly:快活的 juice:果汁 just:剛剛 keep:保持 kick:踢 kid:小孩 kindly:親切地 kiss:親吻 kitchen:廚房 kitten:小貓 knee:膝蓋 knit:編織 know:知道 koala:無尾熊 ladybug:瓢蟲 lamb:小羊 lamp:燈 large:大的 last:最後的 later:稍後 laugh:笑 lazy:懶惰的 leg:腿 let:讓 lettuce:生菜 library:圖書館 life:生命 lift:舉起 lightning:閃電 like:喜歡 lip:嘴唇 list:清單 listen:聽 little:小的 live:住 living:生活 lock:鎖 lonely:孤單的 long:長的 loud:大聲的 loudly:大聲地 lovely:可愛的 lucky:幸運的 lunch:午餐 lunchbox:便當盒 mad:生氣的 made:做了 make:做 man:男人 many:很多 marker:麥克筆 market:市場 mask:面具 may:可以 meat:肉 medal:獎牌 melon:哈密瓜 messy:亂七八糟的 might:可能 mild:溫和的 mom:媽媽 month:月 more:更多 morning:早上 most:最多 mother:母親 mouth:嘴巴 much:很多 mud:泥巴 museum:博物館 music:音樂 must:必須 myself:我自己 nail:指甲 name:名字 nap:午睡 near:附近 neat:整齊的 neck:脖子 need:需要 nest:鳥巢 never:從不 next:下一個 nice:好的 nicely:好好地 nine:九 noodle:麵 noon:中午 nose:鼻子 not:不 notebook:筆記本 now:現在 nurse:護士 ocean:海洋 octopus:章魚 odd:奇怪的 office:辦公室 often:常常 one:一 onion:洋蔥 only:只有 other:其他的 our:我們的 out:出去 outside:外面 over:在…上方 own:自己的 page:頁 palace:宮殿 pan:平底鍋 panda:熊貓 pants:褲子 part:部分 pass:經過 pasta:義大利麵 pat:輕拍 pen:原子筆 pencil:鉛筆 people:人們 pepper:胡椒 pet:寵物 phone:電話 piano:鋼琴 piglet:小豬 pilot:飛行員 pin:別針 pizza:披薩 place:地方 plain:簡單的 playground:遊樂場 please:請 point:指 police:警察 pony:小馬 pool:游泳池 poor:貧窮的 pot:鍋子 pour:倒 pray:祈禱 print:印 prize:獎品 puppy:小狗 put:放 quick:快的 quickly:快速地 quietly:安靜地 race:賽跑 rainy:下雨的 rat:老鼠 really:真的 rest:休息 restaurant:餐廳 rich:有錢的 ride:騎 rip:撕破 roll:滾 roof:屋頂 room:房間 rose:玫瑰 rough:粗糙的 round:圓的 rub:摩擦 rude:沒禮貌的 ruler:尺 sad:難過的 sadly:難過地 said:說了 salad:沙拉 salt:鹽 same:一樣的 sandwich:三明治 sauce:醬汁 save:拯救 say:說 school:學校 scissors:剪刀 score:分數 scream:尖叫 screen:螢幕 season:季節 see:看見 seven:七 shall:將要 shark:鯊魚 sharp:尖銳的 she:她 shell:貝殼 shine:發光 ship:船 shirt:襯衫 shoe:鞋子 short:短的 shoulder:肩膀 shout:大喊 show:展示 shy:害羞的 sick:生病的 silly:傻傻的 silver:銀色 simple:簡單的 singer:歌手 sink:水槽 sister:姊姊／妹妹 sit:坐 six:六 skip:跳過 skirt:裙子 smell:聞 smooth:光滑的 snore:打呼 soccer:足球 soda:汽水 sofa:沙發 some:一些 sometimes:有時候 soon:很快 sound:聲音 spicy:辣的 spill:灑出來 splash:潑水 squid:魷魚 stand:站 starfish:海星 start:開始 stay:留下 steak:牛排 stick:棍子 sticky:黏黏的 sting:刺 stir:攪拌 stop:停止 store:商店 stormy:暴風雨的 strange:奇怪的 such:如此 summer:夏天 sunshine:陽光 super:超級 sure:確定的 surprise:驚喜 sushi:壽司 table:桌子 tablet:平板電腦 taco:墨西哥夾餅 take:拿 talk:說話 teacher:老師 tear:眼淚 teeth:牙齒（複數） tell:告訴 ten:十 tennis:網球 tent:帳篷 that:那個 the:這個 their:他們的 them:他們 then:然後 there:那裡 these:這些 they:他們 thick:厚的 thin:薄的 thing:東西 this:這個 those:那些 three:三 throne:王座 through:穿過 thumb:大拇指 thunder:雷 tickle:搔癢 tiny:很小的 tired:累的 toe:腳趾 toes:腳趾（複數） told:告訴了 tomorrow:明天 tongue:舌頭 too:也 took:拿了 top:頂端 touch:摸 towel:毛巾 town:小鎮 travel:旅行 trust:信任 try:嘗試 tub:浴缸 tug:拉 turkey:火雞 twelve:十二 twenty:二十 two:二 type:打字 ugly:醜的 uncle:叔叔 under:在…下面 until:直到 upon:在…上 use:使用 valley:山谷 van:廂型車 very:非常 vest:背心 violin:小提琴 visit:拜訪 volcano:火山 wait:等待 wake:醒來 walk:走路 want:想要 was:是（過去式） watch:看 wave:揮手 way:路 weak:虛弱的 weather:天氣 week:星期 weep:哭泣 well:很好 went:去了 were:是（過去式） what:什麼 when:什麼時候 where:哪裡 which:哪一個 while:當…時 whistle:口哨 who:誰 why:為什麼 wide:寬的 will:將會 window:窗戶 windy:有風的 wing:翅膀 wink:眨眼 winner:贏家 wipe:擦 with:和…一起 word:單字 work:工作 world:世界 would:將會 wrong:錯的 yard:院子 yawn:打哈欠 year:年 yell:大叫 yes:是的 yesterday:昨天 yogurt:優格 you:你 young:年輕的 your:你的 zebra:斑馬 zero:零 zip:拉拉鍊 zoo:動物園",EXTRA_ZH={};EXTRA_ZH_TEXT.split(/\s+/).forEach(e=>{const a=e.indexOf(":");a>0&&(EXTRA_ZH[e.slice(0,a)]=e.slice(a+1))});const MORE_WORDS_TEXT=`
piano:鋼琴 hedgehog:刺蝟 emperor:皇帝 empress:女皇 icecream:冰淇淋（英文其實是兩個字：ice＋cream） unicorn:獨角獸 spaghetti:義大利麵 basketball:籃球 football:足球 baseball:棒球 volleyball:排球 badminton:羽毛球
swimming:游泳 skating:溜冰 skiing:滑雪 karate:空手道 kungfu:功夫 yoga:瑜伽 aardvark:土豚 alligator:短吻鱷 crocodile:鱷魚 kangaroo:袋鼠 koala:無尾熊 panda:熊貓
zebra:斑馬 giraffe:長頸鹿 hippo:河馬 hippopotamus:河馬 rhino:犀牛 rhinoceros:犀牛 cheetah:獵豹 leopard:花豹 jaguar:美洲豹 gorilla:大猩猩 chimpanzee:黑猩猩 monkey:猴子
camel:駱駝 llama:駱馬 donkey:驢子 squirrel:松鼠 raccoon:浣熊 beaver:海狸 otter:水獺 skunk:臭鼬 badger:獾 mole:鼴鼠 hamster:倉鼠 rabbit:兔子
bunny:小兔子 puppy:小狗 kitten:小貓 kitty:小貓咪 pony:小馬 lamb:小羊 calf:小牛 chick:小雞 duckling:小鴨 goose:鵝 geese:鵝（複數） turkey:火雞
peacock:孔雀 parrot:鸚鵡 penguin:企鵝 ostrich:鴕鳥 flamingo:紅鶴 swan:天鵝 eagle:老鵰 hawk:老鷹 falcon:隼 owl:貓頭鷹 crow:烏鴉 pigeon:鴿子
sparrow:麻雀 robin:知更鳥 woodpecker:啄木鳥 hummingbird:蜂鳥 seagull:海鷗 bat:蝙蝠 dolphin:海豚 whale:鯨魚 shark:鯊魚 octopus:章魚 squid:魷魚 jellyfish:水母
starfish:海星 seahorse:海馬 crab:螃蟹 lobster:龍蝦 shrimp:蝦子 clam:蛤蜊 oyster:牡蠣 seal:海豹 walrus:海象 turtle:海龜 tortoise:陸龜 lizard:蜥蜴
gecko:壁虎 chameleon:變色龍 iguana:鬣蜥 snake:蛇 cobra:眼鏡蛇 python:蟒蛇 frog:青蛙 toad:蟾蜍 tadpole:蝌蚪 butterfly:蝴蝶 caterpillar:毛毛蟲 moth:蛾
beetle:甲蟲 ladybug:瓢蟲 dragonfly:蜻蜓 grasshopper:蚱蜢 cricket:蟋蟀 mosquito:蚊子 spider:蜘蛛 scorpion:蠍子 snail:蝸牛 slug:蛞蝓 worm:蟲 earthworm:蚯蚓
ant:螞蟻 bee:蜜蜂 wasp:黃蜂 firefly:螢火蟲 platypus:鴨嘴獸 sloth:樹懶 anteater:食蟻獸 armadillo:犰狳 porcupine:豪豬 moose:麋鹿 deer:鹿 reindeer:馴鹿
elk:麋鹿 buffalo:水牛 bison:野牛 yak:犛牛 goat:山羊 sheep:綿羊 pig:豬 cow:母牛 bull:公牛 horse:馬 wolf:狼 wolves:狼（複數）
fox:狐狸 bear:熊 polar:北極的 lion:獅子 tiger:老虎 mouse:老鼠 mice:老鼠（複數） rat:大老鼠 dinosaur:恐龍 dragon:龍 phoenix:鳳凰 mermaid:美人魚
fairy:仙子 elf:精靈 elves:精靈（複數） giant:巨人 troll:巨魔 goblin:哥布林 ogre:食人魔 monster:怪物 ghost:鬼 vampire:吸血鬼 zombie:殭屍 mummy:木乃伊
witch:女巫 wizard:巫師 knight:騎士 princess:公主 prince:王子 queen:女王 king:國王 castle:城堡 palace:宮殿 tower:塔 throne:王座 crown:皇冠
sword:劍 shield:盾牌 armor:盔甲 helmet:頭盔 arrow:箭 bow:弓 spear:長矛 axe:斧頭 hammer:鎚子 wand:魔杖 potion:藥水 spell:咒語
magic:魔法 treasure:寶藏 jewel:珠寶 diamond:鑽石 ruby:紅寶石 emerald:綠寶石 sapphire:藍寶石 pearl:珍珠 gold:金 silver:銀 coin:硬幣 map:地圖
compass:指南針 pirate:海盜 ninja:忍者 samurai:武士 robot:機器人 alien:外星人 astronaut:太空人 rocket:火箭 spaceship:太空船 planet:行星 galaxy:銀河 comet:彗星
meteor:流星 satellite:衛星 telescope:望遠鏡 breakfast:早餐 lunch:午餐 dinner:晚餐 snack:點心 dessert:甜點 pizza:披薩 hamburger:漢堡 burger:漢堡 sandwich:三明治
hotdog:熱狗 noodle:麵 noodles:麵條 dumpling:餃子 dumplings:餃子（複數） rice:米飯 soup:湯 salad:沙拉 bread:麵包 toast:吐司 cereal:麥片 pancake:鬆餅
waffle:鬆餅（格子） cookie:餅乾 cake:蛋糕 cupcake:杯子蛋糕 pie:派 donut:甜甜圈 muffin:馬芬 candy:糖果 chocolate:巧克力 lollipop:棒棒糖 popcorn:爆米花 chips:洋芋片
fries:薯條 ketchup:番茄醬 cheese:起司 butter:奶油 jam:果醬 honey:蜂蜜 sugar:糖 salt:鹽 pepper:胡椒 egg:蛋 bacon:培根 sausage:香腸
ham:火腿 steak:牛排 chicken:雞肉 beef:牛肉 pork:豬肉 fish:魚 tofu:豆腐 milk:牛奶 juice:果汁 water:水 tea:茶 coffee:咖啡
soda:汽水 milkshake:奶昔 yogurt:優格 apple:蘋果 banana:香蕉 orange:柳橙 grape:葡萄 grapes:葡萄（複數） strawberry:草莓 blueberry:藍莓 cherry:櫻桃 peach:桃子
pear:梨子 plum:李子 mango:芒果 pineapple:鳳梨 watermelon:西瓜 melon:香瓜 lemon:檸檬 lime:萊姆 kiwi:奇異果 coconut:椰子 papaya:木瓜 guava:芭樂
avocado:酪梨 tomato:番茄 tomatoes:番茄（複數） potato:馬鈴薯 potatoes:馬鈴薯（複數） carrot:紅蘿蔔 onion:洋蔥 garlic:大蒜 corn:玉米 pea:豌豆 peas:豌豆（複數） bean:豆子
beans:豆子（複數） cabbage:高麗菜 lettuce:萵苣 broccoli:花椰菜 cucumber:小黃瓜 pumpkin:南瓜 mushroom:蘑菇 spinach:菠菜 eggplant:茄子 peanut:花生 nut:堅果 head:頭
hair:頭髮 face:臉 eye:眼睛 eyes:眼睛（複數） ear:耳朵 nose:鼻子 mouth:嘴巴 tooth:牙齒 teeth:牙齒（複數） tongue:舌頭 lip:嘴唇 cheek:臉頰
chin:下巴 neck:脖子 shoulder:肩膀 arm:手臂 elbow:手肘 hand:手 finger:手指 thumb:大拇指 nail:指甲 chest:胸部 back:背 tummy:肚子
belly:肚子 stomach:胃 leg:腿 knee:膝蓋 foot:腳 feet:腳（複數） toe:腳趾 heel:腳跟 body:身體 skin:皮膚 bone:骨頭 heart:心臟
brain:大腦 blood:血 shirt:襯衫 tshirt:T恤 sweater:毛衣 jacket:夾克 coat:外套 hoodie:連帽衣 dress:洋裝 skirt:裙子 pants:褲子 shorts:短褲
jeans:牛仔褲 sock:襪子 socks:襪子（複數） shoe:鞋子 shoes:鞋子（複數） boot:靴子 boots:靴子（複數） sneakers:運動鞋 sandals:涼鞋 slippers:拖鞋 hat:帽子 cap:棒球帽
scarf:圍巾 mitten:連指手套 gloves:手套 belt:皮帶 tie:領帶 pajamas:睡衣 uniform:制服 raincoat:雨衣 umbrella:雨傘 glasses:眼鏡 sunglasses:太陽眼鏡 watch:手錶
necklace:項鍊 bracelet:手環 ring:戒指 earring:耳環 wallet:錢包 purse:錢包 bag:袋子 backpack:背包 pocket:口袋 button:鈕扣 zipper:拉鍊 father:爸爸
mother:媽媽 dad:爸爸 mom:媽媽 daddy:爸比 mommy:媽咪 parent:父母 parents:父母（複數） brother:哥哥／弟弟 sister:姊姊／妹妹 baby:寶寶 son:兒子 daughter:女兒
grandpa:爺爺 grandma:奶奶 grandfather:祖父 grandmother:祖母 uncle:叔叔 aunt:阿姨 cousin:表兄弟姊妹 family:家人 friend:朋友 neighbor:鄰居 classmate:同學 teacher:老師
student:學生 principal:校長 doctor:醫生 nurse:護理師 dentist:牙醫 police:警察 policeman:警察 firefighter:消防員 farmer:農夫 cook:廚師 chef:主廚 baker:麵包師傅
driver:司機 pilot:飛行員 sailor:水手 soldier:士兵 artist:畫家 singer:歌手 dancer:舞者 actor:演員 writer:作家 scientist:科學家 engineer:工程師 builder:建築工人
mailman:郵差 vet:獸醫 clerk:店員 waiter:服務生 boss:老闆 hero:英雄 leader:領袖 captain:隊長 people:人們 person:人 man:男人 men:男人（複數）
woman:女人 women:女人（複數） child:小孩 children:小孩（複數） kid:小孩 kids:小孩（複數） boy:男孩 girl:女孩 lady:女士 gentleman:紳士 school:學校 classroom:教室
library:圖書館 playground:遊樂場 gym:體育館 office:辦公室 hospital:醫院 clinic:診所 bank:銀行 market:市場 supermarket:超市 store:商店 shop:商店 mall:購物中心
bakery:麵包店 restaurant:餐廳 cafe:咖啡店 hotel:旅館 museum:博物館 zoo:動物園 park:公園 farm:農場 garden:花園 beach:海灘 airport:機場 station:車站
street:街道 road:路 bridge:橋 city:城市 town:城鎮 village:村莊 country:國家 house:房子 home:家 apartment:公寓 room:房間 bedroom:臥室
bathroom:浴室 kitchen:廚房 garage:車庫 yard:院子 roof:屋頂 wall:牆 floor:地板 door:門 window:窗戶 stairs:樓梯 elevator:電梯 table:桌子
chair:椅子 desk:書桌 bed:床 sofa:沙發 couch:沙發 lamp:檯燈 clock:時鐘 mirror:鏡子 shelf:架子 closet:衣櫃 drawer:抽屜 pillow:枕頭
blanket:毯子 towel:毛巾 soap:肥皂 toothbrush:牙刷 toothpaste:牙膏 shower:淋浴 bathtub:浴缸 toilet:馬桶 sink:水槽 fridge:冰箱 refrigerator:冰箱 oven:烤箱
stove:爐子 microwave:微波爐 plate:盤子 bowl:碗 cup:杯子 glass:玻璃杯 mug:馬克杯 fork:叉子 spoon:湯匙 knife:刀子 chopsticks:筷子 pot:鍋子
pan:平底鍋 bottle:瓶子 box:盒子 basket:籃子 bucket:水桶 key:鑰匙 lock:鎖 phone:電話 television:電視 radio:收音機 camera:相機 computer:電腦
keyboard:鍵盤 laptop:筆電 video:影片 game:遊戲 toy:玩具 doll:娃娃 teddy:泰迪熊 puzzle:拼圖 kite:風箏 balloon:氣球 bubble:泡泡 block:積木
crayon:蠟筆 sticker:貼紙 drum:鼓 trumpet:喇叭 guitar:吉他 violin:小提琴 flute:長笛 harp:豎琴 car:汽車 bus:公車 taxi:計程車 truck:卡車
train:火車 subway:地鐵 bike:腳踏車 bicycle:腳踏車 motorcycle:摩托車 scooter:滑板車 skateboard:滑板 boat:小船 ship:船 submarine:潛水艇 airplane:飛機 plane:飛機
helicopter:直升機 tractor:拽引機 ambulance:救護車 tank:坦克 wheel:輪子 engine:引擎 sun:太陽 moon:月亮 star:星星 stars:星星（複數） sky:天空 cloud:雲
rain:雨 rainbow:彩虹 snow:雪 snowman:雪人 snowflake:雪花 ice:冰 wind:風 storm:暴風雨 thunder:雷 lightning:閃電 fog:霧 weather:天氣
sunny:晴朗的 cloudy:多雲的 rainy:下雨的 snowy:下雪的 windy:有風的 hot:熱的 cold:冷的 warm:溫暖的 cool:涼爽的 spring:春天 summer:夏天 autumn:秋天
fall:秋天 winter:冬天 season:季節 earth:地球 world:世界 land:陸地 sea:海 ocean:海洋 river:河 lake:湖 pond:池塘 island:島
mountain:山 hill:小山 volcano:火山 cave:洞穴 forest:森林 jungle:叢林 desert:沙漠 field:田野 grass:草 tree:樹 trees:樹（複數） leaf:葉子
leaves:葉子（複數） flower:花 rose:玫瑰 tulip:鬱金香 sunflower:向日葵 lily:百合 daisy:雛菊 plant:植物 seed:種子 root:根 branch:樹枝 wood:木頭
rock:岩石 stone:石頭 sand:沙子 mud:泥巴 fire:火 smoke:煙 air:空氣 red:紅色 yellow:黃色 green:綠色 blue:藍色 purple:紫色
pink:粉紅色 brown:棕色 black:黑色 white:白色 gray:灰色 grey:灰色 color:顏色 colour:顏色 one:一 two:二 three:三 four:四
five:五 six:六 seven:七 eight:八 nine:九 ten:十 eleven:十一 twelve:十二 thirteen:十三 fourteen:十四 fifteen:十五 sixteen:十六
seventeen:十七 eighteen:十八 nineteen:十九 twenty:二十 thirty:三十 forty:四十 fifty:五十 sixty:六十 seventy:七十 eighty:八十 ninety:九十 hundred:百
thousand:千 million:百萬 first:第一 second:第二 third:第三 last:最後的 zero:零 number:數字 monday:星期一 tuesday:星期二 wednesday:星期三 thursday:星期四
friday:星期五 saturday:星期六 sunday:星期日 january:一月 february:二月 march:三月 april:四月 may:五月 june:六月 july:七月 august:八月 september:九月
october:十月 november:十一月 december:十二月 today:今天 tomorrow:明天 yesterday:昨天 morning:早上 noon:中午 afternoon:下午 evening:傍晚 night:晚上 tonight:今晚
week:星期 weekend:週末 month:月 year:年 birthday:生日 holiday:假日 vacation:假期 christmas:聖誕節 halloween:萬聖節 party:派對 present:禮物 gift:禮物
time:時間 hour:小時 minute:分鐘 run:跑 ran:跑（過去式） walk:走 jump:跳 hop:單腳跳 skip:跳著走 climb:爬 swim:游泳 swam:游泳（過去式）
fly:飛 flew:飛（過去式） ride:騎 rode:騎（過去式） drive:開車 dance:跳舞 sing:唱歌 sang:唱歌（過去式） play:玩 read:讀 write:寫 wrote:寫（過去式）
draw:畫 drew:畫（過去式） paint:畫畫 cut:剪 build:建造 built:建造（過去式） make:做 made:做（過去式） bake:烤 eat:吃 ate:吃（過去式） drink:喝
drank:喝（過去式） sleep:睡覺 slept:睡覺（過去式） wake:醒來 woke:醒來（過去式） sit:坐 sat:坐（過去式） stand:站 stood:站（過去式） lie:躺 open:打開 close:關上
push:推 pull:拉 throw:丟 threw:丟（過去式） catch:接 caught:接住（過去式） kick:踢 hit:打 hold:拿著 held:拿著（過去式） carry:搬 give:給
gave:給（過去式） take:拿 took:拿（過去式） bring:帶來 brought:帶來（過去式） buy:買 bought:買（過去式） sell:賣 sold:賣（過去式） pay:付錢 find:找到 found:找到（過去式）
lose:遺失 lost:遺失（過去式） win:贏 won:贏（過去式） help:幫忙 look:看 see:看見 saw:看見（過去式） listen:聽 hear:聽見 heard:聽見（過去式） say:說
said:說（過去式） tell:告訴 told:告訴（過去式） talk:說話 speak:說 spoke:說（過去式） ask:問 answer:回答 call:打電話 shout:大叫 cry:哭 laugh:笑
smile:微笑 think:想 thought:想（過去式） know:知道 knew:知道（過去式） learn:學習 study:讀書 teach:教 taught:教（過去式） remember:記得 forget:忘記 forgot:忘記（過去式）
like:喜歡 love:愛 hate:討厭 want:想要 need:需要 wish:希望 hope:希望 try:嘗試 start:開始 begin:開始 began:開始（過去式） finish:完成
stop:停止 wait:等待 come:來 came:來（過去式） went:去（過去式） leave:離開 left:離開（過去式） arrive:到達 move:移動 turn:轉 fell:跌倒（過去式） grow:長大
grew:長大（過去式） wash:洗 clean:清潔 brush:刷 wear:穿 wore:穿（過去式） put:放 keep:保持 kept:保持（過去式） send:寄 sent:寄（過去式） feel:感覺
felt:感覺（過去式） share:分享 hug:擁抱 kiss:親吻 visit:拜訪 travel:旅行 explore:探險 fight:戰鬥 fought:戰鬥（過去式） save:拯救 protect:保護 hide:躲
hid:躲（過去式） seek:找 shine:發光 shone:發光（過去式） glow:發光 break:打破 broke:打破（過去式） fix:修理 mix:混合 pour:倒 count:數 choose:選擇
chose:選擇（過去式） pick:挑選 shake:搖 roll:滾 bounce:彈跳 float:漂浮 dig:挖 dug:挖（過去式） feed:餵 fed:餵（過去式） bite:咬 bit:咬（過去式）
sting:叮 chase:追 escape:逃跑 rescue:救援 big:大的 small:小的 little:小的 tiny:很小的 huge:巨大的 tall:高的 short:矮的 long:長的
wide:寬的 thin:瘦的 fat:胖的 heavy:重的 light:輕的 fast:快的 slow:慢的 quick:快速的 strong:強壯的 weak:虛弱的 happy:快樂的 sad:傷心的
angry:生氣的 scared:害怕的 afraid:害怕的 brave:勇敢的 shy:害羞的 proud:驕傲的 excited:興奮的 bored:無聊的 tired:累的 sleepy:想睡的 hungry:餓的 thirsty:渴的
full:飽的 sick:生病的 healthy:健康的 good:好的 bad:壞的 nice:好的 kind:親切的 mean:兇的 friendly:友善的 funny:好笑的 silly:傻傻的 smart:聰明的
clever:聰明的 wise:有智慧的 lazy:懶惰的 busy:忙碌的 quiet:安靜的 loud:大聲的 noisy:吵鬧的 new:新的 old:舊的／老的 young:年輕的 pretty:漂亮的 beautiful:美麗的
cute:可愛的 ugly:醜的 dirty:髒的 wet:濕的 dry:乾的 soft:軟的 hard:硬的 smooth:光滑的 rough:粗糙的 sharp:尖的 round:圓的 square:正方形的
flat:平的 deep:深的 high:高的 low:低的 near:近的 far:遠的 early:早的 late:晚的 easy:簡單的 difficult:困難的 rich:有錢的 poor:窮的
cheap:便宜的 expensive:貴的 sweet:甜的 sour:酸的 salty:鹹的 spicy:辣的 bitter:苦的 yummy:好吃的 delicious:美味的 empty:空的 dark:黑暗的 bright:明亮的
shiny:閃亮的 colorful:彩色的 special:特別的 favorite:最喜歡的 important:重要的 dangerous:危險的 safe:安全的 alive:活的 dead:死的 real:真的 true:真的 wrong:錯的
right:對的 ready:準備好的 famous:有名的 strange:奇怪的 wonderful:很棒的 amazing:驚人的 awesome:超棒的 great:很棒的 terrible:糟糕的 perfect:完美的 circle:圓形 triangle:三角形
rectangle:長方形 shape:形狀 line:線 dot:點 picture:圖片 photo:照片 story:故事 book:書 page:頁 word:字 letter:字母 alphabet:字母表
sentence:句子 question:問題 homework:功課 test:考試 lesson:課 class:班級 math:數學 english:英文 science:科學 art:美術 music:音樂 sport:運動
sports:運動 history:歷史 pencil:鉛筆 pen:原子筆 eraser:橡皮擦 ruler:尺 notebook:筆記本 paper:紙 scissors:剪刀 glue:膠水 tape:膠帶 board:黑板
chalk:粉筆 globe:地球儀 dictionary:字典 very:非常 really:真的 always:總是 never:從不 sometimes:有時候 often:常常 usually:通常 again:再一次 also:也
only:只有 just:只是 still:還是 soon:很快 later:等一下 now:現在 then:然後 here:這裡 there:那裡 where:哪裡 when:什麼時候 what:什麼
which:哪一個 whose:誰的 why:為什麼 how:怎麼 who:誰 because:因為 maybe:也許 please:請 thank:謝謝 thanks:謝謝 sorry:對不起 hello:你好
goodbye:再見 okay:好的 yes:是 every:每個 each:每個 some:一些 many:很多 much:很多 more:更多 most:最多 few:很少 lots:很多
both:兩個都 other:其他的 another:另一個 together:一起 alone:單獨 inside:裡面 outside:外面 above:上面 below:下面 under:下面 behind:後面 between:中間
beside:旁邊 around:周圍 through:穿過 across:橫越 toward:朝向 without:沒有 with:和 from:從 into:進入 over:在上方 after:之後 before:之前
during:在…期間 until:直到 upstairs:樓上 downstairs:樓下 everywhere:到處 anywhere:任何地方 somewhere:某個地方 everyone:每個人 everybody:每個人 someone:某人 nobody:沒有人 something:某個東西
nothing:什麼都沒有 everything:每樣東西 anything:任何東西 internet:網路 website:網站 email:電子郵件 tablet:平板 screen:螢幕 printer:印表機 battery:電池 flashlight:手電筒 candle:蠟燭
lantern:燈籠 torch:火把 ladder:梯子 rope:繩子 chain:鍊子 wire:電線 tool:工具 shovel:鏟子 broom:掃把 comb:梳子 needle:針 thread:線
tent:帳篷 flag:旗子 sign:標誌 ticket:票 money:錢 card:卡片 envelope:信封 stamp:郵票 newspaper:報紙 magazine:雜誌 calendar:日曆 album:相簿
diary:日記 poster:海報 trophy:獎盃 medal:獎牌 prize:獎品 cage:籠子 nest:鳥巢 web:蜘蛛網 hive:蜂巢 shell:貝殼 feather:羽毛 fur:毛皮
wing:翅膀 wings:翅膀（複數） tail:尾巴 horn:角 claw:爪子 paw:腳掌 beak:鳥嘴 fin:鰭 scale:鱗片 church:教堂 temple:寺廟 factory:工廠
stadium:體育場 theater:劇院 cinema:電影院 aquarium:水族館 circus:馬戲團 fountain:噴水池 waterfall:瀑布 lighthouse:燈塔 tunnel:隧道 harbor:港口 port:港口 coast:海岸
shore:岸邊 valley:山谷 canyon:峽谷 glacier:冰河 iceberg:冰山 swamp:沼澤 meadow:草地 rainforest:雨林 north:北方 south:南方 east:東方 west:西方
middle:中間 center:中心 corner:角落 side:旁邊 top:頂端 bottom:底部 front:前面 end:結尾 adventure:冒險 journey:旅程 quest:任務 battle:戰鬥
enemy:敵人 friendship:友誼 kingdom:王國 legend:傳說 myth:神話 villain:壞人 secret:祕密 mystery:謎 riddle:謎語 clue:線索 gate:大門 path:小路
trail:步道 maze:迷宮 trap:陷阱 power:力量 energy:能量 courage:勇氣 wisdom:智慧 luck:好運 dream:夢 idea:想法 plan:計畫 problem:問題
mistake:錯誤 surprise:驚喜 fun:好玩 joke:笑話 race:比賽 contest:競賽 champion:冠軍 winner:贏家 team:隊伍 goal:目標 score:分數 point:分
level:等級 victory:勝利 cheerful:開心的 gentle:溫柔的 honest:誠實的 polite:有禮貌的 rude:沒禮貌的 careful:小心的 careless:粗心的 helpful:樂於助人的 hopeful:充滿希望的 lucky:幸運的
lonely:孤單的 nervous:緊張的 worried:擔心的 surprised:驚訝的 confused:困惑的 calm:冷靜的 curious:好奇的 crazy:瘋狂的 fancy:華麗的 golden:金色的 wooden:木頭做的 frozen:結冰的
broken:壞掉的 fluffy:毛茸茸的 sticky:黏黏的 slippery:滑溜溜的 crunchy:脆脆的 juicy:多汁的 fresh:新鮮的 rotten:壞掉的 ancient:古老的 modern:現代的 enormous:巨大的 gigantic:巨大的
mighty:強大的 powerful:強大的 invisible:看不見的 magical:神奇的 royal:皇家的 wild:野生的 tame:溫馴的 fierce:兇猛的 grumpy:脾氣壞的 naughty:調皮的 sneaky:鬼鬼祟祟的 imagine:想像
believe:相信 decide:決定 discover:發現 invent:發明 create:創造 collect:收集 practice:練習 improve:進步 prepare:準備 promise:答應 agree:同意 allow:允許
enjoy:享受 giggle:咯咯笑 whisper:小聲說 scream:尖叫 yell:大喊 sneeze:打噴嚏 cough:咳嗽 yawn:打哈欠 blink:眨眼 wave:揮手 clap:拍手 touch:摸
smell:聞 taste:嚐 hurry:趕快 rush:衝 crawl:爬行 slide:滑 swing:盪鞦韆 spin:旋轉 twist:扭 bend:彎曲 stretch:伸展 kneel:跪下
lift:舉起 drop:掉落 fill:裝滿 join:加入 follow:跟著 lead:帶領 guide:引導 guard:守衛 attack:攻擊 defend:防守 shoot:射 aim:瞄準
knock:敲 boil:煮沸 fry:炸 melt:融化 freeze:結冰 burn:燃燒 explode:爆炸 vanish:消失 appear:出現 return:回來 repeat:重複 check:檢查
guess:猜 solve:解決 measure:測量 weigh:秤重
`;MORE_WORDS_TEXT.split(/\s+/).forEach(e=>{const a=e.indexOf(":");if(a<=0)return;const _=e.slice(0,a).toLowerCase(),n=e.slice(a+1);/^[a-z]{3,}$/.test(_)&&(EXTRA_SET.add(_),EXTRA_ZH[_]||(EXTRA_ZH[_]=n))});function zhWithSeen(e,a){const _=G&&G.seen&&G.seen[e]&&G.seen[e].zh;return _&&a&&!a.includes(_)?`${a}／${_}`:a||_||""}function zhOf(e){return EXTRA_ZH[e]||ALL_WORDS[e]&&ALL_WORDS[e].zh||""}function extraZh(e){if(zhOf(e))return zhOf(e);const a=[];if(e.endsWith("ies")&&a.push([e.slice(0,-3)+"y","複數"]),e.endsWith("es")&&a.push([e.slice(0,-2),"複數"]),e.endsWith("s")&&a.push([e.slice(0,-1),"複數"]),e.endsWith("ing")){const _=e.slice(0,-3);a.push([_,"正在"],[_+"e","正在"]),_.length>2&&_[_.length-1]===_[_.length-2]&&a.push([_.slice(0,-1),"正在"])}if(e.endsWith("ed")){const _=e.slice(0,-2);a.push([_,"過去式"],[e.slice(0,-1),"過去式"]),e.endsWith("ied")&&a.push([e.slice(0,-3)+"y","過去式"]),_.length>2&&_[_.length-1]===_[_.length-2]&&a.push([_.slice(0,-1),"過去式"])}if(e.endsWith("er")){const _=e.slice(0,-2);a.push([_,"更…"],[e.slice(0,-1),"更…"])}for(const[_,n]of a)if(_.length>=3&&zhOf(_))return`${zhOf(_)}（${_} 的${n==="正在"?"進行式":n==="更…"?"變化":n}）`;return""}function knownBase(e){return!!ALL_WORDS[e]||EXTRA_SET.has(e)}function isRealWord(e){if(knownBase(e))return!0;const a=[];if(e.endsWith("s")&&a.push(e.slice(0,-1)),e.endsWith("es")&&a.push(e.slice(0,-2)),e.endsWith("ies")&&a.push(e.slice(0,-3)+"y"),e.endsWith("ing")){const _=e.slice(0,-3);a.push(_,_+"e"),_.length>2&&_[_.length-1]===_[_.length-2]&&a.push(_.slice(0,-1))}if(e.endsWith("ed")){const _=e.slice(0,-2);a.push(_,e.slice(0,-1)),_.length>2&&_[_.length-1]===_[_.length-2]&&a.push(_.slice(0,-1))}if(e.endsWith("er")){const _=e.slice(0,-2);a.push(_,e.slice(0,-1))}return a.some(_=>_.length>=3&&knownBase(_))}function wordInfo(e){return ALL_WORDS[e]?ALL_WORDS[e]:G&&G.seen&&G.seen[e]?{word:e,pos:"",zh:G.seen[e].zh,region:null,extra:!0,item:!0}:isRealWord(e)?{word:e,pos:"",zh:extraZh(e)||"通用英文單字",region:null,extra:!0}:null}const SCORE={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10},VOWELS=["A","E","I","O","U"],CONSONANTS=Object.keys(SCORE).filter(e=>!VOWELS.includes(e)),isVowel=e=>VOWELS.includes(e);
