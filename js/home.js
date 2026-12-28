/* ===== 보완 기능 (부모 리포트 · 복습 · 오프라인 안내 · 첫 실행 안내) ===== */
try{
const st=document.createElement("style");st.textContent=`
#offlineBar{position:fixed;top:0;left:0;right:0;z-index:9998;background:#b45309;color:#fff;text-align:center;padding:10px 14px;font:700 15px/1.4 "Gowun Dodum",system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25)}
#onboard{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:18px}
#onboard .box{background:#fff;border-radius:22px;max-width:440px;width:100%;padding:24px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
#onboard h2{margin:0 0 8px;font-family:"Jua",sans-serif}
#onboard ol{margin:10px 0;padding-left:22px;line-height:1.7}
#onboard input{width:100%;box-sizing:border-box;padding:12px;border:2px solid var(--line,#dbe4f0);border-radius:12px;font-size:18px;margin:8px 0}
.repgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}
.repgrid div{background:#f1f6ff;border-radius:14px;padding:12px;text-align:center}
.repgrid b{display:block;font-size:26px}
.reviewitem{display:flex;gap:10px;align-items:center;justify-content:space-between;border-top:1px solid #e5edf7;padding:10px 0}
`;document.head.appendChild(st);

// d. 오프라인 안내
const ob=document.createElement("div");ob.id="offlineBar";ob.hidden=true;
ob.textContent="📴 인터넷이 끊겼어요. 전화영어·발음 평가·동기화는 인터넷이 필요해요. 이야기 듣기와 복습은 계속할 수 있어요.";
document.body.appendChild(ob);
const updNet=()=>{ob.hidden=navigator.onLine};
addEventListener("online",updNet);addEventListener("offline",updNet);updNet();

// a. 부모 리포트 (부모 영역 맨 위)
const rep=document.createElement("details");rep.className="card";rep.id="parentReport";rep.open=true;
rep.innerHTML=`<summary>📊 부모 리포트</summary><div id="repBody"></div>`;
const pa=$("#parentArea");if(pa)pa.prepend(rep);
// b. 복습: 틀렸거나 어려웠던 문장 다시 듣기
const rvBtn=document.createElement("button");rvBtn.className="btn bigbtn";rvBtn.id="reviewBtn";
rvBtn.style.cssText="background:#7b3bff;color:#fff";
rvBtn.innerHTML=`🔁 복습하기 <small style="font-size:.65em">· 어려웠던 문장 다시 듣기</small>`;
const rvCard=document.createElement("div");rvCard.className="card";rvCard.id="reviewCard";rvCard.hidden=true;
rvCard.innerHTML=`<h3 style="margin:0">🔁 복습</h3><p class="mute" style="margin:4px 0">예전에 어려웠던 문장이에요. 🔊를 눌러 듣고 따라 말해 봐요.</p><button class="btn blue" id="rvGo">🎤 말하면서 복습하기</button><div id="reviewList"></div>`;
const callBtn=$("#callBtn");
if(callBtn){callBtn.after(rvCard);callBtn.after(rvBtn)}
function missedItems(){
  const seen=new Map(),add=id=>{const it=BY[id];if(!it||it.drill)return;const en=it.model();if(!seen.has(en))seen.set(en,{q:en,ko:mkOf(it)})};
  for(const e of LOG.slice().reverse())if((e.ev==="대답"&&["tried","none","close"].includes(e.v))||(e.ev==="따라 말하기"&&e.v==="다시"))add(e.id);
  for(const id in S.items){const r=S.items[id];if(r&&r.st&&r.st!=="good")add(id)}
  return [...seen.values()].slice(0,10);
}
function renderReview(){
  const el=$("#reviewList");if(!el)return;
  const items=missedItems();
  el.innerHTML=items.length?items.map((x,i)=>`<div class="reviewitem"><div><b>${esc(x.q)}</b><div class="mute">${esc(x.ko)}</div></div><button class="btn blue small" data-rv="${i}">🔊 듣기</button></div>`).join("")
    :`<p class="mute">아직 복습할 문장이 없어요. 먼저 한 판 놀아 봐요! 🎮</p>`;
  el.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{try{say(items[+b.dataset.rv].q,0.8)}catch(e){
    try{const u=new SpeechSynthesisUtterance(items[+b.dataset.rv].q);u.lang="en-US";u.rate=0.85;speechSynthesis.speak(u)}catch(_){}}});
}
rvCard.querySelector("#rvGo").onclick=()=>{const its=missedItems();if(!its.length)return;
  const turns=its.slice(0,6).map((x,i)=>BY["rv_"+i]=uKo("rv_"+i,x.ko,x.q,"🔁","복습"));startGame("talk",{id:"review",e:"🔁",title:"복습",turns})};

