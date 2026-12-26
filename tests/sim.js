const g=require('../site/game.js');
function go(layout,n,lag,miss,far,N=60){const r=[];for(let i=0;i<N;i++){g.newGame(layout,n,null,true);for(let k=0;k<4;k++)g.brain[k]={w:0,id:0};let s=g.S,slow=[0,0];
 while(s.on){for(const p of s.players){if(p.bot)continue;if(slow[p.i]>0){slow[p.i]-=1/60;p.mx=p.mz=0}else{g.bot(p,lag,far);if(Math.random()<miss/60)slow[p.i]=.8}}g.update(1/60);s.ev.length=0}
 const L=s.lost;r.push([s.money,g.fullness()*100,s.empty,L.call+L.wa+L.dm+L.door,s.lines,s.jackpots,s.byAuto,s.took,s.served,s.t])}
 const m=r.map(x=>x[0]).sort((a,b)=>a-b),av=k=>(r.reduce((t,x)=>t+x[k],0)/N).toFixed(1);console.log(layout.padEnd(5),n,'lag',lag,'miss',miss,'$',m[N*.1|0],m[N>>1],m[N*.9|0],'full%',av(1),'empty',av(2),'lost',av(3),'lines',av(4),'jackpots',av(5),'byAuto',av(6),'perks',av(7),'served',av(8),'sec',av(9))}
for(const l of['wide','tall'])for(const n of[1,2]){go(l,n,.1,.1,true);go(l,n,.3,.7,false);go(l,n,.5,1.2,false);go(l,n,.8,1.6,false)}
g.newGame('wide',1,null,true);while(g.S.on){g.update(1/60);g.S.ev.length=0}console.log('nobody',g.S.money,g.fullness().toFixed(2),g.S.lines);
