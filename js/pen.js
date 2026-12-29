/* ================= ✏️ 공책: S펜과 손가락으로 쓰는 판 =================
   - S펜을 쓰는 동안에는 손바닥과 손가락 터치를 무시해요. 펜을 치우고 조금 지나면 손가락으로도 쓸 수 있어요.
   - 펜은 누르는 힘에 따라 굵기가 달라져요. S펜 단추를 누른 채 문지르면 지우개예요.
   좌표: 획은 화면 점(px)으로 갖고 있다가, 채점할 때 글자 단위(공책 줄 0·50·100·150)로 바꿔요. */
let penAt=0; // S펜이 마지막으로 보인 때 (화면 위에 떠 있기만 해도 알 수 있어요)
["pointerdown","pointermove","pointerover"].forEach(t=>document.addEventListener(t,e=>{if(e.pointerType==="pen")penAt=Date.now()},{capture:true,passive:true}));
const penOnly=()=>localStorage.getItem("voki_penonly")==="1";
const ROWH=176; // 한 줄의 높이 (글자 단위)
class InkPad{
  constructor(el){
    this.el=el;el.innerHTML='<canvas class="wpaper"></canvas><canvas class="wdemo"></canvas><canvas class="wink"></canvas>';
    [this.paper,this.demo,this.ink]=el.querySelectorAll("canvas");
    this.strokes=[];this.cur=null;this.on=false;this.erase=false;this.ghost=false;this.text="";this.last=0;this.onChange=null;this.g=null;
    let id=null,kind="",moved=0,rub=false;
    const at=e=>{const b=this.rect||(this.rect=el.getBoundingClientRect());return [e.clientX-b.left,e.clientY-b.top]};
    const wide=(e,v)=>{const t=this.th;return e.pointerType==="pen"&&e.pressure>0?t*(.55+Math.min(1,e.pressure)*.95):t*Math.max(.72,1.12-v*.12)};
    const isRub=e=>this.erase||(e.pointerType==="pen"&&(e.button===5||(e.buttons&32)||(e.buttons&2)));
    const drop=()=>{this.cur=null;id=null;this.paint()};
    el.addEventListener("pointerdown",e=>{
      e.preventDefault();if(!this.on)return;
      const touch=e.pointerType==="touch";
      if(touch&&(penOnly()||Date.now()-penAt<5000||Math.max(e.width||0,e.height||0)>75))return; // 손바닥
      if(id!==null){if(kind==="touch"&&!touch)drop();else if(moved<12&&touch)drop();else return} // 먼저 닿은 손바닥 대신 새로 닿은 것으로 써요
      id=e.pointerId;kind=e.pointerType;moved=0;rub=isRub(e);this.rect=null;this.last=Date.now();try{el.setPointerCapture(id)}catch(x){}
      this.stopDemo();const p=at(e);
      if(rub){this.rubAt(p);return}
      this.cur={p:[[p[0],p[1],wide(e,0)]],t:e.timeStamp};this.dot(this.cur.p[0])});
    el.addEventListener("pointermove",e=>{
      if(e.pointerType==="pen")this.last=Date.now(); // 펜이 떠 있으면 아직 쓰는 중이에요
      if(e.pointerId!==id)return;e.preventDefault();
      const l=e.getCoalescedEvents?e.getCoalescedEvents():[];
      for(const c of l.length?l:[e]){const p=at(c);if(rub){this.rubAt(p);continue}
        const q=this.cur.p,a=q[q.length-1],d=Math.hypot(p[0]-a[0],p[1]-a[1]);if(d<1.4)continue;moved+=d;
        const v=d/Math.max(4,c.timeStamp-this.cur.t);this.cur.t=c.timeStamp;const w=a[2]+(wide(c,v)-a[2])*.35;q.push([p[0],p[1],w]);this.seg(q,q.length-1)}
      this.last=Date.now()});
    const up=e=>{if(e.pointerId!==id)return;id=null;this.last=Date.now();if(rub){rub=false;this.onChange&&this.onChange();return}
      if(!this.cur)return;this.strokes.push(this.cur);this.cur=null;this.paint();this.onChange&&this.onChange()};
    el.addEventListener("pointerup",up);
    el.addEventListener("pointercancel",e=>{if(e.pointerId===id){rub=false;drop()}});
    el.addEventListener("contextmenu",e=>e.preventDefault());
    ["touchstart","touchmove"].forEach(t=>el.addEventListener(t,e=>e.preventDefault(),{passive:false}));
    new ResizeObserver(()=>{this.rect=null;this.fit()}).observe(el);addEventListener("scroll",()=>this.rect=null,{passive:true});
  }
  /* 새 낱말·문장을 올려요. ghost: 회색 밑글씨를 보여 줄지 (없으면 조금 넉넉하게 잡아요) */
  set(text,{ghost=false}={}){this.text=text;this.ghost=this.ghost0=ghost;this.strokes=[];this.cur=null;this.g=null;this.stopDemo();this.fit(true)}
  clear(){this.strokes=[];this.cur=null;this.paint();this.onChange&&this.onChange()}
  undo(){this.strokes.pop();this.paint();this.onChange&&this.onChange()}
  showGhost(v){this.ghost=v;this.lines()}
  geometry(W,H){
    const m=Math.min(34,W*.04),free=W-m*2,one=!this.text.includes(" "),slack=this.ghost0?1:1.12;let best=null;
    for(const n of one?[1]:[1,2,3]){let u=Math.min(2.4,(H-30)/(n*ROWH)),lay;
      for(let k=0;k<60;k++){lay=Letters.layout(this.text,one?1e9:free/u/slack);if(lay.rows<=n&&lay.width*u*slack<=free+1)break;u*=.965}
      if(!best||u>best.u*1.04)best={u,lay,n}}
    const {u,lay,n}=best,top=(H-n*ROWH*u)*.62+12*u; // 윗줄보다 높이 시작해도 종이 안이 되게 위를 더 비워요
    return {u,lay,n,top,x0:one?Math.max(m,(W-lay.width*u)/2):m,W,H}}
  fit(force){
    const W=this.el.clientWidth,H=this.el.clientHeight;if(!W||!H||!this.text)return;
    if(!force&&this.g&&this.g.W===W&&this.g.H===H)return;
    const d=Math.min(devicePixelRatio||1,2),old=this.g;for(const c of [this.paper,this.demo,this.ink]){c.width=Math.round(W*d);c.height=Math.round(H*d);c.getContext("2d").setTransform(d,0,0,d,0,0)}
    const g=this.g=this.geometry(W,H);this.th=Math.max(4,Math.min(12,5.4*g.u));
    if(old&&this.strokes.length){if(old.n===g.n){const k=g.u/old.u;for(const s of this.strokes)s.p=s.p.map(([x,y,w])=>[(x-old.x0)*k+g.x0,(y-old.top)*k+g.top,w*k])}else this.strokes=[]} // 화면을 돌려도 글씨가 따라와요
    this.lines();this.paint()}
  lines(){ // 공책 줄과 밑글씨
    const g=this.g;if(!g)return;const x=this.paper.getContext("2d");x.clearRect(0,0,g.W,g.H);
    for(let r=0;r<g.n;r++){const y=v=>g.top+(r*ROWH+v)*g.u;[[0,"#c9d8ee",1.5],[50,"#a9c3ea",1.5,[9,8]],[100,"#3a86ff",2.5],[150,"#c9d8ee",1.5]].forEach(([v,c,w,ds])=>{x.beginPath();x.strokeStyle=c;x.lineWidth=w;x.setLineDash(ds||[]);x.moveTo(14,y(v));x.lineTo(g.W-14,y(v));x.stroke()})}
    x.setLineDash([]);if(!this.ghost)return;
    x.lineCap=x.lineJoin="round";x.strokeStyle="#cfd8e8";x.lineWidth=Math.max(5,8*g.u);
    for(const c of g.lay.chars)for(const s of c.strokes)this.line(x,s,c.row);
    if(!this.text.includes(" ")){x.fillStyle="#7fa9f5";for(const c of g.lay.chars)for(const s of c.strokes){const [a,b]=this.px(s[0],c.row);x.beginPath();x.arc(a,b,2.6*g.u,0,7);x.fill()}}} // 획을 시작하는 자리
  px([a,b],row){const g=this.g;return [g.x0+a*g.u,g.top+(row*ROWH+b)*g.u]}
  line(x,s,row,part=1){x.beginPath();const n=s.length,L=Letters.length(s)*part;let l=0;x.moveTo(...this.px(s[0],row));
    for(let i=1;i<n;i++){const d=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);if(l+d>L){const t=(L-l)/(d||1);x.lineTo(...this.px([s[i-1][0]+(s[i][0]-s[i-1][0])*t,s[i-1][1]+(s[i][1]-s[i-1][1])*t],row));break}l+=d;x.lineTo(...this.px(s[i],row))}
    x.stroke()}
  /* 쓰는 순서 보여 주기: 한 획씩 파란 선으로 써 줘요. 아이가 쓰기 시작하면 바로 사라져요 */
  play(){
    this.stopDemo();const g=this.g;if(!g)return Promise.resolve();
    const all=g.lay.chars.flatMap(c=>c.strokes.map(s=>({s,row:c.row,l:Math.max(14,Letters.length(s))}))),sum=all.reduce((a,b)=>a+b.l+26,0),speed=Math.max(.2,sum/7000),x=this.demo.getContext("2d"),my=this.demoId=(this.demoId||0)+1;
    return new Promise(done=>{const t0=performance.now(),step=now=>{if(this.demoId!==my)return done();
      let left=(now-t0)*speed;x.clearRect(0,0,g.W,g.H);x.lineCap=x.lineJoin="round";x.strokeStyle="#3a86ff";x.lineWidth=Math.max(5,7*g.u);
      for(const a of all){if(left<=0)break;this.line(x,a.s,a.row,Math.min(1,left/a.l));left-=a.l+26}
      if(left>90){this.stopDemo();return done()}requestAnimationFrame(step)};requestAnimationFrame(step)})}
  stopDemo(){this.demoId=(this.demoId||0)+1;if(this.g)this.demo.getContext("2d").clearRect(0,0,this.g.W,this.g.H)}
  rubAt(p){const r=Math.max(13,this.th*1.6),n=this.strokes.length;this.strokes=this.strokes.filter(s=>!s.p.some((q,i)=>{const a=s.p[Math.max(0,i-1)],dx=q[0]-a[0],dy=q[1]-a[1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)):0;return Math.hypot(a[0]+dx*t-p[0],a[1]+dy*t-p[1])<r}));if(this.strokes.length!==n)this.paint()}
  color(s){return s.c||"#1c2b4a"}
  dot(p,c){const x=this.ink.getContext("2d");x.fillStyle=c||"#1c2b4a";x.beginPath();x.arc(p[0],p[1],p[2]/2,0,7);x.fill()}
  seg(q,i,c){ // 점 사이를 부드러운 곡선으로 이어요
    const x=this.ink.getContext("2d"),a=q[i-1],b=q[i],z=i>1?q[i-2]:a;x.strokeStyle=c||"#1c2b4a";x.lineCap="round";x.lineWidth=b[2];x.beginPath();x.moveTo((z[0]+a[0])/2,(z[1]+a[1])/2);x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);if(i===q.length-1)x.lineTo(b[0],b[1]);x.stroke()}
  paint(){const g=this.g;if(!g)return;this.ink.getContext("2d").clearRect(0,0,g.W,g.H);for(const s of [...this.strokes,...(this.cur?[this.cur]:[])]){const c=this.color(s);this.dot(s.p[0],c);for(let i=1;i<s.p.length;i++)this.seg(s.p,i,c)}}
  units(){const g=this.g;return this.strokes.map(s=>s.p.map(([x,y])=>[(x-g.x0)/g.u,(y-g.top)/g.u]))}
  rowOf(s){const b=Letters.box([s]);return Math.max(0,Math.min(this.g.n-1,Math.round((b.cy-75)/ROWH)))}
  read(easy){return Letters.read(this.units(),this.text,{easy,rowOf:this.g.n>1?s=>this.rowOf(s):()=>0})}
}
/* 글자 획으로 그린 글씨 (보고 쓰기 견본, 잠깐 보기) */
function inkSvg(text,cls="wmodel"){const l=Letters.layout(text),d=l.chars.flatMap(c=>c.strokes).map(s=>"M"+s.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join("L")).join("");
  return `<svg class="${cls}" viewBox="-6 -8 ${(l.width+12).toFixed(0)} 166" role="img" aria-label="${esc(text)}"><path d="${d}" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
/* 아이가 쓴 획을 짧은 글자로 저장하고 다시 그려요 */
const inkPack=u=>u.map(s=>{const o=[s[0]];for(const p of s)if(Math.hypot(p[0]-o[o.length-1][0],p[1]-o[o.length-1][1])>4)o.push(p);o.push(s[s.length-1]);return o.map(p=>Math.round(p[0])+","+Math.round(p[1])).join(" ")}).join(";");
function inkPic(str,cls="wmine"){const st=String(str).split(";").map(s=>s.split(" ").map(p=>p.split(",").map(Number))).filter(s=>s.length&&s.every(p=>p.length===2&&p.every(Number.isFinite)));if(!st.length)return "";
  const b=Letters.box(st);return `<svg class="${cls}" viewBox="${b.x0-8} ${b.y0-8} ${b.w+16} ${b.h+16}" aria-hidden="true"><path d="${st.map(s=>"M"+s.map(p=>p.join(" ")).join("L")).join("")}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
