import asyncio,json,os,subprocess,sys,wave
from playwright.async_api import async_playwright
pcm=open('/tmp/chat.pcm','rb').read();meta=json.load(open('/tmp/chat.json'))
with wave.open('/tmp/chat.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(pcm+b'\0'*64000)
TR=["Have you eaten, babe?","아직 아니요, 정말 배고파요.","What do you want to eat? Shall we get chicken?","Yes good, let's eat chicken","Shall we have beer too?","네, 하지만 하나만요, 내일 일이 있어요.","좋아요."]
def lang(t): return 'ko' if any('가'<=c<='힣' for c in t) else 'en'
def toks(i,final=True):
    m=meta[i];w=m['text'].split(' ');n=len(w);o=[];L=lang(m['text']);sp='1' if m['who']=='them' else '2'
    for k,x in enumerate(w):o.append(dict(text=(' ' if k else '')+x,start_ms=int(m['start']+(m['end']-m['start'])*k/n),end_ms=int(m['start']+(m['end']-m['start'])*(k+1)/n),is_final=final,speaker=sp,language=L,translation_status='original'))
    if final:o.append(dict(text=TR[i],is_final=True,speaker=sp,language='en' if L=='ko' else 'ko',source_language=L,translation_status='translation'))
    return o
log={'cfg':None,'bytes':0,'ai':[],'rest':[],'wav':0}
SLOWDROP='drop' in sys.argv
async def ws(sock):
    st={'b':0,'i':log.get('i',0),'p':-1};dropped=[False]
    def on(m):
        if isinstance(m,str):
            if m=='' : sock.send(json.dumps(dict(tokens=[],finished=True)));return
            j=json.loads(m)
            if 'model' in j:log['cfg']=j
            return
        st['b']+=len(m);log['bytes']+=len(m);ms=log['bytes']/32
        i=st['i']
        if i<len(meta) and ms>meta[i]['start']+500 and st['p']<i:st['p']=i;sock.send(json.dumps(dict(tokens=toks(i,False)[:2])))
        if i<len(meta) and ms>meta[i]['end']+250:sock.send(json.dumps(dict(tokens=toks(i))));st['i']=log['i']=i+1
    sock.on_message(on)
async def claude(r):
    b=json.loads(r.request.post_data);p=b['messages'][0]['content'];log['ai'].append((b['model'],p));import re
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    if 'interpret live' in p:
        L=[(int(a),w,s) for a,w,s in re.findall(r'^(\d+)\|(\S+)\|(\w+)\|.*<NEW>',p,re.M)]
        o=dict(lines=[dict(i=i,who=w,said=s,**({'ko':'아니 아직, 진짜 배고파'} if s=='en' and w=='me' and i==1 else {})) for i,w,s in L],replies=[dict(ko='치킨 먹자',en="Let's get chicken"),dict(ko='아무거나 좋아',en="Anything's good")])
    else:o=dict(title='Chicken and beer',summary='You decided on chicken and one beer.',lines=[dict(i=3,who='me',ko='네 좋아 치킨 먹자',en="Yes good, let's eat chicken",better='응 좋아, 치킨 먹자',betterEn='Yeah, chicken it is',why='응 is the casual yes.')],items=[dict(id='really-hungry',side='say',line=1,label="I'm really hungry",ko='',en="I'm really hungry",words=[],reply=dict(ko='진짜 배고파',en="I'm really hungry",words=[['진짜','really'],['배고파',"I'm hungry"]])),dict(id='what-eat',side='hear',line=2,label='What do you want to eat?',ko='뭐 먹고 싶어?',en='What do you want to eat?',words=[],reply=dict(ko='치킨 먹고 싶어',en='I want chicken',words=[]))])
    await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='thinking',thinking='x'),dict(type='text',text='Here:\n'+json.dumps(o,ensure_ascii=False))]))
