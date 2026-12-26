/* © 2026 Altegio. All rights reserved. Fully Booked: the rules. No page and no 3D in this file, so it also runs in Node.
   The floor is the appointment book. Every stylist has a lane, slots ride towards the chair,
   tau is the time at the chair counted in slots of half an hour. */
const SLOTS=28,OPENS=8*60,PARTY_AT=23,AUTO=10,COIN=10,LEN=1.15,HP=Math.PI/2;
/* automations: collect any three and the salon goes on autopilot */
const PERKS={online:{name:'Online booking',t:12},robot:{name:'AI receptionist',t:15},waitlist:{name:'Waiting list',t:0},deposit:{name:'Deposits',t:18}};
/* the reels show the three boxes you took; the more of them match, the more autopilot pays */
const PAYS={1:{name:'All different',x:2},2:{name:'A pair',x:3},3:{name:'Three of a kind',x:4}};
const SERV={
 cut:{name:'Cut',base:45,len:[1,1,1,2]},
 colour:{name:'Colour',base:65,len:[2,2,2,1,3]},
 nails:{name:'Nails',base:40,len:[1,1,2]}};
/* wait: seconds before they give up, max: how many can queue, talk: seconds to answer */
const CHAN={
 call:{name:'Calls',wait:9,max:1,talk:1,lost:'Missed call'},
 wa:{name:'WhatsApp',wait:17,max:4,talk:.5,lost:'Left on read'},
 dm:{name:'Instagram',wait:21,max:3,talk:.5,lost:'Went elsewhere'},
 door:{name:'Walk-ins',wait:15,max:3,talk:0,lost:'Walked out'}};
const LEVELS={
 wide:{w:6.5,d:4,lanes:[-2.7,-.9,.9,2.7],pitch:1.8,z0:-2.15,z1:3.75,skills:['cut','colour','nails','cut'],
  chans:[{k:'call',x:-5.1,z:-1.75,r:0,R:1.2},{k:'wa',x:5.1,z:-1.75,r:0,R:1.2},{k:'dm',x:4.95,z:1.35,r:-.85,R:1.2}],
  door:[-7,1.6],spots:[[-5.4,.2],[-5.4,1.6],[-5.4,3]],tree:[5.75,3.25,.45]},
 tall:{w:4,d:5.6,lanes:[-2.25,-.75,.75,2.25],pitch:1.5,z0:-3.75,z1:1.55,skills:['cut','colour','nails','cut'],
  chans:[{k:'call',x:-2.5,z:2.8,r:.95,R:.95},{k:'wa',x:2.5,z:2.75,r:-.95,R:.95},{k:'dm',x:2.5,z:4.62,r:-.95,R:.95}],
  door:[-4.5,4.5],spots:[[-2.95,4.4],[-1.75,4.8],[-.55,4.8]],tree:[.75,5.05,.4]}};
const SKINS=['#ffd3b0','#f0b083','#c98352','#8f5636','#5d3726','#ffe0c8'];
const DYES=['#ff3d8b','#2fd6ff','#d8ff3e','#a45bff','#ff7a1f','#ffffff','#22e39b'];
const NATURAL=['#5b3a29','#2b2030','#8a5a34','#c9954c','#4a2b3a','#a63f22'];
const CUTS=['bob','buns','mohawk','afro','pony','quiff','curls'];
const TOPS=['#2a36ff','#ff7a1f','#ffffff','#22c7b8','#ffd22e','#ff6fae','#a45bff'];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const face=vip=>({skin:pick(SKINS),hair:pick(NATURAL),dye:pick(DYES),cut:pick(CUTS),top:pick(TOPS),shoe:pick(['#ffffff','#17115a','#ff3d8b']),beard:Math.random()<.3,acc:vip?'shades':pick(['','','','specs','phones']),seed:Math.random()*1e6|0});

