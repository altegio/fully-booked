// The rules without a browser: node --test tests/*.test.js
const test=require('node:test'),assert=require('node:assert/strict');
const g=require('../site/game.js');
const shift=(layout,n,lag)=>{g.newGame(layout,n,null,true);for(let k=0;k<4;k++)g.brain[k]={w:0,id:0};let steps=0;
  while(g.S.on){if(lag)for(const p of g.S.players)if(!p.bot)g.bot(p,lag);g.update(1/60);g.S.ev.length=0;assert.ok(++steps<60*600,'the shift never ends')}
  return{money:g.S.money,full:g.fullness(),jackpots:g.S.jackpots}};
const median=a=>a.sort((x,y)=>x-y)[a.length>>1];
const runs=(layout,n,lag,N=15)=>Array.from({length:N},()=>shift(layout,n,lag));

for(const layout of['wide','tall']){
  test(`${layout}: doing nothing earns no star`,()=>{assert.ok(median(runs(layout,1,0).map(r=>r.money))<g.STARS[1][0])});
  test(`${layout}: active play reaches two stars and the autopilot`,()=>{const r=runs(layout,1,.3);
    assert.ok(median(r.map(x=>x.money))>=g.STARS[1][1]);assert.ok(median(r.map(x=>x.jackpots))>=1);assert.ok(r.every(x=>x.full>0&&x.full<=1))});
  test(`${layout}: a two-player shift also runs to the end`,()=>{assert.ok(median(runs(layout,2,.3,6).map(r=>r.money))>=g.STARS[2][0])});
}
