/* ================= ✏️ 영어 글자 획과 손글씨 알아보기 =================
   글자 획은 직접 만들었어요. 밑글씨, 쓰는 순서, 채점에 모두 이 획을 써요. 인터넷 없이 기기 안에서만 돌아가요.
   공책 네 줄: 위 0 · 가운데 50 · 바닥 100 · 아래 150 (y는 아래로 갈수록 커요)
   적는 법: 모양은 | 로, 획은 ; 로 나눠요. "x,y" 는 점, "@cx,cy,rx,ry,a,b" 는 a도에서 b도까지 도는 곡선(0 오른쪽, 90 아래)이에요. 첫 모양이 화면에 보이는 글씨예요. */
(root=>{
const F={
a:"@22,75,19,25,-40,-325 41,50 41,100|@22,75,19,25,-10,-370;41,50 41,100|@22,66,18,16,200,360 40,100;@21,85,18,15,-40,-330|41,56 28,50 11,70 6,92 14,99 30,80 41,54 42,100",
b:"4,0 4,100 4,75 @23,75,19,25,180,540|4,0 4,100;@20,75,20,25,-150,150|4,0 4,100 5,66 24,54 38,72 32,94 4,98|4,0 5,96 20,62 36,55 43,70 34,88 14,100",
c:"@22,75,19,25,-45,-315",
d:"@22,75,19,25,-40,-325 41,0 41,100|@22,75,19,25,-10,-370;41,0 41,100",
e:"4,75 40,75 @22,75,19,25,-5,-315|6,82 38,68 @22,73,18,23,-20,-315|5,78 32,70 34,56 20,50 6,66 6,86 20,100 38,92",
f:"@30,14,14,14,-20,-180 16,100;3,50 32,50|@30,20,14,20,-20,-180 16,150;3,50 32,50",
g:"@22,75,19,25,-40,-325 41,50 41,130 @23,130,18,20,0,150|@22,75,19,25,-10,-370;41,50 41,130 @23,130,18,20,0,150",
h:"4,0 4,100 4,72 @22,68,18,18,180,360 40,100|4,0 4,100 6,74 24,52 35,62 38,100|4,0 4,98 20,62 33,54 40,70 42,100",
i:"4,50 4,100;4,28 4,31|4,50 4,88 @14,88,10,12,180,80;4,28 4,31",
j:"20,50 20,132 @6,132,14,18,0,140;20,28 20,31",
k:"4,0 4,100;34,50 5,78 36,100|4,0 4,100;34,50 5,78;14,72 36,100|4,0 4,100 5,78 34,52 12,74 36,100",
l:"4,0 4,100|4,0 4,88 @14,88,10,12,180,80",
m:"4,50 4,100 4,68 @17,64,13,14,180,360 30,100 30,68 @43,64,13,14,180,360 56,100|4,50 4,100 6,70 18,51 26,58 28,100 30,68 44,51 52,60 54,100|4,50 4,98 14,60 22,52 27,68 28,96 38,60 46,52 51,66 52,99",
n:"4,50 4,100 4,70 @22,68,18,18,180,360 40,100|4,50 4,100 6,72 24,51 35,60 38,100|4,50 5,96 20,58 32,52 38,66 40,100|4,50 5,96 20,58 31,52 36,68 38,92 46,99 56,90",
o:"@22,75,20,25,-90,-450",
p:"4,50 4,150 4,75 @23,75,19,25,180,540|4,50 4,150;@20,75,20,25,-150,150",
q:"@22,75,19,25,-40,-325 41,50 41,150|@22,75,19,25,-40,-325 41,50 41,148 54,138",
r:"4,50 4,100 4,72 @20,68,16,18,180,310|4,50 4,100 5,72 15,56 31,51|4,50 4,98 14,66 31,50",
s:"@19,62.5,14,12.5,-35,-270 @19,87.5,15,12.5,-90,155",
t:"17,14 17,86 @29,86,12,14,180,70;3,50 32,50|17,10 17,100;3,50 32,50|17,10 17,100;3,34 32,34",
u:"4,50 4,80 @22,80,18,20,180,0 40,50 40,100|4,50 4,80 @22,80,18,20,180,0 40,50|4,50 6,84 16,100 30,92 38,72 40,50 41,100|4,50 4,86 12,98 26,84 40,52 41,92 52,97",
v:"3,50 20,100 37,50",
w:"3,50 16,100 29,55 42,100 55,50|3,50 @16,82,13,18,180,0 29,55 @42,82,13,18,180,0 55,50|3,50 14,100 27,60 40,100 53,50",
x:"4,50 36,100;36,50 4,100",
y:"4,50 21,97;38,50 10,150|4,50 4,78 @21,78,17,20,180,0 38,50 38,132 @22,132,16,18,0,140|4,50 21,97 38,50 10,150|4,50 4,86 12,98 28,80 40,52 40,130 @24,130,16,18,0,150",
z:"4,50 36,50 4,100 37,100|4,50 36,50 4,100 37,100;10,75 30,75",
A:"29,0 3,100;29,0 55,100;12,64 46,64|3,100 29,0 55,100;12,64 46,64",
B:"5,0 5,100;5,0 24,0 @24,25,19,25,-90,90 5,50 26,50 @26,75,21,25,-90,90 5,100",
C:"@36,50,32,50,-45,-315",
D:"5,0 5,100;5,0 18,0 @18,50,36,50,-90,90 5,100",
E:"5,0 5,100;5,0 42,0;5,50 37,50;5,100 42,100",
F:"5,0 5,100;5,0 42,0;5,50 36,50",
G:"@36,50,32,50,-45,-345 68,55 44,55|@36,50,32,50,-45,-345;44,55 68,55 68,100",
H:"5,0 5,100;50,0 50,100;5,50 50,50",
I:"16,0 16,100;4,0 28,0;4,100 28,100|16,0 16,100",
J:"34,0 34,76 @19,76,15,24,0,160|34,0 34,76 @19,76,15,24,0,160;20,0 48,0",
K:"5,0 5,100;46,0 6,54 48,100|5,0 5,100;46,0 6,56;18,44 48,100",
L:"5,0 5,100 42,100",
M:"5,0 5,100;5,0 33,70 61,0 61,100",
N:"5,0 5,100;5,0 50,100 50,0",
O:"@36,50,32,50,-90,-450",
P:"5,0 5,100;5,0 26,0 @26,27,20,27,-90,90 5,54",
Q:"@36,50,32,50,-90,-450;44,74 70,104",
R:"5,0 5,100;5,0 26,0 @26,26,20,26,-90,90 5,52;24,52 48,100",
S:"@28,26,21,26,-35,-270 @28,76,23,24,-90,155",
T:"28,0 28,100;4,0 52,0",
U:"5,0 5,68 @28,68,23,32,180,0 51,0",
V:"4,0 28,100 52,0",
W:"4,0 21,100 38,10 55,100 72,0",
X:"6,0 50,100;50,0 6,100",
Y:"5,0 28,50;51,0 28,50 28,100",
Z:"6,0 48,0 6,100 50,100",
".":"4,96 5,100",",":"8,94 2,112","?":"@20,22,17,22,-170,60 20,52 20,72;20,96 20,100","!":"5,0 5,72;5,96 5,100","'":"6,0 3,20","-":"3,62 28,62"};
const PUNCT=".,?!'-",GAP=15,SPACE=52,D2=Math.PI/180;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const length=s=>{let l=0;for(let i=1;i<s.length;i++)l+=dist(s[i-1],s[i]);return l};
function flat(stroke){ // 획 한 줄 → 점들
  const out=[];for(const t of stroke.trim().split(/\s+/)){
    if(t[0]!=="@"){out.push(t.split(",").map(Number));continue}
    const [cx,cy,rx,ry,a,b]=t.slice(1).split(",").map(Number),n=Math.max(3,Math.ceil(Math.abs(b-a)/12));
    for(let i=0;i<=n;i++){const r=(a+(b-a)*i/n)*D2;out.push([cx+rx*Math.cos(r),cy+ry*Math.sin(r)])}}
  return out}
const FORMS={};for(const ch in F)FORMS[ch]=F[ch].split("|").map(f=>f.split(";").map(flat));
const box=st=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const s of st)for(const [x,y] of s){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}return {x0:a,y0:b,x1:c,y1:d,w:c-a,h:d-b,cx:(a+c)/2,cy:(b+d)/2}};
const WIDTH={};for(const ch in FORMS)WIDTH[ch]=box(FORMS[ch][0]).x1+4;
/* 글을 줄에 앉혀요: [{ch,x,row,strokes}] (x는 글자 단위) */
function layout(text,maxW=1e9){
  const out=[];let row=0,x=0,W=0;
  for(const word of text.split(" ")){const w=[...word].reduce((a,c)=>a+(WIDTH[c]||30)+GAP,0)-GAP;
    if(x>0&&x+w>maxW){row++;x=0}
    for(const ch of word){const f=FORMS[ch];if(f)out.push({ch,x,row,strokes:f[0].map(s=>s.map(([a,b])=>[a+x,b]))});x+=(WIDTH[ch]||30)+GAP}
    W=Math.max(W,x-GAP);x+=SPACE-GAP}
  return {chars:out,rows:row+1,width:W}}