let S;
function newGame(layout,n,looks,demo){
 S={layout,n,demo:!!demo,on:true,t:0,tau:0,id:1,money:0,tips:0,streak:0,best:0,served:0,full:0,empty:0,noshow:0,made:0,
  lost:{call:0,wa:0,dm:0,door:0},got:{call:0,wa:0,dm:0,door:0},req:[],book:[],cards:[],items:[],
  next:.5,nextItem:9,online:0,autoT:0,deposit:0,rush:0,reel:[],took:0,spin:0,auto:0,x:2,run:0,fillT:0,jackpots:0,line:0,lines:0,row:0,coins:[],byAuto:0,rushed:false,party:false,cancels:[6,12,18],count:0,ev:[],
  players:Array.from({length:n},(_,i)=>({i,x:i?4*(layout==='wide'?1:.2):-4.1*(layout==='wide'?1:.2),z:layout==='wide'?1:3.4,vx:0,vz:0,a:0,hold:null,dash:0,cool:0,work:-1,prog:0,step:0,look:looks?looks[i]:i,mx:0,mz:0,act:false,dsh:false}))};
 /* what was booked before today */
 const L=lev(),share=n>1?.12:.2;
 L.skills.forEach((k,l)=>{add({lane:l,s:0,n:1,k,ch:'pre',state:'ride'});let s=1;if(l%2){add({lane:l,s:1,n:1,k,ch:'pre',state:'ride'});s=2}
  while(s<SLOTS){if(Math.random()<share){const m=Math.min(pick(SERV[k].len),SLOTS-s);add({lane:l,s,n:m,k,ch:'pre',state:'ride'});s+=m+(Math.random()<.6?1:2)}else s++}});
 return S}
const lev=()=>LEVELS[S.layout],ev=(e,o)=>S.ev.push({e,...o});
const zAt=u=>lev().z0+(u-S.tau)*LEN,sight=()=>(lev().z1-lev().z0)/LEN;
const live=b=>b.state!=='out'&&b.state!=='leave';
const taken=(l,s)=>S.book.find(b=>live(b)&&b.lane===l&&b.s<=s&&b.s+b.n>s);
const isFree=(l,s,n)=>{if(s+n>SLOTS)return false;for(let i=0;i<n;i++)if(taken(l,s+i))return false;return true};
const mult=()=>Math.min(4,1+(S.streak/5|0));
const price=(k,n,vip)=>SERV[k].base*n*(vip?2:1);
function add(o){const b={id:S.id++,p:price(o.k,o.n,o.vip),vip:false,look:face(o.vip),x:lev().lanes[o.lane],z:0,a:0,t:0,delay:0,ns:false,...o};S.book.push(b);return b}

/* every place this client could go */
function places(h){const L=lev(),out=[],from=Math.max(0,Math.ceil(S.tau+(h.ch==='door'?-.4:.9))),to=Math.floor(S.tau+sight()-h.n+.35);
 L.skills.forEach((k,l)=>{if(k===h.k)for(let s=from;s<=to;s++)if(isFree(l,s,h.n))out.push({lane:l,s,x:L.lanes[l],z:zAt(s+h.n/2)})});return out}
function target(p){const h=p.hold;if(!h)return null;const P=places(h),L=lev();let b=null,bd=1e9;
 for(const q of P){if(Math.abs(q.x-p.x)>L.pitch*.62)continue;const d=Math.abs(q.z-p.z);if(d<h.n*LEN/2+.75&&d<bd){bd=d;b={...q,far:false}}}
 if(b)return b;const dx=Math.sin(p.a),dz=Math.cos(p.a);bd=1e9;
 for(const q of P){const l=hyp(q.x-p.x,q.z-p.z),f=((q.x-p.x)*dx+(q.z-p.z)*dz)/(l||1);if(l>4.8||f<.72)continue;const v=l*.5-f*4;if(v<bd){bd=v;b={...q,far:true}}}
 return b}
/* what the action button would do right now */
function aim(p){
 if(p.hold){const q=target(p);return q?{k:q.far?'throw':'park',q}:{k:'drop'}}
 let best=null,bd=1;const L=lev();
 S.req.forEach(r=>{if(r.ch!=='door')return;const d=hyp(r.x-p.x,r.z-p.z)/1.6;if(r.in>=1&&d<bd){bd=d;best={k:'grab',r}}});
 S.cards.forEach(c=>{const d=hyp(c.x-p.x,c.z-p.z)/1.25;if(d<bd){bd=d;best={k:'pick',c}}});
 /* touching the circle is enough */
 L.chans.forEach((c,i)=>{const r=S.req.find(r=>r.ch===c.k&&!r.by),d=hyp(c.x-p.x,c.z-p.z)/(c.R+.7);if(r&&d<bd&&!S.players.some(q=>q!==p&&q.work===i)){bd=d;best={k:'talk',i,r}}});
 return best}