async def rest(r):
    q=r.request;H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};log['rest'].append(q.method+' '+q.url.split('/v1/')[1])
    if q.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    if q.method=='DELETE':return await r.fulfill(status=204,headers=H)
    if 'norest' in sys.argv:return await r.abort()
    if q.url.endswith('/files'):log['wav']=len(q.post_data_buffer or b'');return await r.fulfill(headers=H,json=dict(id='f1'))
    if q.url.endswith('/transcript'):return await r.fulfill(headers=H,json=dict(tokens=[t for i in range(len(meta)) for t in toks(i)]))
    await r.fulfill(headers=H,json=dict(id='t1',status='completed'))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8124','-d','www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(.7)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/chat.wav%noloop','--autoplay-policy=no-user-gesture-required'])
    c=await b.new_context(viewport={'width':390,'height':760},device_scale_factor=1.5,permissions=['microphone']);pg=await c.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',rest)
    async def shot(k):
      await pg.screenshot(path=f'/tmp/n_{k}.png');w=await pg.evaluate('document.documentElement.scrollWidth')
      if w>390:print('OVERFLOW',k,w)
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    await pg.goto('http://localhost:8124/index.html');await pg.wait_for_timeout(400);await tap('tourEnd');await shot('setup');await tap('openSet');await shot('settings')
    await pg.fill('#k-soniox','test-key');await pg.fill('#k-claude','test-key2');await pg.fill('#s-partner','Mina');await tap('saveKeys');await pg.wait_for_timeout(200);await tap('closeSet');await shot('home')
    await tap('begin');await pg.wait_for_timeout(5200);await shot('live1');await pg.wait_for_timeout(5500);await shot('live2')
    await pg.wait_for_timeout(8500);await shot('live3')
    rows=await pg.evaluate("JSON.parse(localStorage['dj.live']).c.lines.map(x=>[x.who,x.said,x.ko,x.en])");good=[m['who'] for m in meta]
    print('LIVE who ok' if [r[0] for r in rows]==good else 'LIVE who BAD',*rows,sep='\n  ')
    await tap('endLive');await pg.wait_for_timeout(3500);await shot('stamp');await tap('hideStamp');await pg.wait_for_timeout(900);await shot('chat')
    v=await pg.evaluate("Object.values(JSON.parse(localStorage['dj.convos']))[0]");print('FINAL who','ok' if [l['who'] for l in v['lines']]==good else 'BAD','rec',v.get('rec'),v['title'],[i['id'] for i in v['items']],v['lines'][1])
    print('voice learned',await pg.evaluate("(v=>v&&[Math.round(Math.exp(v.p/v.pn))+'Hz',v.n])(JSON.parse(localStorage['dj.voice']||'null'))"))
    print('cfg',json.dumps(log['cfg'],ensure_ascii=False));print('rest',log['rest'],'wav bytes',log['wav']);print('ai',[a[0] for a in log['ai']])
    if 0:print('clip bytes',await pg.evaluate("new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const g=q.result.transaction('clips').objectStore('clips').getAll();g.onsuccess=()=>r(g.result.map(x=>x.byteLength))}})"))
    await pg.evaluate("document.querySelector('#view').scrollTop=9999");await shot('chat2')
    await tap('part','[data-k=study]');await tap('learnChat');seen={}
    for i in range(70):
      if await pg.locator('#play .fin').count():break
      t=await pg.locator('#play .coach .mean, #play .lead').first.inner_text()
      if t not in seen:seen[t]=1;await pg.wait_for_timeout(150);await shot('q%d'%len(seen))
      if await pg.locator('[data-a=opt]:not([disabled])').count():
        await pg.locator('[data-a=opt]',has_text='What do you want to eat?').click();await shot('qok')
      elif await pg.locator('[data-a=giveUp]').count():await tap('giveUp')
      elif await pg.locator('[data-a=reveal]').count():await tap('reveal')
      await pg.locator('[data-a=g]').last.click()
    print('lesson',list(seen));await shot('done');await tap('closePlay');await tap('tab','[data-k=listen]');await pg.wait_for_timeout(200);await shot('home2');await tap('tab','[data-k=learn]');await shot('learn')
    await pg.emulate_media(color_scheme='dark');await tap('tab','[data-k=listen]');await shot('dark')
    await tap('openSet');await pg.evaluate("document.querySelector('#set section').scrollTop=9999");await pg.locator('#set [data-a=demo]').click();await pg.wait_for_timeout(9000);await shot('demo');await pg.wait_for_timeout(15000);await shot('demochat')
    print('ERRORS',errs);await b.close()
  finally:srv.kill()
asyncio.run(main())