const canWrite=t=>/^[A-Za-z]/.test(t)&&[...t].every(c=>c===" "||FORMS[c]);

/* ---------- 모양 견주기 ---------- */
const N=44;
function resample(s,k){const L=length(s);if(s.length<2||L<1e-6)return Array.from({length:k},()=>[s[0][0],s[0][1]]);
  const out=[s[0]],step=L/(k-1);let need=step,i=1,a=s[0];
  while(out.length<k-1&&i<s.length){const d=dist(a,s[i]);if(d>=need){const t=need/d;a=[a[0]+(s[i][0]-a[0])*t,a[1]+(s[i][1]-a[1])*t];out.push(a);need=step}else{need-=d;a=s[i++]}}
  while(out.length<k)out.push(s[s.length-1]);return out}
/* 크기를 맞춘 점 구름 [x,y,방향x,방향y]. 획의 순서와 방향은 보지 않아요 */
function cloud(st,shear=0){
  if(shear)st=st.map(s=>s.map(([x,y])=>[x-y*shear,y]));
  const b=box(st),L=Math.max(b.w,b.h,1e-6),sx=1/Math.max(b.w,L*.62),sy=1/Math.max(b.h,L*.62);
  const q=st.map(s=>s.map(([x,y])=>[(x-b.cx)*sx,(y-b.cy)*sy])),len=q.map(s=>length(s)+.03),T=len.reduce((a,c)=>a+c,0),out=[];
  q.forEach((s,i)=>{const k=Math.max(2,Math.round(N*len[i]/T)),r=resample(s,k);for(let j=0;j<k;j++){const p=r[Math.max(0,j-1)],u=r[Math.min(k-1,j+1)],l=dist(p,u);out.push([r[j][0],r[j][1],l>1e-6?(u[0]-p[0])/l:0,l>1e-6?(u[1]-p[1])/l:0])}});
  return out}
