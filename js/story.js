/* ================= 오늘의 이야기: 약 3분짜리 대화를 처음부터 끝까지 들어요 ================= */
// v: 원하는 구글 음성 이름(앞쪽부터). 남자 iom/tpd/iol, 여자 sfg/tpc/tpf/iob/iog. 아이 목소리는 여자 음성을 높고 빠르게 해서 만들어요
const VOICES={T:{n:"Voki",e:"🤖",p:0.6,r:0.82,v:"iom,tpd,iol,male",c:"#2b5cff"},C:{n:"Captain",e:"🧑‍🚀",p:1.65,r:0.92,v:"tpf,iob,sfg,tpc,female",c:"#ff8c42"} /* 민수이 녹음: 평균 높이 약 333Hz (여자 음성 약 200Hz의 1.65배) */,
  M:{n:"Mom",e:"👩",p:1.15,r:0.85,v:"sfg,tpc,iog,female",c:"#ef476f"} /* 엄마 녹음: 약 232Hz */,D:{n:"Max",e:"😜",p:1.15,r:0.92,v:"tpd,iom,iol,male",c:"#7b2cbf"} /* 개구쟁이·악당 역할: 아빠 녹음 약 138Hz (남자 음성 약 120Hz의 1.15배) */,
  R:{n:"Red",e:"🔴",p:0.95,r:0.9,v:"iol,tpd,iom,male",c:"#d62839"},
  S:{n:"Shop",e:"🧑‍💼",p:0.85,r:0.85,v:"tpd,iom,male",c:"#6a4c93"},K:{n:"Teacher",e:"👩‍🏫",p:1.15,r:0.85,v:"tpc,iog,sfg,female",c:"#12b76a"},N:{n:"Mina",e:"👧",p:1.6,r:0.95,v:"iob,tpf,sfg,female",c:"#ff4fa3"},
  X:{n:"Story",e:"📖",p:1.0,r:0.82,v:"tpc,sfg,iog,female",c:"#5b6b7f"},F:{n:"Dad",e:"👨",p:0.95,r:0.85,v:"iol,iom,tpd,male",c:"#1f7a8c"} /* 교재 속 아빠(착한 역할): 아빠 녹음 목소리(D)와 다르게 */};
