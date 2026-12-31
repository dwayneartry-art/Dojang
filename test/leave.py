# The back arrow while recording: nothing said = straight back; something said = you choose; nothing is left behind.
import asyncio,json,subprocess,sys
sys.argv=['x'];exec(open('test/crawl.py').read().replace('asyncio.run(main())',''))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8174','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6);bad=[]
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);c=await b.new_context(viewport=dict(width=390,height=844),device_scale_factor=1.5,permissions=['microphone']);g=await c.new_page();g.on('pageerror',lambda e:bad.append('ERR '+str(e)));open_=[0];talk=[False]
    await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),lambda r:r.abort())
    def ws(k):
      st=[0,0]
      def on(m):
        if m=='':return k.send(json.dumps(dict(tokens=[],finished=True)))
        if not isinstance(m,str):
          st[0]+=len(m)
          if talk[0] and st[0]>32000 and not st[1]:st[1]=1;k.send(json.dumps(dict(tokens=[dict(text='뭐 먹고 싶어?',start_ms=100,end_ms=900,is_final=True,speaker='1',language='ko',confidence=.9,translation_status='original'),dict(text='What do you want to eat?',is_final=True,speaker='1',language='en',source_language='ko',translation_status='translation')])))
      k.on_message(on)
    await g.route_web_socket('wss://stt-rt.soniox.com/**',ws);await g.add_init_script("window.__ws=[];const W=window.WebSocket;window.WebSocket=class extends W{constructor(...a){super(...a);__ws.push(this)}close(){super.close(1000)}}");live=lambda:g.evaluate('__ws.filter(w=>w.readyState<2).length')
    def chk(n,ok,x=''):print('ok ' if ok else 'BAD',n,x);ok or bad.append(n)
    kept=lambda:g.evaluate("new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const d=q.result;if(!d.objectStoreNames.contains('clips'))return r(0);const a=d.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>r(a.result.filter(k=>String(k).startsWith('r:')).length)}})");n=lambda:g.evaluate("Object.values(JSON.parse(localStorage['dj.convos'])).filter(c=>!c.deleted).length")
    await g.goto('http://localhost:8174/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",seed('ko','en'));await g.goto('http://localhost:8174/index.html');await g.wait_for_timeout(600);n0=await n()
    await g.click('#nav [data-k=listen]');first=await g.evaluate("(()=>{document.querySelector('[data-a=begin]').click();return document.querySelector('#live').innerText})()");chk('says Starting at once, never Paused','Starting' in first and 'Paused' not in first,repr(first[:60]));await g.screenshot(path='/tmp/l0.png');await g.wait_for_timeout(1200);chk('then Recording','Recording' in await g.inner_text('#live'));await g.screenshot(path='/tmp/l1.png')
    await g.click('[data-a=leave]');await g.wait_for_timeout(900);chk('nothing said: straight back home',await g.evaluate("document.querySelector('#live').hidden&&document.querySelector('#who').hidden") and await n()==n0);chk('no sound kept, connection closed',await kept()==0 and await live()==0,f'{await kept()} pieces, {await live()} open')
    talk[0]=True;await g.click('#nav [data-k=learn]');await g.evaluate("begin()");await g.wait_for_timeout(2500);await g.click('[data-a=leave]');await g.wait_for_timeout(200);t=await g.inner_text('#who');chk('something said: asks','Throw it away' in t and 'Save it' in t and 'Keep recording' in t,repr(t));await g.screenshot(path='/tmp/l2.png')
    await g.click('#who [data-a=closeWho]');await g.wait_for_timeout(300);chk('keep recording carries on','Recording' in await g.inner_text('#live'));await g.click('[data-a=leave]');await g.click('#who [data-a=drop]');await g.wait_for_timeout(900);chk('thrown away: back on Learn, nothing kept',await n()==n0 and await kept()==0 and await g.evaluate("location.hash")=='#learn' and not await g.evaluate("localStorage['dj.live']"),f'{await kept()} pieces')
    await g.evaluate("begin()");await g.wait_for_timeout(2500);await g.click('[data-a=leave]');await g.click('#who [data-a=leaveSave]');await g.wait_for_timeout(5000);chk('saved when you choose to',await n()==n0+1)
    await g.evaluate("document.querySelector('#stamp').hidden=true;begin()");await g.evaluate("document.querySelector('[data-a=leave]').click()");await g.wait_for_timeout(1500);chk('leaving before the microphone is even ready',await g.evaluate("document.querySelector('#live').hidden") and await live()==0,f'{await live()} open')
    await g.evaluate("demo()");await g.wait_for_timeout(300);await g.click('[data-a=leave]');await g.wait_for_timeout(300);chk('leaving the sample chat keeps nothing',await n()==n0+1);await b.close()
  finally:srv.kill()
  print('PROBLEMS',bad);sys.exit(bool(bad))
asyncio.run(main())