const buf=new Float32Array(400);
function near(A,B,cap){ // 평균 거리 + 가장 많이 벗어난 부분(빠진 획을 잡아요)
  let sum=0;const n=A.length;
  for(let i=0;i<n;i++){const p=A[i];let m=1e9;for(let j=0;j<B.length;j++){const q=B[j],dx=p[0]-q[0],dy=p[1]-q[1];let v=dx*dx+dy*dy;if(v<m){const c=p[2]*q[2]+p[3]*q[3];v+=.03*(1-c*c);if(v<m)m=v}}
    const d=Math.sqrt(m);buf[i]=d;sum+=d}
  const a=Array.prototype.slice.call(buf,0,n).sort((x,y)=>y-x),k=Math.max(1,Math.round(n*.16));let far=0;for(let i=0;i<k;i++)far+=a[i];
  return sum/n*.55+far/k*.45}
const diff=(A,B)=>{const a=near(A,B),b=near(B,A);return (a+b)/2+Math.max(0,Math.abs(a-b)-.03)*.5};
const TPL={};for(const ch in FORMS)TPL[ch]=FORMS[ch].flatMap(f=>[0,.17,-.17].map(k=>({c:cloud(f,k),n:f.length,p:k?.012:0})));
let MINE={}; // 아이 글씨로 배운 모양 {글자:[획들,...]}
const mineT={};
function learnSet(o){MINE=o&&typeof o==="object"?o:{};for(const k in mineT)delete mineT[k];for(const ch in MINE)if(FORMS[ch])mineT[ch]=MINE[ch].map(st=>({c:cloud(st),n:st.length,p:.02}))}
function cost(C,n,ch){let m=9;for(const t of TPL[ch]||[]){const v=diff(C,t.c)+t.p+Math.max(0,Math.abs(n-t.n)-1)*.015;if(v<m)m=v}for(const t of mineT[ch]||[]){const v=diff(C,t.c)+t.p;if(v<m)m=v}return m}
const LETTERS=Object.keys(FORMS).filter(c=>/[A-Za-z]/.test(c));
/* 글자 하나: 어떤 글자를 가장 닮았는지 [{ch,c}] (대문자와 소문자를 따로) */
function rank(st){const C=cloud(st);return LETTERS.map(ch=>({ch,c:cost(C,st.length,ch)})).sort((a,b)=>a.c-b.c)}