const give=(p,r)=>{p.hold={id:r.id,ch:r.ch,k:r.k,n:r.n,p:r.p,vip:r.vip,look:r.look,left:r.left,max:r.max}};
function press(p){
 const a=aim(p);if(!a)return;
 if(a.k==='talk'){p.work=a.i;p.prog=0;ev('pick',{ch:a.r.ch});return}
 if(a.k==='grab'){give(p,a.r);S.req=S.req.filter(r=>r!==a.r);S.got.door++;ev('grab',{x:p.x,z:p.z});return}
 if(a.k==='pick'){give(p,a.c);S.cards=S.cards.filter(c=>c!==a.c);ev('grab',{x:p.x,z:p.z});return}
 const h=p.hold;p.hold=null;
 if(a.k==='drop'){if(h.ch==='door')S.req.push({...h,x:p.x+Math.sin(p.a)*.6,z:p.z+Math.cos(p.a)*.6,in:1,a:0,spot:-1});else S.cards.push({...h,x:p.x+Math.sin(p.a)*.6,z:p.z+Math.cos(p.a)*.6,left:9});ev('drop',{});return}
 seatBy(p,h,a.q,{x:p.x+Math.sin(p.a)*.5,z:p.z+Math.cos(p.a)*.5},a.q.far)}
const seatBy=(p,h,q,from,far)=>seat(h,q,from,far,p.bot);
function seat(h,q,from,far,self){
 const door=h.ch==='door',b=add({lane:q.lane,s:q.s,n:h.n,k:h.k,p:h.p,vip:h.vip,ch:h.ch,look:h.look,state:door?'fly':'card',fx:from.x,fz:from.z,x:from.x,z:from.z,delay:rnd(.7,1.5)+(far?.35:0),at:S.t,self:!!self});
 b.ns=!door&&!S.deposit&&S.tau>4&&!S.auto&&Math.random()<.14;S.made++;ev('book',{id:b.id,far,ch:h.ch,x:from.x,z:from.z,lane:q.lane,tx:q.x,tz:q.z,k:h.k,n:h.n});return b}

function ask(){
 const L=lev(),w={};L.skills.forEach((k,l)=>{for(let i=1;i<6;i++)if(isFree(l,Math.floor(S.tau)+i,1))w[k]=(w[k]||.4)+1});
 const ks=Object.keys(w);if(!ks.length)return;let r=Math.random()*ks.reduce((a,k)=>a+w[k],0),k=ks.find(k=>(r-=w[k])<0)||ks[0];
 const can=Object.keys(CHAN).filter(c=>S.req.filter(r=>r.ch===c).length<CHAN[c].max),bag={call:1.15,wa:1.5,dm:1,door:1.25};if(!can.length)return;
 r=Math.random()*can.reduce((a,c)=>a+bag[c],0);let ch=can.find(c=>(r-=bag[c])<0)||can[0];
 if(S.id<40&&S.made<1&&!S.req.length)ch='call';
 let n=pick(SERV[k].len);if(Math.random()<.65){let m=0;L.skills.forEach((q,l)=>{if(q!==k)return;for(let i=1;i<6;i++){let c=0;while(c<3&&isFree(l,Math.floor(S.tau)+i+c,1))c++;m=Math.max(m,c)}});n=Math.min(n,Math.max(1,m))}
 const vip=S.tau>4&&Math.random()<.09,max=CHAN[ch].wait*(vip?.8:1)*(S.tau<3?1.4:1),q={id:S.id++,ch,k,n,vip,p:price(k,n,vip),left:max,max,look:face(vip),by:0};
 if(ch==='door'){const s=L.spots.findIndex((_,i)=>!S.req.some(r=>r.spot===i));Object.assign(q,{spot:s<0?0:s,x:L.door[0],z:L.door[1],a:HP,in:0})}
 S.req.push(q);ev('ask',{ch})}
function lose(ch,o={}){S.lost[ch]++;ev('lost',{ch,...o})}

function bounds(o,r){const L=lev(),lx=L.w-r,lz=L.d-r;o.x=clamp(o.x,-lx,lx);o.z=clamp(o.z,-lz+.35,lz);
 const half=L.pitch*2+.05;if(Math.abs(o.x)<half&&o.z<L.z0+.95){const side=half-Math.abs(o.x),up=L.z0+.95-o.z;if(up<=side||side>.5)o.z=L.z0+.95;else o.x=Math.sign(o.x)*half}}
