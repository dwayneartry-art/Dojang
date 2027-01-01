# Presses every button on every screen, each from a clean start, and reports errors, dead buttons and unexpected jumps.
#   python3 test/crawl.py [ko-en|es-ko|id-en ...]
import asyncio,json,subprocess,sys,time,re
from playwright.async_api import async_playwright
now=int(time.time()*1000);D=864e5;d=lambda n:time.strftime('%Y-%m-%d',time.localtime(time.time()-n*86400))
PH={'ko':(('뭐 먹고 싶어?','치킨 먹고 싶어'),('봉투 필요하세요?','아니요, 괜찮아요'),'진짜 배고파'),'es':(('¿Qué quieres comer?','Quiero comer pollo'),('¿Necesita una bolsa?','No, gracias'),'Tengo mucha hambre'),'id':(('Mau makan apa?','Mau ayam'),('Perlu kantong?','Nggak usah, makasih'),'Aku lapar banget'),'ja':(('何食べたい？','チキンが食べたい'),('袋は要りますか？','いいえ、大丈夫です'),'すごくお腹すいた')}
ME={'en':('What do you want to eat?','I want chicken','Do you need a bag?','No, thank you',"I'm really hungry"),'ko':('뭐 먹고 싶어?','치킨 먹고 싶어','봉투 필요하세요?','아니요, 괜찮아요','진짜 배고파')}
def seed(lang,mine):
    (a,b,h),m=PH[lang],ME[mine];w=lambda x:[[y,'·'] for y in x.split()]
    it=lambda i,s,k,e,rk,re_,l:dict(id=i,side=s,line=l,label=e if s=='hear' else re_,ko=k,en=e,words=w(k),reply=dict(ko=rk,en=re_,words=w(rk)))
    I=[it('eat','hear',a[0],m[0],a[1],m[1],'l0'),it('hungry','say','','',h,m[4],'l1'),it('bag','hear',b[0],m[2],b[1],m[3],'l2')]
    L=lambda i,who,ko,en,said:dict(id=f'l{i}',t=now,who=who,spk='1' if who=='them' else '0',ko=ko,en=en,said=said,words=w(ko),a=i*2000,b=i*2000+1500)
    C=[dict(id=f'c{n}',t=now-n*D/2,updated=now,title=f'Chat {n}',topic='food',summary='A chat.',done=n!=3,rec=None,items=I,lines=[L(0,'them',a[0],m[0],'ko'),L(1,'me',h,m[4],'en'),L(2,'them',b[0],m[2],'ko'),L(3,'me',b[1],m[3],'ko')]+[L(k,'them' if k%2 else 'me',a[k%2],m[k%2],'ko') for k in range(4,16)]) for n in range(1,8)]
    pre='' if lang=='ko' else lang+'.'
    o={pre+'convos':{c['id']:c for c in C},pre+'cards':{'eat':dict(id='eat',step=2,due=0,ok=1)},pre+'asks':{'a1':dict(id='a1',q=m[4],ko=h,en=m[4],words=[],n=1,updated=now)},pre+'me':{'me':dict(id='me',days={d(i):60 for i in range(4)},log={d(0):dict(rec=1)})},pre+'ask':[dict(who='me',t='x'),dict(who='him',t='Here you go.',cards=[dict(ko=h,en=m[4],note='casual',words=w(h)),dict(ko=a[1],en=m[1],note='',words=w(a[1])),dict(ko=b[1],en=m[3],note='',words=[])])],
     pre+'course':{'course':dict(id='course',updated=now,**{'from':7},units=[dict(id='u1',title='Dinner',goal='Say what you want.',icon='food',pattern=dict(name=a[1],how='Say it.',examples=[dict(ko=a[1],en=m[1])]),items=['eat','hungry','bag'],extra=[])])},
     'keys':dict(soniox='x',claude='x'),'v3':1,'set':dict(rr=True,partner='Mina',toured=True,stay=True,skipvoice=True,path='mine',place=False,clips=True,lang=lang,mine=mine)}
    return o