window.renderReview=renderReview;renderReview();

// e. 첫 실행 안내 (이름이 없고, 본 적 없을 때만)
if(!realName(S.set.name)&&!localStorage.getItem("popo_onboarded")){
  const ov=document.createElement("div");ov.id="onboard";
  ov.innerHTML=`<div class="box"><h2>🤖 Voki에 오신 걸 환영해요!</h2>
  <p class="mute">부모님을 위한 3단계 안내예요.</p>
  <ol><li><b>아이 영어 이름</b>을 적어 주세요. (예: Alex)</li>
  <li>전화영어를 쓰려면 나중에 ⚙️ 설정에서 <b>Claude API 키</b>를 넣어 주세요. (선택)</li>
  <li>아래 <b>시작하기</b>를 누르면 바로 놀 수 있어요.</li></ol>
  <input id="obName" type="text" placeholder="아이 영어 이름 (예: Alex)" autocomplete="off">
  <div class="row"><button class="btn ghost small" id="obSkip">건너뛰기</button>
  <button class="btn blue small" id="obStart" style="flex:1">시작하기 🚀</button></div></div>`;
  document.body.appendChild(ov);
  const done=()=>{try{localStorage.setItem("popo_onboarded","1")}catch(e){}ov.remove()};
  ov.querySelector("#obSkip").onclick=done;
  ov.querySelector("#obStart").onclick=()=>{
    const n=ov.querySelector("#obName").value.trim();
    if(n){S.set.name=n;save();try{renderHome()}catch(e){}}
    done();
  };
}
}catch(e){try{console.warn("보완 기능 오류",e)}catch(_){}}


