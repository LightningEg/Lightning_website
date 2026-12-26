{
/* Small Tools (small-tools.html) and Align (align.html), English and Arabic. The page says which it is and which way it reads.
   One swarm of dots tells the whole story. Each chapter is a scene: a list of slots (which dot goes where, and in
   which tenet's colour) and put(j,p,t), which places slot j for scroll progress p and time t. Between chapters every
   dot travels from its slot in one scene to its slot in the next. */
/* an old link or bookmark that ends in .html still opens; the address bar shows it without (tools/links.py) */
if (/(^|\.)lightningeg\.com$/.test(location.hostname) && /\.html$/.test(location.pathname)) history.replaceState(history.state, '', location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '') + location.search + location.hash);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const out=x=>1-(1-cl(x))**3,TAU=Math.PI*2;
const len2=(x,y)=>Math.sqrt(x*x+y*y),len3=(x,y,z)=>Math.sqrt(x*x+y*y+z*z); // Math.hypot is several times slower, and these run for every dot
const ss=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)}; // starts and lands without a jerk; everything that travels uses it
const ar=document.documentElement.dir==='rtl',view=$('#tools')?'tools':'align';const L=w=>ar?W2[w]??w:w;
/* words the script writes itself, in Arabic; the pages' own words are in tools/small_tools.py */
const W2={Health:'الصحة',Ambition:'الطموح',Curiosity:'الفضول','My body and mind come first':'جسمي وعقلي الأول','I go after what matters':'بروح ورا المهم','I keep learning':'دايمًا بتعلم',
Stress:'الضغط',Energy:'الطاقة',Discipline:'الالتزام',Focus:'التركيز',Growth:'التطور',Learning:'التعلم',Meditate:'تأمّل',Exercise:'تمرين',Read:'قراءة','After you wake up':'بعد ما تصحى','you already do this':'بتعملها أصلًا',min:'دقيقة','45 minutes, one start':'45 دقيقة، وبداية واحدة','weighs ':'وزنه ',
'Play the story':'شغّل القصة',Pause:'وقّف','A team and a budget':'فريق وميزانية','A few people, a few months':'كام شخص وكام شهر','One person and a month':'شخص واحد وشهر','One person, AI and a few evenings':'شخص واحد وذكاء اصطناعي وكام سهرة',
'The question':'السؤال',Tenets:'المبادئ',Vitals:'المؤشرات',Habits:'العادات','Habit stack':'سلسلة العادات',Affirmations:'التوكيدات',Ratings:'التقييم','Weighted average':'المتوسط المرجّح',Aligned:'النهاية'};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---- the example ---- */
const TENETS=[['Health','My body and mind come first'],['Ambition','I go after what matters'],['Curiosity','I keep learning']];
const VITALS=[['Stress',[0]],['Energy',[0,1]],['Discipline',[1]],['Focus',[1]],['Growth',[1,2]],['Learning',[2]]];
const HABITS=[['Meditate',10,[0],[0]],['Exercise',20,[0,1],[1]],['Read',15,[0,1,2],[0,3,5]]]; // name, minutes, colours, vitals fed
const rating=[3,4,4,3,5,4];
const LINKS=VITALS.flatMap(([,ts],v)=>ts.map(t=>[t,v])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const FEEDS=HABITS.flatMap((h,i)=>h[3].map(v=>[i,v]));
/* Same rule as the app (breakdown.js): a rating counts once, split between the tenets its vital answers to. */
function weigh(){const w=[0,0,0],s=[0,0,0];VITALS.forEach(([,ts],v)=>ts.forEach(t=>{w[t]+=1/ts.length;s[t]+=rating[v]/ts.length}));
  return{share:w.map(x=>x/6),mean:s.map((x,i)=>x/w[i]),all:s.reduce((a,b)=>a+b)/6}}
let W8=weigh();

/* ---- colours: ground, ink, then the three tenets and plain dots, per chapter ---- */
const P={
  tools:['#ffc21a','#17131f','#ffffff','#bcc6ff','#ffe2a6','#ffffff'],
  tail:['#ffc21a','#17131f','#2a35e0','#2a35e0','#2a35e0','#17131f'],
  grow:['#17112e','#ffffff','#ff6a50','#7f97ff','#ffc93c','#ffffff'],
  own:['#ffcabd','#17131f','#ec2f14','#2a35e0','#e68a00','#17131f'],
  ask:['#0c0d15','#ffffff','#ffffff','#bcc6ff','#ffe2a6','#ffffff'],
  tenets:['#ffcabd','#17131f','#ec2f14','#2a35e0','#e68a00','#17131f'],
  stack:['#9fd8ff','#101a3a','#ec2f14','#2a35e0','#ffc21a','#101a3a'],
  a0:['#220a1a','#ffffff','#ffd9c9','#ff8a6b','#ff5f8f','#ffffff'],
  a1:['#0a1038','#ffffff','#d3e2ff','#6f9bff','#b07bff','#ffffff'],
  a2:['#1f1206','#ffffff','#fff0c4','#ffc14a','#ff8038','#ffffff'],
  night:['#17112e','#ffffff','#ff6a50','#7f97ff','#ffc93c','#ffffff'],
  end:['#ffcabd','#17131f','#ec2f14','#2a35e0','#e68a00','#17131f']};
for(const k in P)P[k]=P[k].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
const pal=Array.from({length:6},()=>[0,0,0]);
const blend=(A,B,k)=>{for(let i=0;i<6;i++)for(let j=0;j<3;j++)pal[i][j]=mix(A[i][j],B[i][j],k)};
const css=c=>`rgb(${c.map(x=>Math.round(x*255)).join()})`;

/* ---- the person: a bust carved from simple solids, lit, and turned into dots ---- */
function* carve(){
  const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
  const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k0=len3(x/a,y/b,z/c),k1=len3(x/a/a,y/b/b,z/c/c);return k1?k0*(k0-1)/k1:-a};
  const cap=(x,y,z,A,B,r)=>{const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],h=cl(((x-A[0])*d[0]+(y-A[1])*d[1]+(z-A[2])*d[2])/(d[0]**2+d[1]**2+d[2]**2));return len3(x-A[0]-d[0]*h,y-A[1]-d[1]*h,z-A[2]-d[2]*h)-r};
  const f=(x,y,z)=>{const m=Math.abs(x);
    let d=ell(x,y,z,0,.66,-.05,.29,.34,.36);
    d=smin(d,ell(x,y,z,0,.47,.09,.205,.27,.22),.12);
    d=smin(d,ell(x,y,z,0,.27,.2,.09,.07,.09),.1);
    d=smin(d,cap(x,y,z,[0,.62,.27],[0,.49,.365],.034),.06);
    d=smin(d,ell(x,y,z,0,.475,.35,.055,.035,.05),.04);
    d=smin(d,ell(x,y,z,0,.385,.29,.075,.022,.04),.03);
    d=smin(d,ell(x,y,z,0,.345,.28,.06,.022,.04),.03);
    d=-smin(-d,ell(m,y,z,.115,.585,.33,.068,.042,.05),.07);
    d=smin(d,ell(m,y,z,.285,.53,-.03,.03,.085,.055),.03);
    d=smin(d,cap(x,y,z,[0,.35,-.08],[0,-.05,-.12],.145),.12);
    d=smin(d,cap(m,y,z,[.05,-.13,-.12],[.52,-.27,-.12],.13),.16);
    return smin(d,ell(x,y,z,0,-.55,-.06,.55,.45,.25),.18)};
  const yaw=-.62,pit=-.1,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  const un=(x,y,z)=>{const y1=y*cp-z*sp,z1=y*sp+z*cp;return[x*cy+z1*sy,y1,-x*sy+z1*cy]};
  const o=[],g=.0212;let row=0;
  for(let y=1.06;y>-.74;y-=g*.866,row++){yield;for(let x=-.86+(row&1?g/2:0);x<.86;x+=g){
    let z=1.4,hit=0;for(let i=0;i<56&&z>-1;i++){const d=f(...un(x,y,z));if(d<.0025){hit=1;break}z-=d*.9}
    if(!hit)continue;
    const F=(a,b,c)=>f(...un(a,b,c)),e=.004;let n=[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)];
    const l=len3(...n)||1;n=n.map(v=>v/l);
    const key=Math.max(0,n[0]*.62+n[1]*.5+n[2]*.6),rim=Math.max(0,-n[0]*.85+n[1]*.1-n[2]*.1),top=Math.max(0,n[1]*.9+n[2]*.1);
    let b=.05+key**1.5*.95+rim*.6;b*=sm(-.74,-.38,y);
    if(b<.045)continue;
    o.push({x,y:y-.16,z,r:g*.56*Math.sqrt(cl(b)),c:rim>.28?1:top>.62?2:0})}}
  return o}