def reply(p,lang,mine):
    (a,b,h),m=PH[lang],ME[mine];K,E=('ko','en') if (lang,mine)==('ko','en') else ('target','meaning')
    if 'interpret live' in p:
        rows=re.findall(r'^(\d+)\|(.*)<NEW>',p,re.M);return dict(lines=[{'i':int(i),'who':'me','said':'other' if '|other (' in r else K if f'|{K}|' in r else E,K:h,E:m[4]} for i,r in rows],replies=[],fix=[],words=[],about='food')
    if 'their chat for looking up' in p:return {'text':'','cards':[{K:h,E:m[4],'note':'','words':[]}],'how':''}
    if 'practice friend' in p:return {'mine':{K:h,E:m[4],'better':'','betterMeaning':''},K:a[0],E:m[0],'mood':'happy','hints':[{K:a[1],E:m[1]}]}
    if 'transcript to learn from' in p:return dict(lines=[])
    if 'course' in p and 'units' in p:return dict(units=[])
    if 'worth learning' in p:return dict(title='Dinner talk',topic='food',summary='Food.',items=[])
    return {}
H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
SCREENS={'home':"go('listen')",'ask':"go('ask')",'ask-how':"go('ask');howSheet()",'log':"go('log')",'chat':"go('log','c1')",'chat-study':"go('log','c1');act.part({k:'study'})",'chat-del':"go('log','c1');act.del()",'chat-line':"go('log','c1');flip('l0')",'chat-who':"go('log','c1');flipWho('l1')",'learn':"go('learn');act.path({k:'mine'})",'basics':"go('learn');act.path({k:'basics'})",'unit':"go('learn');act.unit({id:'u1'})",'unit-basic':"go('learn');act.unit({id:'basic-give'})",'item':"act.item({id:'eat'})",'settings':"openSet()",'settings@learn':"go('learn');openSet()",'prep':"prep('shop')",'cafe':"prep('cafe')",'feed':"feed()",'fed':"feed();eat([FD[0]])",'closet':"closet()",'talk':"talk()",'check':"check()",'tour':"tour(0)",'tour2':"tour(1)",'tour4':"tour(4)",'tourEnd':"tour(TOUR.length-1)",'live':"begin()",'demo':"demo()",'stamp':"recorded(30)",
 **{f'quiz-{s}':f"play([{{s:{s},it:trends().find(t=>t.id==='eat')}},{{s:1,it:trends().find(t=>t.id==='bag')}}],'x')" for s in(0,1,2,3)},'quiz-swap':"{const u=BASICS[0];play([{s:'w',u,i:0}],'x')}",'quiz-pattern':"{const u=units(trends())[0];play([{s:'p',u}],'x')}",'lesson':"act.today()"}