/* ---------- 작은 신경망(data/letters.json): 삐뚤빼뚤하게 흉내 낸 글씨로 학습했어요 ---------- */
const GR=8,DIM=GR*GR*10+8;let NET=null;
function feature(st){ // 8x8 칸마다 여덟 방향의 획 길이, 획의 시작점과 끝점, 획수
  st=st.map(s=>resample(s.length>1?s:[s[0],s[0]],Math.max(4,Math.min(24,Math.ceil(s.length*.8)))));
  let W=0,mx=0,my=0,xx=0,yy=0;const seg=[];
  for(const s of st)for(let i=1;i<s.length;i++){const dx=s[i][0]-s[i-1][0],dy=s[i][1]-s[i-1][1],l=Math.hypot(dx,dy)+1e-6,x=(s[i][0]+s[i-1][0])/2,y=(s[i][1]+s[i-1][1])/2;seg.push([x,y,dx/l,dy/l,l]);W+=l;mx+=x*l;my+=y*l}
  mx/=W;my/=W;for(const [x,y,,,l] of seg){xx+=(x-mx)**2*l;yy+=(y-my)**2*l}
  const vx=Math.sqrt(xx/W),vy=Math.sqrt(yy/W),m=Math.max(vx,vy,1e-6),kx=1/(4.4*Math.max(vx,m*.42)),ky=1/(4.4*Math.max(vy,m*.42)),f=new Float32Array(DIM);
  const put=(x,y,ch,w)=>{const u=Math.max(0,Math.min(GR-1.001,((x-mx)*kx+.5)*GR-.5)),v=Math.max(0,Math.min(GR-1.001,((y-my)*ky+.5)*GR-.5)),i=u|0,j=v|0,a=u-i,b=v-j,o=ch*GR*GR;f[o+j*GR+i]+=w*(1-a)*(1-b);f[o+j*GR+i+1]+=w*a*(1-b);f[o+(j+1)*GR+i]+=w*(1-a)*b;f[o+(j+1)*GR+i+1]+=w*a*b};
  const k=(kx+ky)/2*GR*.8;for(const [x,y,dx,dy,l] of seg){const d=(Math.atan2(dy,dx)/Math.PI*4+8)%4,i=d|0,a=d-i;put(x,y,i%4,l*k*(1-a));put(x,y,(i+1)%4,l*k*a);const D=(Math.atan2(dy,dx)/Math.PI*4+8)%8;if(D<4)put(x,y,4+(i%4),l*k*.5)} // 획 방향은 거의 보지 않아요(아이마다 달라요)
  for(const s of st){put(s[0][0],s[0][1],8,.5);put(s[s.length-1][0],s[s.length-1][1],8,.5);if(length(s)*k<1.1)put(s[0][0],s[0][1],9,1)}
  for(let i=0;i<DIM-8;i++)f[i]=Math.sqrt(f[i]);
  const w=vx/(vx+vy+1e-6);for(let i=0;i<4;i++)f[DIM-8+i]=Math.exp(-((Math.min(st.length,4)-1-i)**2)/1.6)*.5;for(let i=0;i<4;i++)f[DIM-4+i]=Math.exp(-((w-.1-.2*i)**2)/.02);
  return f}