/* Carving is the slowest thing here. Align needs the person at once; the library only further down, so there it is carved a few rows a frame. */
let BUST=null;const carving=carve(),chisel=ms=>{const end=performance.now()+ms;while(!BUST){const r=carving.next();if(r.done)BUST=r.value;else if(performance.now()>end)return}};
if(view==='align')chisel(Infinity);

/* ---- the swarm ---- */
const N=5600,home=new Uint8Array(N),J=new Float32Array(N*4);
for(let i=0;i<N;i++){const u=i/N;home[i]=i%10<3?0:i%10<7?1:2;for(let k=0;k<4;k++)J[i*4+k]=rnd()}
const px=new Float32Array(N*2),pr=new Float32Array(N),pc=new Float32Array(N*3);
let W=0,H=0,D=1,wide=true,R={};
/* Give each dot a slot of its own colour first, so it keeps its colour from chapter to chapter; spare dots double up. */
function hand(slots){const pool=[[],[],[]],rest=[],map=new Uint16Array(N).fill(65535),seen=[0,0,0];map.solo=new Float32Array(N).fill(1); // solo: 0 for a spare dot, unseen until it flies
  slots.forEach((s,j)=>s.c<3?pool[s.c].push(j):rest.push(j));
  for(let i=0;i<N;i++){const c=home[i];if(seen[c]<pool[c].length)map[i]=pool[c][seen[c]++]}
  pool.forEach((p,c)=>rest.push(...p.slice(seen[c])));
  let q=0,d=[0,0,0];
  for(let i=N-1;i>=0;i--)if(map[i]===65535){const c=home[i];map.solo[i]=q<rest.length?1:0;map[i]=q<rest.length?rest[q++]:pool[c].length?pool[c][d[c]++%pool[c].length]:rest[d[c]++%rest.length]}
  return map}
let askTop=500;let ox=0,oy=0,or=0; // where put() writes

/* ---- shapes ---- */
const HEX=[];for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++)if(Math.abs(q+r)<=3)HEX.push([(q+r/2)/3.5,r*.866/3.5]);
const SQ=18;
const square=(o,c)=>{for(let y=0;y<SQ;y++)for(let x=0;x<SQ;x++)o.push({k:0,c,u:(x+.5)/SQ-.5,v:(y+.5)/SQ-.5})};
/* Each tenet's square moves its own way: a heartbeat, a climb, a swirl. */
const pulse=(c,u,v,t)=>{const d=len2(u,v);
  if(c===0){const b=(t*.85)%1,w=d*1.2;return .27+.21*Math.exp(-(((b*1.5-w)/.17)**2))+.1*Math.exp(-(((b*1.5-.32-w)/.12)**2))}
  if(c===1)return .2+.27*(1-((v+.5+t*.32+Math.abs(u)*.7)*2%1+1)%1)**.9;
  return .29+.19*Math.sin(Math.atan2(v,u)*2+d*13-t*2.2)};
const curve=(x0,y0,x1,y1,s)=>{const m=(x0+x1)/2,a=(1-s)**3,b=3*s*(1-s)**2,c=3*s*s*(1-s),d=s**3;ox=a*x0+(b+c)*m+d*x1;oy=(a+b)*y0+(c+d)*y1};

const S={};
/* the person, scattered (ask) or sharp (cover, end) */
const bust=blur=>({build(){if(this.s||!BUST)return;this.s=BUST.slice();for(let i=this.s.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[this.s[i],this.s[j]]=[this.s[j],this.s[i]]}},
  box(){return R.face},
  put(j,p,t,i){const s=this.s[j],b=this.b,k=b.h;
    if(t!==this.t){this.t=t;const a=(calm.matches?0:Math.sin(t*.45)*.13)+ptr.sx*(ar?-.22:.22),m=ar&&this===S.cover?-1:1;this.cos=Math.cos(a)*m;this.sin=Math.sin(a)*m}
    ox=b.x+(s.x*this.cos+(s.z-.1)*this.sin)*k;oy=b.y-s.y*k;or=s.r*k;
    if(blur){const q=J[i*4],w=(q<.3?1.5:.09)*(1+p*1.4)*blur,an=J[i*4+1]*TAU+t*(.1+.2*J[i*4+2]),l=(.2+J[i*4+3])*w*k;
      ox+=Math.cos(an)*l;oy+=Math.sin(an*1.2)*l*.8;or*=q<.3?.8:1;
      if(blur>.3)or*=sm(44,96,oy)*(wide?.25+.75*sm(W*.5,W*.62,ox):.2+.8*(1-sm(askTop-60,askTop-8,oy)))}}});
S.cover=bust(.12);S.ask=bust(.5);S.end=bust(0);S.end.box=()=>R.end;

S.tenets={build(){this.s=[];[0,1,2].forEach(c=>square(this.s,c))},
  put(j,p,t){const s=this.s[j],a=R.big,e=.88+.12*ss(p/.4);
    ox=a.x+s.c*a.step+s.u*a.s*e;oy=a.y+a.dy*(s.c-1)+s.v*a.s*e;or=pulse(s.c,s.u,s.v,t)*a.s/SQ}};

/* tenets, threads and vitals; with habits it also holds the second set of threads */
const web=full=>({
  build(){const o=this.s=[];[0,1,2].forEach(c=>square(o,c));
    LINKS.forEach(([c],l)=>{for(let i=0;i<64;i++)o.push({k:1,c,l,s:i/63})});
    VITALS.forEach(([,ts],v)=>HEX.forEach(([u,w])=>o.push({k:2,v,u,w,c:ts.length>1?ts[u+w*.01>0?1:0]:ts[0]})));
    if(full){HABITS.forEach(([,,cs],h)=>{for(let y=0;y<4;y++)for(let x=0;x<15;x++)o.push({k:3,h,c:cs[Math.floor(x/15*cs.length)],u:(x+.5)/15-.5,w:(y+.5)/4-.5})});
      FEEDS.forEach(([h,v],l)=>{for(let i=0;i<60;i++)o.push({k:4,h,v,l,c:VITALS[v][1][0],s:i/59})})}},
  reach(l,p){return full?1:cl((p-.03-l*.055)/.5)},
  hit(v,p){let m=1;LINKS.forEach(([,w],l)=>{if(w===v)m=Math.min(m,sm(.72,1,this.reach(l,p)))});return m},
  put(j,p,t){const s=this.s[j],g=R.web,vx=full?g.v2:g.v1;
    if(s.k===0){ox=g.t+s.u*g.s;oy=g.ty(s.c)+s.v*g.s;or=pulse(s.c,s.u,s.v,t)*g.s/SQ}
    else if(s.k===1){const[c,v]=LINKS[s.l],u=this.reach(s.l,p),x0=g.t+g.s/2+3,y0=g.ty(c)+((s.l*.37)%1-.5)*g.s*.7;
      /* it grows straight to its own vital, led by a brighter tip that melts into it */
      curve(x0,y0,vx-g.r,g.vy(v),s.s*ss(u));
      or=g.line*sm(0,.16,u)*(1+1.1*Math.exp(-(((((t*.35+s.l*.23)%1.3)-s.s)/.05)**2))*sm(.85,1,u)+1.8*sm(.93,1,s.s)*Math.sin(Math.PI*u))}
    else if(s.k===2){const h=this.hit(s.v,p),z=mix(.32,1,h);let f=0;if(full)FEEDS.forEach(([a,v],l)=>{if(v===s.v)f+=Math.exp(-(((p-.48-l*.07)/.07)**2))});
      const q=g.r*(1+f*.14);ox=vx+s.u*q;oy=g.vy(s.v)+s.w*q;or=q/7*z*(.86+.1*Math.sin(t*2+s.v))}
    else if(s.k===3){const e=ss((p-s.h*.05)/.3);ox=mix(W+g.bw,g.h,e)+s.u*g.bw;oy=g.hy(s.h)+s.w*g.bw*4/15;or=g.bw/15*.44}
    else{const q=cl((p-.2-s.l*.07)/.34),u=ss(q);curve(g.h-g.bw/2-4,g.hy(s.h),vx+g.r+1,g.vy(s.v),s.s*u);
      or=g.line*sm(0,.16,q)*(1+1.3*Math.exp(-(((((t*.45+s.l*.31)%1.3)-s.s)/.06)**2))*sm(.85,1,q)+1.8*sm(.93,1,s.s)*Math.sin(Math.PI*q))}}});
S.vitals=web(false);S.habits=web(true);

