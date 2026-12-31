# The recogniser hears every 포항 as 호랑이, as it did on the phone. Checks what the app tells it, that it asks before changing a word, and that one yes puts them all right.
import asyncio,json,re,subprocess,wave,sys
import numpy as np
from playwright.async_api import async_playwright
n=np.random.default_rng(0).normal(0,300,16000*60).astype('<i2')
with wave.open('/tmp/names.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(n.tobytes())
SAY=[('1','ko','호랑이.','A tiger.'),('2','ko','호랑이.','A tiger.'),('2','en','How far is it by train?','기차로 얼마나 걸려?'),('1','ko','호랑이에 바다 보러 가자.',"Let's go see the sea at the tiger.")]
log=dict(cfg=[],proto=[],geo=[],ai=[],near=0,async_=None);H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};MODE=sys.argv[1] if len(sys.argv)>1 else 'claude'
def tk(i):
    s,l,t,e=SAY[i];a=1500+i*2500;w=t.split(' ');return [dict(text=(' ' if k else '')+x,start_ms=a+k*200,end_ms=a+k*200+190,is_final=True,speaker=s,language=l,confidence=.55 if '호랑이' in x else .97,translation_status='original') for k,x in enumerate(w)]+[dict(text=e,is_final=True,speaker=s,language='en' if l=='ko' else 'ko',source_language=l,translation_status='translation')]
async def ws(k):
    st=dict(b=0,i=0)
    def on(m):
        if isinstance(m,str):
            if m=='':k.send(json.dumps(dict(tokens=[],finished=True)));return
            j=json.loads(m)
            if 'model' in j:log['cfg'].append(j)
            return
        st['b']+=len(m)
        if st['i']<len(SAY) and st['b']/32>2300+st['i']*2500:k.send(json.dumps(dict(tokens=tk(st['i']))));st['i']+=1
    k.on_message(on)
async def claude(r):
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    p=json.loads(r.request.post_data)['messages'][0]['content'];log['ai'].append(p)
    if 'List names people say' in p:log['near']+=1;o=dict(names=['영일대해수욕장','죽도시장','포항역','호미곶','과메기','물회','Not Korean'])
    elif 'interpret live' in p:
        new=[(int(i),w,s,k,e) for i,w,s,k,e in re.findall(r'^(\d+)\|(\S+)\|(\w+)\|(.*?)\|(.*?)  <NEW>',p,re.M)];last=max([i for i,*_ in new] or [0])
        if MODE=='claude':o=dict(lines=[dict(i=i,who=w,said=s,ko=k,en='Pohang.' if '포항' in k else e) for i,w,s,k,e in new],replies=[],fix=[dict(i=0,ko='포항.',en='Pohang.')],doubt=[dict(i=i,**{'from':'호랑이','to':'포항','en':'Pohang.'}) for i in (0,1,3) if last>=2 and i<=last]+[dict(i=1,**{'from':'호랑이','to':'사과나무','en':'nonsense'})] if '호랑이' in p.split('Lines, oldest')[-1] else [],words=['포항','KTX','영일대'],about='A trip to Pohang')
        else:o=dict(lines=[dict(i=i,who=w,said=s,ko=k,en='Pohang.' if '포항' in k else e) for i,w,s,k,e in new],replies=[])
    elif 'transcript to learn from' in p:o=dict(lines=[])
    else:o=dict(title='Trip to Pohang',topic='travel',summary='x',items=[])
    await r.fulfill(headers=H,json=dict(content=[dict(type='text',text=json.dumps(o,ensure_ascii=False))]))
async def rest(r):
    q=r.request
    if q.method in('OPTIONS','DELETE'):return await r.fulfill(status=204,headers=H)
    if q.url.endswith('/files'):return await r.fulfill(headers=H,json=dict(id='f1'))
    if q.url.endswith('/transcript'):return await r.fulfill(headers=H,json=dict(tokens=[t for i in range(len(SAY)) for t in tk(i)]))
    if q.method=='POST':log['async_']=json.loads(q.post_data)
    await r.fulfill(headers=H,json=dict(id='t1',status='completed'))