function load(m){const n=m.hid,out=m.chars.length+1,un=s=>{const b=typeof atob==="function"?Uint8Array.from(atob(s),c=>c.charCodeAt(0)):Buffer.from(s,"base64");return new Int8Array(b.buffer,b.byteOffset,b.length)},big=(s,k,c)=>{const q=un(s),w=new Float32Array(q.length);for(let i=0;i<q.length;i++)w[i]=q[i]*k[i%c];return w};
  NET={hid:n,out,chars:[...m.chars],mean:m.mean,w1:big(m.w1,m.s1,n),w2:big(m.w2,m.s2,out),b1:m.b1,b2:m.b2}}
function think(st){ // {글자: 그럴듯한 정도 0~1, "": 글자가 아님}
  const f=feature(st),{hid,out,mean,w1,w2,b1,b2,chars}=NET,h=new Float32Array(hid),z=new Float32Array(out);
  h.set(b1);for(let i=0;i<DIM;i++){const v=f[i]-mean[i];if(v)for(let j=0,o=i*hid;j<hid;j++)h[j]+=v*w1[o+j]}
  z.set(b2);for(let i=0;i<hid;i++){const v=h[i];if(v>0)for(let j=0,o=i*out;j<out;j++)z[j]+=v*w2[o+j]}
  let m=-1e9;for(const v of z)if(v>m)m=v;let t=0;for(let i=0;i<out;i++)t+=z[i]=Math.exp(z[i]-m);
  const r={};for(let i=0;i<out;i++)r[i<chars.length?chars[i]:""]=z[i]/t;return r}

/* ---------- 정해진 낱말·문장 채점 ----------
   strokes: 아이가 그은 획(점은 [x,y], 글자 단위로 바꾼 좌표), rowOf: 획의 줄 번호(문장) */
