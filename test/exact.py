# Exactly what was heard: Claude may not change a word, it may only ask. Also spoken orders, resting in the quiet, dotted words, and the second listen as the last word.
import asyncio,json,re,subprocess,wave
import numpy as np
from playwright.async_api import async_playwright
SR=16000;n=np.random.default_rng(0).normal(0,8,SR*70)
def voice(a,b): # a buzzing voice, 150 Hz with overtones
    t=np.arange(int((b-a)*SR))/SR;y=sum(np.sin(2*np.pi*150*k*t)/k for k in range(1,12))*3000*(.6+.4*np.sin(2*np.pi*4*t));n[int(a*SR):int(a*SR)+len(y)]+=y
for a in (1,3,5,7,9):voice(a,a+1.2)
voice(30,32);voice(33,34)
with wave.open('/tmp/exact.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(np.clip(n,-32000,32000).astype('<i2').tobytes())
# session, ms of sound since the connection opened, speaker, language, words with how sure, translation
SAY=[(1,2300,'1','ko',[('나',.97),('안',.95),('갈래.',.9)],"I'm not going."),(1,4300,'1','ko',[('호랑이',.52),('가고',.95),('싶어.',.95)],'I want to go tiger.'),(1,6300,'2','en',[('I',.99),('is',.9),('hungry',.98)],'나는 배고파'),(1,8300,'1','ko',[('이상해.',.8)],"It's strange."),(1,10300,'1','ko',[('또',.9),('호랑이',.9),('갔어.',.9)],'Went tiger again.'),
     (2,3400,'1','ko',[('비',.9),('온대.',.9)],"They say it'll rain."),(2,5600,'2','en',[('Ttogi,',.9),('stop.',.99)],'똑이, 그만.')]
H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};log=dict(open=0,closed=[],bytes={},cfg=[],ai=[],async_=0)
def tk(s,l,ws,t,a):return [dict(text=(' ' if k else '')+x,start_ms=a+k*100,end_ms=a+k*100+95,is_final=True,speaker=s,language=l,confidence=c,translation_status='original') for k,(x,c) in enumerate(ws)]+[dict(text=t,is_final=True,speaker=s,language='en' if l=='ko' else 'ko',source_language=l,translation_status='translation')]
async def ws(k):
    log['open']+=1;me=log['open'];st=dict(b=0);mine=[x for x in SAY if x[0]==me];log['bytes'][me]=0
    def on(m):
        if isinstance(m,str):
            if m=='':log['closed'].append(me);k.send(json.dumps(dict(tokens=[],finished=True)))
            elif 'model' in m:log['cfg'].append(json.loads(m))
            return
        log['bytes'][me]+=len(m)
        while mine and log['bytes'][me]/32>mine[0][1]:
            _,ms,s,l,w,t=mine.pop(0);k.send(json.dumps(dict(tokens=tk(s,l,w,t,ms-1200))))
    k.on_message(on)
async def claude(r):
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    p=json.loads(r.request.post_data)['messages'][0]['content'];log['ai'].append(p)
    assert not('interpret live' in p or 'transcript to learn from' in p) or 'not the editor' in p,'the live prompt lets Claude change their words'
    if 'interpret live' in p or 'transcript to learn from' in p: # a Claude that tries to rewrite everything
        rows=re.findall(r'^(\d+)\|(\S+)\|(\w+)\|(.*?)\|(.*?)(  <.*>)?$',p,re.M);o=dict(lines=[dict(i=int(i),who='them',said='ko',ko='완전히 다른 말' if s=='target' else '나 배고파',en='A SMOOTH SENTENCE' if s=='meaning' else 'true: '+k) for i,w,s,k,e,_ in rows],fix=[dict(i=0,ko='나 갈래.',en="I'm going.")],replies=[],words=['포항'],about='a trip',
           doubt=[dict(i=int(i),**{'from':'호랑이','to':'포항','en':'I want to go to Pohang.'}) for i,w,s,k,*_ in rows if '호랑이' in k]+[dict(i=0,**{'from':'갈래','to':'사과나무','en':'x'})])
    else:o=dict(title='A chat',topic='travel',summary='x',items=[])
    await r.fulfill(headers=H,json=dict(content=[dict(type='text',text=json.dumps(o,ensure_ascii=False))]))