// 한국어 조사: 받침 있으면 a, 없으면 b (민수이는 / 대장은)
const JOSA=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return w+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?a:b)};
const KCAP=()=>S.set.name?CAPN():"대장";
const CAPN=()=>NAME();
const STORIES=[
 {id:"park",e:"🌳",title:"A Day at the Park",ko:"공원에서 보낸 하루",lines:[
  ["T","Good morning, Captain!","좋은 아침, 대장!"],["C","Good morning, Voki!","좋은 아침, 보키!"],["T","How are you today?","오늘 기분 어때?"],
  ["C","I'm happy. The sun is out!","행복해. 해가 떴어!"],["T","What do you want to do?","뭐 하고 싶어?"],["C","I want to go to the park.","공원에 가고 싶어."],
  ["T","Great idea. Let's go!","좋은 생각이야. 가자!"],["M","Wait a minute! Where are you going?","잠깐만! 어디 가니?"],["C","We are going to the park, Mom.","공원에 가요, 엄마."],
  ["M","Okay. Be careful, please.","그래. 조심하렴."],["C","Thank you, Mom. See you later!","고마워요, 엄마. 이따 봐요!"],["T","Look, Captain! There is a big tree.","봐, 대장! 큰 나무가 있어."],
  ["C","Wow! It's so tall.","우와! 정말 크다."],["T","Do you like trees?","나무 좋아해?"],["C","Yes, I do. I like climbing trees.","응. 나무 타는 거 좋아해."],
  ["T","Can you climb this tree?","이 나무 올라갈 수 있어?"],["C","No, I can't. It's too high.","아니, 못 해. 너무 높아."],["T","That's okay. Let's play soccer.","괜찮아. 축구 하자."],
  ["C","Yes! I love soccer.","좋아! 나 축구 정말 좋아해."],["T","Kick the ball to me!","나한테 공 차 줘!"],["C","Here you go!","자, 받아!"],["T","Nice kick, Captain!","잘 찼어, 대장!"],
  ["D","Ha ha! Now it's my ball!","하하! 이제 내 공이다!"],["C","Hey! Give it back, please.","야! 돌려줘."],["D","Catch me if you can!","잡을 수 있으면 잡아 봐!"],
  ["T","Stop, Max! That's not nice.","멈춰, 맥스! 그러면 안 돼."],["D","Okay, okay. I'm sorry. Here you go.","알았어, 알았어. 미안해. 여기 있어."],["C","That's okay. Don't do that again.","괜찮아. 다시는 그러지 마."],
  ["R","Hi! Can I play with you?","안녕! 나도 같이 놀아도 돼?"],["C","Sure! What's your name?","그럼! 이름이 뭐야?"],["R","My name is Red. What's your name?","내 이름은 레드야. 너는?"],
  ["C",()=>"My name is "+CAPN()+". Nice to meet you.",()=>"내 이름은 "+(S.set.name?CAPN():"대장")+"이야. 만나서 반가워."],["R","Nice to meet you, too. How old are you?","나도 반가워. 몇 살이야?"],
  ["C",()=>"I'm "+NUMW[AGE()]+" years old.",()=>KAGE(AGE())+"이야."],["R","Me too!","나도!"],["T","Let's play together!","다 같이 놀자!"],
  ["C","I'm hungry.","배고파."],["T","What do you want to eat?","뭐 먹고 싶어?"],["C","I want to eat pizza.","피자 먹고 싶어."],["R","I want to eat ice cream.","나는 아이스크림 먹고 싶어."],
  ["T","Let's go home and have lunch.","집에 가서 점심 먹자."],["C","Bye, Red! See you tomorrow!","잘 가, 레드! 내일 봐!"],["R","Bye! See you!","안녕! 또 봐!"],
  ["C","Mom, I'm home!","엄마, 다녀왔어요!"],["M","Did you have fun?","재미있었니?"],["C","Yes! I played soccer with Voki and Red.","네! 보키랑 레드랑 축구 했어요."],
  ["M","Great job. Let's eat lunch.","잘했네. 점심 먹자."],["C","Thank you, Mom!","고마워요, 엄마!"]]},
 {id:"toyshop",e:"🧸",title:"The Lost Toy Car",ko:"잃어버린 장난감 자동차",lines:[
  ["T","Captain, what are you doing?","대장, 뭐 하고 있어?"],["C","I'm looking for my toy car.","내 장난감 자동차 찾고 있어."],["T","Where is it?","어디 있는데?"],
  ["C","I don't know.","몰라."],["T","Is it under the bed?","침대 밑에 있어?"],["C","No, it isn't.","아니, 없어."],["T","Is it in your bag?","가방 안에 있어?"],
  ["C","Let me see. No.","어디 보자. 없어."],["T","Oh no! Let's go to the toy shop.","이런! 장난감 가게에 가 보자."],["C","Okay! Can I go, Mom?","좋아! 가도 돼요, 엄마?"],
  ["M","Yes, you can. Here is some money.","그래. 여기 돈 있어."],["C","Thank you, Mom!","고마워요, 엄마!"],["S","Hello! Are you looking for something?","안녕! 뭐 찾고 있니?"],
  ["C","Yes, I'm looking for a toy car.","네, 장난감 자동차를 찾고 있어요."],["S","We have many cars. What color do you want?","자동차가 많아. 무슨 색을 원하니?"],
  ["C","I want a blue one.","파란 거요."],["S","Here you are. Do you like it?","여기 있어. 마음에 드니?"],["C","I like it! How much is it?","마음에 들어요! 얼마예요?"],
  ["S","It's five dollars.","5달러야."],["C","Here you are.","여기 있어요."],["S","Thank you. Have a good day!","고마워. 좋은 하루 보내!"],["C","You too! Bye!","아저씨도요! 안녕히 계세요!"],
  ["T","Captain, look! It's a robot car.","대장, 봐! 로봇 자동차야."],["C","It looks like you, Voki!","보키 너랑 닮았어!"],["T","Ha ha! It's so cool.","하하! 정말 멋지다."],
  ["C","Can it transform?","변신할 수 있어?"],["T","Let's see. Voki, transform!","보자. 보키, 변신!"],["C","Wow! It's a robot now!","우와! 이제 로봇이야!"],
  ["T","Now it's my little brother.","이제 내 동생이야."],["C","Ha ha. I love it.","하하. 정말 좋아."],
  ["D","Ha ha! Look what I have!","하하! 내가 뭐 가졌게!"],["C","My old toy car! Max, did you take it?","내 옛날 자동차! 맥스, 네가 가져갔어?"],["D","Yes. I hid it under the sofa. I'm sorry.","응. 소파 밑에 숨겼어. 미안해."],
  ["C","That's okay. Now I have two cars!","괜찮아. 이제 자동차가 두 대야!"],["M","Captain, it's time for dinner.","대장, 저녁 먹을 시간이야."],
  ["C","Wait a minute, please. I'm playing.","잠깐만요. 노는 중이에요."],["M","Dinner is ready. Wash your hands, please.","저녁 다 됐어. 손 씻으렴."],["C","Okay. I'm coming.","네. 가요."],
  ["T","What's for dinner?","저녁 메뉴가 뭐예요?"],["M","We have chicken and rice.","치킨이랑 밥이야."],["C","Yummy! I like chicken.","맛있겠다! 치킨 좋아요."],
  ["M","Do you want some carrots?","당근도 먹을래?"],["C","No, thank you.","아니요, 괜찮아요."],["M","Just one, please.","딱 하나만 먹자."],["C","Okay. Thank you, Mom.","알겠어요. 고마워요, 엄마."]]},
 {id:"school",e:"🏫",title:"First Day at School",ko:"학교 가는 첫날",lines:[
  ["T","Captain, wake up! It's seven o'clock.","대장, 일어나! 일곱 시야."],["C","I'm sleepy.","졸려."],["T","Today is a big day. It's your first day at school!","오늘은 중요한 날이야. 학교 첫날이잖아!"],
  ["C","Oh! I need to go!","앗! 가야 해!"],["M","Good morning! Here is your breakfast.","좋은 아침! 여기 아침밥이야."],["C","Thank you, Mom.","고마워요, 엄마."],
  ["M","Do you have your bag?","가방 챙겼니?"],["C","Yes, I have my bag and my book.","네, 가방이랑 책 있어요."],["M","Have a good day!","좋은 하루 보내!"],["C","Bye, Mom!","다녀올게요, 엄마!"],
  ["K","Hello, everyone. I'm your teacher, Ms. Kim.","안녕, 여러분. 나는 여러분의 선생님 김 선생님이에요."],["C","Hello, Ms. Kim.","안녕하세요, 김 선생님."],["K","What's your name?","이름이 뭐니?"],
  ["C",()=>"My name is "+CAPN()+".",()=>"제 이름은 "+(S.set.name?CAPN():"대장")+"이에요."],["K","Nice to meet you. Please sit here.","만나서 반가워. 여기 앉으렴."],["C","Thank you.","고맙습니다."],
  ["K","Open your book to page ten.","책 10쪽을 펴세요."],["C","Excuse me. I don't understand.","실례합니다. 이해가 안 돼요."],["K","That's okay. Open your book to page ten.","괜찮아. 책 10쪽을 펴렴."],
  ["C","Page ten. Okay!","10쪽. 알겠어요!"],["K","What does apple mean? Who knows?","apple이 무슨 뜻일까요? 아는 사람?"],["C","I know! It's a red fruit.","저요! 빨간 과일이에요."],["K","Great job!","아주 잘했어요!"],
  ["N","Hi! I'm Mina. Can I sit with you?","안녕! 나는 미나야. 옆에 앉아도 돼?"],["C","Sure! Nice to meet you, Mina.","그럼! 만나서 반가워, 미나."],["N","Do you like drawing?","그림 그리기 좋아해?"],
  ["C","Yes, I do. I like drawing robots.","응. 로봇 그리는 거 좋아해."],["N","Me too! Can you draw one for me?","나도! 나한테 하나 그려 줄 수 있어?"],["C","Of course. Here you are.","물론이지. 여기 있어."],
  ["N","Wow, I love it! Thank you.","우와, 정말 좋다! 고마워."],["C","You're welcome.","천만에."],["K","It's lunch time!","점심시간이에요!"],["N","I'm so hungry.","너무 배고파."],
  ["C","Me too. Let's eat together.","나도. 같이 먹자."],["T","Captain, how was school?","대장, 학교 어땠어?"],["C","It was fun! I made a new friend.","재미있었어! 새 친구를 사귀었어."],
  ["T","What's her name?","그 친구 이름이 뭐야?"],["C","Her name is Mina.","미나야."],["T","I'm so happy for you, Captain.","정말 잘됐다, 대장."],["C","Thank you, Voki. See you tomorrow!","고마워, 보키. 내일 봐!"]]}
];
const val=x=>typeof x==="function"?x():x;
function todayStory(){const d=new Date(),s=new Date(d.getFullYear(),0,0);
  return STORIES[Math.floor((d-s)/864e5)%STORIES.length]}