const MAX={E:4,F:3,H:3,I:3,K:3,A:3,M:4,W:4,R:3,B:3,G:3,k:3};
const twins=ch=>{const l=ch.toLowerCase(),u=ch.toUpperCase();return l===u?[ch]:[l,u]};
const MISS=.3,EXTRA=.24;
/* 빨리 쓰면 점이 듬성듬성 와요. 꺾인 곳을 잃지 않게 사이를 채워요 */
function dense(s){const o=[s[0]];for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i],n=Math.ceil(dist(a,b)/6);for(let k=1;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);o.push(b)}return o}
const TW={gap:5,me:.6,other:.5}; // 간격을 줄이면 더 잡지만, 한 글자의 획을 벌려 쓴 아이를 틀렸다고 하게 돼요 (tools/write/tune.js)
function read(strokes,text,{rowOf=()=>0,easy=false}={}){
  const st=strokes.map(dense).map((s,i)=>({s,i,b:box([s]),r:rowOf(s)})).sort((a,b)=>a.r-b.r||a.b.cx-b.b.cx),S=st.length;
  const chars=[];[...text].forEach((ch,i)=>{if(ch!==" ")chars.push({ch,i,sp:text[i-1]===" "})});const C=chars.length;
  const big=Math.max(...st.map(x=>Math.max(x.b.h,x.b.w)),1),dotty=x=>Math.max(x.b.w,x.b.h)<Math.min(14,big*.13),memo=new Map();
  const cl=(a,k)=>{const key=a*8+k;let v=memo.get(key);if(!v){const g=st.slice(a,a+k).map(x=>x.s);v={g,c:cloud(g),b:box(g),z:NET?think(g):null,m:new Map()};memo.set(key,v)}return v};
  const prob=(v,ch)=>v.z?twins(ch).reduce((a,t)=>a+(v.z[t]||0),0):0,shape=(v,k,ch)=>{let c=v.m.get(ch);if(c===undefined){c=Math.min(...twins(ch).map(t=>cost(v.c,k,t)));v.m.set(ch,c)}return c};
  const fit=(a,k,ch)=>{const v=cl(a,k);
    if(".,'".includes(ch)){const z=Math.max(v.b.w,v.b.h);return k===1&&z<34?.03+Math.max(0,z-22)*.012:9}
    if(PUNCT.includes(ch))return shape(v,k,ch)*1.1;
    if(!NET)return shape(v,k,ch);
    const p=prob(v,ch),n=-.052*Math.log(p+.002);return p>.8||p<.02?n:Math.min(n,Math.max(0,shape(v,k,ch)-.06)*2.2+.02)};
  // 두 글자를 이어 쓴 획도 받아 줘요
  const joined=(a,k,j)=>{const v=cl(a,k),p=chars[j].ch,q=chars[j+1].ch;if(PUNCT.includes(p)||PUNCT.includes(q))return 9;const key=p+q;let c=v.m.get(key);if(c===undefined){const w=WIDTH[p];c=diff(v.c,cloud([...FORMS[p][0],...FORMS[q][0].map(s=>s.map(([x,y])=>[x+w+4,y]))]));v.m.set(key,c)}return c};
  const W=C+1,D=new Float64Array((S+1)*W).fill(1e9),P=new Array((S+1)*W);D[0]=0;
  const put=(s,j,v,from)=>{const o=s*W+j;if(v<D[o]){D[o]=v;P[o]=from}};
  for(let s=0;s<=S;s++)for(let j=0;j<=C;j++){const d=D[s*W+j];if(d>1e8)continue;
    if(j<C)put(s,j+1,d+(PUNCT.includes(chars[j].ch)?.1:MISS),["miss",s,j,0]);
    if(s<S)put(s+1,j,d+(dotty(st[s])?.05:EXTRA),["extra",s,j,1]);
    if(j<C&&s<S&&Math.abs(s/S-j/C)<.6){const lim=Math.min(S-s,(MAX[chars[j].ch]||2)+1);
      for(let k=1;k<=lim;k++){const a=st[s],b=st[s+k-1];if(b.r!==a.r)break;
        let hole=0,right=a.b.x1;for(let i=1;i<k;i++){hole=Math.max(hole,st[s+i].b.x0-right);right=Math.max(right,st[s+i].b.x1)}
        if(hole>45)break;const g=hole>14?(hole-14)*.004:0;
        put(s+k,j+1,d+Math.min(.42,fit(s,k,chars[j].ch))+g,["hit",s,j,k]);
        if(j+1<C&&!chars[j+1].sp&&k<=3&&st.slice(s,s+k).some(x=>x.b.w>cl(s,k).b.w*.72)){const c=joined(s,k,j);if(c<.12)put(s+k,j+2,d+c*1.6+.04,["two",s,j,k])}}}}
  // 한 글자로 묶었지만 사실은 나란히 쓴 두 글자: 한쪽만으로 이미 그 글자이고 나머지도 또렷한 글자예요
  const twoIn=(s,n,ch)=>{if(!NET)return null;for(let i=1;i<n;i++){const L=cl(s,i),R=cl(s+i,n-i);if(R.b.x0-L.b.x1<TW.gap)continue;
      for(const [me,mk,o,ok,ma,oa] of [[L,i,R,n-i,s,s+i],[R,n-i,L,i,s+i,s]]){if(prob(me,ch)<TW.me||shape(me,mk,ch)>.2||Math.max(o.b.h,o.b.w)<me.b.h*.5)continue;
        let m=0;for(const k in o.z)if(k&&k!=="?"&&/[A-Za-z]/.test(k))m=Math.max(m,o.z[k]);if(m>=TW.other)return [ma,mk,oa,ok]}}return null};
  // 되짚어 가며 글자마다 결과를 매겨요: ok 맞음, no 다른 글자, miss 안 씀
  const res=chars.map(c=>({ch:c.ch,i:c.i,v:"miss",st:[],p:0})),extra=[];let s=S,j=C;
  while(s>0||j>0){const [k,ps,pj,n]=P[s*W+j],ids=st.slice(ps,ps+n).map(x=>x.i);
    if(k==="extra"){if(!dotty(st[ps]))extra.push(st[ps].i)}
    else if(k==="hit"){const r=res[pj],ch=chars[pj].ch,cut=n>1&&!PUNCT.includes(ch)?twoIn(ps,n,ch):null;
      if(cut){const [a,b,c,d]=cut,w=cl(a,b);r.st=st.slice(a,a+b).map(x=>x.i);r.b=w.b;r.row=st[ps].r;r.v="ok";judge(r,w,b,ch,prob,shape,easy);for(let q=c;q<c+d;q++)extra.push(st[q].i);s=ps;j=pj;continue}
      const v=cl(ps,n);r.st=ids;r.b=v.b;r.row=st[ps].r;r.v="ok";
      if(!PUNCT.includes(ch))judge(r,v,n,ch,prob,shape,easy)}
    else if(k==="two")for(const q of [pj,pj+1]){const r=res[q];r.v="ok";r.st=ids;r.b=cl(ps,n).b;r.row=st[ps].r;r.p=.5;r.tied=true}
    s=ps;j=pj}
  const L=res.filter(r=>!PUNCT.includes(r.ch)),good=L.filter(r=>r.v==="ok").length;
  return {res,extra,good,total:L.length,ok:good===L.length&&!extra.length,full:good===L.length&&!extra.length&&res.every(r=>r.v!=="miss"||r.ch==="'"),tip:tips(res,text)}}
