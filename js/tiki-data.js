/* ================= 🏓 티키타카 상황 =================
   한 상황은 3번 주고받아요. 한 번은 이렇게 이어져요:
   보키가 말해요(v) → 아이 맞장구(r) → 아이 한 줄 더(a) → 아이가 되묻기(q) → 보키가 대답해요(b)
   새 상황은 같은 모양으로 하나 더 넣으면 돼요. 글은 모두 직접 쓴 것이에요. */
const TIKI=[
{id:"friend",e:"🤝",t:"New Friend",ko:"새 친구 만나기",cat:"친구",rounds:[
 {v:["Hi! I'm Voki. I like fast cars.","안녕! 나는 보키야. 난 빠른 차를 좋아해."],r:[["Wow, cool!","우와, 멋지다!"],["Me too!","나도!"],["Nice to meet you!","만나서 반가워!"]],
  a:[["I like robots.","나는 로봇을 좋아해."],["I like soccer.","나는 축구를 좋아해."]],q:["What color do you like?","너는 무슨 색을 좋아해?"],b:["I like blue. Blue is cool!","난 파란색이 좋아. 파란색은 멋져!"]},
 {v:["I play soccer after school.","나는 학교 끝나고 축구를 해."],r:[["Really?","정말?"],["Cool!","멋지다!"],["Me too!","나도!"]],
  a:[["I play games.","나는 게임을 해."],["I ride my bike.","나는 자전거를 타."]],q:["Are you good at soccer?","너 축구 잘해?"],b:["Yes! I can kick very far.","응! 아주 멀리 찰 수 있어."]},
 {v:["You are fun. Let's be friends!","너 재미있다. 우리 친구 하자!"],r:[["Yes!","좋아!"],["Great!","좋지!"],["Sounds good!","좋은 생각이야!"]],
  a:[["You are my friend.","너는 내 친구야."],["I'm so happy.","나 정말 기뻐."]],q:["Can we play tomorrow?","우리 내일 놀 수 있어?"],b:["Sure! See you tomorrow!","그럼! 내일 보자!"]}]},
{id:"snack",e:"🍕",t:"Snack Time",ko:"간식 이야기",cat:"친구",rounds:[
 {v:["I love pizza. It is so yummy!","난 피자가 정말 좋아. 진짜 맛있어!"],r:[["Me too!","나도!"],["Yummy!","맛있겠다!"],["Really?","정말?"]],
  a:[["I like chicken.","나는 치킨을 좋아해."],["I like cheese pizza.","나는 치즈 피자를 좋아해."]],q:["Do you like ice cream?","너는 아이스크림 좋아해?"],b:["Yes! I like chocolate ice cream.","응! 초콜릿 아이스크림이 좋아."]},
 {v:["But I don't like carrots.","그런데 당근은 안 좋아해."],r:[["Me neither!","나도 안 좋아해!"],["Oh, no!","저런!"],["Really?","정말?"]],
  a:[["I like carrots.","나는 당근을 좋아해."],["I don't like onions.","나는 양파를 안 좋아해."]],q:["Do you like milk?","너는 우유 좋아해?"],b:["Yes, I drink milk every day.","응, 매일 우유를 마셔."]},
 {v:["I'm very hungry now.","나 지금 정말 배고파."],r:[["Me too!","나도!"],["Oh, no!","저런!"],["Poor Voki!","불쌍한 보키!"]],
  a:[["I have some cookies.","나 쿠키가 있어."],["Let's eat together.","같이 먹자."]],q:["What do you want to eat?","너는 뭐 먹고 싶어?"],b:["I want a big sandwich. Thank you!","큰 샌드위치 먹고 싶어. 고마워!"]}]},
{id:"pet",e:"🐶",t:"Robot Dog",ko:"로봇 강아지",cat:"친구",rounds:[
 {v:["Look! I have a robot dog.","봐! 나 로봇 강아지가 있어."],r:[["Wow!","우와!"],["So cool!","정말 멋지다!"],["No way!","말도 안 돼!"]],
  a:[["I like dogs.","나는 강아지를 좋아해."],["I want a puppy.","나는 강아지를 갖고 싶어."]],q:["What is his name?","이름이 뭐야?"],b:["His name is Bolt. He is very fast.","이름은 볼트야. 아주 빨라."]},
 {v:["Bolt can jump very high.","볼트는 아주 높이 뛸 수 있어."],r:[["Amazing!","놀라워!"],["Wow!","우와!"],["Cool!","멋지다!"]],
  a:[["I can jump, too.","나도 뛸 수 있어."],["I can run fast.","나는 빨리 달릴 수 있어."]],q:["Can he swim?","수영할 수 있어?"],b:["No, he can't. He doesn't like water.","아니, 못 해. 물을 안 좋아해."]},
 {v:["Shh! Bolt is sleeping now.","쉿! 볼트가 지금 자고 있어."],r:[["So cute!","정말 귀엽다!"],["Aww!","아이 귀여워!"],["Okay!","알았어!"]],
  a:[["Good night, Bolt.","잘 자, 볼트."],["I'm sleepy, too.","나도 졸려."]],q:["Where does he sleep?","어디에서 자?"],b:["He sleeps under my bed.","내 침대 밑에서 자."]}]},
{id:"weekend",e:"🏕️",t:"My Weekend",ko:"주말 이야기",cat:"친구",rounds:[
 {v:["I went to the park on Sunday.","나 일요일에 공원에 갔어."],r:[["Sounds fun!","재미있었겠다!"],["Nice!","좋았겠다!"],["Really?","정말?"]],
  a:[["I went to the library.","나는 도서관에 갔어."],["I stayed home.","나는 집에 있었어."]],q:["What did you do there?","거기서 뭐 했어?"],b:["I ran and ran. It was so fun!","달리고 또 달렸어. 정말 재미있었어!"]},
 {v:["Then it started to rain.","그런데 비가 오기 시작했어."],r:[["Oh, no!","저런!"],["Too bad!","안됐다!"],["Really?","정말?"]],
  a:[["I don't like rain.","나는 비를 안 좋아해."],["I like rain.","나는 비를 좋아해."]],q:["Did you have an umbrella?","우산 있었어?"],b:["No, I didn't. I got all wet!","아니, 없었어. 홀딱 젖었어!"]},
 {v:["My friend Red made hot soup.","내 친구 레드가 따뜻한 수프를 만들어 줬어."],r:[["Yummy!","맛있겠다!"],["Lucky you!","좋겠다!"],["That's nice!","친절하다!"]],
  a:[["I like hot soup.","나는 따뜻한 수프를 좋아해."],["I like noodles.","나는 국수를 좋아해."]],q:["Was it good?","맛있었어?"],b:["Yes! It was the best soup.","응! 최고의 수프였어."]}]},
{id:"shop",e:"🧸",t:"At the Toy Shop",ko:"장난감 가게",cat:"여행",rounds:[
 {v:["Welcome! We have many toys today.","어서 오세요! 오늘은 장난감이 많아요."],r:[["Wow!","우와!"],["Hello!","안녕하세요!"],["Thank you!","감사합니다!"]],
  a:[["I'm looking for a robot.","로봇을 찾고 있어요."],["I want a toy car.","장난감 자동차를 원해요."]],q:["How much is this?","이건 얼마예요?"],b:["It is ten dollars.","10달러예요."]},
 {v:["Oh, sorry. This one is broken.","앗, 미안해요. 이건 고장 났어요."],r:[["Oh, no!","저런!"],["That's okay.","괜찮아요."],["Too bad!","아쉬워요!"]],
  a:[["I want a new one, please.","새것으로 주세요."],["I like the blue one.","파란 게 좋아요."]],q:["Can I see that one?","저거 볼 수 있어요?"],b:["Sure! Here you are.","그럼요! 여기 있어요."]},
 {v:["Look! This robot can dance.","보세요! 이 로봇은 춤을 출 수 있어요."],r:[["Amazing!","놀라워요!"],["So cool!","정말 멋져요!"],["Wow!","우와!"]],
  a:[["I love it!","정말 마음에 들어요!"],["I'll take it.","이걸로 할게요."]],q:["Can I have a bag?","봉투 주실 수 있어요?"],b:["Of course. Have a nice day!","물론이죠. 좋은 하루 보내세요!"]}]},
{id:"lost",e:"🧭",t:"I'm Lost!",ko:"길을 잃었어요",cat:"여행",rounds:[
 {v:["Hello! You look worried.","안녕! 걱정 있어 보여."],r:[["Oh, hi!","아, 안녕하세요!"],["Hello!","안녕하세요!"],["Yes, I am.","네, 그래요."]],
  a:[["I'm lost.","길을 잃었어요."],["I can't find my mom.","엄마를 못 찾겠어요."]],q:["Can you help me?","도와줄 수 있어요?"],b:["Of course! Don't worry.","물론이지! 걱정 마."]},
 {v:["Look! I see a big blue sign.","봐! 큰 파란 표지판이 보여."],r:[["Oh, I see!","아, 보여요!"],["Great!","좋아요!"],["Really?","정말요?"]],
  a:[["I see it, too.","저도 보여요."],["I need the bathroom.","화장실에 가야 해요."]],q:["Where is the bathroom?","화장실이 어디예요?"],b:["It is next to the sign.","표지판 옆에 있어."]},
 {v:["Look! Your mom is coming.","봐! 엄마가 오고 계셔."],r:[["Yay!","야호!"],["Thank you!","고맙습니다!"],["Oh, great!","정말 다행이에요!"]],
  a:[["I'm so happy.","정말 기뻐요."],["You are very kind.","정말 친절하세요."]],q:["What is your name?","이름이 뭐예요?"],b:["My name is Voki. Bye-bye!","내 이름은 보키야. 안녕!"]}]},
{id:"birthday",e:"🎂",t:"Birthday Party",ko:"생일 파티",cat:"친구",rounds:[
 {v:["Today is my birthday!","오늘은 내 생일이야!"],r:[["Happy birthday!","생일 축하해!"],["Wow!","우와!"],["Yay!","야호!"]],
  a:[["I have a gift for you.","너에게 줄 선물이 있어."],["I love birthdays.","나는 생일이 정말 좋아."]],q:["How old are you?","몇 살이야?"],b:["I'm nine years old today.","오늘 아홉 살이 됐어."]},
 {v:["Look! I got a big cake.","봐! 큰 케이크를 받았어."],r:[["Yummy!","맛있겠다!"],["So big!","정말 크다!"],["Wow!","우와!"]],
  a:[["I like chocolate cake.","나는 초콜릿 케이크를 좋아해."],["I want some cake.","나 케이크 먹고 싶어."]],q:["Can I have some?","조금 먹어도 돼?"],b:["Sure! Here is a big piece.","그럼! 여기 큰 조각이야."]},
 {v:["Now, let's play a game.","이제 게임하자."],r:[["Sounds good!","좋아!"],["Okay!","알았어!"],["Yes!","좋아!"]],
  a:[["I'm good at games.","나는 게임을 잘해."],["I like hide-and-seek.","나는 숨바꼭질을 좋아해."]],q:["What game do you like?","너는 무슨 게임을 좋아해?"],b:["I like hide-and-seek. Ready, set, go!","난 숨바꼭질이 좋아. 준비, 시작!"]}]},
{id:"homework",e:"💡",t:"Robot Homework",ko:"로봇이 숙제해도 될까?",cat:"내 생각",rounds:[
 {v:["I think robots can do homework.","난 로봇이 숙제를 해도 된다고 생각해."],r:[["Really?","정말?"],["No way!","말도 안 돼!"],["Good idea!","좋은 생각이야!"]],
  a:[["I think so, too.","나도 그렇게 생각해."],["I don't think so.","나는 그렇게 생각 안 해."]],q:["Why do you think so?","왜 그렇게 생각해?"],b:["Because robots are very smart.","로봇은 아주 똑똑하니까."]},
 {v:["But homework is hard for kids.","그런데 숙제는 아이들에게 어려워."],r:[["That's true.","맞아."],["I know!","내 말이!"],["Not for me!","나는 아닌데!"]],
  a:[["I can do it.","나는 할 수 있어."],["Math is hard.","수학은 어려워."]],q:["Do you like math?","너는 수학 좋아해?"],b:["Yes, I do. Numbers are fun.","응, 좋아해. 숫자는 재미있어."]},
 {v:["Maybe we can do it together.","우리가 같이 하면 되겠다."],r:[["Good idea!","좋은 생각이야!"],["Great!","좋아!"],["Sounds good!","좋은데!"]],
  a:[["Let's work together.","같이 하자."],["I can teach you.","내가 가르쳐 줄 수 있어."]],q:["Can you help me?","나 도와줄 수 있어?"],b:["Of course! We are a great team.","물론이지! 우리는 멋진 팀이야."]}]},
{id:"power",e:"⚡",t:"Superpower",ko:"초능력이 생긴다면",cat:"내 생각",rounds:[
 {v:["I want to fly like a bird.","난 새처럼 날고 싶어."],r:[["Me too!","나도!"],["Cool!","멋지다!"],["Wow!","우와!"]],
  a:[["I want to be fast.","나는 빨라지고 싶어."],["I want to be strong.","나는 힘이 세지고 싶어."]],q:["Where do you want to go?","어디에 가고 싶어?"],b:["I want to fly to the moon.","달까지 날아가고 싶어."]},
 {v:["Flying is better than running.","나는 게 달리는 것보다 좋아."],r:[["I think so, too.","나도 그렇게 생각해."],["Really?","정말?"],["No way!","말도 안 돼!"]],
  a:[["I like running.","나는 달리는 게 좋아."],["Flying is scary.","나는 건 무서워."]],q:["Are you scared?","너는 무서워?"],b:["No, I'm not. I'm a brave robot.","아니. 나는 용감한 로봇이야."]},
 {v:["Let's save the city together!","같이 도시를 구하자!"],r:[["Let's go!","가자!"],["Yes!","좋아!"],["Okay!","알았어!"]],
  a:[["I'm ready.","나는 준비됐어."],["I can help you.","내가 도와줄 수 있어."]],q:["Who needs help?","누가 도움이 필요해?"],b:["A little cat needs help. Let's go!","작은 고양이가 도움이 필요해. 가자!"]}]}
];