async def geo(r):log['geo'].append(r.request.url);await r.fulfill(headers=H,json=dict(address=dict(province='경상북도',city='포항시',borough='북구',suburb='두호동')))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8131','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/names.wav']);c=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=2,permissions=['microphone','geolocation'],geolocation=dict(latitude=36.05678,longitude=129.37654));pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if 'Content Security' in m.text else None)
    await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"clips\":true,\"toured\":true,\"skipvoice\":true,\"stay\":true}'}")
    await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',rest);await pg.route('https://nominatim.openstreetmap.org/**',geo)
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    async def shot(k):await pg.screenshot(path=f'/tmp/nm_{k}.png');w=await pg.evaluate('document.documentElement.scrollWidth');w>390 and print('OVERFLOW',k,w)
    lines=lambda k='live':pg.evaluate("JSON.parse(localStorage['dj.live']).c.lines.map(x=>[x.who,x.ko,x.en,!!x.fixed])")
    await pg.goto('http://localhost:8131/index.html');await pg.wait_for_timeout(500);await shot('home');await tap('placeOn');await pg.wait_for_timeout(900);w=await pg.evaluate("JSON.parse(localStorage['dj.where'])");print('where',w['ko'],w['area'],w['near'],'| sent',log['geo'])
    assert w['ko']=='포항' and '36.057' in log['geo'][0] and '36.0567' not in log['geo'][0]
    await tap('begin');await pg.wait_for_timeout(4200)
    if MODE=='pencil':
        await pg.wait_for_timeout(2500);await tap('flip');await pg.wait_for_timeout(200);await shot('fix');print('offers',await pg.locator('[data-a="fixPick"]').all_inner_texts());await pg.locator('[data-a="fixPick"][data-t="포항"]').click();await pg.locator('#fixform .btn').click();await pg.wait_for_timeout(700);print('after fix',await lines());assert all('호랑이' not in l[1] for l in await lines())
    await pg.wait_for_timeout(8500);l=await lines()
    if MODE=='claude':assert '호랑이.'==l[0][1],'a word was changed without asking';print('asks',(await pg.locator('.doubt').inner_text()).replace('\n',' '));await tap('yes');await pg.wait_for_timeout(900)
    await shot('live');l=await lines();print('live',l);assert all('호랑이' not in x[1] and '사과' not in x[1] for x in l),'still tiger'
    g=log['cfg'][0];print('proto',await pg.evaluate("(()=>{const W=window.WebSocket;let a;window.WebSocket=function(u,p){a=p};dial('KEY');window.WebSocket=W;return a})()"),'key in message','api_key' in g);print('told',json.dumps(g['context']['general'],ensure_ascii=False),len(g['context']['terms']),'words, first',g['context']['terms'][:9]);assert 'api_key' not in g and '포항' in g['context']['terms'] and len(json.dumps(g['context'],ensure_ascii=False))<8000
    await tap('endLive');await pg.wait_for_timeout(3500);a=log['async_']['context'];print('second listen told',[x for x in a['general'] if x['key'] in('topic','location')],a['terms'][:4]);c0=await pg.evaluate("Object.values(JSON.parse(localStorage['dj.convos'])).map(c=>c.lines.map(x=>[x.ko,x.en,!!x.fixed]))");print('saved',c0)
    assert all('호랑이' not in x[0] and x[1] and '사과' not in x[0] for x in c0[0])
    print('write-up knows','포항시' in log['ai'][-2]);
    await pg.evaluate("document.querySelector('#stamp').hidden=true");await tap('tab','[data-k="listen"]');await tap('openSet');await pg.locator('#s-place').scroll_into_view_if_needed();await pg.wait_for_timeout(300);await shot('set');print('areas looked up',len(log['geo']),'near asked',log['near'],'errors',errs);await b.close()
  finally:srv.kill()
asyncio.run(main())