/* the stack: slabs as thick as their minutes, dropped onto the thing you already do */
const G=17,SLAB=[{n:2,cs:[3]},...HABITS.map(h=>({n:Math.round(h[1]/3.4),cs:h[2]}))];
S.stack={build(){const o=this.s=[];
    SLAB.forEach((b,k)=>{const col=x=>b.cs[Math.floor(x/G*b.cs.length)];
      for(let z=0;z<b.n;z++)for(let i=0;i<G;i++){o.push({b:k,x:i+.5,y:G,z:z+.5,r:.4,c:col(i)});o.push({b:k,x:G,y:i+.5,z:z+.5,r:.23,c:col(G-1)})}
      for(let y=0;y<G;y++)for(let x=0;x<G;x++)o.push({b:k,x:x+.5,y:y+.5,z:b.n,top:1,r:.5,c:col(x)})})},
  land(k,p){return k?cl((p-.04-(k-1)*.24)/.24):1},
  base(k){let z=0;for(let i=0;i<k;i++)z+=SLAB[i].n+.7;return z},
  put(j,p,t){const s=this.s[j],g=R.iso,l=this.land(s.b,p),f=ss(l),
      z=this.base(s.b)+s.z+(1-f)*(26-s.b*2)+sm(.8,1,l)*Math.sin(t*1.2-s.b*.5)*.12,slide=(1-ss(l/.85))*16;
    const x=s.x-G/2+slide,y=s.y-G/2-slide*.4;
    ox=g.x+(x-y)*.866*g.u;oy=g.y+(x+y)*.5*g.u-z*g.u;
    const over=s.top&&s.b<3?this.land(s.b+1,p):0;
    or=s.r*g.u*(s.b?sm(0,.3,l):1)*(1-sm(.8,1,over))*(s.top?.82+.18*Math.sin(t*2+s.x*.4+s.y*.4):1)}};

/* affirmations: the dots fill the screen and light moves through them */
/* Affirmations: an excuse in small dots, then the dots leave it to draw a light, and the answer lands on top in full size.
   Three of them share the chapter; at() says which one is on (k) and how far it is (l, 0 to 1). */
const LIGHT=[ // the line each light is drawn along, s from its start to its end: a breathing ring, a climb, an opening spiral
  (s,t)=>{const b=R.light,a=s*TAU-TAU/4+t*.12,r=b.r*(1+.03*Math.sin(t*1.1)+.025*Math.sin(a*3+t*.8));lx=b.x+Math.cos(a)*r;ly=b.y+Math.sin(a)*r},
  (s,t)=>{const b=R.light;lx=W*(-.08+1.16*s);ly=b.lo-(b.lo-b.hi)*s**1.25+Math.sin(s*6.6+t*.6)*H*.045*(1-s*.5)},
  (s,t)=>{const b=R.light,a=s*TAU*2.3-t*.16+2,r=b.r*1.22*s**.8;lx=b.x+Math.cos(a)*r;ly=b.y+Math.sin(a)*r}];
let lx=0,ly=0;
const flare=l=>Math.exp(-(((l-.6)/.07)**2)),drawn=l=>sm(.28,.6,l);
S.affirm={room:[],at(p){const a=cl(p*3.04,0,2.999),k=Math.floor(a);return[k,a-k]},
  build(){const n=N-40;this.s=Array.from({length:n},(_,j)=>({c:j%3,q:rnd(),a:rnd(),u:rnd()*TAU,n:rnd()+rnd()-1,w:[]}));$$('.says s').forEach((e,k)=>this.write(e.textContent.trim(),k))},
  write(text,k){const n=this.s.length,m=2,cw=wide?Math.min(W*.8,1100):W-48,ch=Math.round(R.light.r*2.1),c=document.createElement('canvas');c.width=cw*m;c.height=ch*m;
    const q=c.getContext('2d',{willReadFrequently:true}),f=(wide?Math.min(84,W*.056):Math.min(50,W*.115))*m;q.font=`500 ${f}px ${getComputedStyle(document.body).fontFamily}`;q.textAlign='center';q.textBaseline='middle';q.direction=ar?'rtl':'ltr';
    const ls=[''];for(const w of text.split(' ')){const l=(ls.at(-1)+' '+w).trim();if(q.measureText(l).width<cw*m*.96)ls[ls.length-1]=l;else ls.push(w)}
    ls.forEach((l,i)=>q.fillText(l,c.width/2,c.height/2+(i-(ls.length-1)/2)*f*(ar?1.4:1.08)));
    const d=q.getImageData(0,0,c.width,c.height).data;let ink=0;for(let i=3;i<d.length;i+=4)ink+=d[i]>128;
    const g=Math.max(2,Math.sqrt(ink/n)*1.01),pts=[];for(let y=g/2;y<c.height;y+=g)for(let x=g/2;x<c.width;x+=g)if(d[((y|0)*c.width+(x|0))*4+3]>128)pts.push([x/m,y/m]);
    for(let i=pts.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[pts[i],pts[j]]=[pts[j],pts[i]]}
    this.s.forEach((s,j)=>{const o=pts[j%pts.length],x=W/2-cw/2+o[0];s.w[k]={x:ar?W-x:x,y:R.light.y-ch/2+o[1],r:j<pts.length?g/m*.43:0}})},
  put(j,p,t){const s=this.s[j],[k,l]=this.at(p),back=k<2?ss((l-.9-s.q*.03)/.07):0,f=back>0?1-back:ss((l-.24-s.q*.12)/.16),w=s.w[back>0?k+1:k];
    ox=w.x+Math.sin(t*.9+w.y*.02)*1.2;oy=w.y+Math.sin(t*1.1+w.x*.012)*2;or=w.r;if(!f)return;
    /* sparks run along the light, thick near its middle */
    const a=(s.a+t*.018*(.5+s.q))%1;LIGHT[k](a*drawn(l),t);const d=s.n*s.n*s.n*R.light.r*.5,x=lx+Math.cos(s.u)*d,y=ly+Math.sin(s.u)*d;
    let r=(.45+1.9*s.q**3)*(1+.35*Math.sin(t*2.6+s.u*5))*(1+flare(l)*.6)*sm(0,.03,a)*(1-sm(.97,1,a));
    if(l>.45)for(const b of this.room[k]||[]){const o=Math.max(b.l-x,x-b.r,b.t-y,y-b.d);if(o<14)r*=1-.75*sm(.45,.55,l)*(1-sm(-6,14,o))}
    ox=mix(ox,x,f)+Math.sin(f*Math.PI)*s.n*70;oy=mix(oy,y,f)-Math.sin(f*Math.PI)*s.q*60;or=mix(or,r,f)}};
/* the soft light under the sparks: blurred stamps on a small canvas that the browser smooths up to full size */
const gv=document.createElement('canvas'),gx=gv.getContext('2d'),blob={};gv.id='glow';gv.setAttribute('aria-hidden','true');
const stamp=(k,i)=>blob[k+'.'+i]||=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32),v=P['a'+k][2+i].map(x=>Math.round(x*255)).join();for(let n=0;n<=8;n++)g.addColorStop(n/8,`rgba(${v},${(Math.exp(-((n/8)**2)*4.5)*(1-n/8)).toFixed(3)})`);q.fillStyle=g;q.fillRect(0,0,64,64);return c})();
let glowing=false;
function glow(p,v,t){const[k,l]=S.affirm.at(p),d=drawn(l),a=v*sm(.28,.4,l)*(k<2?1-sm(.88,.96,l):1)*(1+.7*flare(l));
  if(a<.01){if(glowing){glowing=false;gx.clearRect(0,0,gv.width,gv.height)}return}
  glowing=true;const z=gv.width/W,b=R.light.r,M=240,at=[];gx.globalCompositeOperation='source-over';gx.globalAlpha=1;gx.clearRect(0,0,gv.width,gv.height);gx.globalCompositeOperation='lighter';
  let far=0;for(let n=0;n<=M;n++){const s=n/M,o=at[n-1];LIGHT[k](s*d,t);if(o)far+=len2(lx-o[0],ly-o[1]);at.push([lx,ly,far,.5+.5*Math.sin(s*5+t*.5),k?sm(0,.12,s)*(k===1?1:1-.5*sm(.85,1,s)):1])}
  /* haze, body, core: each layer is stamped a third of its own size apart, so it is one even line however long the light is */
  for(const[r,o,c]of[[.8,.13],[.3,.3],[.07,.6*(1-.5*sm(.46,.62,l)),1]]){const q=b*r*z,gap=b*r*.28;let next=0;
    for(const[x,y,f,m,e]of at){if(f<next)continue;next=f+gap;const X=(ar?W-x:x)*z-q,Y=y*z-q;for(const[i,w]of c?[[0,1]]:[[1,1-m],[2,m]]){gx.globalAlpha=Math.min(1,a*o*w*e);gx.drawImage(stamp(k,i),X,Y,q*2,q*2)}}}}

/* the ratings */
const lit=VITALS.map(()=>[0,0,0,0,0]);
S.rate={build(){const o=this.s=[];VITALS.forEach(([,ts],v)=>{for(let n=0;n<5;n++)HEX.forEach(([u,w])=>o.push({v,n,u,w,c:ts.length>1?ts[u+w*.01>0?1:0]:ts[0]}))})},
  put(j,p,t){const s=this.s[j],g=R.rate,l=lit[s.v][s.n],q=g.r*(1+.16*Math.sin(cl(l)*Math.PI));ox=g.x+s.n*g.dx+s.u*q;oy=g.y+s.v*g.dy+s.w*q;
    or=q/7*mix(.24,.9+.06*Math.sin(t*2.4-s.n*.7+s.v),l)}};

