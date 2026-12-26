import asyncio
from playwright.async_api import async_playwright
V={'p780':(390,780),'p664':(390,664),'p600':(360,600),'land':(844,390),'tab':(820,1100)}
import os
URL=os.environ.get('GAME_URL','http://127.0.0.1:8091/')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for n,(w,h) in V.items():
            c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));E=pg.evaluate
            await pg.goto(URL);await pg.wait_for_selector('#load',state='detached',timeout=30000)
            await E("document.getElementById('solo').click()");await pg.wait_for_timeout(200)
            await E("()=>{S.nextItem=99;for(let i=0;i<360;i++){bot(S.players[0],.4);update(1/60)}S.ev.length=0;const p=S.players[0];p.hold=null;p.work=-1;p.x=0;p.z=S.layout==='tall'?3.4:2.6;p.vx=p.vz=0;S.reel=['robot'];S.money=12480;S.streak=6;S.req=[{id:S.id++,ch:'call',k:'cut',n:1,p:45,left:9,max:9,look:face(),by:0},{id:S.id++,ch:'wa',k:'nails',n:2,p:80,left:9,max:12,look:face(),by:0}];S.next=99;for(let i=0;i<14;i++)gameTest.frame(.05);gameTest.hold=true}")
            await pg.wait_for_timeout(150);await pg.screenshot(path=f't-{n}.png',timeout=60000)
            print(n,await E("""()=>{const R=i=>{const r=document.getElementById(i).getBoundingClientRect();return[r.left,r.top,r.right,r.bottom].map(Math.round)},hit=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],out=[];
              const ids=['cash','reels','clock','pause','coach','act','dash','stick'];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)if(hit(R(ids[i]),R(ids[j])))out.push(ids[i]+'×'+ids[j]);
              const g=document.getElementById('game').style;return{field:[70,Math.round(parseFloat(g.getPropertyValue('--fb')))],zone:Math.round(parseFloat(g.getPropertyValue('--zone'))),act:R('act'),overlaps:out}}"""),errs)
            await c.close()
        # real touches on one size: drag to walk, the base follows, a circle answers by itself, the button books
        c=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);pg=await c.new_page();E=pg.evaluate;errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_selector('#load',state='detached',timeout=30000);await E("document.getElementById('solo').click()");await pg.wait_for_timeout(200)
        cdp=await c.new_cdp_session(pg);T=lambda t,x=None,y=None:cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if x is None else [{'x':x,'y':y,'id':1}]})
        x0=await E("S.players[0].x");await T('touchStart',90,650);await T('touchMove',170,650);print('stick follows the thumb:',await E("document.getElementById('stick').style.left"));await pg.wait_for_timeout(500);x1=await E("S.players[0].x");print('walks right',round(x0,2),'->',round(x1,2))
        await T('touchMove',60,650);await pg.wait_for_function('S.players[0].mx<-.9',timeout=15000);print('turns at once, mx',await E("S.players[0].mx"));await T('touchEnd');await pg.wait_for_function('S.players[0].mx===0',timeout=15000);print('released, mx',await E("S.players[0].mx"),'stick inline',repr(await E("document.getElementById('stick').style.left")))
        await E("()=>{const c=lev().chans[1],p=S.players[0];S.req=[{id:S.id++,ch:'wa',k:'cut',n:1,p:45,left:15,max:17,look:face(),by:0}];S.next=99;p.hold=null;p.work=-1;p.x=c.x-.4;p.z=c.z}");await pg.wait_for_function('S.players[0].hold',timeout=40000);print('answered without a button:',await E("S.players[0].hold&&S.players[0].hold.ch"))
        await E("()=>{const p=S.players[0],q=places(p.hold)[0];p.x=q.x;p.z=q.z}");n=await E("S.made");await pg.tap('#act');await pg.wait_for_function('S.made>'+str(n),timeout=20000);print('booked by the button:',n,'->',await E("S.made"))
        await pg.tap('#pause');await pg.wait_for_timeout(200);await pg.tap('#side');await pg.screenshot(path='t-pause.png');await pg.tap('#res');await pg.wait_for_timeout(200);await E("()=>{gameTest.hold=true}");await pg.screenshot(path='t-lefty.png');print('lefty act',await E("Math.round(document.getElementById('act').getBoundingClientRect().left)"),errs)
        await b.close()
asyncio.run(main())
