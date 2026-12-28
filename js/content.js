/* ================= 문장 (직접 만든 콘텐츠) ================= */
const NUMW=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen"];
// 나이는 한국어 고유어로 읽어요 (7살 → 일곱 살, TTS가 "칠살"로 읽지 않게)
const KAGE=n=>{const k=["","한","두","세","네","다섯","여섯","일곱","여덟","아홉"];n=+n;return n>=1&&n<=19?(n>=10?"열"+k[n-10]:k[n])+" 살":n+"살"};
// 아이 영어 이름: 설정의 이름 → 없으면 계정(프로필) 이름이 영어일 때 그 이름 → 없으면 Captain
const realName=n=>{n=String(n||"").trim();return /^captain$/i.test(n)?"":n}; // 기본값 Captain은 이름이 없는 것으로 봐요
const capFix=t=>{const n=NAME();return n==="Captain"?String(t??""):String(t??"").replace(/\bCaptain\b/g,n)}; // 영어 대사의 Captain → 아이 이름
const capKo=t=>{const n=NAME();return n==="Captain"?String(t??""):String(t??"").replace(/대장/g,n)};
const NAME=()=>{const n=realName(S.set.name);if(n)return n;try{const p=PROF.list.find(x=>x.id===PROF.cur),pn=((p&&p.name)||"").trim();if(/^[A-Za-z][A-Za-z .'-]*$/.test(pn))return pn}catch(e){}return "Captain"};
const AGE=()=>{const a=parseInt(S.set.age,10);return a>=0&&a<NUMW.length?a:8};
/* good: 혼자서 맞는 문장 / key: 뜻은 통함 / fix: 자주 잘못 알아듣는 소리 고치기 */
const ITEMS=[
 {id:"feel",mk:()=>"저는 행복해요.",topic:"기분",pic:"😊",q:"Hi! How are you?",ko:"안녕! 기분이 어때?",model:()=>"I'm happy.",
  good:/\bi am (very |so |really )?(fine|good|great|happy|ok|okay|sad|tired|hungry|sleepy|excited|well|angry|cool|bored|super)\b/,key:/fine|good|great|happy|ok|okay|sad|tired|sleepy|excited/},
 {id:"name",mk:()=>"제 이름은 "+NAME()+"예요.",topic:"이름",pic:"🙋",q:"What's your name?",ko:"이름이 뭐야?",model:()=>"My name is "+NAME()+".",
  good:/\b(my name is|i am) [a-z]{2,}/,key:/./,
  fix:()=>[[/\bmy name is (yeah )?[a-z]{2,}( john)?\b/g,"my name is "+norm(NAME())]]}, // 아이 이름은 자주 다르게 들려요 (legend, diego, kitchen…)
 {id:"age",mk:()=>"저는 "+KAGE(AGE())+"이에요.",topic:"나이",pic:"🎂",q:"How old are you?",ko:"몇 살이야?",model:()=>"I'm "+NUMW[AGE()]+" years old.",
  good:/\bi am \d+( years old\b|$)/,key:/\d|old|year/,
  fix:()=>[[/\b(easter|eastern|east here|is there)( old)?\b/g,AGE()+" years old"],[/\bate\b/g,"8"],[/\bi am a (\d+)/g,"i am $1"],[/\bears? old\b/g,"years old"]]},
 {id:"hobby",mk:()=>"저는 축구하는 걸 좋아해요.",topic:"취미",pic:"⚽🧱🎮",q:"What's your hobby?",ko:"취미가 뭐야?",model:()=>"I like playing soccer.",
  good:/\b(i like|i love|i enjoy|my hobby is) [a-z]{2,}/,key:/soccer|game|lego|block|draw|play|read|swim|bike|hobby|robot|car/},
 {id:"food",mk:()=>"저는 피자를 먹고 싶어요.",topic:"먹고 싶은 것",pic:"🍕🍗🍜",q:"What do you want to eat?",ko:"뭐 먹고 싶어?",model:()=>"I want to eat pizza.",
  good:/\bi want (to eat )?(some |a |an )?[a-z]{2,}/,key:/pizza|chicken|noodle|ramen|rice|want|eat/},
 {id:"looking",mk:()=>"네, 장난감을 찾고 있어요.",topic:"가게에서",pic:"🧸🔍",q:"Are you looking for something?",ko:"뭐 찾고 있니? (가게 직원이 물어봐요)",model:()=>"Yes, I'm looking for a toy.",
  good:/\b(yes i am|no i am not|i am looking for [a-z]{2,}|no thank you|just looking)\b/,key:/yes|no|look|toy|find/},
 {id:"hungry",mk:()=>"네, 배고파요.",topic:"몸 상태",pic:"🍔",q:"Are you hungry?",ko:"배고파?",model:()=>"Yes, I am.",
  good:/\b(yes i am|no i am not|i am (so |very )?hungry|i am not hungry)\b/,key:/yes|no|hungry/},
 {id:"family",mk:()=>"저는 엄마 아빠랑 살아요.",topic:"가족",pic:"👨‍👩‍👦",q:"Who do you live with?",ko:"누구랑 같이 살아?",model:()=>"I live with my mom and dad.",
  good:/\bi live with (my )?[a-z]{2,}/,key:/mom|dad|sister|brother|family|grandma|grandpa/},
 {id:"pet",mk:()=>"아니요, 없어요.",topic:"반려동물",pic:"🐹",q:"Do you have a pet?",ko:"키우는 동물 있어?",model:()=>"No, I don't.",
  good:/\b(yes i do|no i do not|i have (an? |\d+ )?[a-z]{2,}|i do not have)\b/,key:/yes|no|have|dog|cat|fish/},
 {id:"swim",mk:()=>"네, 할 수 있어요.",topic:"할 수 있는 것",pic:"🏊",q:"Can you swim?",ko:"수영할 수 있어?",model:()=>"Yes, I can.",
  good:/\b(yes i can|no i can not|i can swim|i can not swim)\b/,key:/yes|no|can|swim/},
 {id:"going",mk:()=>"저는 학교에 가요.",topic:"어디 가?",pic:"🎒",q:"Where are you going?",ko:"어디 가는 중이야?",model:()=>"I'm going to school.",
  good:/\bi am going (to [a-z]{2,}|home)/,key:/school|home|park|going|academy/},
 {id:"playmom",mk:()=>"엄마랑 놀고 싶어요.",mission:true,topic:"놀고 싶을 때",pic:"👩‍👦",q:"엄마랑 놀고 싶어요!",ko:"힌트: I want to play ...",model:()=>"I want to play with mom.",
  good:/\bi want to play with (my )?(mom|mommy|mother)\b/,key:/play|mom|want/},
 {id:"boardgame",mk:()=>"아빠랑 보드게임 하고 싶어요.",mission:true,topic:"하고 싶은 놀이",pic:"🎲",q:"아빠랑 보드게임 하고 싶어요!",ko:"힌트: I want to play board games ...",model:()=>"I want to play board games with dad.",
  good:/\bi want to play (a )?board ?games? with (my )?(dad|daddy|father)\b/,key:/board|game|dad|play/},
 {id:"momhome",mk:()=>"엄마 언제 집에 와요?",mission:true,topic:"궁금한 것 묻기",pic:"🚪⏰",q:"엄마가 언제 집에 오는지 물어봐요!",ko:"힌트: When is mom ...?",model:()=>"When is mom coming home?",
  good:/\bwhen (is (my )?mom(my)? coming|will (my )?mom(my)? come)( back)? home\b/,key:/when|mom|home/},
 {id:"water",mk:()=>"물 좀 주실래요?",mission:true,topic:"부탁하기",pic:"💧",q:"목이 말라요. 물 달라고 해 봐요!",ko:"힌트: Can I have ...?",model:()=>"Can I have some water, please?",
  good:/\b((can|may|could) i (have|get|drink) (some |a )?(water|cup of water)|i want (some )?water|i am thirsty)\b/,key:/water|thirsty/},
 {id:"toilet",mk:()=>"화장실에 가야 해요.",mission:true,topic:"급할 때",pic:"🚽",q:"화장실에 가고 싶어요!",ko:"힌트: I need to go ...",model:()=>"I need to go to the bathroom.",
  good:/\b(i (need|want|have) to go to the (bathroom|toilet|restroom)|(can|may) i go to the (bathroom|toilet|restroom))\b/,key:/bathroom|toilet|restroom|pee/},
 {id:"help",mk:()=>"좀 도와주실래요?",mission:true,topic:"도움 요청",pic:"👟",q:"신발끈 묶는 걸 도와 달라고 해요!",ko:"힌트: Can you ...?",model:()=>"Can you help me, please?",
  good:/\b((can|could) you help me|help me please|please help me)\b/,key:/help/},
 {id:"tv",mk:()=>"TV 봐도 돼요?",mission:true,topic:"허락 구하기",pic:"📺",q:"만화 봐도 되는지 물어봐요!",ko:"힌트: Can I ...?",model:()=>"Can I watch TV?",
  good:/\b((can|may) i watch [a-z]{2,}|i want to watch [a-z]{2,})/,key:/watch|tv|cartoon/},
 /* 꼭 필요한 생활 표현: 모를 때, 못 알아들었을 때, 부탁·사과·거절 */
 ...[["dontknow","🤷","모를 때","선생님이 어려운 걸 물어봤어요. 모른다고 말해요!","I don't know.","몰라요.",[]],
  ["understand","😵‍💫","못 알아들었을 때","선생님 말을 못 알아들었어요. 이해가 안 된다고 말해요!","I don't understand.","이해가 안 돼요.",[]],
  ["sayagain","🔁","다시 말해 달라고 하기","말이 너무 빨라요! 다시 말해 달라고 해요!","Can you say that again?","다시 말해 줄래요?",["Can you say it again?","Say that again, please.","Can you say that again, please?"]],
  ["meaning","🍎","뜻 물어보기","apple이 무슨 뜻인지 물어봐요!","What does apple mean?","apple이 무슨 뜻이에요?",[]],
  ["helpme","🆘","도와 달라고 하기","혼자 못 하겠어요. 도와 달라고 해요!","Help me, please.","도와주세요.",["Please help me.","Help me."]],
  ["wait","✋","기다려 달라고 하기","아직 준비가 안 됐어요. 잠깐 기다려 달라고 해요!","Wait a minute, please.","잠깐만 기다려 주세요.",["Wait a minute.","Wait a moment, please.","Wait a second, please."]],
  ["done","✅","다 했을 때","숙제를 다 했어요! 다 했다고 말해요!","I'm done.","다 했어요.",["I'm finished.","I am all done."]],
  ["thanks","✏️","고마울 때","친구가 연필을 빌려줬어요. 고맙다고 해요!","Thank you.","고마워.",["Thanks.","Thank you so much."]],
  ["sorry","🦶","미안할 때","친구 발을 밟았어요. 미안하다고 해요!","I'm sorry.","미안해.",["Sorry.","I am so sorry."]],
  ["excuse","🚶","지나갈 때","사람들 사이로 지나가야 해요. '실례합니다'라고 해요!","Excuse me.","실례합니다.",[]],
  ["metoo","🍕","나도 그래","친구가 I like pizza! 래요. 나도 그렇다고 해요!","Me too!","나도!",[]],
  ["yesplease","🍪","네, 주세요","엄마가 쿠키 더 먹을래? 해요. 네, 주세요!","Yes, please.","네, 주세요.",[]],
  ["nothanks","🥕","공손하게 거절","당근 더 먹을래? 공손하게 싫다고 해요!","No, thank you.","아니요, 괜찮아요.",["No, thanks."]],
  ["likeit","🎁","좋을 때","선물이 마음에 들어요! 좋다고 말해요!","I like it!","마음에 들어요!",["I love it!"]],
  ["dontlike","🥦","싫을 때","이 음식은 맛이 없어요. 싫다고 말해요!","I don't like it.","이거 싫어요.",[]]
 ].map(([id,pic,topic,q,en,ko,also])=>({id,pic,topic,q,mk:()=>ko,ko:"힌트: "+en.split(" ").slice(0,2).join(" ")+" ...",model:()=>en,also,exact:true,mission:true,survival:true}))
];
/* 바꿔 말하기: 같은 문장 틀을 바꿔 가며 여러 번 말해요 (한국어를 보고 영어로) */
const DRILLS={
 feel:[["저는 배고파요.","I'm hungry."],["저는 졸려요.","I'm sleepy."],["그는 신나요.","He is excited."]],
 name:[["제 이름은 민수예요.","My name is Minsu."],["그의 이름은 보키예요.","His name is Voki."],["그녀의 이름은 미나예요.","Her name is Mina."]],
 age:[["저는 열 살이에요.","I'm ten years old."],["그녀는 열두 살이에요.","She is twelve years old."],["그는 일곱 살이에요.","He is seven years old."]],
 hobby:[["저는 그림 그리기를 좋아해요.","I like drawing."],["저는 수영하는 걸 좋아해요.","I like swimming."],["아빠는 축구를 좋아해요.","Dad likes soccer."]],
 food:[["저는 치킨을 먹고 싶어요.","I want to eat chicken."],["저는 아이스크림을 먹고 싶어요.","I want to eat ice cream."],["저는 우유를 마시고 싶어요.","I want to drink milk."]],
 looking:[["저는 공을 찾고 있어요.","I'm looking for a ball."],["저는 엄마를 찾고 있어요.","I'm looking for my mom."]],
 hungry:[["아니요, 안 배고파요.","No, I'm not."],["저는 목말라요.","I'm thirsty."],["그는 배고파요.","He is hungry."]],
 family:[["저는 할머니랑 살아요.","I live with my grandma."],["저는 형이랑 살아요.","I live with my brother."]],
 pet:[["저는 강아지가 있어요.","I have a dog."],["저는 고양이 두 마리가 있어요.","I have two cats."]],
 swim:[["저는 자전거를 탈 수 있어요.","I can ride a bike."],["저는 수영 못해요.","I can't swim."],["보키는 날 수 있어요.","Voki can fly."]],
 going:[["저는 공원에 가요.","I'm going to the park."],["저는 집에 가요.","I'm going home."]],
 playmom:[["아빠랑 놀고 싶어요.","I want to play with dad."],["친구랑 놀고 싶어요.","I want to play with my friend."]],
 boardgame:[["엄마랑 보드게임 하고 싶어요.","I want to play board games with mom."],["보키랑 축구 하고 싶어요.","I want to play soccer with Voki."]],
 momhome:[["아빠 언제 집에 와요?","When is dad coming home?"],["할머니 언제 와요?","When is grandma coming?"]],
 water:[["우유 좀 주세요.","Can I have some milk, please?"],["사과 하나 주세요.","Can I have an apple, please?"]],
 toilet:[["집에 가야 해요.","I need to go home."],["자러 가야 해요.","I need to go to bed."]],
 help:[["문 좀 열어 줄래요?","Can you open the door?"],["이거 고쳐 줄래요?","Can you fix this?"]],
 tv:[["게임 해도 돼요?","Can I play games?"],["밖에 나가도 돼요?","Can I go outside?"]]
};
function makeDrills(item){
  const list=DRILLS[item.id]||[];
  return list.map(([ko,en],k)=>{const d={id:item.id+"_d"+(k+1),drill:true,mission:true,topic:item.topic+" 바꿔 말하기",pic:item.pic,q:ko,
    ko:"힌트: "+en.split(" ").slice(0,2).join(" ")+" ...",model:()=>en,mk:()=>ko,n:k+1,of:list.length};BY[d.id]=d;return d});
}
const mkOf=it=>it&&it.mk?it.mk():"";
/* 대화 놀이: 로봇이 연달아 묻고 대장이 대답해요 */
const SCENES=[
 {id:"friend",e:"🤝",title:"New Friend",desc:"처음 만난 친구랑 인사해요",turns:[
   {id:"s_hello",mk:()=>"나도 만나서 반가워!",topic:"인사",pic:"👋",q:"Hi! Nice to meet you!",ko:"안녕! 만나서 반가워!",model:()=>"Nice to meet you, too!",
    good:/\b(nice to meet you|hi i am [a-z]+|hello i am [a-z]+|my name is [a-z]+)\b/,key:/nice|meet|hi|hello/},
   "name","age",
   {id:"s_robot",mk:()=>"응, 로봇 정말 좋아!",topic:"좋아하는 것",pic:"🤖🚗",q:"Do you like robots?",ko:"로봇 좋아해?",model:()=>"Yes, I love robots!",
    good:/\b(yes i do|no i do not|i (like|love) robots?)\b/,key:/yes|no|robot|like|love/},
   "hobby",
   {id:"s_bye",mk:()=>"안녕! 나중에 봐!",topic:"작별 인사",pic:"👋",q:"I have to go. See you later!",ko:"이제 가야 해. 나중에 봐!",model:()=>"Bye! See you later!",
    good:/\b(bye|goodbye|see you)\b/,key:/bye|see/}]},
 {id:"shop",e:"🧸",title:"Toy Shop",desc:"가게에서 장난감을 사요",turns:[
   "looking",
   {id:"s_what",mk:()=>"로봇을 찾고 있어요.",topic:"찾는 물건",pic:"🤖🚗🧩",q:"What are you looking for?",ko:"뭘 찾고 있니?",model:()=>"I'm looking for a robot.",
    good:/\bi am looking for (an? |some )?[a-z]{2,}|\bi want (an? |some )?[a-z]{2,}/,key:/robot|car|toy|lego|puzzle|ball/},
   {id:"s_color",mk:()=>"빨간 걸로 주세요.",topic:"색깔 고르기",pic:"🔴🔵🟡",q:"What color do you want?",ko:"무슨 색을 원해?",model:()=>"I want a red one.",
    good:/\b(i want (a |the )?(red|blue|yellow|green|pink|black|white|orange|purple)( one)?|(red|blue|yellow|green|pink|black|white|orange|purple)( one)? please)\b/,key:/red|blue|yellow|green|pink|black|white|orange|purple/},
   {id:"s_like",mk:()=>"네, 마음에 들어요!",topic:"마음에 들어?",pic:"🎁",q:"Here you are. Do you like it?",ko:"여기 있어. 마음에 들어?",model:()=>"Yes, I like it!",
    good:/\b(yes i do|yes i like it|i (like|love) it|no i do not)\b/,key:/yes|no|like|love/},
   {id:"s_thanks",mk:()=>"여기요. 고맙습니다!",topic:"고맙다고 하기",pic:"🛍️",q:"That's five dollars. Thank you!",ko:"5달러야. 고마워!",model:()=>"Here you are. Thank you!",
    good:/\b(thank you|thanks|here you are|here it is)\b/,key:/thank|here/}]},
 {id:"home",e:"🏠",title:"Play at Home",desc:"하고 싶은 걸 말해요",turns:[
   {id:"s_do",mk:()=>"보드게임 하고 싶어.",topic:"하고 싶은 것",pic:"🎲🧱⚽",q:"What do you want to do?",ko:"뭐 하고 싶어?",model:()=>"I want to play board games.",
    good:/\bi want to (play|watch|read|draw|go|make|build|ride) [a-z]{2,}/,key:/play|game|watch|lego|draw|want/},
   {id:"s_who",mk:()=>"아빠랑 놀고 싶어.",topic:"누구랑?",pic:"👨‍👩‍👦",q:"Who do you want to play with?",ko:"누구랑 놀고 싶어?",model:()=>"I want to play with dad.",
    good:/\b(i want to play with (my )?[a-z]{2,}|with (my )?(mom|dad|mommy|daddy|sister|brother|you))\b/,key:/mom|dad|sister|brother|you/},
   "hungry","food",
   {id:"s_mom",mk:()=>"엄마 언제 집에 와요?",mission:true,topic:"엄마 언제 와?",pic:"🚪⏰",q:"엄마가 언제 오는지 로봇한테 물어봐요!",ko:"힌트: When is mom ...?",model:()=>"When is mom coming home?",
    good:/\bwhen (is (my )?mom(my)? coming|will (my )?mom(my)? come)( back)? home\b/,key:/when|mom|home/}]},
 {id:"school",e:"🎒",title:"Way to School",desc:"아침에 로봇 친구를 만났어요",turns:[
   {id:"s_morning",mk:()=>"좋은 아침!",topic:"아침 인사",pic:"🌞",q:"Good morning, Captain!",ko:"좋은 아침이야, 대장!",model:()=>"Good morning!",
    good:/\bgood morning\b/,key:/good|morning|hi|hello/},
   "feel","going",
   {id:"s_bag",mk:()=>"책이 있어.",topic:"가방 속",pic:"🎒",q:"What's in your bag?",ko:"가방에 뭐가 있어?",model:()=>"I have a book.",
    good:/\b(i have (an? |my |some |\d+ )?[a-z]{2,}|there is (an? )?[a-z]{2,}|it is (an? |my )?[a-z]{2,})/,key:/book|pencil|water|bottle|lunch|snack|toy/},
   {id:"s_fun",mk:()=>"너도! 안녕!",topic:"인사하기",pic:"🏫",q:"Have a good day!",ko:"좋은 하루 보내!",model:()=>"You too! Bye!",
    good:/\b(you too|thank you|thanks|bye|see you)\b/,key:/you|thank|bye/}]},
 {id:"ice",e:"❄️",title:"Ice Kingdom",desc:"Frost와 함께 · 추운 겨울 날씨와 옷차림을 말해요",turns:[
   {id:"s_cold",mk:()=>"네, 정말 추워요!",topic:"날씨",pic:"🥶❄️",q:"Brrr! Is it cold outside?",ko:"으으! 밖이 추워?",model:()=>"Yes, it is very cold!",
    good:/\b(yes it is( very| so| really)? cold|it is( very| so| really)? (cold|freezing)|no it is not)\b/,key:/yes|no|cold|freezing/},
   {id:"s_coat",mk:()=>"코트를 입어야 해요.",topic:"옷 입기",pic:"🧥🧤",q:"What do you need to wear?",ko:"뭘 입어야 할까?",model:()=>"I need to wear a coat.",
    good:/\b(i (need to |want to |have to )?wear (a |my )?(coat|jacket|gloves|hat|scarf)|put on (a |my )?(coat|jacket|gloves|hat))\b/,key:/wear|coat|jacket|gloves|hat/},
   {id:"s_snowman",mk:()=>"눈사람을 만들고 싶어요!",mission:true,topic:"겨울 놀이",pic:"⛄",q:"Frost와 눈사람을 만들고 싶다고 말해 봐요!",ko:"힌트: I want to make ...",model:()=>"I want to make a snowman.",
    good:/\bi want to (make|build) a snowman\b/,key:/snowman|make|build|snow/},
   {id:"s_cocoa",mk:()=>"따뜻한 코코아 주세요!",mission:true,topic:"따뜻한 음료",pic:"☕",q:"몸을 녹일 따뜻한 코코아를 부탁해 봐요!",ko:"힌트: Can I have some ...?",model:()=>"Can I have some hot chocolate, please?",
    good:/\b((can|may) i have (some )?(hot chocolate|cocoa|warm milk|tea)|i want (some )?(hot chocolate|cocoa))\b/,key:/chocolate|cocoa|hot|warm|drink/}
 ]},
 {id:"build",e:"🚧",title:"Construction Site",desc:"Titan과 함께 · 큰 트럭과 안전을 말해요",turns:[
   {id:"s_truck",mk:()=>"우와, 정말 크다!",topic:"크기 말하기",pic:"🚚🏗️",q:"Look at my big truck! How is it?",ko:"내 큰 트럭 좀 봐! 어때?",model:()=>"It is very big!",
    good:/\b(it is( very| so| really)? (big|huge|strong|cool|heavy|awesome))\b/,key:/big|huge|strong|cool|heavy/},
   {id:"s_heavy",mk:()=>"이 상자는 너무 무거워요.",topic:"상태 표현",pic:"📦💪",q:"Can you lift this heavy box?",ko:"이 무거운 상자 들 수 있어?",model:()=>"No, it is too heavy.",
    good:/\b(yes i can|no i can not|it is( too| very| so)? heavy)\b/,key:/yes|no|heavy|can|lift/},
   {id:"s_careful",mk:()=>"조심하세요!",mission:true,topic:"안전 외치기",pic:"⚠️👷",q:"트럭이 지나가요! 조심하라고 외쳐 봐요!",ko:"힌트: Be ...!",model:()=>"Be careful!",
    good:/\b(be careful|watch out|look out)\b/,key:/careful|watch|look/},
   {id:"s_build",mk:()=>"우리는 다리를 만들고 있어요.",topic:"만들기",pic:"🌉",q:"What are you building?",ko:"뭘 만들고 있니?",model:()=>"I am building a bridge.",
    good:/\b(i am|we are) (building|making) (a |the )?[a-z]{2,}\b/,key:/build|make|bridge|house|road|tower/}
 ]},
 {id:"ninja_m",e:"🥷",title:"Secret Ninja Mission",desc:"Ninja와 함께 · 조용히 숨고 길을 찾아요",turns:[
   {id:"s_quiet",mk:()=>"쉿! 조용히 해야 해요.",mission:true,topic:"조용히 하기",pic:"🤫🌙",q:"들키지 않게 조용히 하라고 말해 봐요!",ko:"힌트: Be ...!",model:()=>"Be quiet, please.",
    good:/\b(be quiet|shh+ be quiet|keep quiet)\b/,key:/quiet|shh|silent/},
   {id:"s_hide",mk:()=>"문 뒤에 숨어 있어요.",topic:"위치 말하기",pic:"🚪👀",q:"Where is the robot hiding?",ko:"로봇이 어디에 숨어 있어?",model:()=>"It is behind the door.",
    good:/\b(it is|he is|the robot is) (behind|under|in|on|next to) (the |a )?[a-z]{2,}\b/,key:/behind|under|in|on|door|box|tree/},
   {id:"s_fast",mk:()=>"닌자는 정말 빨라요!",topic:"빠르기 표현",pic:"💨⚡",q:"How fast can Ninja run?",ko:"Ninja는 얼마나 빨리 달릴 수 있어?",model:()=>"Ninja can run very fast!",
    good:/\b(ninja|he|it|i) can run( very| so| really)? fast\b/,key:/fast|quick|run/},
   {id:"s_found",mk:()=>"열쇠를 찾았어요!",mission:true,topic:"발견하기",pic:"🗝️✨",q:"비밀 열쇠를 찾았다고 외쳐 봐요!",ko:"힌트: I found ...!",model:()=>"I found the key!",
    good:/\bi found (the |a )?(key|secret|door|treasure)\b/,key:/found|find|key/}
 ]},
 {id:"race",e:"⚡",title:"Lightning Race",desc:"Volt와 함께 · 출발 신호와 승리를 외쳐요",turns:[
   {id:"s_ready",mk:()=>"네, 준비됐어요!",topic:"준비 확인",pic:"🏁🏎️",q:"Are you ready to race?",ko:"경주할 준비 됐어?",model:()=>"Yes, I am ready!",
    good:/\b(yes i am( ready)?|i am ready)\b/,key:/yes|ready/},
   {id:"s_go",mk:()=>"출발!",mission:true,topic:"출발 신호",pic:"🚦⚡",q:"준비, 땅! 출발을 외쳐 봐요!",ko:"힌트: Ready, set, ...!",model:()=>"Ready, set, go!",
    good:/\b(ready set go|go go go|let us go)\b/,key:/go|start|ready/},
   {id:"s_win",mk:()=>"우리가 이겼어요!",mission:true,topic:"승리 환호",pic:"🏆🎉",q:"1등으로 결승선을 통과했어요! 우리가 이겼다고 외쳐요!",ko:"힌트: We ...!",model:()=>"We won!",
    good:/\b(we won|i won|we are the winners?|number one)\b/,key:/won|win|winner|first/},
   {id:"s_racefun",mk:()=>"정말 신났어요!",topic:"소감 말하기",pic:"😄⚡",q:"How was the race?",ko:"경주 어땠어?",model:()=>"It was so fun!",
    good:/\b(it was( so| very| really)? (fun|exciting|great|awesome|cool))\b/,key:/fun|exciting|great|awesome|cool/}
 ]},
 {id:"ocean",e:"🌊",title:"Ocean Rescue",desc:"Wave와 함께 · 바다 동물과 구조 활동을 말해요",turns:[
   {id:"s_sea",mk:()=>"돌고래가 보여요!",topic:"바다 동물",pic:"🐬🌊",q:"What do you see in the ocean?",ko:"바닷속에서 뭐가 보여?",model:()=>"I see a dolphin.",
    good:/\bi (see|can see) (a |an |some |\d+ )?(dolphin|whale|fish|shark|turtle|octopus|crab|starfish)[a-z]*\b/,key:/dolphin|whale|fish|shark|turtle|octopus|see/},
   {id:"s_save",mk:()=>"아기 거북이를 도와주자!",mission:true,topic:"구조 요청",pic:"🐢🆘",q:"그물에 걸린 아기 거북이를 도와주자고 말해 봐요!",ko:"힌트: Let's help ...!",model:()=>"Let's help the baby turtle!",
    good:/\b(let us|we need to|i want to) (help|save) (the |a )?(baby )?(turtle|dolphin|fish|whale)\b/,key:/help|save|turtle|dolphin|fish/},
   {id:"s_dive",mk:()=>"깊이 잠수할 수 있어요.",topic:"능력 말하기",pic:"🤿💦",q:"Can Wave dive deep?",ko:"Wave는 깊이 잠수할 수 있어?",model:()=>"Yes, Wave can dive deep.",
    good:/\b(yes( wave| he| it)? can|(wave|he|it) can dive( deep)?)\b/,key:/yes|dive|swim|can/},
   {id:"s_safe",mk:()=>"이제 안전해요!",topic:"안심하기",pic:"😊🌈",q:"Is the turtle safe now?",ko:"거북이가 이제 안전해?",model:()=>"Yes, it is safe now!",
    good:/\b(yes it is( safe)?|it is safe( now)?)\b/,key:/yes|safe/}
 ]},
 {id:"space",e:"🚀",title:"Space Station",desc:"Galaxy와 함께 · 별과 행성, 우주여행을 말해요",turns:[
   {id:"s_stars",mk:()=>"별이 정말 많아요!",topic:"밤하늘 보기",pic:"✨🌌",q:"Look out the window! What do you see?",ko:"창밖을 봐! 뭐가 보여?",model:()=>"I see many stars!",
    good:/\bi (see|can see) (many |lots of |a lot of |bright |the )?(stars|planets|moon|earth)\b/,key:/star|planet|moon|earth|space|see/},
   {id:"s_moon",mk:()=>"달에 가고 싶어요.",topic:"우주 여행",pic:"🌕🚀",q:"Where do you want to fly?",ko:"어디로 날아가고 싶어?",model:()=>"I want to fly to the moon.",
    good:/\bi want to (fly|go) to (the )?(moon|mars|stars|space|sun)\b/,key:/moon|mars|star|space|fly|go/},
   {id:"s_alien",mk:()=>"안녕, 우주 친구!",mission:true,topic:"우주 인사",pic:"👽👋",q:"귀여운 외계인 친구를 만났어요! 영어로 인사해 봐요!",ko:"힌트: Hello, space ...!",model:()=>"Hello, space friend!",
    good:/\b(hello|hi)( space)? friend\b/,key:/hello|hi|friend/},
   {id:"s_earth",mk:()=>"지구로 돌아갈 시간이에요.",topic:"귀환하기",pic:"🌍🏠",q:"Are you ready to go back to Earth?",ko:"지구로 돌아갈 준비 됐어?",model:()=>"Yes, let's go back to Earth!",
    good:/\b(yes|let us go( back)? to earth|i am ready)\b/,key:/yes|earth|back|home|ready/}
 ]}
];
/* 출동 미션: 도시에 사건이 생겨요. 대장이 영어로 말하면 로봇이 출동해서 해결해요 */
const OPS=[
 {id:"cat",e:"🐱",title:"Cat in the Tree",place:"🌳",story:"공원 나무 위에 고양이가 갇혔어요!",steps:[
  ["보키에게 공원으로 가자고 해요!","Let's go to the park!","Let's go to ...","공원에 가자!"],
  ["고양이가 나무 위에 있다고 알려 줘요!","The cat is in the tree.","The cat is ...","고양이가 나무 위에 있어."],
  ["고양이를 도와 달라고 해요!","Can you help the cat?","Can you help ...?","고양이 좀 도와줄래?"],
  ["고양이를 구했어요! 고맙다고 해요!","Thank you, Voki!","Thank you, ...","고마워, 보키!"]]},
 {id:"lost",e:"🧒",title:"Lost Kid",place:"🏬",story:"마트에서 꼬마가 울고 있어요!",steps:[
  ["꼬마에게 괜찮냐고 물어봐요!","Are you okay?","Are you ...?","괜찮아?"],
  ["꼬마의 이름을 물어봐요!","What's your name?","What's your ...?","이름이 뭐야?"],
  ["엄마가 어디 있는지 물어봐요!","Where is your mom?","Where is ...?","엄마는 어디 계셔?"],
  ["걱정하지 말라고, 도와준다고 말해요!","Don't worry. I can help you.","Don't worry. I can ...","걱정 마. 내가 도와줄게."]]},
 {id:"traffic",e:"🚦",title:"Traffic Jam",place:"🛣️",story:"도로에 차가 꽉 막혔어요!",steps:[
  ["보키에게 변신하라고 해요!","Voki, transform!","Voki, ...","보키, 변신!"],
  ["왼쪽으로 돌라고 해요!","Turn left!","Turn ...","왼쪽으로 돌아!"],
  ["천천히 가라고 해요!","Slow down, please.","Slow ...","천천히 가 줘."],
  ["다 해결했어요! 잘했다고 말해요!","Great job, Voki!","Great ...","잘했어, 보키!"]]},
 {id:"school",e:"🏫",title:"First Day at School",place:"🏫",story:"새 학교 첫날, 선생님이 영어로 말해요!",steps:[
  ["선생님을 부를 때 '실례합니다'라고 해요!","Excuse me.","Excuse ...","실례합니다."],
  ["선생님 말을 못 알아들었어요. 이해가 안 된다고 해요!","I don't understand.","I don't ...","이해가 안 돼요."],
  ["다시 말해 달라고 해요!","Can you say that again?","Can you say ...?","다시 말해 줄래요?"],
  ["이제 알겠어요! 고맙다고 해요!","Thank you!","Thank ...","고맙습니다!"]]},
 {id:"hungry",e:"🍕",title:"Hungry Friend",place:"🏠",story:"친구가 배고파서 힘이 없대요!",steps:[
  ["친구에게 배고프냐고 물어봐요!","Are you hungry?","Are you ...?","배고파?"],
  ["뭐 먹고 싶은지 물어봐요!","What do you want to eat?","What do you want ...?","뭐 먹고 싶어?"],
  ["같이 피자 먹자고 해요!","Let's eat pizza together!","Let's eat ...","같이 피자 먹자!"],
  ["피자를 주면서 여기 있다고 말해요!","Here you are.","Here you ...","여기 있어."]]}
];
OPS.forEach(op=>{op.turns=op.steps.map(([q,en,h,ko],k)=>({id:"op_"+op.id+"_"+(k+1),exact:true,mission:true,topic:"출동: "+op.title,pic:k===0?op.e:op.place,q,ko:"힌트: "+h,model:()=>en,mk:()=>ko}))});
const BY={};ITEMS.forEach(i=>BY[i.id]=i);SCENES.forEach(sc=>{sc.turns=sc.turns.map(t=>typeof t==="string"?BY[t]:(BY[t.id]=t))});OPS.forEach(op=>op.turns.forEach(t=>BY[t.id]=t));
let ALL=Object.values(BY);