/* the weighted average: width is weight, height is the mean, the area never changes */
const NX=[14,28,14],NY=28;
S.mean={build(){const o=this.s=[];NX.forEach((n,c)=>{for(let y=0;y<NY;y++)for(let x=0;x<n;x++)o.push({c,x:(x+.5)/n,y:(y+.5)/NY})})},
  put(j,p,t){const s=this.s[j],g=R.mean,m=sm(.46,.72,p),gap=g.gap*(1-sm(.38,.5,p)),w=g.w-gap*2;let x=0;for(let i=0;i<s.c;i++)x+=W8.share[i]*w+gap;
    ox=g.x+x+s.x*W8.share[s.c]*w;const fx=(ox-g.x)/g.w,rise=sm(-.1,.28,p);
    const slosh=m>0?Math.sin(fx*7-p*24)*.2*(1-sm(.5,.86,p))*sm(.42,.6,p):0,calmSea=.035*Math.sin(fx*9+t*1.6)*m;
    const h=(mix(W8.mean[s.c],W8.all,m)+slosh+calmSea)/5*g.h*rise;oy=g.y-s.y*h;or=Math.min(w/56,g.h/5*3.4/NY)*.46}};

/* ---- the library's own drawings, each inside its box on the page ---- */
const box=e=>{const b=e.getBoundingClientRect();return{x:b.left,y:b.top,w:b.width,h:b.height}};
/* a long tail: every column is a problem, its height is how many people share it; the line is what software costs.
   Black had software from the start, blue comes within reach as the line falls. */
const worth=x=>.055+.945/(1+x*13)**1.25,COST=[.62,.045];let costNow=COST[0],costTo=COST[0];
/* the light walks along the tail at an even pace, so the price follows the curve down; at the very end it drops out of sight */
const reach=c=>c<.058?1.4:((.945/(c-.055))**.8-1)/13,START=reach(COST[0]),costAt=v=>v<.92?worth(mix(START,1.06,v/.92)):mix(worth(1.06),COST[1],sm(.92,1,v));
S.tail={el:$('#tail'),build(b){const o=this.s=[],nx=Math.round(b.w/(b.w>700?11:7.5)),g=this.g=b.w/nx,ny=this.ny=Math.floor(b.h/g);this.nx=nx;
    for(let x=0;x<nx;x++){const v=worth((x+.5)/nx),n=this.end=Math.max(2,Math.round(v*ny)),c=v>COST[0]?3:x%3;for(let y=0;y<n;y++)o.push({c,x,y,v,q:((x*37+y*61)%97)/97})}
    for(let i=0;i<nx*2;i++)o.push({c:3,k:1,x:i/2})},
  put(j,t){const s=this.s[j],b=this.b,g=this.g,X=s.x+(s.k?.25:.5);ox=ar?b.x+b.w-X*g:b.x+X*g;
    if(s.k){oy=b.y+b.h-costNow*this.ny*g;or=1.5*sm(.06,.1,costNow)*sm(-.01,.03,s.x/this.nx-this.front);return}
    const l=s.c===3?1:sm(0,.09,this.front-(s.x+.5)/this.nx-s.q*.035-s.y/this.ny*.05);
    oy=b.y+b.h-(s.y+.5)*g;or=g*(mix(.09,.42,l)+.09*Math.sin(l*Math.PI)+.02*l*Math.sin(t*1.6+s.x*.35+s.y*.5))}};
/* One tool, one year: a dot is a day. The first ones pay back the MAKE hours it took, the rest are yours to keep.
   The year fills in day by day once, when you arrive, and the figure counts the hours kept. */
const MAKE=10,growN=$('#growN');let daily=10,sweep=calm.matches?1:0,sweeping=0;
const kept=()=>{const n=String(Math.max(0,Math.round(sweep*365*daily/60-MAKE)));if(growN.textContent!==n)growN.textContent=n};
function save(){const m=daily=+$('#mins').value,one=Math.round(m*365/60),owed=Math.ceil(MAKE*60/m),put=(q,v)=>{const e=$(q);if(e.textContent!==v)e.textContent=v};S.grow.late=true;
  put('#growH',ar?`${m===10?'عشر':m===5?'خمس':m} ${m>10?'دقيقة':'دقايق'} في اليوم يعني ${one} ساعة في السنة.`:`${m===10?'Ten':m===5?'Five':m} minutes a day is ${one} hours a year.`);
  put('#owed',ar?`${owed} يوم بيرجّعوا وقت عملها`:`${owed} days pay back the making`);put('#yours',ar?`${365-owed} يوم ليك إنت`:`${365-owed} days are yours`);
  put('#minsO',m+(ar?(m>10?' دقيقة':' دقايق'):' min'));growN.style.minWidth=`calc(${String(one-MAKE).length} * (1ch - .07em))`;kept()}
S.grow={el:$('#grow'),build(b){const o=this.s=[];let nx=Math.ceil(Math.sqrt(365*b.w/b.h));while(Math.ceil(365/nx)*b.w/nx>b.h||365%nx<nx*.3)nx++;this.nx=nx;this.g=b.w/nx;this.late=true; // the largest dots that fit the box, without a last row of one or two
    for(let d=0;d<365;d++)o.push({d,x:d%nx,y:Math.floor(d/nx),c:2,z:.07,to:.07})},
  step(ease){if(this.late){this.late=false;const owed=Math.ceil(MAKE*60/daily);for(const s of this.s){s.to=s.d<sweep*365?.42:.07;s.c=s.d<owed?1:2}}
    for(const s of this.s)s.z+=(s.to-s.z)*ease},
  put(j,t){const s=this.s[j],b=this.b,g=this.g,X=(s.x+.5)*g;ox=ar?b.x+b.w-X:b.x+X;oy=b.y+(s.y+.5)*g;or=g*(s.z+(s.z>.3?.018*Math.sin(t*1.6-s.x*.3+s.y*.4):0))}};
/* the visitor's own tool: a word they type, in dots, in their colour and their movement */
const mine={name:'Walk more',c:0,m:0};
S.own={el:$('#own'),build(b){const o=this.s=[],nx=this.nx=b.w>560?Math.floor(Math.sqrt((N-40)*b.w/b.h)):58,g=this.g=b.w/nx,ny=this.ny=Math.max(8,Math.floor(b.h/g));
    for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)if(o.length<N-20)o.push({x,y,c:mine.c,i:0,z:0});this.word()},
  word(){const k=6,c=document.createElement('canvas');c.width=this.nx*k;c.height=this.ny*k;const q=c.getContext('2d',{willReadFrequently:true}),fam=getComputedStyle(document.body).fontFamily,w=mine.name.trim()||'?';
    const ws=w.split(/\s+/),mid=ws.length>1?Math.ceil(ws.length/2):0,fit=ls=>{q.font=`700 100px ${fam}`;return Math.min(c.width*.95/Math.max(...ls.map(l=>q.measureText(l).width)),c.height*.92/(ls.length*(/[\u0600-\u06ff]/.test(w)?118:88)))*100};
    let ls=[w],f=fit(ls);if(mid){const two=[ws.slice(0,mid).join(' '),ws.slice(mid).join(' ')],f2=fit(two);if(f2>f){f=f2;ls=two}}q.font=`700 ${f}px ${fam}`;q.textAlign='center';q.textBaseline='alphabetic';q.direction=/[\u0600-\u06ff]/.test(w)?'rtl':'ltr';
    const m=q.measureText(ls.join('')),lh=f*(/[\u0600-\u06ff]/.test(w)?1.12:.86);ls.forEach((l,i)=>q.fillText(l,c.width/2,c.height/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2+(i-(ls.length-1)/2)*lh));
    const d=q.getImageData(0,0,c.width,c.height).data;for(const s of this.s){let a=0;for(let y=0;y<k;y++)for(let x=0;x<k;x++)a+=d[((s.y*k+y)*c.width+s.x*k+x)*4+3];s.i=a/255/k/k}},
  step(ease){for(const s of this.s){s.c=mine.c;s.z+=(s.i-s.z)*ease}},
  put(j,t){const s=this.s[j],b=this.b,g=this.g,u=(s.x+.5)/this.nx-.5,v=((s.y+.5)/this.ny-.5)*.5;ox=b.x+(s.x+.5)*g;oy=b.y+(s.y+.5)*g;
    or=g*mix(.075,.3+.42*(pulse(mine.m,u,v,t)-.2),sm(.12,.8,s.z))}};
