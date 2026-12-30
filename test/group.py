import asyncio,json,os,re,subprocess,glob,sys;import numpy as np,sherpa_onnx as so
from playwright.async_api import async_playwright
meta=json.load(open('/tmp/group.json'));Z='/tmp/asr/';sv=so.OfflineRecognizer.from_sense_voice(model=glob.glob(Z+'sherpa-onnx-sense*/model.int8.onnx')[0],tokens=glob.glob(Z+'sherpa-onnx-sense*/tokens.txt')[0],language='auto',use_itn=True,num_threads=2)
def hear(x):
    s=sv.create_stream();s.accept_waveform(16000,x.astype(np.float32)/32768);sv.decode_stream(s);return s.result.text.strip()
buf=bytearray();heard=[];log={'ai':0}
async def ws(k):
    st={'i':0}
    def on(m):
        if isinstance(m,str):
            if m=='':k.send(json.dumps(dict(tokens=[],finished=True)))
            return
        buf.extend(m);ms=len(buf)/32;i=st['i']
        if i<len(meta) and ms>meta[i]['end']+350:
            x=np.frombuffer(bytes(buf),'<i2');t=hear(x[int(meta[i]['start']*16)-3200:int(meta[i]['end']*16)+4800]);heard.append((meta[i]['text'],t,round(20*np.log10(np.sqrt((x[int(meta[i]['start']*16):int(meta[i]['end']*16)]/32768)**2).mean()+1e-9))))
            L='ko' if re.search('[가-힣]',t) else 'en';sp=meta[i]['spk'];w=t.split(' ')or['?'];a,b=meta[i]['start'],meta[i]['end']
            k.send(json.dumps(dict(tokens=[dict(text=(' ' if j else '')+q,start_ms=int(a+(b-a)*j/len(w)),end_ms=int(a+(b-a)*(j+1)/len(w)),is_final=True,speaker=sp,language=L,translation_status='original') for j,q in enumerate(w)]+[dict(text='[번역]' if L=='en' else '[translation]',is_final=True,speaker=sp,language='en' if L=='ko' else 'ko',source_language=L,translation_status='translation')])));st['i']+=1
    k.on_message(on)