SIG="""()=>{const v=s=>{const e=document.querySelector(s);return e&&!e.hidden};return [location.hash.slice(1)||'listen',view.open||'',view.item||'',view.unit||'',v('#set')?'SET'+(document.querySelector('#s-partner')?'':'UP'):'',v('#play')?'PLAY':'',v('#live')?'LIVE':'',v('#who')?'WHO':'',v('#stamp')?'STAMP':''].join('/')}"""
async def main():
  pairs=[x for x in sys.argv[1:] if '-' in x] or ['ko-en','es-ko'];only=[x for x in sys.argv[1:] if '-' not in x or x in SCREENS]
  srv=subprocess.Popen(['python3','-m','http.server','8171','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6);bad=0;n=0
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    for pair in pairs:
     if not re.fullmatch(r'[a-z]+-[a-z]+',pair) or pair in SCREENS:continue
     lang,mine=pair.split('-');S=seed(lang,mine);sem=asyncio.Semaphore(4)
     async def visit(name,setup,pick=None):
      async with sem:
       c=await b.new_context(viewport=dict(width=390,height=844),permissions=['microphone','clipboard-read','clipboard-write'],locale='en-GB');g=await c.new_page();errs=[]
       g.on('pageerror',lambda e:errs.append(str(e)[:200]));g.on('console',lambda m:errs.append('console: '+m.text[:160]) if m.type=='error' and 'Failed to load' not in m.text and 'ERR_' not in m.text else None);navs=[];g.on('framenavigated',lambda f:navs.append(1))
       await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),lambda r:r.abort())
       async def cl(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(reply(json.loads(r.request.post_data)['messages'][0]['content'],lang,mine),ensure_ascii=False))]))
       await g.route('https://api.anthropic.com/**',cl);await g.route_web_socket('wss://stt-rt.soniox.com/**',lambda k:k.on_message(lambda m:k.send(json.dumps(dict(tokens=[],finished=True))) if m=='' else None))
       try:
        js=open('www/app.js').read();js=js.replace('const boot = d =>','window.__t = { act, FD, TOUR, trends, units, basics, BASICS, view: () => view, live: () => L, ls }; const boot = d =>',1);await g.route('**/app.js*',lambda r:r.fulfill(status=200,content_type='text/javascript',body=js));await g.goto('http://localhost:8171/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",S);await g.goto('http://localhost:8171/index.html');await g.wait_for_timeout(350)
        await g.evaluate('with(__t){'+setup+'}');await g.wait_for_timeout(450);navs.clear();before=await g.evaluate(SIG);html0=await g.evaluate("document.body.innerHTML.length+document.body.innerText")
        btn=await g.evaluate("""()=>{const top=['#stamp','#show','#who','#set','#play','#live'].map(s=>document.querySelector(s)).find(e=>e&&!e.hidden)||document.body;return [...top.querySelectorAll('[data-a],summary,input[type=checkbox]')].filter(e=>!e.dataset.a?.match(/^x$/)).map((e,i)=>{const r=e.getBoundingClientRect();return {i,a:e.dataset.a||e.id||e.tagName,k:e.dataset.k||e.dataset.c||e.dataset.id||e.dataset.d||'',t:e.innerText.trim().slice(0,24),off:e.disabled||!r.width}})}""")
        if pick is None:
         wide=await g.evaluate("[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>392&&!e.closest('svg,.chips,.hints,.places')&&getComputedStyle(e).position!=='absolute'&&!e.closest('.conf')}).slice(0,2).map(e=>e.className||e.tagName)")
         return btn,errs,before,wide
        await g.evaluate("""i=>{const top=['#stamp','#show','#who','#set','#play','#live'].map(s=>document.querySelector(s)).find(e=>e&&!e.hidden)||document.body;top.querySelectorAll('[data-a],summary,input[type=checkbox]')[i].click()}""",pick['i']);await g.wait_for_timeout(500);await g.wait_for_load_state('load');await g.wait_for_timeout(700 if navs else 150);navs2=len(navs)+2;after=await g.evaluate(SIG);same=html0==await g.evaluate("document.body.innerHTML.length+document.body.innerText");return after,errs,before,same,navs2-2,await g.evaluate("document.querySelector('#toast')?.textContent||''")
       except Exception as e:return ('EXC '+str(e)[:200],errs,'',False,0,'') if pick else ([],errs+['EXC '+str(e)[:300]],'',[])
       finally:await c.close()
     names=[x for x in SCREENS if not only or x in only]
     for nm,(btns,errs,sig,wide) in zip(names,await asyncio.gather(*[visit(x,SCREENS[x]) for x in names])):
      if errs or wide:bad+=1;print(f'!! {pair} {nm}: {errs} wide={wide}')
      seen=set();todo=[]
      for x in btns:
       k=(x['a'],x['k'] if x['a'] not in('item','open','speak','slow','words','flip','hearLine','clip','flipWho') else '')
       if x['off'] or k in seen:continue
       seen.add(k);todo.append(x)
      res=await asyncio.gather(*[visit(nm,SCREENS[nm],x) for x in todo]);n+=len(todo);out=[]
      for x,(after,er,bf,same,nav,toast) in zip(todo,res):
       tag=f"{x['a']}{':'+x['k'] if x['k'] else ''}";f=''
       if er or after.startswith('EXC'):f+=f' ERROR {er} {after if after.startswith("EXC") else ""}';bad+=1
       if same and not toast and x['a'] not in('speak','slow','hearLine','clip','cue','plBack'):f+=' (nothing changed)'
       if after!=bf:f+=f' -> {after}'
       if nav>0:f+=' [restarted]'
       if toast:f+=f' «{toast}»'
       if f:out.append(tag+f)
      print(f'{pair} {nm} [{sig}] {len(todo)} buttons: '+'; '.join(out),flush=True)
    await b.close()
  finally:srv.kill()
  print('PRESSED',n,'PROBLEMS',bad)
asyncio.run(main())