S.cover.el=$('#cover');
const LIB=['tail','cover','own','grow'],libPal={tail:'tail',grow:'grow',cover:'tools',own:'own'};
const face=b=>{const big=b.w>560,h=b.h*(big?.62:.37),f=big?.7:.56;return{x:b.x+b.w*(ar?1-f:f),y:b.y+b.h*(big?.6:.79),h,t:b.y,l:b.x,r:b.x+b.w,d:b.y+b.h}};
/* The boxes the words really fill, and how much of a dot is left behind them while it flies: none, so words stay readable. */
const inked=(list,dy)=>{const q=document.createRange();return list.map(e=>{q.selectNodeContents(e);const b=(e.matches('output,#growN')?e:q).getBoundingClientRect();return{l:b.left,r:b.right,t:b.top+dy,d:b.bottom+dy}}).filter(b=>b.r>b.l)};
const behind=(list,x,y,fly)=>{let f=1;for(const b of list){const d=Math.max(b.l-x,x-b.r,b.t-y,y-b.d);if(d<36)f=Math.min(f,1-(1-sm(4,36,d))*(b.v??1))}return f<1?1-(1-f)*Math.min(1,fly*4):1};
/* Where everything stands on the page, read once per layout and never while scrolling. A drawing is rebuilt only when its box changes size. */
let docH=0,words=[];
function layLib(){const top=scrollY;docH=document.documentElement.scrollHeight;
  for(const k of LIB){const q=S[k],b=box(q.el);if(b.w<10)return;b.y+=top;const size=b.w+'x'+b.h;q.at=b;if(k==='cover'||size===q.size)continue;q.size=size;q.build(b);q.map=hand(q.s)}
  words=inked($$('#tools .t :is(h1,h2,h3,p,label,output,dt,dd,strong),#tools .ends span,#tools .fig span,#tools .key span,#tools .fine,#cover .c-text>*'),top);
  const e=$('#mine');if(e){const g=S.tail.g,d=Math.max(12,g*1.5);e.style.cssText=`--d:${d}px;--out:${(g-d)/2}px;bottom:${(S.tail.end-.5)*g-d/2}px`}}

/* The library, one frame. The canvas scrolls with the page, so the drawings cannot slip from the words when a frame is late;
   it is taller than the screen, and each frame moves it to where the reader is. */
let flow=-1,blank=false,fallen=null;
const price=$('#price'),mineDot=$('#mine');
function library(dt,t){const top=scrollY,still=calm.matches,ease=k=>still?1:1-Math.exp(-dt*k);
  costNow+=(costTo-costNow)*ease(7);if(Math.abs(costTo-costNow)<.0004)costNow=costTo;
  if(fallen!==costNow){fallen=costNow;const q=S.tail;q.front=reach(costNow);price.style.transform=`translateY(${(-costNow*q.ny*q.g).toFixed(1)}px)`;price.style.opacity=sm(.11,.2,costNow).toFixed(2);mineDot.classList.toggle('off',costNow>.066)}
  /* how far along the four drawings the reader is; it follows the scroll smoothly, so a wheel notch does not jerk the dots */
  const mid=LIB.map(k=>S[k].at.y+S[k].at.h/2-H/2-top);let i=0;while(i<3&&mid[i+1]<=0)i++;
  let g=0;if(i<3&&mid[i]<0){const gap=Math.max(1,mid[i+1]-mid[i]),hold=Math.min(.24,S[LIB[i]].at.h/2/gap*.55);g=cl((-mid[i]/gap-hold)/(1-hold*2.4))}
  if(still)g=g>.5?1:0;
  flow=flow<0?i+g:flow+(i+g-flow)*ease(7);if(Math.abs(i+g-flow)<.0008)flow=i+g;
  if(sweep<1&&(sweeping||flow>2.85)){sweeping=Math.min(1,sweeping+dt/1.9);sweep=sm(0,1,sweeping);S.grow.late=true;kept()}
  i=Math.min(3,Math.floor(flow));g=flow-i;if(!S.cover.map){chisel(i===1||i===0&&g>0?Infinity:4);if(BUST){S.cover.build();S.cover.map=hand(S.cover.s)}}
  const la=S[LIB[i]],lb=S[LIB[Math.min(3,i+1)]],pA=P[libPal[LIB[i]]],pB=P[libPal[LIB[Math.min(3,i+1)]]];
  const seen=q=>q.at.y<top+H+over&&q.at.y+q.at.h>top-over;
  if(!seen(la)&&!(g>0&&seen(lb))){if(!blank){blank=true;pr.fill(0);paint(0)}return}
  blank=false;
  for(const q of g>0?[la,lb]:[la]){const b=q.at,v={x:b.x,y:b.y-top,w:b.w,h:b.h};q.b=q===S.cover?face(v):v;q.step?.(ease(9))}
  const near=words.filter(b=>b.d>top-40&&b.t<top+H+40).map(b=>({l:b.l,r:b.r,t:b.t-top,d:b.d-top})),c=S.cover.b,inside=(o,x,y)=>o===S.cover?cl((Math.min(x-c.l,c.r-x,y-c.t,c.d-y)-5)/14):1; // dots melt at the cover's edge
  const push=!still&&ptr.x>-900;
  for(let n=0;n<N;n++){const j=la.map[n];la===S.cover?la.put(j,0,t,n):la.put(j,t);
    let x=ox,y=oy,r=or*inside(la,ox,oy)*la.map.solo[n],e=0;const c0=la.s[j].c;let c1=c0;
    if(g>0){const m=lb.map[n];lb===S.cover?lb.put(m,0,t,n):lb.put(m,t);c1=lb.s[m].c;const late=J[n*4+1]*.35;e=ss((g-late)/.65);
      const w=Math.sin(e*Math.PI);x=mix(x,ox,e)+w*(J[n*4+2]-.5)*W*.14;y=mix(y,oy,e);r=mix(r,or*inside(lb,ox,oy)*lb.map.solo[n],e)*(1-w*.45);
      if(w>.001)r*=behind(near,x,y,w)}
    if(push){const mx=x-ptr.x,my=y-ptr.y,md=mx*mx+my*my;if(md<8100){const d=Math.sqrt(md)||1,f=(1-d/90)**2*20;x+=mx/d*f;y+=my/d*f}}
    const p=n*2,q=n*3,a=pA[2+c0],b=pB[2+c1];px[p]=x;px[p+1]=y;pr[n]=r;
    pc[q]=mix(a[0],b[0],e);pc[q+1]=mix(a[1],b[1],e);pc[q+2]=mix(a[2],b[2],e)}
  const from=cl(top-over,0,Math.max(0,docH-H-over*2));cv.style.transform=`translate3d(0,${from}px,0)`;paint(top-from)}

/* ---- layout ---- */
let up=0,over=0; // over: how much taller than the screen the library's canvas is, above and below
function measure(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);wide=W>=900;
  over=view==='tools'?Math.round(H*.3):0;const cw=Math.round(W*D),ch=Math.round((H+over*2)*D);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;cv.style.width=W+'px';cv.style.height=H+over*2+'px'}
  if(view==='tools')return;
  const V=H-(wide?0:up); // on phones the drawing keeps to the space above the consent bar
  const x=wide?W*.45:20,y=wide?H*.15:76,w=wide?W*.485:W-40,h=wide?H*.72:V*.56-76;
  const fh=wide?Math.min(H*.6,W*.36):Math.min(V*.32,W*.56);
  R.face=wide?{x:W*.73,y:H*.55,h:fh}:{x:W*.52,y:H*.095+fh*.93,h:fh};
  const cap=$('#affirmations h2')?.offsetTop||H*.8,lr=Math.min(W*.4,V*.23,(cap-70)/2.25); // on phones the light ends above its caption
  R.light=wide?{x:W/2,y:H*.4,r:Math.min(H*.31,W*.26),lo:H*.86,hi:H*.02}:{x:W/2,y:Math.min(64+(V-64)*.33,cap-lr*1.1),r:lr,lo:Math.min(V*.72,cap-lr*.2),hi:V*.02};gv.width=Math.ceil(W/6);gv.height=Math.ceil(H/6);
  const under=$('#get h2')?.offsetTop||H,eh=Math.max(90,Math.min(fh,(under-80)/1.75));R.end=wide?R.face:{x:R.face.x,y:72+eh*.92,h:eh}; // on phones the last figure ends above its words

  const bs=Math.min(w/3.2,h*.6);R.big={x:x+bs/2+(wide?0:4),step:(w-bs)/2,y:y+h*.46,s:bs,dy:wide?-bs*.3:0};
  const r=Math.min(h/6*.3,24),bw=Math.min(w*.2,150),top=y+(wide?0:18),hh=h-(wide?0:18);
  const s=Math.min(h/3.9,w*.2,wide?Infinity:hh/3-22); // on a short phone the tiles give way, so each name fits under its own
  R.web={t:x+s/2,s,ty:c=>top+hh*(c+.5)/3,v1:x+w*.76,v2:x+w*.53,vy:v=>top+hh*(v+.5)/6,r,gap:hh/6,h:x+w-bw/2,bw,hy:i=>top+hh*[1,3,7.4][i]/9,line:wide?1.55:1.15};
  const z4=S.stack.base(4),u=Math.min(w*(wide?.62:.58)/(G*1.74),h/(G+z4+3));R.iso={x:x+u*G*.9,y:y+h/2+u*z4/2+(wide?0:8),u};
  const lab=wide?130:92,dx=Math.min((w-lab)/5,h/6*1.05);R.rate={x:x+lab+dx/2,y:y+h/12,dx,dy:h/6,r:Math.min(dx,h/6)*.4,lab:x};
  R.mean={x:x+26,w:w-26-(wide?0:0),y:y+h,h:h*(wide?.92:.84),gap:wide?22:12};
  for(const k in S){if(LIB.includes(k)&&k!=='cover')continue;const q=S[k],had=q.s;q.build();if(q.s!==had)q.map=hand(q.s);if(k!=='cover'||!q.b)q.b=q.box?.()}}

