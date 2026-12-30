# Pictures of the main screens with a realistic amount of data, at phone size.
import asyncio,json,os,subprocess,sys,time
from playwright.async_api import async_playwright
now=int(time.time()*1000);D=864e5
def L(i,who,ko,en,said='ko',**k):return dict(id=f'l{i}',t=now,who=who,spk='1' if who=='them' else '0',ko=ko,en=en,said=said,words=k.get('w',[]),**{x:y for x,y in k.items() if x!='w'})
def I(id,side,ko,en,rko,ren,w,rw,line=''):return dict(id=id,side=side,line=line,label=en if side=='hear' else ren,ko=ko,en=en,words=w,reply=dict(ko=rko,en=ren,words=rw))
eat=I('what-eat','hear','뭐 먹고 싶어?','What do you want to eat?','치킨 먹고 싶어','I want to eat chicken',[['뭐','what'],['먹고 싶어','want to eat']],[['치킨','chicken'],['먹고 싶어','want to eat']],'l0')
hungry=I('hungry','say','',"I'm really hungry",'진짜 배고파',"I'm really hungry",[],[['진짜','really'],['배고파',"I'm hungry"]],'l1')
beer=I('beer','say','',"Just one beer, I have work tomorrow",'한 잔만, 내일 일 있어','Just one, I have work tomorrow',[],[['한 잔만','just one glass'],['내일','tomorrow'],['일 있어','I have work']])
bag=I('bag','hear','봉투 필요하세요?','Do you need a bag?','아니요, 괜찮아요',"No, I'm fine",[['봉투','bag'],['필요하세요','do you need']],[['아니요','no'],['괜찮아요',"it's fine"]])
card=I('card','say','','Can I pay by card?','카드 돼요?','Can I pay by card?',[],[['카드','card'],['돼요','does it work']])
C=[dict(id='c1',t=now-36e5,title='Deciding on dinner',topic='food',summary='You settled on chicken and one beer.',done=True,rec=None,items=[eat,hungry,beer],lines=[L(0,'them','뭐 먹고 싶어?','What do you want to eat?',w=eat['words']),L(1,'me','진짜 배고파',"I'm really hungry",'en',w=hungry['reply']['words']),L(2,'them','치킨 먹을까?','Shall we get chicken?'),L(3,'me','네, 좋아','Yes, good',better='응, 좋아',betterEn='Yeah, good',why='With a close friend, 응 is the casual yes. 네 sounds polite.')]),
 dict(id='c2',t=now-D,title='Buying toothpaste',topic='shop',summary='You bought toothpaste and turned down a bag.',done=True,rec=None,items=[bag,card,eat],lines=[L(0,'them','봉투 필요하세요?','Do you need a bag?'),L(1,'me','아니요, 괜찮아요',"No, I'm fine",'en')])]
co=dict(id='course',updated=now,**{'from':2},units=[dict(id='u1',title='Deciding what to eat',goal='Say what you fancy and agree on it.',icon='food',pattern=dict(name='-고 싶어: I want to',how='Put 고 싶어 after an action to say you want to do it. Add ? to ask a friend.',examples=[dict(ko='치킨 먹고 싶어',en='I want to eat chicken'),dict(ko='집에 가고 싶어',en='I want to go home')]),items=['what-eat','hungry','beer'],extra=[dict(id='x-any',side='say',label="Anything's good",ko='',en="Anything's good",words=[],reply=dict(ko='아무거나 좋아',en="Anything's good",words=[['아무거나','anything'],['좋아','is good']]))]),dict(id='u2',title='At the till',goal='Get through paying without switching to English.',icon='shop',pattern=None,items=['bag','card'],extra=[]),dict(id='u3',title='Making plans',goal='Say when you are free.',icon='time',pattern=None,items=[],extra=[dict(id='x-free',side='say',label='Are you free tomorrow?',ko='',en='Are you free tomorrow?',words=[],reply=dict(ko='내일 시간 있어?',en='Are you free tomorrow?',words=[]))])])
def d(n):t=time.localtime(time.time()-n*86400);return time.strftime('%Y-%m-%d',t)
seed=dict(convos={c['id']:{**c,'updated':now} for c in C},cards={'hungry':dict(id='hungry',step=2,due=0,ok=0)},course={'course':co},me={'me':dict(id='me',days={d(0):44,d(1):90,d(2):60},log={d(0):dict(rec=1,say=2)})},keys=dict(soniox='x',claude='y'),v3=1,voice=dict(n=100),set=dict(rr=True,partner='',toured=True,path='mine',dark=False))
async def claude(r):
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    p=json.loads(r.request.post_data)['messages'][0]['content'];first='you start' in p;P.append(p)
    o=dict(mine=dict(ko='치킨 먹었어',en='',better='',betterEn=''),ko='안녕! 오늘 뭐 먹었어?' if first else '와, 맛있겠다! 누구랑 먹었어?',en='Hi! What did you eat today?' if first else 'Ooh, sounds tasty! Who did you eat with?',mood='happy',hints=[dict(ko='치킨 먹었어',en='I had chicken'),dict(ko='아직 안 먹었어',en="I haven't eaten yet")])
    await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(o,ensure_ascii=False))]))