let ST=null; // 지금 듣는 이야기 {story,i,playing,tok,t0}
function sayV(text,v){return speak(text,{rate:v.r,pitch:v.p})} // 인물마다 높낮이와 빠르기가 달라요
function openStory(story){
  stopSay();ST={story,i:0,playing:false,tok:0,heard:new Set()};
  $("#stTitle").textContent=story.e+" "+story.title;$("#stKo").textContent=story.ko+" · 약 "+Math.max(1,Math.round(story.lines.length*4.5/60))+"분";
  $("#stLines").innerHTML=story.lines.map(([who,en,ko],i)=>{const v=VOICES[who];return `<div class="stl" data-i="${i}"><span class="who" style="background:${v.c}">${v.e} ${esc(who==="C"?CAPN():v.n)}</span><div><div class="en">${esc(capFix(val(en)))}</div><div class="ko">${esc(capKo(val(ko)))}</div></div></div>`}).join("");

  $("#stOther").parentElement.hidden=!!story.unit;
  drawStory();show("story");
}
function drawStory(){if(!ST)return;const n=ST.story.lines.length;
  document.querySelectorAll("#stLines .stl").forEach((el,i)=>{el.classList.toggle("cur",i===ST.i&&ST.playing);el.classList.toggle("done",i<ST.i)});
  $("#stBar").style.width=(ST.i/n*100)+"%";$("#stPos").textContent=Math.min(ST.i+1,n)+" / "+n;$("#stPlay").textContent=ST.playing?"⏸ 멈추기":(ST.i>0&&ST.i<n?"▶ 이어 듣기":"▶ 처음부터 듣기")}