/* ---- drawing: WebGL points, or plain canvas where there is none ---- */
const cv=$('#dots');if(view==='align')cv.before(gv);let gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true}),c2=null,buf;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pg=gl.createProgram();
  gl.attachShader(pg,sh(gl.VERTEX_SHADER,'attribute vec2 p;attribute float r;attribute vec3 c;uniform vec4 s;varying vec3 k;varying float q;void main(){k=c;q=r*s.z;gl_Position=vec4(p.x/s.x*2.-1.,1.-(p.y+s.w)/s.y*2.,0,r>.02?1.:0.);gl_PointSize=q*2.+2.;}'));
  gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 k;varying float q;void main(){float d=length(gl_PointCoord-.5)*(q*2.+2.);float a=clamp(q+.5-d,0.,1.)*min(1.,q*1.6);gl_FragColor=vec4(k*a,a);}'));
  gl.linkProgram(pg);gl.useProgram(pg);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  buf=[['p',2,px],['r',1,pr],['c',3,pc]].map(([n,k,a])=>{const b=gl.createBuffer(),l=gl.getAttribLocation(pg,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,0,0);return[b,a]});
  buf.u=gl.getUniformLocation(pg,'s')}
else c2=cv.getContext('2d');
function paint(dy=0){
  if(gl){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(buf.u,W,H+over*2,D,dy);
    for(const[b,a]of buf){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferSubData(gl.ARRAY_BUFFER,0,a)}gl.drawArrays(gl.POINTS,0,N)}
  else if(c2){c2.setTransform(D,0,0,D,0,dy*D);c2.clearRect(0,-dy,W,H+over*2);for(let i=0;i<N;i++)if(pr[i]>.1){c2.fillStyle=css([pc[i*3],pc[i*3+1],pc[i*3+2]]);c2.beginPath();c2.arc(px[i*2],px[i*2+1],pr[i],0,TAU);c2.fill()}}}

/* ---- labels that ride on the drawing ---- */
const stub=()=>{const e=document.createElement('div');e.innerHTML='<i></i><span></span>';return e},labels=$('#labels')||stub(),tags=[];
const tag=(html,when,at,cls='')=>{const e=document.createElement('div');e.className=cls;labels.append(e);tags.push({e,when,at,html});if(html)e.innerHTML=html()};
const show=k=>()=>near[k]||0;
TENETS.forEach(([n,d],c)=>{
  tag(()=>L(n)+`<small>${L(d)}</small>`,()=>show('tenets')()*(wide?1:0),()=>[R.big.x+c*R.big.step,R.big.y+R.big.dy*(c-1)+R.big.s/2+14],'mid');
  tag(()=>L(n),()=>show('tenets')()*(wide?0:1),()=>[R.big.x+c*R.big.step,R.big.y+R.big.s/2+12],'mid');
  tag(()=>L(n),()=>Math.max(show('vitals')(),show('habits')()),()=>[R.web.t,R.web.ty(c)+R.web.s/2+(wide?8:4)],'mid')});
VITALS.forEach(([n],v)=>{
  tag(()=>L(n),()=>show('vitals')()*(.35+.65*S.vitals.hit(v,prog.vitals)),()=>[R.web.v1+R.web.r+10,R.web.vy(v)-9]);
  tag(()=>L(n),show('habits'),()=>[R.web.v2,R.web.vy(v)-R.web.r-(wide?22:18)],'mid');
  tag(()=>L(n),show('rate'),()=>[R.rate.lab,R.rate.y+v*R.rate.dy-10])});
HABITS.forEach(([n],h)=>tag(()=>L(n),()=>show('habits')()*sm(.12+h*.05,.25+h*.05,prog.habits),()=>[R.web.h,R.web.hy(h)+R.web.bw*2/15+(wide?8:5)],'mid'));
[['After you wake up','you already do this'],...HABITS.map(h=>[h[0],h[1]])].forEach(([n,m],k)=>
  tag(()=>L(n)+`<small>${typeof m==='number'?m+' '+L('min'):L(m)}</small>`,()=>show('stack')()*(k?sm(.7,1,S.stack.land(k,prog.stack)):1),()=>[R.iso.x+G*.95*R.iso.u,R.iso.y-(S.stack.base(k)+SLAB[k].n/2)*R.iso.u-(k?wide?20:18:wide?4:0)]));
tag(()=>L('45 minutes, one start'),()=>show('stack')()*sm(.8,.9,prog.stack),()=>[R.iso.x-G*.6*R.iso.u,R.iso.y-(S.stack.base(4)+G*.5+3)*R.iso.u]);
for(let n=1;n<=5;n++)tag(()=>n,show('mean'),()=>[R.mean.x-24,R.mean.y-n/5*R.mean.h-8]);
const means=TENETS.map(([n],c)=>{tag('',()=>show('mean')()*(1-sm(.34,.46,prog.mean))*sm(.14,.28,prog.mean),()=>{let x=0;const w=R.mean.w-R.mean.gap*2;for(let i=0;i<c;i++)x+=W8.share[i]*w+R.mean.gap;return[R.mean.x+x,R.mean.y-W8.mean[c]/5*R.mean.h-(wide?52:46)]});return tags.at(-1).e});
tag('',()=>show('mean')()*sm(.68,.84,prog.mean),()=>[R.mean.x+8,R.mean.y-W8.all/5*R.mean.h-(wide?Math.min(W*.09,136):72)*.8-26],'big');const big=tags.at(-1).e;
/* the rating buttons sit on the dotted discs */
const btn=VITALS.map(([v],i)=>[1,2,3,4,5].map(n=>{const b=document.createElement('button');b.type='button';b.name_=()=>b.setAttribute('aria-label',ar?`${L(v)}: ${n} من 5`:`${v}: ${n} of 5`);b.onclick=e=>{rating[i]=n;touched=true;tally();splash(e.clientX||0,e.clientY||0,.4)};labels.append(b);return b}));
let touched=false;
function tally(){W8=weigh();const f=x=>x.toFixed(1);
  means.forEach((e,c)=>e.innerHTML=`${L(TENETS[c][0])}<small>${f(W8.mean[c])}${ar?'، ':', '}${wide?L('weighs '):''}${W8.share[c]*100}%</small>`);
  big.textContent=f(W8.all);
  if($('#sum'))$('#sum').textContent=W8.mean.map((m,c)=>`${m.toFixed(2)} × ${W8.share[c]*100}%`).join(' + ')+` = ${W8.all.toFixed(2)}`;
  btn.forEach((r,i)=>r.forEach((b,n)=>{b.name_();b.setAttribute('aria-pressed',rating[i]===n+1)}))}

/* ---- words ---- */
const ask=$('#q')||stub(),says=$$('.says q');
{const tx=ask.textContent.trim();ask.setAttribute('aria-label',tx);
  /* the last word arrives as loose letters that fall into line; Arabic letters join, so there the word lands whole */
  ask.innerHTML=tx.split(' ').map((w,i,a)=>i<a.length-1?`<span style="--i:${i}">${w}</span>`:`<span class="sys">${(ar?[w]:[...w]).map((c,n)=>`<i style="--n:${n};--y:${((n*7)%5-2)*.42}em;--r:${((n*5)%7-3)*(ar?4:13)}deg">${c}</i>`).join('')}</span>`).join(' ');
}
const [capA,capB]=$$('.two>div');

/* ---- pointer: dots step aside, a tap sends a ring through them ---- */
const ptr={x:-999,y:-999,sx:0,tx:0},rings=[];
addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.tx=e.pointerType==='mouse'?e.clientX/W-.5:0});
document.addEventListener('pointerleave',()=>{ptr.x=ptr.y=-999;ptr.tx=0});
const splash=(x,y,a=1)=>{if(calm.matches)return;rings.push({x,y,a,t:now});if(rings.length>4)rings.shift()};
addEventListener('pointerdown',e=>{if(view==='align'&&!e.target.closest('a,button'))splash(e.clientX,e.clientY)});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr.x=ptr.y=-999});