/* ===== 보완 v2: 벤치마킹 (Speak 오늘의 수업·롤플레이·문장책 / Duolingo 불꽃·지도 / Lingokids) ===== */
try{
const v2st=document.createElement("style");v2st.textContent=`
#streakBar{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:10px 16px;margin:10px 0;box-shadow:0 2px 0 var(--line)}
#streakBar .flame{font-size:30px;font-family:"Jua",sans-serif}
#streakBar .goal{flex:1}
#streakBar .bar{height:12px;background:#e5edf7;border-radius:99px;overflow:hidden;margin-top:4px}
#streakBar .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff8c42,#ef476f);border-radius:99px;transition:width .5s}
.chiprow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.scchip{border:2px solid var(--line);background:#fff;border-radius:99px;padding:8px 14px;font-size:16px;cursor:pointer;font-family:"Gowun Dodum",sans-serif}
.scchip.on{background:#1f2a44;color:#fff;border-color:#1f2a44}
.lsent{background:#f1f6ff;border-radius:16px;padding:14px;margin:10px 0}
.lsent b{font-size:22px;display:block}
.lsent .row{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}
.stepdots{text-align:center;font-size:18px;letter-spacing:6px;margin:6px 0}
.roadmap{display:flex;flex-direction:column;gap:2px;margin-top:8px}
.rnode{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:16px}
.rnode .dot{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;background:#e5edf7;flex:none;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.rnode.done .dot{background:#12b76a;color:#fff}
.rnode.now .dot{background:#ffbe0b;transform:scale(1.15)}
.rnode.now{background:#fff7dd;font-weight:700}
.rnode.lock{opacity:.55}
.pbitem{display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid #e5edf7;padding:10px 0}
`;document.head.appendChild(v2st);
const v2get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const v2set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const v2say=t=>{try{say(t,0.8)}catch(e){try{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=0.85;speechSynthesis.speak(u)}catch(_){}}};
const addDays=(ds,n)=>{const d=new Date(ds+"T00:00:00");d.setDate(d.getDate()+n);return dayStr(d)};

/* ---------- 4. 내 문장책 (Phrasebook) ---------- */
let phrasebook=v2get("voki_phrasebook",[]);
const pbCard=document.createElement("div");pbCard.className="card";pbCard.id="phraseCard";
pbCard.innerHTML=`<h3 style="margin:0">⭐ 내 문장책</h3><p class="mute" style="margin:4px 0">⭐를 누른 문장이 모여요. 🔊로 다시 들어 봐요.</p><div id="pbList"></div>`;
function renderPhrasebook(){
  const el=$("#pbList");if(!el)return;
  el.innerHTML=phrasebook.length?phrasebook.map((p,i)=>`<div class="pbitem"><div><b>${esc(p.en)}</b>${p.ko?`<div class="mute">${esc(p.ko)}</div>`:""}</div><div style="display:flex;gap:6px;flex:none"><button class="btn blue small" data-pb="${i}">🔊</button><button class="btn ghost small" data-pbd="${i}">🗑️</button></div></div>`).join("")
    :`<p class="mute">아직 저장한 문장이 없어요. 오늘의 수업이나 복습에서 ⭐를 눌러 봐요!</p>`;
  el.querySelectorAll("[data-pb]").forEach(b=>b.onclick=()=>v2say(phrasebook[+b.dataset.pb].en));
  el.querySelectorAll("[data-pbd]").forEach(b=>b.onclick=()=>{phrasebook.splice(+b.dataset.pbd,1);v2set("voki_phrasebook",phrasebook);renderPhrasebook()});
}
function starSentence(en,ko){
  if(!phrasebook.some(p=>p.en===en)){phrasebook.unshift({en,ko:ko||""});phrasebook=phrasebook.slice(0,100);v2set("voki_phrasebook",phrasebook);renderPhrasebook()}
  try{ding(1)}catch(e){}
}

window.starSentence=starSentence;

/* ---------- 1. 오늘의 수업 ---------- */
const LESSONS=[
["🏫 학교",[["I go to school every day.","나는 매일 학교에 가요."],["My teacher is kind.","우리 선생님은 친절해요."],["I like English class.","나는 영어 수업을 좋아해요."]],"What is your favorite class?","My favorite class is English."],
["👨‍👩‍👧 가족",[["I love my family.","나는 우리 가족을 사랑해요."],["My mom cooks yummy food.","엄마는 맛있는 음식을 만들어요."],["We play together on Sunday.","우리는 일요일에 함께 놀아요."]],"What do you do with your family?","We play games together."],
["🍔 음식",[["I am hungry.","나는 배가 고파요."],["I like pizza and juice.","나는 피자와 주스를 좋아해요."],["Can I have some water, please?","물 좀 주세요."]],"What do you want to eat?","I want a hamburger, please."],
["🐶 동물",[["I have a cute dog.","나는 귀여운 강아지가 있어요."],["The cat is sleeping.","고양이가 자고 있어요."],["Elephants are very big.","코끼리는 아주 커요."]],"What is your favorite animal?","My favorite animal is a dog."],
["⚽ 취미",[["I like playing soccer.","나는 축구하는 것을 좋아해요."],["I can ride a bike.","나는 자전거를 탈 수 있어요."],["Drawing is fun.","그림 그리기는 재미있어요."]],"What do you like to do?","I like playing soccer."],
["🌦️ 날씨",[["It is sunny today.","오늘은 맑아요."],["I need an umbrella.","나는 우산이 필요해요."],["Snow is white and cold.","눈은 하얗고 차가워요."]],"How is the weather today?","It is sunny and warm."],
["🏫 학교 친구",[["This is my friend.","이쪽은 내 친구예요."],["Let's play together!","같이 놀자!"],["Can you help me?","나를 도와줄 수 있어?"]],"Who is your best friend?","My best friend is kind."],
["🍎 과일",[["Apples are red and sweet.","사과는 빨갛고 달아요."],["I eat a banana every morning.","나는 매일 아침 바나나를 먹어요."],["Do you like strawberries?","딸기를 좋아해요?"]],"What fruit do you like?","I like strawberries."],
["🚗 탈것",[["The car is very fast.","자동차는 아주 빨라요."],["I ride the bus to school.","나는 버스를 타고 학교에 가요."],["Airplanes fly in the sky.","비행기는 하늘을 날아요."]],"How do you go to school?","I go by bus."],
["🎂 생일",[["Happy birthday to you!","생일 축하해요!"],["I want a big cake.","나는 큰 케이크를 원해요."],["This gift is for you.","이 선물은 너를 위한 거야."]],"What do you want for your birthday?","I want a robot toy."],
["🏠 우리 집",[["My room is small and cozy.","내 방은 작고 아늑해요."],["I brush my teeth at night.","나는 밤에 이를 닦아요."],["Time to go to bed.","잘 시간이에요."]],"What do you do at night?","I read a book."],
["🌳 공원",[["Let's go to the park.","공원에 가자."],["The trees are green.","나무가 초록색이에요."],["I can run very fast.","나는 아주 빨리 달릴 수 있어요."]],"What do you do at the park?","I ride my bike."],
["🎨 색깔",[["My favorite color is blue.","내가 좋아하는 색은 파란색이에요."],["The rainbow has many colors.","무지개는 색이 많아요."],["I draw with crayons.","나는 크레파스로 그려요."]],"What color do you like?","I like blue."],
["🔢 숫자",[["I have three pencils.","나는 연필이 세 자루 있어요."],["Count with me: one, two, three!","나랑 세어 봐: 하나, 둘, 셋!"],["I am eight years old.","나는 여덟 살이에요."]],"How old are you?","I am nine years old."],
["🏊 운동",[["I can swim in the pool.","나는 수영장에서 수영할 수 있어요."],["Running makes me strong.","달리기는 나를 강하게 해요."],["Let's play basketball.","농구하자."]],"What sport do you like?","I like swimming."],
["🍦 간식",[["Ice cream is cold and sweet.","아이스크림은 차갑고 달아요."],["I want chocolate, please.","초콜릿 주세요."],["Cookies are my favorite.","쿠키는 내가 제일 좋아해요."]],"What snack do you want?","I want ice cream, please."],
["🐠 바다",[["Fish live in the sea.","물고기는 바다에 살아요."],["I see a big whale.","나는 큰 고래를 봐요."],["The beach is fun.","해변은 재미있어요."]],"Do you like the beach?","Yes, I love the beach."],
["🚀 우주",[["I want to go to the moon.","나는 달에 가고 싶어요."],["Stars shine at night.","별은 밤에 빛나요."],["The rocket is ready!","로켓이 준비됐어요!"]],"Where do you want to go?","I want to go to the moon."],
["🎵 음악",[["I like singing songs.","나는 노래 부르는 것을 좋아해요."],["Music makes me happy.","음악은 나를 행복하게 해요."],["Can you play the piano?","피아노를 칠 수 있어요?"]],"What song do you like?","I like happy songs."],
["📚 책",[["I read a book every day.","나는 매일 책을 읽어요."],["This story is funny.","이 이야기는 재미있어요."],["Open your book, please.","책을 펴 주세요."]],"What book do you like?","I like robot stories."],
["🧸 장난감",[["My robot can transform.","내 로봇은 변신할 수 있어요."],["This is my favorite toy.","이건 내가 제일 좋아하는 장난감이에요."],["Let's build a tower.","탑을 쌓자."]],"What is your favorite toy?","My favorite toy is a robot."],
["🌈 계절",[["Spring flowers are pretty.","봄꽃은 예뻐요."],["Summer is hot.","여름은 더워요."],["I love winter snow.","나는 겨울 눈을 사랑해요."]],"What season do you like?","I like spring."],
["🏥 몸",[["I wash my hands.","나는 손을 씻어요."],["My head hurts.","머리가 아파요."],["Drink water and rest.","물을 마시고 쉬어요."]],"How do you feel today?","I feel great!"],
["🛒 가게",[["How much is this?","이건 얼마예요?"],["I want this one, please.","이걸로 주세요."],["Thank you very much.","정말 감사합니다."]],"What do you want to buy?","I want this robot, please."],
["✈️ 여행",[["We are going on a trip.","우리는 여행을 가요."],["I pack my bag.","나는 가방을 싸요."],["Take a picture, please.","사진 찍어 주세요."]],"Where do you want to travel?","I want to go to the beach."],
["🐰 반려동물",[["My rabbit likes carrots.","내 토끼는 당근을 좋아해요."],["The puppy is playing.","강아지가 놀고 있어요."],["I feed my fish every day.","나는 매일 물고기에게 먹이를 줘요."]],"Do you have a pet?","Yes, I have a dog."],
["🎒 학교 준비",[["I pack my school bag.","나는 학교 가방을 싸요."],["Don't forget your homework.","숙제를 잊지 마세요."],["I am ready for school.","나는 학교 갈 준비가 됐어요."]],"Are you ready for school?","Yes, I am ready!"],
["🍳 아침",[["Good morning!","좋은 아침이에요!"],["I eat breakfast at seven.","나는 7시에 아침을 먹어요."],["Milk makes me strong.","우유는 나를 강하게 해요."]],"What do you eat for breakfast?","I eat bread and milk."],
["🌙 밤",[["The moon is bright tonight.","오늘 밤 달이 밝아요."],["I dream about robots.","나는 로봇 꿈을 꿔요."],["Good night, see you tomorrow.","잘 자요, 내일 봐요."]],"What do you dream about?","I dream about flying."],
["🤖 로봇",[["Voki is my robot friend.","보키는 내 로봇 친구예요."],["Transform and roll out!","변신하고 출동하자!"],["We are a great team.","우리는 멋진 팀이에요."]],"What can your robot do?","My robot can transform."]
];
const doy=(()=>{const d=new Date(),s=new Date(d.getFullYear(),0,0);return Math.floor((d-s)/864e5)})();
const lessonSet=(()=>{try{const tr=JSON.parse(localStorage.getItem("voki_profile_traits"+(PROF.cur!=="p1"?"@"+PROF.cur:""))||"{}");const ints=tr.interests||[];const kw={"공룡":["동물","반려동물"],"우주":["우주"],"축구":["취미","운동"],"동물":["동물","반려동물","바다"],"음식":["음식","과일","간식","아침"],"음악":["음악"],"그림":["색깔","책"],"자동차":["탈것","여행"]};const pool=LESSONS.filter(l=>ints.some(i=>(kw[i]||[]).some(k=>l[0].includes(k))));if(pool.length)return pool[doy%pool.length]}catch(e){}return LESSONS[doy%LESSONS.length]})();
let lessonState=v2get("voki_lesson",{doneDate:"",count:0});
const LESSON_KO=[["제일 좋아하는 수업이 뭐야?","제가 제일 좋아하는 수업은 영어예요."],["가족이랑 뭐 해?","우리는 같이 게임을 해요."],["뭐 먹고 싶어?","햄버거 주세요."],["제일 좋아하는 동물이 뭐야?","제가 제일 좋아하는 동물은 강아지예요."],["뭐 하는 걸 좋아해?","저는 축구하는 걸 좋아해요."],
["오늘 날씨가 어때?","맑고 따뜻해요."],["제일 친한 친구는 어떤 친구야?","제일 친한 친구는 친절해요."],["무슨 과일을 좋아해?","저는 딸기를 좋아해요."],["학교에 어떻게 가?","버스를 타고 가요."],["생일에 뭐 받고 싶어?","로봇 장난감을 받고 싶어요."],
["밤에 뭐 해?","저는 책을 읽어요."],["공원에서 뭐 해?","저는 자전거를 타요."],["무슨 색을 좋아해?","저는 파란색을 좋아해요."],["몇 살이야?","저는 아홉 살이에요."],["무슨 운동을 좋아해?","저는 수영을 좋아해요."],
["무슨 간식 먹고 싶어?","아이스크림 주세요."],["바닷가 좋아해?","네, 바닷가를 정말 좋아해요."],["어디에 가고 싶어?","저는 달에 가고 싶어요."],["무슨 노래를 좋아해?","저는 신나는 노래를 좋아해요."],["무슨 책을 좋아해?","저는 로봇 이야기를 좋아해요."],
["제일 좋아하는 장난감이 뭐야?","제가 제일 좋아하는 장난감은 로봇이에요."],["무슨 계절을 좋아해?","저는 봄을 좋아해요."],["오늘 기분이 어때?","아주 좋아요!"],["뭐 사고 싶어?","이 로봇 주세요."],["어디로 여행 가고 싶어?","저는 바닷가에 가고 싶어요."],
["키우는 동물 있어?","네, 강아지가 있어요."],["학교 갈 준비 됐어?","네, 준비됐어요!"],["아침에 뭐 먹어?","빵과 우유를 먹어요."],["무슨 꿈을 꿔?","하늘을 나는 꿈을 꿔요."],["네 로봇은 뭘 할 수 있어?","제 로봇은 변신할 수 있어요."]];
const lessonBtn=document.createElement("button");lessonBtn.className="btn bigbtn";lessonBtn.id="lessonBtn";
function renderLessonBtn(){
  const done=lessonState.doneDate===today();
  lessonBtn.innerHTML=`🎯 오늘의 수업 ${done?"✅":""}<small>${esc(lessonSet[0])} · ${done?"오늘은 다 했어요!":"3분"}</small>`;
  if(window.applyArt)applyArt();
}
/* 듣고 따라 말하기 3개 → 한국어를 보고 말하기 3개 → 질문에 대답하기 1개. 듣기·채점은 3분 게임과 같아요 */
function lessonScene(){
  const [topic,sents,q,a]=lessonSet,k=LESSONS.indexOf(lessonSet),[qko,ako]=LESSON_KO[k],pic=topic.split(" ")[0],id="ls"+k+"_";
  const turns=[...sents.map(([en,ko],i)=>uRep(id+"r"+i,en,ko,pic)),...sents.map(([en,ko],i)=>uKo(id+"k"+i,ko,en,pic)),
    {id:id+"q",topic:"질문에 대답하기",pic,q,ko:qko,model:()=>a,mk:()=>ako,good:/[a-z0-9]+ [a-z0-9]+/,key:/./}];
  turns.forEach(t=>BY[t.id]=t);
  return {id:"lesson",e:pic,title:"오늘의 수업",turns,onDone(){
    if(PTEST()||lessonState.doneDate===today())return 0;
    lessonState={doneDate:today(),count:(lessonState.count||0)+1};v2set("voki_lesson",lessonState);log("오늘의 수업 완료",{note:topic});
    renderLessonBtn();renderStreak();renderRoadmap();return 15}};
}
lessonBtn.onclick=()=>startGame("talk",lessonScene());
const bookBtn=$("#bookBtn");
bookBtn.before(lessonBtn);
renderLessonBtn();

/* ---------- 2. 불꽃 스트릭 + 오늘 목표 ---------- */
const streakBar=document.createElement("div");streakBar.id="streakBar";
if(bookBtn)bookBtn.before(streakBar);
function renderStreak(){
  let streak=0;try{streak=stampStreak()}catch(e){}
  const td=today();const mins=Math.floor((S.sec[td]||0)/60);
  const spoken=saidOn(td);
  const pct=Math.min(100,Math.round(mins/5*100));
  streakBar.innerHTML=`<div class="flame">🔥 ${streak}일</div><div class="goal"><div style="display:flex;justify-content:space-between"><b>오늘 목표 5분</b><span class="mute">${mins}분 · ${spoken}문장 말했어요</span></div><div class="bar"><i style="width:${pct}%"></i></div></div><div style="font-size:26px">${pct>=100?"🏆":lessonState.doneDate===td?"✅":"🎯"}</div>`;
}
renderStreak();setInterval(()=>{try{renderStreak()}catch(e){}},5000);

/* ---------- 3. 전화영어 롤플레이 상황 ---------- */
const SCENARIOS=[
["🍔 식당에서 주문","Roleplay scenario: You are a friendly waiter at a hamburger restaurant. Greet the child, ask what they want to eat and drink, and help them order in easy English."],
["🏫 학교에서 친구와","Roleplay scenario: You are a friendly classmate at school during break time. Talk about classes, lunch, and playing together in easy English."],
["🐶 동물병원","Roleplay scenario: You are a kind animal doctor. The child brought a pet. Ask about the pet and how it feels, in easy English."],
["🚀 우주여행","Roleplay scenario: You are the captain of a spaceship and the child is your crew. Talk about the moon, stars, and planets in easy English."],
["🎂 생일파티","Roleplay scenario: It is the child's birthday party and you are a party friend. Talk about cake, gifts, and games in easy English."],
["⚽ 축구팀","Roleplay scenario: You are a soccer coach. Talk about practice, kicking the ball, and the big game in easy English."]];
let curScenario=v2get("voki_scenario","");
const scWrap=document.createElement("div");scWrap.className="card";scWrap.id="scenarioCard";
scWrap.innerHTML=`<h3 style="margin:0">🎭 전화영어 롤플레이</h3><p class="mute" style="margin:4px 0">상황을 고르면 보키가 그 역할로 전화해요. 다시 누르면 자유 대화예요.</p><div class="chiprow" id="scChips"></div>`;
const callBtn2=$("#callBtn");if(callBtn2)callBtn2.before(scWrap);
function renderScenarios(){
  const el=$("#scChips");if(!el)return;
  el.innerHTML=SCENARIOS.map((s,i)=>`<button class="scchip ${curScenario===s[0]?"on":""}" data-sc="${i}">${esc(s[0])}</button>`).join("");
  el.querySelectorAll("[data-sc]").forEach(b=>b.onclick=()=>{
    const name=SCENARIOS[+b.dataset.sc][0];
    curScenario=curScenario===name?"":name;v2set("voki_scenario",curScenario);renderScenarios();
  });
}
renderScenarios();
try{
  const origCallSystem=callSystem;
  callSystem=function(){
    let base=origCallSystem();
    const sc=SCENARIOS.find(s=>s[0]===curScenario);
    if(sc)base+="\n"+sc[1]+" Stay in this role for the whole call, but keep all the safety and easy-English rules above.";
    return base;
  };
}catch(e){}

/* ---------- 5. 레벨 로드맵 지도 ---------- */
const UNITS=[["🏫","Unit 1 · 학교와 친구"],["👨‍👩‍👧","Unit 2 · 가족과 우리 집"],["🍔","Unit 3 · 음식과 가게"],["🐶","Unit 4 · 동물과 자연"],["⚽","Unit 5 · 취미와 운동"],["🚀","Unit 6 · 여행과 우주"]];
const roadCard=document.createElement("div");roadCard.className="card";roadCard.id="roadCard";
roadCard.innerHTML=`<h3 style="margin:0">🗺️ 영어 모험 지도</h3><p class="mute" style="margin:4px 0">수업과 코인이 쌓이면 다음 유닛이 열려요!</p><div class="roadmap" id="roadMap"></div>`;
const charsEl=$("#hChars");const charsCard=charsEl?charsEl.closest(".card"):null;
if(charsCard)charsCard.before(roadCard);else if(bookBtn)bookBtn.after(roadCard);
function renderRoadmap(){
  const el=$("#roadMap");if(!el)return;
  const lessons=lessonState.count||0;
  const cur=Math.max(0,Math.min(UNITS.length-1,Math.floor(lessons/5)+Math.floor((S.total||0)/1500)));
  el.innerHTML=UNITS.map((u,i)=>{
    const cls=i<cur?"done":i===cur?"now":"lock";
    const mark=i<cur?"✅":i===cur?"🤖":"🔒";
    return `<div class="rnode ${cls}" style="margin-left:${i%2?36:0}px"><div class="dot">${u[0]}</div><div><b>${esc(u[1])}</b><div class="mute" style="font-size:14px">${i<cur?"완료했어요!":i===cur?"지금 여기예요 "+mark:"아직 잠겨 있어요 "+mark}</div></div></div>`;
  }).join("");
}
renderRoadmap();

/* ---------- 6. 스마트 복습 (SRS) + 복습 카드 ⭐/판정 버튼 ---------- */
let srs=v2get("voki_srs",{});
function srsDueCount(){
  const td=today();let n=0;
  document.querySelectorAll("#reviewList .reviewitem b").forEach(b=>{const r=srs[b.textContent];if(!r||r.due<=td)n++});
  return n;
}
function enhanceReview(){
  const list=$("#reviewList");if(!list)return;
  const td=today();let due=0;
  list.querySelectorAll(".reviewitem").forEach(item=>{
    const bEl=item.querySelector("b");if(!bEl)return;
    const sent=bEl.textContent;const rec=srs[sent];
    const isDue=!rec||rec.due<=td;
    if(isDue)due++;
    item.style.opacity=isDue?"1":"0.45";
    if(item.dataset.v2)return;item.dataset.v2="1";
    const wrap=document.createElement("div");wrap.style.cssText="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px";
    wrap.innerHTML=`<button class="btn ghost small" data-act="star">⭐ 저장</button><button class="btn small" data-act="know" style="background:#12b76a;color:#fff">알아요 ✅</button><button class="btn small" data-act="hard" style="background:#ff9f1c;color:#fff">아직 어려워요</button><span class="mute" data-act="due" style="align-self:center;font-size:14px"></span>`;
    item.firstElementChild.appendChild(wrap);
    const dueEl=wrap.querySelector("[data-act=due]");
    const showDue=()=>{const r=srs[sent];dueEl.textContent=r?("다음 복습: "+r.due):""};
    showDue();
    wrap.querySelector("[data-act=star]").onclick=e=>{starSentence(sent,"");e.target.textContent="⭐ 저장했어요!"};
    wrap.querySelector("[data-act=know]").onclick=()=>{
      const r=srs[sent]||{interval:0};const next=r.interval>=7?14:r.interval>=3?7:r.interval>=1?3:1;
      srs[sent]={due:addDays(td,next),interval:next};v2set("voki_srs",srs);showDue();enhanceReviewBadge();
    };
    wrap.querySelector("[data-act=hard]").onclick=()=>{
      srs[sent]={due:addDays(td,1),interval:1};v2set("voki_srs",srs);showDue();enhanceReviewBadge();
    };
  });
  enhanceReviewBadge(due);
}
function enhanceReviewBadge(due){
  const btn=$("#reviewBtn");if(!btn)return;
  if(due===undefined)due=srsDueCount();
  btn.innerHTML=`🔁 복습하기 <small style="font-size:.65em">오늘 복습 ${due}개</small>`;
}
const rvBtn2=$("#reviewBtn");
if(rvBtn2)rvBtn2.addEventListener("click",()=>setTimeout(()=>{try{enhanceReview()}catch(e){}},50));
setTimeout(()=>{try{enhanceReview()}catch(e){}},800);

/* 문장책 카드 배치: 복습 카드 뒤 */
const rvCard2=$("#reviewCard");
if(rvCard2)rvCard2.after(pbCard);else if(roadCard)roadCard.after(pbCard);
renderPhrasebook();
}catch(e){try{console.warn("보완 v2 오류",e)}catch(_){}}