function push(o,x,z,r){const dx=o.x-x,dz=o.z-z,d=hyp(dx,dz);if(d<r&&d>1e-4){o.x=x+dx/d*r;o.z=z+dz/d*r;return true}return false}

function update(dt){
 if(!S.on)return;const L=lev(),f=S.tau/SLOTS;
 S.t+=dt;
 /* the reels are spinning: the whole room holds its breath */
 if(S.spin>0){S.spin-=dt;for(const p of S.players){p.act=p.dsh=false;p.vx=p.vz=0}if(S.spin<=0){S.spin=0;S.auto=AUTO;S.jackpots++;S.run=S.money;ev('auto')}return}
 if(S.auto>0){S.auto-=dt;if(S.auto<=0){S.auto=0;S.reel=[];S.nextItem=11;ev('manual',{w:S.money-S.run})}}
 S.tau+=dt*(.128+.075*f)*(S.auto?2.7:1);for(const k of['online','deposit','rush'])S[k]=Math.max(0,S[k]-dt);
 if(!S.rushed&&S.tau>9){S.rushed=true;S.rush=11;ev('rush')}
 if(!S.party&&S.tau>PARTY_AT){S.party=true;ev('party')}
 const left=Math.ceil((SLOTS-S.tau)/.2);if(left<=10&&left>0&&left!==S.count){S.count=left;ev('count',{n:left})}
 /* people ask for a slot */
 S.next-=dt;if(S.next<=0){if(S.tau<SLOTS-1.6&&!S.auto)ask();S.next=(2.75-1*f)*(S.rush?.42:1)*(S.n>1?.62:1)*rnd(.8,1.2)}
 for(const r of S.req){if(r.ch==='door'&&r.in<1&&r.spot>=0){const s=L.spots[r.spot],d=hyp(s[0]-r.x,s[1]-r.z);if(d<.1)r.in=1;else{const v=Math.min(d,dt*3.2);r.x+=(s[0]-r.x)/d*v;r.z+=(s[1]-r.z)/d*v;r.a=Math.atan2(s[0]-r.x,s[1]-r.z)}}
  else if(r.ch==='door')r.a+=(.7-r.a)*Math.min(1,dt*8);
  if(!r.by&&!S.auto){r.left-=dt;if(r.left<=0){lose(r.ch,{x:r.x,z:r.z});if(r.ch==='door')S.book.push({id:S.id++,state:'leave',x:r.x,z:r.z,a:0,t:0,look:r.look,k:r.k,n:1,s:-9,lane:0,mad:true})}}}
 S.req=S.req.filter(r=>r.left>0);
 S.cards=S.cards.filter(c=>{c.left-=dt;if(c.left<=0){lose(c.ch,{x:c.x,z:c.z});return false}return true});
 /* helpers on the floor */
 if(!S.auto&&S.tau<SLOTS-3){S.nextItem-=dt;if(S.nextItem<=0){S.nextItem=rnd(12,16);const a=pick(Object.keys(PERKS)),b=pick(Object.keys(PERKS).filter(k=>k!==a)),spot=()=>[rnd(-L.pitch*1.8+1.6,L.pitch*1.8-1.6),rnd(L.z0+2.2,L.z1-.6)];let[x,z]=spot();for(let n=0;n<25&&S.players.some(p=>hyp(p.x-x-1.6,p.z-z)<2||hyp(p.x-x+1.6,p.z-z)<2);n++)[x,z]=spot();[a,b].forEach((k,i)=>S.items.push({id:S.id++*1000,k,x:x+(i?1.6:-1.6),z,t:15}))}}
 S.items=S.items.filter(o=>(o.t-=dt)>0);
 if(S.online||S.auto){S.autoT-=dt;if(S.autoT<=0){const r=S.req.filter(r=>r.ch!=='door'&&!r.by).sort((a,b)=>a.left/a.max-b.left/b.max).find(r=>places(r).length);if(r){const c=L.chans.find(c=>c.k===r.ch);S.req=S.req.filter(q=>q!==r);S.got[r.ch]++;seat({...r},places(r).sort((a,b)=>a.s-b.s)[0],{x:c.x,z:c.z},true,true);S.autoT=S.auto?.3:1}}}
 /* autopilot plugs every hole it can see */
 if(S.auto){S.fillT-=dt;for(let s=Math.ceil(S.tau+.25);S.fillT<=0&&s<S.tau+2.7;s++)for(let l=0;l<4&&S.fillT<=0;l++)if(isFree(l,s,1)){const k=L.skills[l];let n=pick(SERV[k].len);n=Math.min(n,2);while(n>1&&!isFree(l,s,n))n--;const b=add({lane:l,s,n,k,ch:'auto',state:'ride',self:true});b.x=L.lanes[l];b.z=zAt(s+n/2);S.fillT+=.11;ev('drop1',{x:b.x,z:b.z,k,l})}S.fillT=Math.max(S.fillT,0)}
 /* coins on the floor */
 S.coins=S.coins.filter(c=>{c.t+=dt;if(c.t<.55){const q=c.t/.55;c.x=c.x0+(c.x1-c.x0)*q;c.z=c.z0+(c.z1-c.z0)*q;return true}
  for(const p of S.players){const d=hyp(p.x-c.x,p.z-c.z);if(d<.7){S.money+=COIN;ev('coin',{x:c.x,z:c.z});return false}if(d<1.9){c.x+=(p.x-c.x)/d*dt*9;c.z+=(p.z-c.z)/d*dt*9}}return c.t<9});

 for(const p of S.players){
  p.cool=Math.max(0,p.cool-dt);if(p.bot&&S.t>p.born+.6)bot(p,.45);const m=hyp(p.mx,p.mz),boost=p.bot?.72:1;
  if(p.act){p.act=false;press(p)}
  if(p.dsh){p.dsh=false;if(!p.cool){p.cool=.65;p.dash=.17;ev('dash',{x:p.x,z:p.z})}}
  if(m>.25){const t=Math.atan2(p.mx,p.mz);let d=t-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=d*Math.min(1,dt*16)}
  const sp=5.2*boost,k=Math.min(1,dt*13);let tx=0,tz=0;if(m>.12){const q=Math.min(1,m)/m;tx=p.mx*q*sp;tz=p.mz*q*sp}
  if(p.dash>0){p.dash-=dt;p.vx=Math.sin(p.a)*13;p.vz=Math.cos(p.a)*13}else{p.vx+=(tx-p.vx)*k;p.vz+=(tz-p.vz)*k}
  p.x+=p.vx*dt;p.z+=p.vz*dt;p.step+=hyp(p.vx,p.vz)*dt;
  if(Math.abs(p.x)<L.pitch*2&&p.z<L.z1)p.z-=dt*.18;
  bounds(p,.4);push(p,L.tree[0],L.tree[1],L.tree[2]+.36);for(const q of S.players)if(q!==p)push(p,q.x,q.z,.74);
  for(const b of S.book)if(b.state==='ride')push(p,b.x,b.z,.56);
  if(p.work>=0){const c=L.chans[p.work],r=S.req.find(r=>r.ch===c.k&&(r.by===p.i+1||!r.by));
   if(!r||hyp(c.x-p.x,c.z-p.z)>c.R+.95){if(r&&r.by===p.i+1)r.by=0;p.work=-1}else{r.by=p.i+1;p.a=Math.atan2(c.x-Math.sin(c.r)-p.x,c.z-Math.cos(c.r)-p.z);p.prog+=dt/CHAN[c.k].talk;
    if(p.prog>=1){r.by=0;give(p,r);S.req=S.req.filter(q=>q!==r);S.got[r.ch]++;p.work=-1;ev('got',{ch:r.ch})}}}
  /* boxes come in twos: take one and the other is gone. Robots leave them alone */
  if(!p.bot&&!S.spin){const o=S.items.find(o=>o.t<14.4&&hyp(o.x-p.x,o.z-p.z)<=.85);if(o){S.items=[];take(o)}}
  if(p.hold){p.hold.left-=dt*.35;if(p.hold.left<=0&&p.hold.left>-9)p.hold.left=.01}}

 /* the robot clocks off */
 for(const p of S.players)if(p.bot&&S.t>p.till&&!S.auto){if(p.hold){const q=places(p.hold)[0];if(q)seat(p.hold,q,{x:p.x,z:p.z},true,true);else S.cards.push({...p.hold,x:p.x,z:p.z,left:6})}for(const r of S.req)if(r.by===p.i+1)r.by=0;p.gone=true;ev('bye',{x:p.x,z:p.z})}
 S.players=S.players.filter(p=>!p.gone);

 /* the book itself */
 const cx=S.cancels[0];if(cx&&S.tau>cx){S.cancels.shift();if(!S.deposit&&!S.auto){const b=S.book.find(b=>b.ch==='pre'&&b.state==='ride'&&b.s>S.tau+1.6&&b.s<S.tau+4);if(b){b.state='leave';b.t=0;ev('cancel',{x:b.x,z:b.z})}}}
 for(const b of S.book){b.t+=dt;const mid=zAt(b.s+b.n/2),X=L.lanes[b.lane];
  if(b.state==='card'){b.delay-=dt;if(b.ns){if(b.s-S.tau<1.35){b.state='leave';b.t=99;S.noshow++;ev('noshow',{x:X,z:mid})}}else if(b.delay<=0){b.state='come';b.x=L.door[0];b.z=L.door[1]}}
  else if(b.state==='come'){const d=hyp(X-b.x,mid-b.z),tl=Math.max(.2,(b.s-S.tau)/.19-.5),v=Math.max(4,d/tl);if(d<.14){b.state='ride';ev('hop',{x:b.x,z:b.z})}else{b.a=Math.atan2(X-b.x,mid-b.z);const q=Math.min(d,v*dt);b.x+=(X-b.x)/d*q;b.z+=(mid-b.z)/d*q}}
  else if(b.state==='fly'){const q=Math.min(1,b.t/.42);b.x=b.fx+(X-b.fx)*q;b.z=b.fz+(mid-b.fz)*q;if(q>=1){b.state='ride';ev('hop',{x:b.x,z:b.z})}}
  else if(b.state==='ride'){b.x=X;b.z=mid;b.a=0}
  else if(b.state==='leave'){const d=hyp(L.door[0]-b.x,L.door[1]-b.z)||1;b.a=Math.atan2(L.door[0]-b.x,L.door[1]-b.z);b.x+=(L.door[0]-b.x)/d*5*dt;b.z+=(L.door[1]-b.z)/d*5*dt;if(d<.3)b.t=99;continue}
  else if(b.state==='out')continue;
  if(b.state!=='sit'&&b.state!=='card'&&S.tau>=b.s&&b.state!=='fly'&&b.state!=='leave'){b.state='sit';b.x=X;b.z=L.z0;b.a=0;ev('sit',{lane:b.lane})}
  if(b.state==='sit'&&S.tau>=b.s+b.n){S.streak++;S.best=Math.max(S.best,S.streak);const tip=Math.round(b.p*.22*(mult()-1)*(S.party?1.6:1)/5)*5;const win=(b.p+tip)*(S.auto?S.x:1);S.money+=win;S.tips+=tip;if(S.auto||b.self)S.byAuto+=win;if(S.auto)coin(X,L.z0,2);S.served++;b.state='out';b.t=0;ev('cash',{x:X,z:L.z0,p:S.auto?win:b.p,tip:S.auto?0:tip,lane:b.lane,vip:b.vip})}}
 S.book=S.book.filter(b=>!(b.state==='out'&&b.t>2.6)&&!(b.state==='leave'&&b.t>6));
 /* a row reaches the chairs: four busy chairs side by side make a line */
 while(S.row<SLOTS&&S.tau>=S.row+.5){const s=S.row++;let n=0;for(let l=0;l<4;l++){if(S.book.some(b=>b.state!=='leave'&&b.lane===l&&b.s<=s&&b.s+b.n>s)){S.full++;n++}else{S.empty++;S.streak=0;ev('empty',{x:L.lanes[l],z:L.z0,lane:l})}}
  if(n===4){S.line++;S.lines++;const w=(40+20*Math.min(5,S.line))*(S.auto?S.x:1);S.money+=w;if(S.auto)S.byAuto+=w;coin(0,L.z0,S.auto?5:2);ev('line',{n:S.line,w})}else S.line=0}
 if(S.tau>=SLOTS){S.on=false;ev('end')}}