/* 신경망과 모양 견주기 가운데 하나라도 "그 글자 같다"고 하면 받아 줘요. 둘 다 다른 글자라고 할 때만 틀린 것으로 봐요 */
function judge(r,v,n,ch,prob,shape,easy){
  const low=ch>"Z",p=r.p=prob(v,ch),c=r.c=shape(v,n,ch);r.best=ch;
  if(v.z){let b="",m=0;for(const k in v.z)if(k&&(k>"Z")===low&&v.z[k]>m&&!SAME(k,ch)){m=v.z[k];b=k}
    if(m>p)r.best=b;r.up=(v.z[ch.toUpperCase()]||0)>(v.z[ch.toLowerCase()]||0);
    if(p>=(easy?.12:.3)&&p>=m*(easy?.3:.6))return;
    if(p>=m&&(p>=.08||c<.24))return; // 글자 가운데서는 가장 닮았어요
    if(c<(easy?.18:.16)&&p>=.01){let o=9;for(const t of LETTERS)if((t>"Z")===low&&!SAME(t,ch))o=Math.min(o,cost(v.c,n,t));if(c<=o+(easy?.02:-.004))return}}
  else if(c<(easy?.22:.19))return;
  if((mineT[ch]||[]).some(t=>diff(v.c,t.c)<.06))return;
  r.v="no"}
// 모양이 거의 같아서 가리지 않는 글자들
const PAIRS=["lI","Il","l1","uU","vu","uv","ji","rv","gq","qg","ya","yg","gy","nh","hn","ft","tf"],SAME=(a,b)=>a.toLowerCase()===b.toLowerCase()||PAIRS.includes(a+b);
/* 맞게 썼을 때 덧붙이는 도움말 하나: 큰 글자 · 띄어쓰기 · 마침표 */
function tips(res,text){
  if(!/ /.test(text))return "";
  const L=res.filter(r=>r.v==="ok"&&r.b&&!r.tied&&!PUNCT.includes(r.ch));
  // 바닥선과 크기를 아이 글씨에서 짐작해요
  const hs=L.filter(r=>/[acemnorsuvwxz]/.test(r.ch)).map(r=>r.b.h).sort((a,b)=>a-b),xh=hs.length?hs[hs.length>>1]:50;
  const f=res[0];if(f&&f.v==="ok"&&f.b&&/[A-Z]/.test(f.ch)&&!/[I]/.test(f.ch)&&(!f.up&&f.b.h<xh*1.35))return "cap";
  let tight=0,sp=0;for(let k=1;k<res.length;k++)if(text[res[k].i-1]===" "&&res[k].b&&res[k-1].b&&res[k].row===res[k-1].row){sp++;if(res[k].b.x0-res[k-1].b.x1<xh*.28)tight++}
  if(sp&&tight/sp>.49)return "space";
  const e=res[res.length-1];if(".?!".includes(e.ch)&&e.v==="miss")return e.ch;return ""}
root.Letters={FORMS,WIDTH,GAP,SPACE,PUNCT,LETTERS,layout,canWrite,box,length,resample,cloud,cost,rank,read,TW,learnSet,diff,feature,think,load,DIM,get ready(){return !!NET}};
if(typeof module!=="undefined")module.exports=root.Letters;
})(typeof window!=="undefined"?window:globalThis);