async def claude(r):
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    p=json.loads(r.request.post_data)['messages'][0]['content'];log['ai']+=1
    if 'interpret live' in p:o=dict(lines=[],replies=[])
    elif 'plan a personal Korean course' in p:
        log['course']=p;o=dict(units=[dict(id='being-tired',title='Saying how you feel',goal='You can tell people how your day went.',pattern=dict(name='너무 ...: so, too',how='Put 너무 in front of how you feel to make it stronger.',examples=[dict(ko='너무 배고파요',en="I'm so hungry")]),items=['tired','nonsense'],extra=[dict(id='sleepy',en="I'm sleepy",ko='졸려요',words=[['졸려요',"I'm sleepy"]])])])
    elif 'transcript to learn from' in p:
        log['p']=p;rows=re.findall(r'^(\d+)\|(\S+)\|(\w+)\|(.*?)\|(.*)$',p.split('Work on these')[-1],re.M);o=dict(lines=[dict(i=int(i),who='me' if w=='me' else 'them',ko='오늘 하루 종일 일해서 너무 피곤해요' if s=='en' else k,en='What did you do today?' if s=='ko' else e,words=[['오늘','today'],['뭐 했어?','what did you do?']],better='',betterEn='',why='') for i,w,s,k,e in rows])
    else:o=dict(title='Chicken and the sea',topic='food',summary='You made plans for chicken and a beach trip.',items=[dict(id='tired',side='say',line=1,label="I'm so tired",ko='',en="I'm so tired",words=[],reply=dict(ko='너무 피곤해요',en="I'm so tired",words=[]))])
    await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(o,ensure_ascii=False))]))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8126','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/group.wav%noloop']);c=await b.new_context(viewport={'width':390,'height':760},device_scale_factor=1.5,permissions=['microphone']);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:(errs.append(str(e)),print('PAGEERR',e)))
    await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',lambda r:r.abort())
    prof=''
    if 'noprofile' not in sys.argv:
        prof=subprocess.run(['node','-e',"const V=require('./src/voice.js'),{Ears}=require('./src/ears.js'),b=require('fs').readFileSync('/tmp/enrol2.pcm');const x=Float32Array.from(new Int16Array(b.buffer,b.byteOffset,b.length/2),v=>v/32768);console.log(JSON.stringify(V.add(V.empty(),new Ears().run(x))))"],capture_output=True,text=True).stdout.strip()
    await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"clips\":true}';"+(f"localStorage['dj.voice']={json.dumps(prof)}" if prof else '')+"}")
    async def shot(k):
      await pg.screenshot(path=f'/tmp/g_{k}.png');w=await pg.evaluate('document.documentElement.scrollWidth');print('OVERFLOW '+k) if w>390 else None
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    await pg.goto('http://localhost:8126/index.html');await pg.wait_for_timeout(400);await tap('tourEnd');await shot('home');await tap('begin');await pg.wait_for_timeout(int(meta[-1]['end'])+2500);await shot('live')
    rows=await pg.evaluate("JSON.parse(localStorage['dj.live']).c.lines.map(x=>[x.who,x.spk])");good=[m['who'] for m in meta];print('speakers live','ok' if [r[0] for r in rows]==good else rows)
    for h in heard:print('  ',h)
    await pg.locator('.ln:not(.me) .tag').last.click();await shot('who');await pg.fill('#wname','Jihun');await pg.keyboard.press('Enter');await pg.wait_for_timeout(200)
    print('header:',(await pg.locator('#live header').inner_text()).replace('\n',' '))
    await tap('endLive');await pg.wait_for_timeout(3000);await shot('stamp');await tap('hideStamp');await pg.wait_for_timeout(1500);await shot('read')
    v=await pg.evaluate("Object.values(JSON.parse(localStorage['dj.convos']))[0]");print('saved',len(v['lines']),'names',v.get('names'),'rec',v.get('rec'),'who ok',[l['who'] for l in v['lines']]==good,'topic',v.get('topic'))
    # playback: is it the real sound, in step with the words?
    au=await pg.evaluate("""async()=>{const c=Object.values(JSON.parse(localStorage['dj.convos']))[0];const r={};const y=await Tape.cut(c.id,{get:k=>new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const g=q.result.transaction('clips').objectStore('clips').get(k);g.onsuccess=()=>r(g.result)}})},c.lines[2].a-100,c.lines[2].b+200);return Array.from(y)}""");print('line 3 from the tape:',hear(np.array(au,'<i2')),'|',meta[2]['text'])
    await tap('plToggle');await pg.wait_for_timeout(2600);t1=await pg.inner_text('#plt');n1=await pg.evaluate("document.querySelector('.b.now')?.innerText");await shot('playing')
    await pg.evaluate("()=>{const r=document.querySelector('#plr');r.value=16000;r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))}");await pg.wait_for_timeout(1500);print('play',t1,repr(n1),'| after seek',await pg.inner_text('#plt'),repr(await pg.evaluate("document.querySelector('.b.now')?.innerText")));await shot('seek')
    await tap('plRate');await tap('plToggle');print('paused',await pg.get_attribute('#plb','aria-label'));await pg.locator('.b').nth(1).click();await pg.wait_for_timeout(700);print('tap line 2 ->',await pg.inner_text('#plt'),await pg.get_attribute('#plb','aria-label'))
    await tap('part','[data-k=study]');await shot('study');await tap('tab','[data-k=log]');await shot('list');await tap('tab','[data-k=learn]');await tap('path','[data-k=mine]');await pg.wait_for_timeout(800);await shot('course');print('course units',await pg.locator('.trail button').count(),(await pg.locator('.trail').inner_text()).replace('\n',' '))
    await tap('unit');await shot('unit');await tap('studyUnit');await shot('pattern');await tap('seen');await pg.wait_for_timeout(200);await shot('say');await tap('closePlay');await tap('tab','[data-k=listen]');await shot('home2')
    print(log['course'][420:900]);print('ERR',errs);await b.close()
  finally:srv.kill()
asyncio.run(main())