function coin(x,z,n){const L=lev();for(let i=0;i<n&&S.coins.length<70;i++)S.coins.push({id:S.id++,t:0,x,z,x0:x+rnd(-.4,.4),z0:z,x1:clamp(x+rnd(-3.4,3.4),-L.w+.7,L.w-.7),z1:rnd(L.z0+1.7,L.d-.7)})}
function take(o){const L=lev();let n=0;S.took++;
 if(o.k==='online'){S.online=PERKS.online.t;S.autoT=0}
 if(o.k==='deposit'){S.deposit=PERKS.deposit.t;S.book.forEach(b=>{if(b.state==='card')b.ns=false})}
 if(o.k==='robot'){const i=S.players.length,c=L.chans.find(c=>c.k==='call'); /* it comes out from behind the desk */delete brain[i];S.players.push({bot:true,born:S.t,till:S.t+PERKS.robot.t,i,x:c.x,z:c.z,vx:0,vz:0,a:0,hold:null,dash:0,cool:0,work:-1,prog:0,step:0,look:'bot',mx:0,mz:0,act:false,dsh:false})}
 if(o.k==='waitlist')for(let s=Math.ceil(S.tau+.3);s<S.tau+sight()-.6&&n<4;s++)for(let l=0;l<4&&n<4;l++)if(isFree(l,s,1)){const b=add({lane:l,s,n:1,k:L.skills[l],ch:'list',state:'come',self:true,x:L.door[0],z:L.door[1]-n*.05});b.at=S.t;b.delay=0;n++}
 S.reel.push(o.k);ev('take',{k:o.k,x:o.x,z:o.z,n,i:S.reel.length-1});if(S.reel.length>=3){const m=match();S.x=PAYS[m].x;S.spin=S.jackpots?3.4:4.4;ev('jackpot',{m})}}
