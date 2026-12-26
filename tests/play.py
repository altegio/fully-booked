import asyncio,base64
from playwright.async_api import async_playwright
import os
URL=os.environ.get('GAME_URL','http://127.0.0.1:8091/')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':960,'height':560});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        E=pg.evaluate
        await pg.goto(URL);await pg.wait_for_selector('#load',state='detached',timeout=30000)
        await pg.click('#solo');await pg.wait_for_timeout(200)
        run="(n)=>{for(let i=0;i<n;i++)update(1/60);gameTest.frame(1/60)}"
        # answer the phone with the real key
        await E("()=>{while(!S.req.some(r=>r.ch==='call'))update(1/60);const p=S.players[0];p.x=-5;p.z=-1.2;gameTest.frame(.016)}")
        print('first ask',await E("S.req.map(r=>r.ch+':'+r.k+r.n)"),'button',await E("aim(S.players[0]).k"));await pg.screenshot(path='k1.png')
        await pg.keyboard.press('Space');await E(run,80);print('holding',await E("S.players[0].hold&&S.players[0].hold.k"))
        await E("()=>{const p=S.players[0],P=places(p.hold),q=P[1]||P[0];p.x=q.x;p.z=q.z;gameTest.frame(.016);gameTest.frame(.016)}");print('would',await E("aim(S.players[0]).k"));await pg.screenshot(path='k2.png')
        n=await E("S.made");await pg.keyboard.press('Space');await E(run,3);print('booked',n,'->',await E("S.made"));await E(run,300);print('client state',await E("S.book.filter(b=>b.ch==='call').map(b=>b.state)"))
        # walk-in: pick up and throw from outside the lanes
        await E("()=>{S.req.length=0;S.next=99;S.req.push({id:9001,ch:'door',k:'cut',n:1,vip:true,p:90,left:15,max:15,look:face(true),by:0,spot:0,x:-5.4,z:.2,a:0,in:1});const p=S.players[0];p.x=-4.6;p.z=.6;p.a=-1.5}")
        await pg.keyboard.press('Space');await E(run,2);await E("()=>{const p=S.players[0];p.x=-4.4;p.z=1.4;p.a=Math.PI/2;for(let i=0;i<4;i++)gameTest.frame(.02)}");print('walk-in in hands',await E("S.players[0].hold.ch"),'would',await E("aim(S.players[0]).k"));await pg.screenshot(path='k3.png')
        await pg.keyboard.press('Space');await E("()=>{for(let i=0;i<13;i++){update(1/60);gameTest.frame(1/60)}}");await pg.screenshot(path='k4.png');await E(run,40);print('thrown ->',await E("S.book.filter(b=>b.ch==='door').map(b=>b.state)"))
        await pg.keyboard.press('Escape');t=await E("S.t");await pg.wait_for_timeout(400);assert t==await E("S.t");await pg.click('#res');await pg.wait_for_timeout(500);assert await E("S.t")>t;print('pause ok')
        # helpers and leaving clients
        await E("()=>{for(const k of['online','waitlist'])take({k,x:0,z:0});gameTest.frame(.016)}");await E(run,120);print('after helpers',await E("[S.online>0,S.reel.length,S.book.filter(b=>b.ch==='list').length]"))
        d=await E("gamePoster({money:3905,pc:86,s:3,served:51,title:'x'}).then(c=>c.toDataURL('image/jpeg',.9))");open('poster.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        # two players
        await pg.keyboard.press('Escape');await pg.click('#quit');await pg.click('#duo');await pg.wait_for_timeout(200);x=await E("S.players[1].x");await pg.keyboard.down('ArrowLeft');await pg.wait_for_timeout(900);await pg.keyboard.up('ArrowLeft');print('P2',x,'->',await E("S.players[1].x"),'players',await E("S.n"));
        # a robot must not steal player two's keys, and must leave on time
        await E("()=>{S.items.length=0;S.nextItem=99;take({k:'robot',x:0,z:1});gameTest.frame(.016)}");x=await E("S.players[1].x");await pg.keyboard.down('ArrowRight');await pg.wait_for_timeout(500);await pg.keyboard.up('ArrowRight');print('P2 with robot',x,'->',await E("S.players[1].x"),await E("S.players.map(p=>p.bot?'robot':'human')"))
        await E("()=>{for(let i=0;i<60*17;i++)update(1/60);gameTest.frame(.016)}");print('robot gone',await E("S.players.length"))
        # full jackpot through the real loop: reels, autopilot, line, back to manual
        await E("()=>{S.items.length=0;S.nextItem=99;for(const k of['online','deposit','waitlist'])if(S.reel.length<3&&!S.spin)take({k,x:0,z:1})}");await pg.wait_for_timeout(300);await pg.add_style_tag(content='.pop,#shout.go{animation-play-state:paused!important;animation-delay:-.45s!important}');print('reels',await E("[S.spin>0,!document.getElementById('jack').hidden]"))
        await E("()=>{let g=0;while(!S.auto&&g++<400)update(1/60);let n=S.lines+2;g=0;while(S.lines<n&&g++<600)update(1/60);S.ev=S.ev.filter(e=>e.e==='line').slice(-1);gameTest.frame(.016);gameTest.frame(.1);gameTest.hold=true}");await pg.wait_for_timeout(350);await pg.screenshot(path='k5.png',timeout=60000)
        await E("()=>{gameTest.hold=false;let g=0;while(S.auto&&g++<900)update(1/60);gameTest.frame(.016)}");await pg.wait_for_timeout(300);print('after',await E("[S.auto,S.reel.length,document.getElementById('game').className,S.jackpots]"));print('errors',errs);await b.close()
asyncio.run(main())
