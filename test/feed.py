# Feeding Ttogi: it only says Listening when the microphone really is on, always says when it is off, and he eats the very food you said.
import asyncio,json,subprocess,wave,re,sys
import numpy as np
from playwright.async_api import async_playwright
n=np.random.default_rng(0).normal(0,300,16000*30).astype('<i2')
with wave.open('/tmp/life.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(n.tobytes())
H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};bad=0
def ok(c,t):
    global bad;bad+=not c;print('ok  ' if c else 'FAIL',t)
LOOK=lambda s,*c:dict(s=s,c=list(c))
AI={'김밥':dict(food=True,own=False,dishes=[dict(ko='김밥',en='kimbap',look=LOOK('roll','#26332c','#ffc83d'))]),'김치볶음밥':dict(food=True,own=False,dishes=[dict(ko='김치볶음밥',en='kimchi fried rice',look=LOOK('rice','#e8743a','#6cc04f','#ffd257'))]),
 '떡볶이랑 콜라':dict(food=True,own=False,dishes=[dict(ko='떡볶이',en='spicy rice cakes',look=LOOK('plate','#e5401f','#fff3c4')),dict(ko='콜라',en='cola',look=LOOK('glass','#4a2416','red;}<script>'))]),
 'hot dog':dict(food=True,own=True,dishes=[dict(ko='핫도그',en='hot dog',look=LOOK('nonsense','#b5563c','#ffd12e'))]),'휴대폰':dict(food=False,own=False,dishes=[])}
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8141','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/life.wav']);c=await b.new_context(viewport={'width':360,'height':640} if 'dark' in sys.argv else {'width':390,'height':760},device_scale_factor=2,permissions=['microphone'],service_workers='block');pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));S=dict(say='',lang='ko',asked=[],cfg=[])
    async def ws(k):
        st=dict(b=0,sent=0);say=S['say'];L=S['lang']
        def on(m):
            if isinstance(m,str):
                if m=='':k.send(json.dumps(dict(tokens=[],finished=True)))
                elif 'model' in m:S['cfg'].append(json.loads(m))
                return
            st['b']+=len(m)
            if say and not st['sent'] and st['b']>40000:st['sent']=1;k.send(json.dumps(dict(tokens=[dict(text=say[:2],start_ms=100,end_ms=300,is_final=False,speaker='1',language=L,translation_status='original')])))
            if say and st['sent']==1 and st['b']>64000:st['sent']=2;k.send(json.dumps(dict(tokens=[dict(text=say+'.',start_ms=100,end_ms=600,is_final=True,speaker='1',language=L,confidence=.9,translation_status='original')])))
        k.on_message(on)
    async def claude(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        q=json.loads(r.request.post_data)['messages'][0]['content'];h=re.search(r'heard: "(.*?)"',q)
        if not h:return await r.fulfill(status=500,headers=H,json={})
        S['asked'].append(h[1]);await asyncio.sleep(.6);await r.fulfill(headers=H,json=dict(content=[dict(type='text',text=json.dumps(AI.get(h[1],AI['휴대폰']),ensure_ascii=False))]))
    async def app(r):x=await r.fetch();t=(await x.text()).replace('wait(9000)','wait(3000)').replace('const boot = d =>','window.fst=()=>({st:F?.st,mic:!!drill,ate:F?.ate?.map(f=>f.ko)});window.slow=0;const boot = d =>').replace('try { await e.start(); if (drill','try { await new Promise(r=>setTimeout(r,500)); await e.start(); if (drill');await r.fulfill(response=x,body=t)
    await pg.route('**/app.js',app);await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://*.soniox.com/**',lambda r:r.abort())
    own=sys.argv[1] if len(sys.argv)>1 else 'en'
    await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"toured\":true,\"skipvoice\":true,\"stay\":true,\"lang\":\"ko\",\"mine\":\"%s\"%s}'}"%(own,',\"dark\":true' if 'dark' in sys.argv else ''))
    st=lambda:pg.evaluate('fst()');pill=lambda:pg.locator('#fpill').inner_text();body=lambda:pg.locator('#fbody').inner_text()
    async def shot(k):await pg.screenshot(path=f'/tmp/fd_{k}.png');w=await pg.evaluate("[document.documentElement.scrollWidth,document.querySelector('#play section').scrollHeight-document.querySelector('#play section').clientHeight]");(w[0]>390 or w[1]>4) and print('   spills over',k,w)
    async def until(s,t=9000):
        for _ in range(t//40):
            if (await st())['st']==s:return True
            await pg.wait_for_timeout(40)
        return False
    async def mic(say,lang='ko'):S['say']=say;S['lang']=lang;await pg.locator('[data-a="feedMic"]').click()
    await pg.goto('http://localhost:8141/index.html');await pg.wait_for_timeout(500);await pg.evaluate('feed()');await pg.wait_for_timeout(400);await shot('ready')
    if own=='en':ok('off' in await pill(),'opens with: '+await pill());ok('foods' in await pg.locator('#fbody').inner_html(),'with ideas');a=await body();await pg.locator('[data-a="feedIdeas"]').click();ok(a!=await body(),'and others on a tap')
    await mic('김밥');await pg.wait_for_timeout(150);s=await st();P=await pill();ok(s['st']=='start' and (own!='en' or 'Listening' not in P),'while the microphone wakes up it does not claim to listen: '+P);ok(await until('hear') and (await st())['mic'],'then: '+await pill());await pg.wait_for_timeout(250);await shot('hear')
    for _ in range(60):
        if await pg.locator('.got').count():break
        await pg.wait_for_timeout(40)
    ok('김' in await body(),'shows the words as they come');await shot('live');ok(await until('eating'),'김밥 is eaten');s=await st();ok(s['ate']==['김밥'] and not s['mic'],f"as 김밥, not plain rice, and the microphone is off: {s} {await pill()}");ok(bool(S['asked'])==(own!='en'),'Claude is asked only when the menu does not have it')
    await pg.wait_for_timeout(400);await shot('eat0');await pg.wait_for_timeout(900);await shot('eat1');await pg.wait_for_timeout(600);await shot('eat2');ok(await until('ate'),'then he is happy');await pg.wait_for_timeout(200);await shot('ate')
    await pg.locator('[data-a="feedMore"]').click();await mic('김치볶음밥');ok(await until('think'),'a dish he does not know: looks it up');ok(not (await st())['mic'],'with the microphone off: '+await pill());await shot('think');ok(await until('eating') and (await st())['ate']==['김치볶음밥'],'and eats that very dish');await pg.wait_for_timeout(700);await shot('dish');await until('ate')
    await pg.locator('[data-a="feedMore"]').click();ok('김치볶음밥' in await body(),'it is on his menu from now on');S['asked'].clear();await mic('떡볶이랑 콜라');ok(await until('eating') and (await st())['ate']==['떡볶이','콜라'],'two things are eaten one after the other');await pg.wait_for_timeout(4200);ok((await st())['st']=='eating' and await pg.locator('#dish clipPath').count()==1,'the drink second');ok(await pg.locator('#dish script').count()==0,'odd colours are thrown away');await shot('drink');await until('ate')
    await pg.locator('[data-a="feedMore"]').click();await mic('hot dog','en');await until('think');ok(await until('ready'),'said in English');ok('핫도그' in await body() and (own!='en' or 'Mic is off' in await pill()),'he teaches you the word: '+(await body()).replace('\n',' | '));await shot('teach');await pg.locator('.tryit [data-a="speak"]').click();await mic('핫도그');await until('hear');await pg.wait_for_timeout(200);await shot('want');ok(await until('eating') and (await st())['ate']==['핫도그'],'then you say it and he eats');ok('핫도그' in S['cfg'][-1]['context']['terms'],'the listener is told the word you are after');await until('ate')
    await pg.locator('[data-a="feedMore"]').click();await mic('휴대폰');await until('think');await until('ready');t=(await body()).replace('\n',' | ');ok('휴대폰' in t,'not food: '+t[:80]);await shot('nofood')
    await mic('');await until('hear');ok(await until('ready'),'nothing said: it stops by itself');s=await st();ok(not s['mic'],(await body()).split('\n')[0]+' / '+await pill());await shot('silent')
    await mic('');await until('hear');await pg.locator('[data-a="feedMic"]').click();s=await st();ok(s['st']=='ready' and not s['mic'],'Stop turns it off at once')
    await mic('');await until('hear');await pg.locator('[data-a="feedEnd"]').first.click();await pg.wait_for_timeout(200);ok(not (await st())['mic'],'closing turns it off too')
    ok(not errs,f'no errors {errs}');await b.close()
  finally:srv.kill()
  print('BAD' if bad else 'all ok',bad)
asyncio.run(main())