async function playStory(){
  if(!ST)return;if(ST.playing){ST.playing=false;ST.tok++;stopSay();drawStory();return}
  if(ST.i>=ST.story.lines.length)ST.i=0;
  ST.playing=true;const tok=++ST.tok;let last=Date.now();
  while(ST&&ST.tok===tok&&ST.i<ST.story.lines.length){
    drawStory();const el=document.querySelector(`#stLines .stl[data-i="${ST.i}"]`);if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
    const [who,en]=ST.story.lines[ST.i],txt=capFix(val(en)),v=VOICES[who],exp=(txt.split(/\s+/).length*330+300)/(v.r||1);
    let t1=Date.now();await sayV(txt,v);if(!ST||ST.tok!==tok)return;
    if(Date.now()-t1<exp*0.35){log("이야기 문장 짧게 끝남",{note:ST.story.id+" #"+ST.i+" "+(Date.now()-t1)+"ms / 예상 "+Math.round(exp)+"ms"});
      await sleep(400);if(!ST||ST.tok!==tok)return;t1=Date.now();await sayV(txt,v);if(!ST||ST.tok!==tok)return}
    ST.heard.add(ST.i);const now=Date.now(),td=today();S.sec[td]=(S.sec[td]||0)+Math.min(15,(now-last)/1000);last=now; // 듣기도 오늘 연습 시간에 들어가요
    await sleep(650);if(!ST||ST.tok!==tok)return;ST.i++;
  }
  if(!ST||ST.tok!==tok)return;ST.playing=false;drawStory();
  const td=today(),key="story_"+td+"_"+ST.story.id;let msg="끝까지 들었어요! 👏";
  if(ST.heard.size>=ST.story.lines.length*0.8&&!S.items[key]){S.items[key]={st:"good",n:1};S.total+=10;S.days[td]=(S.days[td]||0)+10;msg="끝까지 들었어요! +10 🪙";ding(10)}
  if(!S.stamps[td]&&S.sec[td]>=STAMP_SEC){S.stamps[td]=1;S.total+=20;S.days[td]=(S.days[td]||0)+20;msg+=" 오늘의 도장 쾅! +20 🪙"}
  save();log("이야기 끝",{note:ST.story.id});$("#stDone").textContent=msg;
}