const match=()=>Math.max(1,...S.reel.map(k=>S.reel.filter(q=>q===k).length));
const fullness=()=>S.full+S.empty?S.full/(S.full+S.empty):1;

/* a front desk that plays by itself: behind the title, and for checking the balance */
const brain={};
function bot(p,lag=.12,far=true){
 const b=brain[p.i]??={w:0,id:0};p.mx=p.mz=0;b.w-=1/60;if(p.work>=0)return;const L=lev();let tx,tz;
 if(p.hold){const P=places(p.hold).sort((a,c)=>a.s-c.s||hyp(a.x-p.x,a.z-p.z)-hyp(c.x-p.x,c.z-p.z)),g=P[0];
  if(!g){if(b.w<=0){p.act=true;b.w=1}return}
  const q=target(p);if(q&&(q.s===g.s||!far)&&(far||!q.far)){if(b.w<=0){p.act=true;b.w=lag*2}else if(!q.far)return}tx=g.x;tz=clamp(g.z,L.z0+1,L.z1)}
 else{const mates=S.players.filter(q=>q!==p).map(q=>brain[q.i]&&brain[q.i].id);
  const o=S.req.filter(r=>!mates.includes(r.id)&&!r.by&&(r.ch!=='door'||r.in>=1)&&places(r).length).map(r=>{const c=r.ch==='door'?r:L.chans.find(c=>c.k===r.ch),d=hyp(c.x-p.x,c.z-p.z);return{r,c,v:places(r)[0].s-S.tau+d*.45+r.left*.12-r.n*.5-(r.vip?1:0)}}).sort((a,c)=>a.v-c.v)[0];
  const near=p.bot?[]:S.items.filter(i=>hyp(i.x-p.x,i.z-p.z)<5),it=near.find(i=>S.reel.includes(i.k))||near[0];
  if(it&&(!o||hyp(it.x-p.x,it.z-p.z)<2.5)){tx=it.x;tz=it.z;b.id=0}
  else if(o){b.id=o.r.id;tx=o.c.x;tz=o.c.z;if(hyp(tx-p.x,tz-p.z)<1.1){if(b.w<=0){p.act=true;b.w=lag*2}return}}
  else{b.id=0;return}}
 let dx=tx-p.x,dz=tz-p.z,l=hyp(dx,dz)||1;if(l<.12)return;dx/=l;dz/=l;
 for(const q of S.book)if(q.state==='ride'){const ox=q.x-p.x,oz=q.z-p.z,k=ox*dx+oz*dz;if(k>0&&k<1.5&&k<l){const s=ox*dz-oz*dx;if(Math.abs(s)<.66){const g=(.66-Math.abs(s))/.66*1.7*(s>0?-1:1);dx+=g*dz;dz-=g*dx}}}
 l=hyp(dx,dz)||1;p.mx=dx/l;p.mz=dz/l}
const STARS={1:[5000,10000,15000],2:[8000,13500,18500]};
if(typeof module!=='undefined')module.exports={STARS,newGame,update,bot,get S(){return S},brain,LEVELS,SLOTS,fullness};