/* ---- the chapters ---- */
const secs=$$('#align section'),keys=['ask','tenets','vitals','habits','stack','affirm','rate','mean','end'],caps=secs.map(s=>s.querySelector('.cap')),NAMES=['The question','Tenets','Vitals','Habits','Habit stack','Affirmations','Ratings','Weighted average','Aligned'];
const palOf={ask:'ask',tenets:'tenets',vitals:'tenets',habits:'tenets',stack:'stack',rate:'night',mean:'night',end:'end'};
let C0={x:0,y:0};let gA,gB,gK=0;const ground=$('#ground'),prog={},near={};let tops=[],now=0,sy=0,open=0;
const colours=(k,p)=>{gA=gB=k==='affirm'?P.a0:P[palOf[k]];gK=0;if(k!=='affirm')return P[palOf[k]];const[i,l]=S.affirm.at(p),e=i<2?sm(.88,1,l):0;gA=P['a'+i];gB=P['a'+Math.min(2,i+1)];gK=e;blend(P['a'+i],P['a'+Math.min(2,i+1)],e);return pal.map(c=>c.slice())};
let capWords=[];if(view==='align')document.documentElement.classList.add('live'); // captions are pinned to the screen and cross-fade in place
const plan=()=>{askTop=ask.offsetTop||H*.6;tops=secs.map(s=>[s.offsetTop,s.offsetHeight]);capWords=caps.map(c=>inked([...c.querySelectorAll('h1,h2,p')],0));fit()};
/* each answer fills the space above the caption: every line as wide as the space, unless it runs out of height */
const fit=()=>{const top=wide?92:84,low=Math.min(...capWords[5].map(b=>b.t))-(wide?26:22),w=wide?Math.min(W*.62,980):W-40;
  S.affirm.room=says.map(q=>{const ls=[...q.children],lh=ar?1.22:.91,size=ls.map(b=>{b.style.fontSize='100px';return Math.min(w/b.offsetWidth*100,(wide?.3:ar?.14:.2)*H)}),all=size.reduce((a,b)=>a+b*lh,0),k=Math.min(1,(low-top)/all);
    let y=(wide?(top+low)/2-all*k/2:low-all*k);
    return ls.map((b,i)=>{const f=size[i]*k;b.style.fontSize=f+'px';const bw=b.offsetWidth,x=(W-bw)/2;b.style.left=x+'px';b.style.top=y+(f*lh-b.offsetHeight)/2+'px';const o={l:x,r:x+bw,t:y,d:y+f*lh};y+=f*lh;return o})})};
const rail=$('#rail')||stub();rail.innerHTML=NAMES.map(n=>`<button type="button" title="${L(n)}" aria-label="${L(n)}"><i></i></button>`).join('');
const dots=[...rail.children];dots.forEach((b,i)=>b.onclick=()=>{stop();const[t,h]=tops[i];scrollTo({top:t+(i&&i<8?(h-H)*.5:0),behavior:calm.matches?'auto':'smooth'})});

let last='';const chrome=[{e:$('#back'),at:()=>[90,32]},{e:$('#play'),at:()=>[W-120,32]},{e:$('#lang'),at:()=>[W-260,32]},{e:rail,at:()=>wide?[W-26,H/2]:[150,H-20]}];
function frame(ms){requestAnimationFrame(frame);
  const dt=Math.min(.05,ms/1000-now);now=ms/1000;const t=calm.matches?1.3:now;
  ptr.sx+=(ptr.tx-ptr.sx)*.06;
  if(view==='tools')return library(dt,t);
  open+=(1-open)*(calm.matches?1:1-Math.exp(-dt*3.4));if(open>.999)open=1;
  if(playing){speed+=(pace(auto)-speed)*(1-Math.exp(-dt*3));auto+=dt*speed;scrollTo(0,auto);if(auto>=document.documentElement.scrollHeight-H)stop()}
  /* one play button at a time: the large one on the first screen, the one in the bar after it */
  const first=!playing&&scrollY<H*.6;if(first!==atStart){atStart=first;document.documentElement.classList.toggle('start',first)}
  /* where are we */
  sy+=(scrollY-sy)*(calm.matches?1:1-Math.exp(-dt*7));
  let k=0,g=0;{while(k<8&&sy>=tops[k+1][0])k++;const[a,h]=tops[k];const loc=sy-a,pin=h-H;
    keys.forEach((n,i)=>{prog[n]=cl((sy-tops[i][0]+(i?H*.1:0))/Math.max(1,tops[i][1]-H+(i?H*.1:0)));near[n]=0});
    g=k<8?cl((loc-pin)/H):0;if(calm.matches)g=g>.5?1:0;near[keys[k]]=1-sm(0,.26,g);if(k<8)near[keys[k+1]]=sm(.7,1,g)}
  const A=S[keys[k]],B=k<8?S[keys[k+1]]:A,pa=prog[keys[k]]||0,pb=k<8?prog[keys[k+1]]||0:0;
  /* the ratings light up as you arrive, then follow your taps */
  VITALS.forEach((_,v)=>{for(let n=0;n<5;n++){const on=n<rating[v]&&(touched||(prog.rate||0)>.06+v*.05+n*.012)?1:0;lit[v][n]+=(on-lit[v][n])*(calm.matches?1:1-Math.exp(-dt*6))}});
  /* colours */
  const cb=k<8?colours(keys[k+1],pb):null,ca=colours(keys[k],pa),cg=sm(.2,.8,g);
  /* the ground never crossfades: the next colour opens as a circle from the drawing */
  let from=gA,to=gB,gk=gK,at=[W/2,H*.43];
  if(g>0){from=gK>.5?gB:gA;to=P[keys[k+1]==='affirm'?'a0':palOf[keys[k+1]]];gk=cg;at=[wide?W*(ar?.3:.7):W/2,wide?H*.5:H*.34]}
  blend(ca,cb||ca,cg);
  if(open<1){from=P.tools;to=P.ask;gk=open;at=[C0.x,C0.y];if(open<.1)blend(P.tools,P.ask,open*10)}
  const key=css(from[0])+css(to[0])+(gk>.5);if(key!==last){last=key;const r=document.documentElement.style;r.setProperty('--bg',css(from[0]));r.setProperty('--ink',css((gk>.5?to:from)[1]));ground.style.background=css(to[0])}
  /* the bar and the chapter dots change colour one by one, as the circle reaches them */
  for(const o of chrome)if(o.e){let[x,y]=o.at();if(ar)x=W-x;const v=css((gk*len2(W,H)*1.02>len2(x-at[0],y-at[1])?to:from)[1]);if(v!==o.v)o.e.style.color=o.v=v}
  ground.style.clipPath=`circle(${(gk*len2(W,H)*1.02).toFixed(1)}px at ${at[0]}px ${at[1]}px)`;
  const la=S.cover,useC=open<1,ea=(z,i)=>{const q=J[i*4+1]*.35;return ss((z-q)/(1-.35))}; // useC: still arriving from the library's cover
  /* how visible each caption is; dots in flight give way to it by as much */
  const seenCap=i=>i===k?1-sm(.2,.49,g):i===k+1?sm(.5,.78,g):0,shut=[];if(g>0)for(const i of [k,k+1])for(const b of capWords[i]){b.v=seenCap(i);if(b.v>0)shut.push(b)}
  while(rings.length&&now-rings[0].t>1.6)rings.shift();
  for(let i=0;i<N;i++){
    let x=0,y=0,r=0,c0=0,c1=0,e=0,pA=pal,pB=pal;
    const ja=A.map[i];A.put(ja,pa,t,i);x=ox;y=oy;r=or*A.map.solo[i];c0=c1=A.s[ja].c;
    if(g>0){const jb=B.map[i];B.put(jb,pb,t,i);e=ea(g,i);c1=B.s[jb].c;const arc=Math.sin(e*Math.PI)*(J[i*4+2]-.5)*H*.1;
      const dx=ox-x,dy=oy-y,d=len2(dx,dy)||1,m=Math.min(1,d/160);x=mix(x,ox,e)-dy/d*arc*m;y=mix(y,oy,e)+dx/d*arc*m;r=mix(r,or*B.map.solo[i],e)}
    if(ar)x=W-x;
    if(e>0&&e<1)r*=behind(shut,x,y,Math.sin(e*Math.PI));
    if(useC){const j0=la.map[i];la.put(j0,0,t,i);const o=ea(open,i),w=Math.sin(o*Math.PI)*(J[i*4+2]-.5)*H*.5;x=mix(ox,x,o)+w;y=mix(oy,y,o)-w*.6;r=mix(or,r,o);if(o<.5){pA=pB=P.tools;c0=c1=la.s[j0].c}}
    const mx=x-ptr.x,my=y-ptr.y,md=mx*mx+my*my;if(md<8100&&!calm.matches){const d=Math.sqrt(md)||1,f=(1-d/90)**2*20;x+=mx/d*f;y+=my/d*f}
    for(const o of rings){const dx=x-o.x,dy=y-o.y,d=len2(dx,dy)||1,a=now-o.t,f=Math.exp(-(((d-a*900)/70)**2))*(1-a/1.6)*o.a;x+=dx/d*f*26;y+=dy/d*f*26;r*=1+f*.7}
    const p=i*2,q=i*3,a=pA[2+c0],b=pB[2+c1];px[p]=x;px[p+1]=y;pr[i]=r;
    pc[q]=mix(a[0],b[0],e);pc[q+1]=mix(a[1],b[1],e);pc[q+2]=mix(a[2],b[2],e)}
  paint();
  /* words and labels */
  {caps.forEach((c,i)=>{const v=seenCap(i);c.style.opacity=v;c.style.visibility=v>.01?'':'hidden'});
    const on=near.affirm||0,[ak,al]=S.affirm.at(prog.affirm||0);if(on>0||glowing)glow(prog.affirm||0,on,t);
    says.forEach((q,i)=>{const v=i===ak&&on>0&&al>.4;q.style.opacity=v?1:0;if(v)[...q.children].forEach((b,n)=>{const z=sm(.44+n*.045,.52+n*.045,al),gone=i<2?sm(.85+n*.012,.91+n*.012,al):0;
      b.style.opacity=on*Math.min(1,z*1.6)*(1-gone);b.style.transform=`translateY(${(-gone*.35).toFixed(3)}em) scale(${(1+(1-z)*.55).toFixed(3)})`})});
    const m=prog.mean||0;capA.style.opacity=1-sm(.3,.42,m);capB.style.opacity=sm(.42,.55,m);
    dots.forEach((d,i)=>i===(g>.5?k+1:k)?d.setAttribute('aria-current','step'):d.removeAttribute('aria-current'))}
  for(const l of tags){const o=open>.6?l.when():0;if(o<.01){if(l.on!==0){l.e.style.visibility='hidden';l.on=0}continue}
    const[x,y]=l.at();l.on=1;l.e.style.visibility='';l.e.style.opacity=o;l.e.style.transform=`translate(${(ar?-x:x).toFixed(1)}px,${y.toFixed(1)}px)`}
  const ro=near.rate>.5;if(ro!==rateOn||ro&&rateW!==W+H+(ar?.5:0)){rateOn=ro;rateW=W+H+(ar?.5:0);btn.forEach((r,v)=>r.forEach((b,n)=>{b.style.visibility=ro?'':'hidden';const s=Math.min(R.rate.dx,R.rate.dy);b.style.cssText+=`;width:${s}px;height:${s}px;transform:translate(${(ar?-1:1)*(R.rate.x+n*R.rate.dx-s/2)}px,${R.rate.y+v*R.rate.dy-s/2}px)`}))}}
