# The chat, the basics, quick prep, the age check and the tour, in light and on a small dark phone.
import asyncio,json,subprocess,sys,re
from playwright.async_api import async_playwright
src=open('test/look.py').read().split('async def main')[0];g={};sys.argv=['x'];exec(src,g);seed=g['seed'];P=[];MODE={'fail':False}
ANS={'hungry':{'text':'','cards':[{'ko':'배고파요','en':"I'm hungry",'note':'','words':[]}],'how':''},
 'and with a friend?':{'text':'Drop the 요 with close friends.','cards':[{'ko':'배고파','en':"I'm hungry",'note':'with close friends','words':[]}],'how':''},
 'from now on add an example':{'text':'','cards':[],'how':'When I type a word, give me the Korean and one short example.'},
 "I'm going into a bakery":{'text':'Ask the price first, then pay.','cards':[{'ko':'이거 얼마예요?','en':'How much is this?','note':'','words':[['이거','this'],['얼마예요?','how much is it?']]},{'ko':'이거 두 개 주세요','en':'Two of these, please','note':'','words':[['이거','this'],['두 개','two'],['주세요','please']]},{'ko':'포장해 주세요','en':'To go, please','note':'','words':[]},{'ko':'카드로 할게요','en':"I'll pay by card",'note':'','words':[]}],'how':''}}
async def claude(r):
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    b=json.loads(r.request.post_data);p=b['messages'][0]['content']
    if 'their chat for looking up' not in p:return await g['claude'](r)
    P.append((b['model'],p));assert 'not the editor' in p and 'first card is always exactly what they asked for' in p and 'word for word' in p,'the ask prompt lets Claude change their words';q=re.findall(r'learner: (.*)',p)[-1]
    if MODE['fail']:return await r.fulfill(status=529,headers=H,json={})
    await asyncio.sleep(.25);await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(ANS[q],ensure_ascii=False))]))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8129','-d','www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(.7)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    for mode,w,h in (('light',390,780),('dark',360,640)):
     c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,color_scheme=mode,permissions=['microphone']);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));await pg.route('https://fonts.*/**',g['fonts']);await pg.route('https://api.anthropic.com/**',claude)
     sd={**seed,'set':dict(rr=True,partner='',dark=mode=='dark')};await pg.add_init_script(f"if(!localStorage['dj.v3'])Object.entries({json.dumps(sd,ensure_ascii=False)}).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))")
     async def shot(k):
       await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/a_{mode}_{k}.png');o=await pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.conf,.tray,.places,svg')}).slice(0,3).map(e=>e.className+' '+e.textContent.slice(0,30))")
       if o:print('OVERFLOW',mode,k,o)
     async def tap(a,x='',n=0):await pg.locator(f'[data-a="{a}"]{x}').nth(n).click()
     async def say(t):await pg.fill('#askin',t);await pg.press('#askin','Enter');await pg.wait_for_timeout(500)
     await pg.goto('http://localhost:8129/index.html');await pg.wait_for_timeout(700)
     for i in range(8):
       await shot(f'tour{i}')
       if i==5:await tap('swap','',1);print('swap in tour:',(await pg.inner_text('#play #swap .hero')).replace('\n',' | '))
       if i<7:await tap('tourGo','[data-d="1"]')
     await tap('tourCheck');await shot('check')
     for i in range(3):
       if i==1:await tap('reveal');await shot('check_over');await tap('g','[data-ok="0"]')
       else:await tap('reveal');await tap('g','[data-ok="1"]')
     for i in range(12):
       if await pg.locator('#play .fin').count():break
       await tap('reveal');await tap('g','[data-ok="0"]')
     await shot('check_end');print('after check:',(await pg.inner_text('#play .fin')).replace('\n',' | '));await tap('checkDone');await shot('basics');await pg.evaluate("document.querySelector('#view').scrollTop=1e5");await shot('basics2');print('came up:',re.findall(r'Came up \d+× for you',await pg.inner_text('.trail')))
     await tap('unit','[data-id="basic-friends"]');await shot('bunit');await tap('studyUnit');await shot('pattern');await pg.locator('#play [data-a="swap"]').nth(3).click();print('swap in lesson:',(await pg.inner_text('#play #swap .hero')).replace('\n',' | '));await tap('seen');kinds=[]
     for i in range(60):
       if await pg.locator('#play .fin').count():break
       if await pg.locator('[data-a="optW"]').count():
         if 'w' not in kinds:await shot('swapq')
         await pg.evaluate("0");await tap('optW');
         if 'w' not in kinds:await shot('swapq_over');kinds.append('w')
         await pg.locator('#play footer [data-a="g"]').click()
       elif await pg.locator('[data-a="giveUp"]').count():await tap('giveUp');await pg.locator('#play footer [data-a="g"]').click()
       else:
         if await pg.locator('[data-a="reveal"]').count():await tap('reveal')
         await tap('g','[data-ok="1"]')
     await shot('bfin');await tap('closePlay');await tap('tab','[data-k="listen"]');await shot('home');await pg.evaluate("document.querySelector('#view').scrollTop=1e5");await shot('home2');await tap('prep','[data-k="shop"]');await shot('prep');await pg.evaluate("document.querySelector('#play section').scrollTop=1e5");await shot('prep2');await tap('prepGo');await pg.wait_for_timeout(200);print('prep lesson steps',await pg.evaluate("document.querySelector('#play header .sub').textContent"));await tap('closePlay')
     for k in ('cafe','food','taxi','pharmacy'):await tap('prep',f'[data-k="{k}"]');await tap('closePlay')
     await pg.evaluate("document.querySelector('#view').scrollTop=0");await tap('askWith');await shot('ask0');await say('hungry');await shot('ask1');await tap('learnAsk');await say('and with a friend?');await shot('ask2');print('model',P[-1][0],'| earlier turn sent',"배고파요 = I'm hungry" in P[-1][1],'| style sent','No explanations unless I ask' in P[-1][1],'| last chat sent','Deciding on dinner' in P[-1][1])
     await say('from now on add an example');await shot('ask3');print('style now:',await pg.inner_text('.howbtn b'),'|',await pg.evaluate("JSON.parse(localStorage['dj.set']).how"));await say("I'm going into a bakery");await shot('ask4');print('new style sent','one short example' in P[-1][1]);await tap('askDrill','',0);await shot('askdrill');await tap('closePlay')
     print('saved',await pg.evaluate("Object.values(JSON.parse(localStorage['dj.asks'])).map(a=>a.ko)"));MODE['fail']=True;await say('water');print('Claude down, known word:',(await pg.locator('.him2').last.inner_text()).replace('\n',' | ')[:80]);await say('quantum');await shot('askfail');print('unknown:',(await pg.locator('.alog .note').last.inner_text()).replace('\n',' | '));MODE['fail']=False
     await tap('howSheet');await shot('how');await tap('howPick','[data-i="0"]');await pg.locator('#howform .btn.red').click();print('style back:',await pg.inner_text('.howbtn b'))
     await pg.reload();await pg.wait_for_timeout(600);print('after reopening: tour again?',await pg.locator('.tour').count(),'chat kept',await pg.evaluate("JSON.parse(localStorage['dj.ask']).length"));await tap('tab','[data-k="learn"]');await tap('path','[data-k="mine"]');await pg.wait_for_timeout(400);await shot('mine')
     print(mode,'errors',errs);await c.close()
  finally:srv.kill()
asyncio.run(main())
