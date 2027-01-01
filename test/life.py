# Ttogi's life: newborn, hungry at lunchtime and fed out loud, first birthday pick, clothes, New Year, coming back after days away. python3 test/life.py [lang ...]
import asyncio,json,re,subprocess,sys,wave
import numpy as np
from datetime import datetime
from playwright.async_api import async_playwright
n=np.random.default_rng(0).normal(0,300,16000*20).astype('<i2')
with wave.open('/tmp/life.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(n.tobytes())
SAYF=dict(ko='음 라면 주세요',ja='ラーメンください',yue='食麵啦',vi='bánh mì',th='กล้วยครับ',id='nasi',en='some bread please',es='un huevo',fr='une pomme',it='la mela',de='ein Brot bitte',pt='pão')
GOT=dict(ko='라면',ja='ラーメン',yue='麵',vi='bánh mì',th='กล้วย',id='nasi',en='bread',es='huevo',fr='pomme',it='mela',de='Brot',pt='pão')
def day(ts):return datetime.fromtimestamp(ts/1000).strftime('%Y-%m-%d')
def seed(now,words=0,recs=0,food=0,xp=20,**me):
    t0=now-86400000
    C={f'k{i}':dict(id=f'k{i}',t=t0-i*3600000,title=f'Chat {i}',topic='food' if i<food else 'talk',lines=[dict(id=f'a{i}',who='me',said='ko',ko=' '.join('가나다라마바사아자차카타파하'[j%14]+'거너더러머버서어저처커터퍼허'[j//14%14]+'고노도로모보소오조초코토포호'[(j//196)%14] for j in range(words)) if i==0 else '안녕',en='hi'),dict(id=f'b{i}',who='them',ko='안녕',en='hi')],items=[],done=True) for i in range(recs)}
    return {'dj.convos':C,'dj.me':{'me':dict(id='me',days={day(t0):xp},**me)}}
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8161','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/life.wav']);errs=[]
        async def page(at,store,lang='ko',say=''):
            c=await b.new_context(viewport=dict(width=390,height=800),device_scale_factor=1.5,permissions=['microphone']);g=await c.new_page();g.on('pageerror',lambda e:errs.append(str(e)));await g.clock.install(time=at)
            await g.route('https://fonts.googleapis.com/**',lambda r:r.abort());await g.route('https://api.*/**',lambda r:r.abort());await g.route('https://tts-rt.soniox.com/**',lambda r:r.abort())
            async def ws(k):
                st=dict(b=0,sent=0)
                def on(m):
                    if isinstance(m,str):
                        if m=='':k.send(json.dumps(dict(tokens=[],finished=True)))
                        return
                    st['b']+=len(m)
                    if not st['sent'] and st['b']>12000:st['sent']=1;k.send(json.dumps(dict(tokens=[dict(text=say+'.',start_ms=100,end_ms=600,is_final=True,speaker='1',language='zh' if lang=='yue' else lang,translation_status='original')])))
                k.on_message(on)
            await g.route_web_socket('wss://stt-rt.soniox.com/**',ws)
            base={'dj.keys':dict(soniox='k'),'dj.set':dict(rr=True,toured=True,stay=True,skipvoice=True,skipclaude=True,place=False,lang=lang,mine='en' if lang!='en' else 'es'),'dj.v3':1,**store}
            if lang!='ko':base={(k if k in('dj.keys','dj.set','dj.v3','dj.fed','dj.seen') else k.replace('dj.','dj.'+('en-es.' if lang=='en' else lang+'.'))):v for k,v in base.items()}
            await g.add_init_script('if(!localStorage["dj.set"]){const s=%s;for(const k in s)localStorage[k]=JSON.stringify(s[k])}'%json.dumps(base));await g.goto('http://localhost:8161/');await g.clock.run_for(700);return g
        async def shot(g,k):await g.screenshot(path=f'/tmp/li_{k}.png')
        ms=lambda s:int(datetime.fromisoformat(s).timestamp()*1000)
        aft,lunch,ny='2026-12-31T15:00:00','2026-12-31T12:20:00','2027-01-01T10:00:00'
        if len(sys.argv)<2:
            g=await page(aft,{});await shot(g,'new');print('newborn home:',await g.locator('.next.life').count(),'cards',await g.locator('.withhim .life').count(),'always there')
            for w in (3,260,1010,1700,2300):
                g=await page(aft,seed(ms(aft),w,2,pick='mic',age1=9));await shot(g,f'age{w}')
            g=await page(aft,seed(ms(aft),5,3));t=await g.locator('.next.life').inner_text();await shot(g,'pick');print('card:',t.replace('\n',' | '),'bubble:',(await g.inner_text('#hi')).replace('\n',' | '));await g.locator('.next.life').click();await g.clock.run_for(200);await shot(g,'pick2')
            await g.locator('[data-k="pencil"]').click();await g.clock.run_for(300);await shot(g,'picked');await g.locator('[data-a="closet"]').click();await g.clock.run_for(200);await shot(g,'closet');print('can wear:',await g.evaluate("[...document.querySelectorAll('.closet button:not([disabled])')].map(x=>x.dataset.k)"))
            await g.locator('.closet [data-k=""]').click();await g.locator('[data-a="closePlay"]').click();await g.reload();await g.clock.run_for(600);print('kept own clothes:',await g.evaluate("JSON.parse(localStorage['dj.me']).me.wear")=='')
            g=await page(aft,seed(ms(aft),260,6,5,pick='mic',age1=1,got=['scarf'],xp=600));t=await g.locator('.next.life').inner_text();print('earned:',await g.evaluate("JSON.parse(localStorage['dj.me']).me.got"),'card:',t.replace('\n',' | '));await shot(g,'earned')
            g=await page(ny,seed(ms(ny),260,2,pick='mic',age1=2));print('new year:',(await g.inner_text('#hi')).replace('\n',' | '));await shot(g,'ny');await g.locator('.life[data-a="feed"]').click();await g.clock.run_for(300);await shot(g,'nyfeed');print('new year soup:','떡국' in await g.inner_text('.feed'))
            g=await page(aft,{**seed(ms(aft),260,2,pick='mic',age1=2),'dj.seen':ms(aft)-4*86400000});await shot(g,'back1');await g.clock.run_for(2600);await shot(g,'back2');print('back:',(await g.inner_text('#hi')).replace('\n',' | '))
            g=await page(aft,seed(ms(aft),260,2,pick='mic',age1=2))
            for i in range(84):
                await g.mouse.click(5,790) if i%4==0 else None;await g.clock.run_for(15000)
            print('after 21 minutes he asks on the home screen, without covering it:',await g.locator('.feed').count(),await g.locator('.want[data-a="feed"]').count());await shot(g,'long');await g.locator('.life[data-a="feed"]').click();await g.clock.run_for(300);await g.locator('[data-a="feedEnd"]').first.click();await g.clock.run_for(300);print('and leaves you be:',await g.locator('.feed').count(),await g.locator('.want[data-a="feed"]').count())
        for L in (sys.argv[1:] or ['ko']):
            for say,want in ((SAYF[L],GOT[L]),('zzz qqq',None)):
                g=await page(lunch,seed(ms(lunch),5,2,pick='mic',age1=1),L,say);
                if L=='ko' and want:await shot(g,'lunch')
                await g.locator('.life[data-a="feed"]').click();await g.clock.run_for(300)
                if want:await shot(g,f'feed_{L}')
                await g.locator('[data-a="feedMic"]').click()
                for _ in range(12):await g.wait_for_timeout(120);await g.clock.run_for(400)
                ate=await g.locator('.feed .hero .ko').first.inner_text() if await g.locator('.feed .hero').count() else None
                if want:await shot(g,f'ate_{L}')
                else:print('   not a food:',ate,(await g.locator('.feed .note').inner_text()) if await g.locator('.feed .note').count() else '-')
                print(L,'said',say,'-> he ate',ate,'OK' if ate==want else 'WRONG')
        print('ERR',errs);await b.close()
    srv.kill()
asyncio.run(main())