let rateOn=null,rateW=0;

/* ---- play ---- */
let playing=false,auto=0,speed=0,atStart=null;const play=$('#play')||stub(),watch=$('#watch');
/* seconds each chapter holds still, long enough to read its words; between chapters a screen passes in PASS seconds. About a minute and a half in all, as the button says */
const HOLD=[1,8,9.5,9.5,9.5,17,9,16,1],PASS=1.9,pace=y=>{let k=0;while(k<8&&y>=tops[k+1][0])k++;const pin=tops[k][1]-H;return y<tops[k][0]+pin?pin/HOLD[k]:H/PASS};
function stop(){if(!playing)return;playing=false;play.setAttribute('aria-pressed',false);play.lastElementChild.textContent=L('Play the story')}
play.onclick=()=>{if(playing)return stop();playing=true;speed=0;const end=document.documentElement.scrollHeight-H;auto=scrollY>=end-4?0:scrollY;play.setAttribute('aria-pressed',true);play.lastElementChild.textContent=L('Pause')};
for(const e of['wheel','touchmove'])addEventListener(e,stop,{passive:true});
if(watch)watch.onclick=e=>{play.click();if(!e.detail)setTimeout(()=>play.focus({preventScroll:true}),400)};
addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End| )/.test(e.key)&&e.target!==play&&e.target!==watch)stop()});


/* ---- the library page ---- */
if(view==='tools'){
  const steps=['A team and a budget','A few people, a few months','One person and a month','One person, AI and a few evenings'],cost=$('#cost');
  const costO=$('#costO'),setCost=()=>{const v=cost.value/100,w=L(steps[Math.min(3,Math.floor(v*3.999))]);costTo=costAt(v);if(costO.textContent!==w)costO.textContent=cost.ariaValueText=w};
  /* the price of making software falls once, by itself, until someone takes the slider; it waits for the page to be on screen */
  let shown=calm.matches,t0=0;const drop=n=>{if(shown)return;t0||=n;const k=cl((n-t0-500)/3400);cost.value=100*mix(k,ss(k),.7);setCost();if(k<1)requestAnimationFrame(drop);else{shown=true;cost.step=1}};
  if(shown){cost.value=100;setCost();costNow=costTo}else{cost.step='any';setCost();requestAnimationFrame(drop)}
  cost.oninput=()=>{shown=true;cost.step=1;setCost()};
  save();$('#mins').oninput=()=>{sweep=1;save()};
  const nm=$('#nm');mine.name=nm.value;nm.oninput=()=>{mine.name=nm.value;S.own.word()};
  const pick=(id,list,key,draw)=>{const p=$(id);p.innerHTML=list.map((n,i)=>`<button type="button" aria-pressed="${i===mine[key]}">${draw(n)}</button>`).join('');[...p.children].forEach((b,i)=>b.onclick=()=>{mine[key]=i;[...p.children].forEach((x,n)=>x.setAttribute('aria-pressed',n===i))})};
  pick('#sw',[['red','#ec2f14'],['blue','#2a35e0'],['amber','#e68a00'],['ink','#17131f']],'c',n=>`<i style="background:${n[1]}"></i><span class="sr">${n[0]}</span>`);
  pick('#mv',['beat','climb','swirl'],'m',n=>n);
  /* Align starts from where its cover stood, so opening it is one movement across two pages */
  S.cover.el.addEventListener('click',e=>{if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;try{sessionStorage.setItem('ot-cover',JSON.stringify({b:S.cover.b,w:innerWidth,at:Date.now()}))}catch(_){}});
}
const lay=()=>{measure();if(view==='tools')layLib();else{tally();plan()}};
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth===rw&&Math.abs(innerHeight-H)<120)return;rw=innerWidth;lay()});
lay();
if(view==='tools')new ResizeObserver(()=>layLib()).observe($('#tools'));
else{open=1;try{const o=JSON.parse(sessionStorage.getItem('ot-cover'));sessionStorage.removeItem('ot-cover');
    if(o&&o.b&&o.w===innerWidth&&Date.now()-o.at<8000&&scrollY<H*.2&&!calm.matches){S.cover.b=o.b;C0={x:o.b.x,y:o.b.y-o.b.h*.2};open=0}}catch(_){}
  sy=scrollY}
/* counted by name only (js/analytics.js, README › Analytics and consent): opening Align, getting it, playing the story, trying the tool */
const count=(q,ev,name,both)=>$(q)?.addEventListener(ev,()=>window.LightningTrack?.(name,both),{once:true});
count('#cover','click','open-align',true);count('#get .btn','click','get-align',true);count('#play','click','play-story',true);
count('#nm','input','tool-renamed');count('#cost','input','cost-moved');count('#labels','click','day-rated');
/* the consent bar sits on the bottom edge, where phones keep the captions: lift them above it until it is answered */
{const root=document.documentElement.style,attr=new MutationObserver(()=>see());let bar;
  /* --lift goes back to 0 with the bar; --rest does not, so answering it never moves the first screen */
  const see=()=>{const b=$('.lc-bar');if(b&&b!==bar){bar=b;attr.observe(b,{attributes:true,attributeFilter:['hidden']})}
    const h=b&&!b.hidden?b.offsetHeight:0;if(h!==up){up=h;root.setProperty('--lift',h+'px');if(h)root.setProperty('--rest',h+'px');lay()}};
  new MutationObserver(see).observe(document.body,{childList:true});addEventListener('resize',see)}
document.fonts?.ready.then(()=>{if(view==='tools')S.own.word();lay()});
/* everything is placed around the captions, so lay out again whenever a caption's size changes. Some phone browsers let the
   screen heights move with their bars, by too little for the resize above: the last answer then sat on its caption */
if(view==='align'){const o=new ResizeObserver(lay);for(const e of $$('#affirmations .cap,#affirmations .cap>*'))o.observe(e)}
requestAnimationFrame(frame);
}