P=[]
VOX=[]
async def soniox(r): # stand-in for the voice service: a list of voices, and a short tone for every phrase
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    if 'shared-voices' in r.request.url:return await r.fulfill(headers=H,json=dict(voices=[dict(id='Emma',gender='female',age='young',accent='british',description='Offhand British delivery',use_case=['conversational'],style=['bright']),dict(id='Sora',gender='female',age='old',accent='korean',description='Slow, grandmotherly Korean voice',use_case=['narration'],style=['calm']),dict(id='Jiwoo',gender='female',age='young',accent='korean',description='Warm young Seoul voice, easy and natural',use_case=['conversational'],style=['warm','friendly'])],next_page_cursor=None))
    if VOXFAIL['on']:return await r.fulfill(status=VOXFAIL['on'],headers=H,json={})
    VOX.append((json.loads(r.request.post_data),r.request.headers.get('authorization')));import wave,io,struct,math
    b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(b''.join(struct.pack('<h',int(6000*math.sin(i/9))) for i in range(9600)));w.close();await r.fulfill(headers=H,content_type='audio/mpeg',body=b.getvalue())
VOXFAIL={'on':0}
async def fonts(r):
    u=r.request.url
    if 'googleapis' in u:return await r.fulfill(headers={'access-control-allow-origin':'*'},content_type='text/css',body=open('/tmp/fonts/all.css').read().replace('/tmpfonts/','https://fonts.gstatic.com/') if os.path.exists('/tmp/fonts/all.css') else '')
    a,b=u.split('gstatic.com/')[1].split('/',1);f=f'/tmp/fonts/node_modules/@fontsource/{a}/files/{b}'
    await r.fulfill(headers={'access-control-allow-origin':'*'},body=open(f,'rb').read(),content_type='font/woff2') if os.path.exists(f) else await r.abort()
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8126','-d','www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(.7)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    for mode,h in (('light',780),('dark',640)):
     c=await b.new_context(viewport={'width':390 if h>700 else 360,'height':h},device_scale_factor=1.5,color_scheme=mode,permissions=['microphone'],reduced_motion='reduce' if 'still' in sys.argv else 'no-preference');pg=await c.new_page();errs=[]
     pg.on('pageerror',lambda e:errs.append(str(e)));await pg.route('https://fonts.*/**',fonts);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/v1/shared-voices**',soniox);await pg.route('https://tts-rt.soniox.com/**',soniox)
     seed['set']['dark']=mode=='dark'
     await pg.add_init_script(f"if(!localStorage['dj.v3'])Object.entries({json.dumps(seed,ensure_ascii=False)}).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))")
     n=[0]
     async def shot(k):
       await pg.wait_for_timeout(350);await pg.screenshot(path=f'/tmp/k_{mode}_{k}.png');o=await pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.conf,.tray,.places,svg')}).slice(0,3).map(e=>e.className+' '+e.textContent.slice(0,30))")
       if o:print('OVERFLOW',mode,k,o)
     async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
     await pg.goto('http://localhost:8126/index.html');await pg.wait_for_timeout(900);await shot('home');await tap('poke');await shot('poke')
     await tap('tab','[data-k="log"]');await shot('log');await tap('open');await shot('chat');await tap('part','[data-k="study"]');await shot('chatlearn')
     await tap('tab','[data-k="learn"]');await shot('learn');await pg.evaluate("document.querySelector('#view').scrollTop=1e5");await shot('learn2');await tap('unit');await shot('unit');await pg.evaluate("document.querySelector('#view').scrollTop=1e5");await shot('unit2')
     await tap('studyUnit');await shot('pattern');await tap('seen');seen=set();done=False
     for i in range(60):
       s=await pg.evaluate("document.querySelector('#play header .sub')?.textContent||document.querySelector('#play .combo')?.textContent||''");kind='hear' if await pg.locator('[data-a="opt"]').count() else 'build' if await pg.locator('[data-a="put"]').count() else 'mem' if await pg.locator('[data-a="reveal"]').count() else 'say' if await pg.locator('#play [data-a="g"][data-ok="0"]').count() else 'end'
       if kind=='end':break
       if kind not in seen:await shot('q_'+kind)
       if kind=='hear':
         await tap('opt')
         if 'hear' not in seen:await shot('q_hear_over')
         await pg.locator('#play footer [data-a="g"]').click()
       elif kind=='build':
         if 'build' not in seen:
           await tap('giveUp');await shot('q_build_over')
         else:
           goal=await pg.evaluate("''");await tap('giveUp')
         await pg.locator('#play footer [data-a="g"]').click()
       elif kind=='mem':
         await tap('reveal')
         if 'mem' not in seen:await shot('q_mem_over')
         await tap('g','[data-ok="1"]')
       else:await tap('g','[data-ok="1"]')
       seen.add(kind)
     await shot('finish');await tap('closePlay');await tap('tab','[data-k="ask"]');await tap('talk');await pg.wait_for_timeout(600);await shot('talk');await tap('closePlay')
     await tap('tab','[data-k="listen"]');await tap('openSet');await pg.evaluate("document.querySelector('#set section').scrollTop=1e5");await shot('set');await tap('closeSet');await tap('tab','[data-k="listen"]');await tap('begin');await pg.wait_for_timeout(300);await shot('live')
     print(mode,'steps seen',sorted(seen),'errors',errs);await c.close()
  finally:srv.kill()
asyncio.run(main())