async def rest(r):
    q=r.request
    if q.method in('OPTIONS','DELETE'):return await r.fulfill(status=204,headers=H)
    if q.url.endswith('/files'):return await r.fulfill(headers=H,json=dict(id='f1'))
    if q.url.endswith('/transcript'):
        T=[];a=1000
        for _,_,s,l,w,t in SAY:
            w=[('아이스크림',.5) if x=='이상해.' else (x,c) for x,c in w];T+=tk(s,l,w,t,a);a+=2400
        return await r.fulfill(headers=H,json=dict(tokens=T))
    if q.method=='POST':log['async_']+=1
    await r.fulfill(headers=H,json=dict(id='t1',status='completed'))
bad=0
def ok(c,t):
    global bad;bad+=not c;print('ok  ' if c else 'FAIL',t)
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8137','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/exact.wav%noloop']);c=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=2,permissions=['microphone'],service_workers='block');pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    async def app(r):x=await r.fetch();t=(await x.text()).replace('static QUIET = 120','static QUIET = 8').replace('const boot = d =>','window.peek=()=>({nap:L?.nap,on:L?.on,off:L?.eng?.off,total:L?.eng?.total,held:L?.held,tape:tape.mode});const boot = d =>');await r.fulfill(response=x,body=t)
    await pg.route('**/app.js',app);await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"clips\":true,\"toured\":true,\"skipvoice\":true,\"stay\":true}'}")
    await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',rest)
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    async def shot(k):await pg.screenshot(path=f'/tmp/ex_{k}.png');w=await pg.evaluate('document.documentElement.scrollWidth');w>390 and print('OVERFLOW',k,w)
    L=lambda:pg.evaluate("JSON.parse(localStorage['dj.live']).c.lines.map(x=>({ko:x.ko,en:x.en,said:x.said,low:x.low,maybe:x.maybe,fixed:x.fixed}))");peek=lambda:pg.evaluate('peek()');head=lambda:pg.locator('#lhead').inner_text()
    await pg.goto('http://localhost:8137/index.html');await pg.wait_for_timeout(400);await tap('begin');await pg.wait_for_timeout(1000);await shot('empty');ok('Ttogi, stop' in await pg.locator('#llog').inner_text(),'the empty screen says how to stop by voice')
    await pg.evaluate("document.querySelector('#lhead .back').mark=1;document.querySelector('#ldock').firstChild.mark=1")
    await pg.wait_for_timeout(7700);l=await L();ok([x['ko'] if x['said']=='ko' else x['en'] for x in l][:3]==['나 안 갈래.','호랑이 가고 싶어.','I is hungry'],'words stay as heard, although Claude tried to rewrite them');ok(l[2]['ko']=='나 배고파','what you said in English still gets its Korean');ok(l[0].get('maybe') is None,'a suggestion that does not sound alike is not asked');ok(l[1]['low']==['호랑이'] and l[1]['maybe']['to']=='포항','the unclear word is marked, and it asks')
    q=await pg.locator('.doubt').inner_text();ok('Did they say 포항 (pohang)?' in q.replace('\n',' '),'asks: '+q.replace('\n',' '));await shot('ask');ok(await pg.evaluate("document.querySelector('#ldock').firstChild.mark===1"),'the buttons were not rebuilt while lines came in')
    g=log['cfg'][0]['context'];ok(g['terms']==['똑이','Ttogi'],f'names sent to the listener without a place or taught words: {g["terms"]}')
    t0=(await peek())['total'];await pg.locator('.ln .b').nth(1).click();await pg.wait_for_timeout(500);pk=await peek();ok(pk['held'] and pk['tape']=='one','tapping a line plays that moment, and it does not listen to itself');await pg.wait_for_timeout(2600);ok(not (await peek())['held'],'then it listens again')
    await tap('yes');await pg.wait_for_timeout(600);l=await L();ok(l[1]['ko']=='포항 가고 싶어.' and l[1]['fixed'] and 'tiger' not in l[1]['en'],'yes puts the word right');fx=await pg.evaluate("JSON.parse(localStorage['dj.set']).fixes");ok(fx and fx[0]['to']=='포항','and it is remembered')
    await pg.wait_for_timeout(5500);l=await L();print('   ',[x['ko'] for x in l]);ok(any(x['ko']=='또 포항 갔어.' for x in l),'the same word later in this talk follows your answer')
    for _ in range(80):
        if (await peek())['nap']:break
        await pg.wait_for_timeout(250)
    pk=await peek();ok(pk['nap'] and pk['off']=='quiet','it rests when nobody talks');await pg.wait_for_timeout(500);await shot('nap');ok('Waiting' in await head(),'and says so');ok(log['closed']==[1],'the line is hung up, so nothing is charged');b1=log['bytes'][1];await pg.wait_for_timeout(2500);ok(log['bytes'][1]==b1 and log['open']==1,'nothing is sent while it rests')
    for _ in range(100):
        if not (await peek())['nap']:break
        await pg.wait_for_timeout(100)
    await pg.wait_for_timeout(700);ok(log['open']==2 and 'Recording' in await head(),'a voice wakes it');ok(log['bytes'][2]/32000>2.4,f'with the seconds before the voice kept ({log["bytes"][2]/32000:.1f} s sent)')
    for _ in range(60):
        if await pg.evaluate("Object.keys(JSON.parse(localStorage['dj.convos']||'{}')).length"):break
        await pg.wait_for_timeout(250)
    await pg.wait_for_timeout(2500);C=await pg.evaluate("Object.values(JSON.parse(localStorage['dj.convos']))[0]");said=[x['ko'] if x['said']=='ko' else x['en'] for x in C['lines']];print('   ',said);ok(log['async_']==1,'"Ttogi, stop" finishes and saves, and the second listen still happens after a rest')
    ok(said==['나 안 갈래.','포항 가고 싶어.','I is hungry','아이스크림','또 포항 갔어.','비 온대.'],'saved exactly as the second listen heard it, without the order itself');await pg.evaluate("document.querySelector('#stamp').hidden=true;document.querySelector('#stamp').click()");await pg.wait_for_timeout(500);await shot('saved')
    pr=[x for x in log['ai'] if 'transcript to learn from' in x][-1];ok('HARD TO HEAR: 아이스크림' in pr,'Claude is told which words were hard to hear');ok(await pg.locator('.low').count()>=1,'unclear words stay dotted in the saved talk')
    # another phone, in Spanish: paused by voice and by hand, and the answer is no
    global SAY;n0=log['open'];SAY=[(n0+1,2300,'1','ko',[('호랑이',.52),('가고',.95),('싶어.',.95)],'Quiero ir tigre.'),(n0+1,4600,'2','es',[('Ttogi,',.9),('espera.',.99)],'똑이, 기다려.'),(n0+2,1500,'1','ko',[('이상해.',.95)],'Es raro.')]
    c=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=2,permissions=['microphone'],service_workers='block');pg=await c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));await pg.route('**/app.js',app);await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"clips\":true,\"toured\":true,\"skipvoice\":true,\"stay\":true,\"mine\":\"es\",\"lang\":\"ko\"}'}")
    await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',rest);await pg.goto('http://localhost:8137/index.html');await pg.wait_for_timeout(600);await tap('begin');await pg.wait_for_timeout(1000);print('   ',(await pg.locator('#llog').inner_text()).split('\n')[-1]);await pg.wait_for_timeout(6500);pk=await peek();ok(not pk['on'] and pk['off']=='me' and n0+1 in log['closed'],'"Ttogi, espera" pauses and hangs up');await shot('es');print('   ',(await head()).replace('\n',' '),'|',(await pg.locator('.doubt').inner_text()).replace('\n',' '))
    t1=(await peek())['total'];await pg.wait_for_timeout(1500);ok((await peek())['total']==t1 and log['open']==n0+1,'paused means nothing is heard, even when people talk');await tap('no');await pg.wait_for_timeout(300);ok(await pg.locator('.doubt').count()==0 and (await L())[0]['ko']=='호랑이 가고 싶어.','no leaves the words alone');ok(await pg.evaluate("JSON.parse(localStorage['dj.set']).nos[0]")=='호랑이>포항','and it will not ask that again')
    await tap('mic');await pg.wait_for_timeout(4500);l=await L();ok(log['open']==n0+2 and l[-1]['ko']=='이상해.' and len(l)==2,'Resume carries on in the same talk');await tap('mic');await pg.wait_for_timeout(700);ok(n0+2 in log['closed'],'the Pause button hangs up too');await tap('mic');await pg.wait_for_timeout(500);await tap('mic');await tap('mic');await tap('mic');await pg.wait_for_timeout(600);await tap('endLive');await pg.wait_for_timeout(3000);ok(await pg.evaluate("Object.keys(JSON.parse(localStorage['dj.convos'])).length")==1,'finishing while paused saves it')
    ok(not errs,f'no errors {errs}');await b.close()
  finally:srv.kill()
  print('BAD' if bad else 'all ok',bad)
asyncio.run(main())