// ⚙️ 한 번 누르면 부모님 메뉴(테스트 기록 보내기·콘텐츠 만들기·설정)가 열리고 닫혀요
/* 🔒 설정 비밀번호: 처음엔 부모님이 만들고(두 번 입력), 그다음부터는 맞게 넣어야 열려요. 이 폰에만 저장돼요 */
const PINK="popo_pin",pinHash=p=>{let h=5381;for(const c of "voki:"+p)h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(36)};
let pinMode="",pinFirst="",pinQ=null;
function pinOpen(mode){pinMode=mode||(localStorage.getItem(PINK)?"check":"new");pinFirst="";const b=$("#pinBox");b.hidden=false;$("#pinIn").value="";$("#pinMsg").textContent="";$("#pinLost").hidden=pinMode!=="check";
  $("#pinT").textContent=pinMode==="check"?"🔒 설정 비밀번호":"🔒 설정 비밀번호 만들기";
  $("#pinD").textContent=pinMode==="check"?"부모님 비밀번호를 넣어 주세요":"부모님만 아는 숫자 4자리 이상을 정해 주세요. 이 기기에만 저장돼요.";
  b.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>$("#pinIn").focus(),300)}
function pinPass(){$("#pinBox").hidden=true;const a=$("#parentArea");a.hidden=false;try{renderVoices()}catch(e){}try{renderMaker()}catch(e){}const lc=$("#logCard");if(lc)lc.open=true;window.__openHub("parent")}
$("#pinOk").onclick=()=>{const v=$("#pinIn").value.trim(),m=$("#pinMsg");
  if(pinMode==="check"){if(pinHash(v)===localStorage.getItem(PINK))return pinPass();$("#pinIn").value="";m.textContent="비밀번호가 맞지 않아요";log("설정 비밀번호 틀림",{});return}
  if(pinMode==="lost"){if(+v===pinQ.a){pinOpen("new");$("#pinD").textContent="새 비밀번호를 정해 주세요 (숫자 4자리 이상)";return}$("#pinIn").value="";m.textContent="답이 맞지 않아요";return}
  if(!/^\d{4,12}$/.test(v)){m.textContent="숫자 4자리 이상으로 해 주세요";return}
  if(!pinFirst){pinFirst=v;$("#pinIn").value="";m.textContent="";$("#pinD").textContent="한 번 더 똑같이 넣어 주세요";return}
  if(v!==pinFirst){pinFirst="";$("#pinIn").value="";m.textContent="두 번이 달라요. 처음부터 다시 넣어 주세요";$("#pinD").textContent="부모님만 아는 숫자 4자리 이상을 정해 주세요.";return}
  try{localStorage.setItem(PINK,pinHash(v))}catch(e){}log("설정 비밀번호 설정",{});pinPass()};
$("#pinIn").addEventListener("keydown",e=>{if(e.key==="Enter")$("#pinOk").click()});
$("#pinNo").onclick=()=>{$("#pinBox").hidden=true};
// 잊었을 때: 어른용 곱셈 문제를 맞히면 새 비밀번호를 정할 수 있어요
$("#pinLost").onclick=()=>{const x=13+Math.floor(Math.random()*17),y=13+Math.floor(Math.random()*17);pinQ={a:x*y};pinMode="lost";$("#pinIn").value="";$("#pinMsg").textContent="";$("#pinLost").hidden=true;
  $("#pinT").textContent="🔑 비밀번호 다시 만들기";$("#pinD").textContent="어른 확인: "+x+" × "+y+" = ? 답을 넣으면 새 비밀번호를 정할 수 있어요";$("#pinIn").focus()};
$("#pinChange")&&($("#pinChange").onclick=()=>pinOpen("new"));
$("#gear").onclick=()=>{const a=$("#parentArea");if(!a.hidden){a.hidden=true;return}if(!$("#pinBox").hidden){$("#pinBox").hidden=true;return}pinOpen()};
$("#storyBtn").onclick=()=>openStory(todayStory());
$("#stPlay").onclick=()=>playStory();
$("#stRestart").onclick=()=>{if(!ST)return;ST.tok++;stopSay();ST.playing=false;ST.i=0;$("#stDone").textContent="";playStory()};
$("#stLines").addEventListener("click",e=>{const l=e.target.closest(".stl");if(!l||!ST)return;if(ST.playing)return; // 듣는 중에 화면을 만져도(스크롤) 건너뛰지 않아요
ST.tok++;stopSay();ST.playing=false;ST.i=+l.dataset.i;$("#stDone").textContent="";playStory()});
$("#stBack").onclick=()=>{const u=ST&&ST.story.unit;if(ST){ST.tok++;ST=null}stopSay();if(u){openBook(u);return}renderHome();show("home")};
$("#stOther").addEventListener("click",e=>{const b=e.target.closest("[data-st]");if(b){if(ST)ST.tok++;openStory(STORIES.find(x=>x.id===b.dataset.st))}});

