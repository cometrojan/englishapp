/* ================= 문장 정리·채점 ================= */
const NUMMAP={zero:"0",one:"1",two:"2",three:"3",four:"4",five:"5",six:"6",seven:"7",eight:"8",nine:"9",ten:"10",eleven:"11",twelve:"12",thirteen:"13",fourteen:"14",fifteen:"15"};
const CONTR=[[/\bi'm\b/g,"i am"],[/\bit's\b/g,"it is"],[/\bshe's\b/g,"she is"],[/\bhe's\b/g,"he is"],[/\bthat's\b/g,"that is"],[/\bwhat's\b/g,"what is"],[/\bname's\b/g,"name is"],
 [/\bdon't\b/g,"do not"],[/\bdoesn't\b/g,"does not"],[/\bcan't\b/g,"can not"],[/\bcannot\b/g,"can not"],[/\bisn't\b/g,"is not"],[/\baren't\b/g,"are not"],[/\bi've\b/g,"i have"],[/\bthere's\b/g,"there is"],
 [/\blet's\b/g,"let us"],[/\bwe're\b/g,"we are"],[/\byou're\b/g,"you are"],[/\bthey're\b/g,"they are"],[/\bi'll\b/g,"i will"],[/\byou'll\b/g,"you will"],[/\bdidn't\b/g,"did not"],[/\bwasn't\b/g,"was not"],[/\btime's\b/g,"time is"]];
function norm(s){
  let t=" "+String(s||"").toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9' ]+/g," ")+" ";
  for(const [r,v] of CONTR)t=t.replace(r,v);
  return t.replace(/'/g,"").split(/\s+/).filter(Boolean).map(w=>NUMMAP[w]||(w==="ok"?"okay":w)).join(" ");
}
// 로봇 이름·아이 이름은 휴대폰이 자주 다르게 알아들어요 (Voki → pokey 등)
function nameFix(n){n=(" "+n+" ").replace(/ (bucky|pookie|foki|boky|forky|voki|vokey|voky|vokie|vokki|bokey|boki|bokie|bocky|poki|pokey|poky|pokie|vogue|volky|volkie|hokey|toki|turkey|tokey|toky|tokki|talkie|talky|tokyo) /g," voki ")
  .replace(/ (emart|imart|email|e mail) /g," e mart ").replace(/ tooth (paste|brush|brushes) /g," tooth$1 ");
  return n.trim()}
// 진짜 영어 단어라서 아무 데서나 바꾸면 안 되는 오인식은, 목표 문장에 그 이름이 있을 때만 바꿔요 (18.1, 테스트 기록)
const SCOPED_FIX=[[/\bvoki\b/,/\b(focus|lucky|turkey)\b/g,"voki"],[/\bminsu\b/,/\b(mean to|mean too|mintu|meantu|miso|mensa)\b/g,"minsu"],
 [/\b(twelve|12)\b/,/\btrap(ped)?\b/g,"12"],[/\blive with\b/,/\bevery my\b/g,"i live with my"]];
function fixed(item,text){let n=nameFix(norm(text));if(item.fix)for(const [r,v] of item.fix())n=n.replace(r,v);
  try{const m=" "+nameFix(norm(item.model()))+" ";for(const [t,r,v] of SCOPED_FIX)if(t.test(m))n=n.replace(r,v)}catch(e){}return n.replace(/\s+/g," ").trim()}
/* 목표 문장의 단어를 하나도 빠짐없이 순서대로 말했는지 봐요 (He ↔ She 처럼 한 단어만 달라도 다시!) */
const SOFT=["voki","minsu","mina"];
// 이름은 소리 뼈대(자음)로만 비교해요: 예) Minsu ≈ "min soo" / Kitchen, YouTube는 안 돼요
const skel=w=>String(w).toLowerCase().replace(/[^a-z]/g,"").replace(/c|q/g,"k").replace(/g/g,"j").replace(/[aeiouyhwr]/g,"").replace(/(.)\1+/g,"$1");
const FILLER=new Set(["uh","um","oh","ah","er","hmm","okay","ok"]);
function matchInfo(item,text){
  const ref=fixed(item,item.model()).split(" ").filter(Boolean);let hyp=fixed(item,text).split(" ").filter(Boolean);
  const soft=[...new Set([...SOFT,NAME().toLowerCase()])].filter(w=>ref.includes(w));
  if(soft.length){const out=[];for(let i=0;i<hyp.length;i++){let hit=null;
      for(const w of soft){if(hyp[i]===w){hit=[w,1];break}const sk=skel(w);if(!sk)continue;
        if(ref.includes(hyp[i]))continue; // 문장의 다른 단어(you 등)는 이름으로 바꾸지 않아요
        if(skel(hyp[i])===sk){hit=[w,1];break}if(i+1<hyp.length&&!ref.includes(hyp[i+1])&&skel(hyp[i]+hyp[i+1])===sk){hit=[w,2];break}}
      if(hit){out.push(hit[0]);i+=hit[1]-1}else out.push(hyp[i])}hyp=out}
  const {pairs}=lcsPairs(ref,hyp);const got=new Set(pairs.map(p=>p[0])),used=new Set(pairs.map(p=>p[1]));
  const miss=ref.map((w,i)=>got.has(i)?-1:i).filter(i=>i>=0);
  const refSet=new Set(ref);const extra=hyp.filter((w,j)=>!used.has(j)&&!refSet.has(w)&&!FILLER.has(w));
  const ok=hyp.length>0&&miss.length===0&&extra.length===0;
  return {ok,got,ref,miss,extra};
}
// 두 문장이 한 단어만 다른지 (He ↔ She 같은 경우)
function oneWordApart(a,b){const x=norm(a).split(" ").filter(Boolean),y=norm(b).split(" ").filter(Boolean);
  return Math.abs(x.length-y.length)<=1&&Math.max(x.length,y.length)-lcsPairs(x,y).n<=1}
// 로봇이 한 질문을 아이가 따라 하거나 마이크에 다시 들어간 부분은 빼고 채점해요
function stripEcho(item,text){
  if(item.mission||item.drill||!/[a-z]/i.test(item.q))return String(text||"").trim();
  const q=norm(item.q).split(" ").filter(Boolean);let t=" "+norm(text)+" ";
  const phrases=[q.join(" ")];for(let i=1;i+3<=q.length;i++)phrases.push(q.slice(i).join(" "));
  while(t.includes(" "+phrases[0]+" "))t=t.replace(" "+phrases[0]+" "," ");
  t=t.replace(/^\s*(hi|hey|hello)\s/," ");
  // 질문의 뒷부분(how are you 등)은 맨 앞이나 맨 끝에 붙은 것만 빼요. 대답 가운데 있는 말은 그대로 둬요
  for(let changed=true;changed;){changed=false;for(const ph of phrases.slice(1)){
    if(t.startsWith(" "+ph+" ")){t=t.slice(ph.length+1);changed=true}
    if(t.endsWith(" "+ph+" ")){t=t.slice(0,t.length-ph.length-1);changed=true}}}
  return t.trim().replace(/\s+/g," ");
}
// 아이 발음을 휴대폰이 자주 이렇게 알아들어요 (단어 따라 말하기에서는 맞은 걸로 쳐요)
const ALIKE={teeth:["kids","kid","tease","tees","teas","tea","keith","teeths","t"],sweets:["suites","sweet","sweats","sweat","swiss"],candy:["kendi","kenny","kendy"],
 toothbrush:["tooth brush"],toothpaste:["tooth paste"],carefully:["careful"],already:["all ready"],ring:["rink","wring"],rang:["wrang","rank"],timer:["time","tiger"]};
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const matchOk=(item,text)=>matchInfo(item,text).ok;
function judge(item,text){
  const n=fixed(item,text);
  if(item.id==="name"){if(!n)return "none";const alt={...item,model:()=>"I'm "+NAME()+"."};
    if(matchOk(item,text)||matchOk(alt,text))return "good";return item.key.test(n)?"close":"tried"}
  if(!n)return "none";
  if(item.drill||item.exact){if(matchOk(item,text)||(item.also||[]).some(a=>matchOk({...item,model:()=>a},text)))return "good";return overlap(item.model(),n)>=0.5?"close":"tried"}
  if(item.good.test(n))return "good";
  if(item.key.test(n))return "close";
  return "tried";
}
const RANK={none:0,tried:1,close:2,good:3};
// 인식 후보 중에서 고르기: 1순위와 딱 한 단어만 다른 후보가 정답이면 그걸 써요 (He를 She로 잘못 들은 경우).
// 그 외에는 1순위가 질문과 관계없는 말일 때만 다른 후보를 봐요. 문법 실수는 그대로 둬요.
function choose(item,alts){
  const top=alts[0]||"";let best=top,v=judge(item,top);
  if(v!=="good"){const g=alts.slice(1).find(a=>judge(item,a)==="good"&&oneWordApart(top,a));if(g)return {text:g,v:"good"}}
  if(RANK[v]<=1)for(const a of alts.slice(1)){const va=judge(item,a);if(RANK[va]>RANK[v]){best=a;v=va}}
  return {text:best,v};
}
function lcsPairs(a,b){
  const L=[...Array(a.length+1)].map(()=>Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const pairs=[];let i=0,j=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){pairs.push([i,j]);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  return {n:L[0][0],pairs};
}
function overlap(ref,hyp){const a=norm(ref).split(" ").filter(Boolean),b=norm(hyp).split(" ").filter(Boolean);return a.length?lcsPairs(a,b).n/a.length:0}
/* 목표 문장 단어만 보여줘요: 초록=말했어요, 빨강=다시 말해요. 더 말한 단어는 안 보여줘요 */
function targetHtml(item,said,allGood){
  const info=matchInfo(item,said);if(allGood)info.ok=true;const toks=item.model().trim().split(/\s+/);let k=0;
  return toks.map(t=>{const n=fixed(item,t).split(" ").filter(Boolean).length;const idx=[...Array(n).keys()].map(x=>x+k);k+=n;
    const g=info.ok||(idx.length>0&&idx.every(i=>info.got.has(i)));return `<span class="w ${g?"g":"r"}">${esc(t)}</span>`}).join("");
}
const plainHtml=said=>`<span class="w n">🗣️ ${esc(said)}</span>`;
/* Speak처럼 단어마다 색칠: 초록=맞음, 빨강=다름, 점선=빠진 말 */
function colorize(item,said,allGood){
  const toks=String(said).trim().split(/\s+/).filter(Boolean);
  if(allGood)return toks.map(t=>`<span class="w g">${esc(t)}</span>`).join("");
  const flat=[],owner=[];
  toks.forEach((t,k)=>{fixed(item,t).split(" ").filter(Boolean).forEach(w=>{flat.push(w);owner.push(k)})});
  const ref=norm(item.model()).split(" ").filter(Boolean);
  const {pairs}=lcsPairs(ref,flat);
  const okFlat=new Set(pairs.map(p=>p[1]));
  const tokOk=toks.map((t,k)=>{const idx=owner.map((o,i)=>o===k?i:-1).filter(i=>i>=0);return idx.length>0&&idx.every(i=>okFlat.has(i))});
  const refPos={};pairs.forEach(([ri,fj])=>refPos[ri]=fj);
  const missingAfter={};let lastF=-1;
  ref.forEach((w,ri)=>{if(refPos[ri]!==undefined)lastF=refPos[ri];else(missingAfter[lastF]=missingAfter[lastF]||[]).push(w)});
  const out=[];const addMissing=f=>{(missingAfter[f]||[]).forEach(w=>out.push(`<span class="w m">${esc(w)}</span>`))};
  addMissing(-1);
  toks.forEach((t,k)=>{out.push(`<span class="w ${tokOk[k]?"g":"r"}">${esc(t)}</span>`);owner.forEach((o,i)=>{if(o===k&&(i===owner.length-1||owner[i+1]!==k))addMissing(i)})});
  return out.join("");
}

