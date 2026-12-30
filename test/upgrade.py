# A phone that used the previous version: per-line clips, categories, and a group chat stuck in Just me.
import asyncio,json,subprocess,wave,base64,numpy as np
from playwright.async_api import async_playwright
m=json.load(open('/tmp/group.json'));w=wave.open('/tmp/group.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2);x=x[:,0] if abs(x[:,0]).sum()>abs(x[:,1]).sum() else x[:,1];x=np.clip(x.astype(int)*8,-32768,32767).astype('<i2')
clips={};lines=[]
for i,l in enumerate(m):
    p=x[int(l['start']*16):int(l['end']*16)].tobytes();clips[f'l{i}']=base64.b64encode(b'\0'*44+p).decode();en=l['text'][0].isascii();lines.append(dict(id=f'l{i}',t=1,who='me',spk='full:'+l['spk'],said='en' if en else 'ko',ko='번역' if en else l['text'],en=l['text'] if en else 'x',clip=True))
C={'g':dict(id='g',t=1798620000000,scene='solo',title='Neymar',done=True,updated=5,lines=lines,items=[]),'p':dict(id='p',t=1798610000000,scene='partner',title='Dinner',done=True,updated=5,lines=[dict(id='z',who='them',said='ko',ko='뭐 해?',en='What are you doing?')],items=[dict(id='what-doing',side='hear',label='What are you doing?',ko='뭐 해?',en='What are you doing?',words=[],reply=dict(ko='그냥 있어',en='Nothing much',words=[]))])}
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8128','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=user-gesture-required']);pg=await(await b.new_context(viewport={'width':397,'height':760},color_scheme='dark',device_scale_factor=1.5)).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8128/ko.js')
    await pg.evaluate("""async([C,clips])=>{localStorage['dj.convos']=JSON.stringify(C);localStorage['dj.keys']='{"soniox":"k"}';localStorage['dj.set']='{"rr":true,"slow":false,"clips":true,"partner":"Mina","scene":"solo"}';localStorage['dj.voice']='{"n":99}';await new Promise(r=>{const q=indexedDB.open('dojang',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');q.onsuccess=()=>{const t=q.result.transaction('clips','readwrite'),s=t.objectStore('clips');for(const k in clips)s.put(Uint8Array.from(atob(clips[k]),c=>c.charCodeAt(0)).buffer,k);t.oncomplete=()=>{q.result.close();r()}}})}""",[C,clips])
    await pg.goto('http://localhost:8128/index.html');await pg.wait_for_timeout(500);await pg.locator('[data-a="tourEnd"]').click();await pg.screenshot(path='/tmp/k1.png')
    v=await pg.evaluate("JSON.parse(localStorage['dj.convos'])");print('who repaired',[l['who'] for l in v['g']['lines']]==[l['who'] for l in m],'| bad voice cleared',await pg.evaluate("localStorage['dj.voice']===undefined"))
    async def tap(a,z=''):await pg.locator(f'[data-a="{a}"]{z}').first.click();await pg.wait_for_timeout(300)
    await tap('tab','[data-k=log]');print((await pg.inner_text('#found')).replace('\n',' '));await tap('open','[data-id=g]');await pg.wait_for_timeout(700)
    v=await pg.evaluate("JSON.parse(localStorage['dj.convos']).g");print('sound joined',v.get('rec'),'line 3',v['lines'][2].get('a'),v['lines'][2].get('b'));await tap('plToggle');await pg.wait_for_timeout(3500);print('playing',await pg.inner_text('#plt'),repr((await pg.evaluate("document.querySelector('.b.now')?.innerText")or'')[:20]));await pg.screenshot(path='/tmp/k2.png')
    left=await pg.evaluate("new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const g=q.result.transaction('clips').objectStore('clips').getAllKeys();g.onsuccess=()=>r(g.result)}})");print('stored',left)
    await tap('tab','[data-k=learn]');await pg.screenshot(path='/tmp/k3.png');print((await pg.inner_text('.wrap')).replace('\n',' ')[:200])
    await tap('tab','[data-k=log]');await tap('open','[data-id=g]');await tap('del');await tap('yesDel');await pg.wait_for_timeout(300);print('after delete',await pg.evaluate("new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const g=q.result.transaction('clips').objectStore('clips').getAllKeys();g.onsuccess=()=>r(g.result)}})"),'ERR',errs);await b.close()
  finally:srv.kill()
asyncio.run(main())
