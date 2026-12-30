# Talking with Ttogi by voice, levelling up, and moving everything to a fresh phone with the backup file.
import asyncio,json,subprocess,runpy,sys,re
from playwright.async_api import async_playwright
sys.argv=['x'];src=open('test/look.py').read().split('async def main')[0];g={};exec(src,g);seed=g['seed'];seed['me']['me']['days']={g['d'](1):499};HEARD=['치킨 먹었어',"I ate it with my friend",'How do I say water']
async def ws(s):
    st={'n':0,'sent':False}
    def on(m):
        if isinstance(m,str):
            if m=='':s.send(json.dumps(dict(tokens=[],finished=True)))
            return
        st['n']+=len(m)
        if st['n']>40000 and not st['sent'] and HEARD:
            st['sent']=True;t=HEARD.pop(0);en=t.isascii();s.send(json.dumps(dict(tokens=[dict(text=t,start_ms=100,end_ms=900,is_final=True,speaker='1',language='en' if en else 'ko',translation_status='original')])))
    s.on_message(on)
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8127','-d','www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(.7)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);errs=[]
    async def fresh(with_seed):
      c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,permissions=['microphone'],accept_downloads=True);pg=await c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.route('https://fonts.*/**',g['fonts']);await pg.route('https://api.anthropic.com/**',g['claude']);await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws)
      if with_seed:await pg.add_init_script(f"if(!localStorage['dj.v3'])Object.entries({json.dumps(seed,ensure_ascii=False)}).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))")
      await pg.goto('http://localhost:8127/index.html');await pg.wait_for_timeout(600);return pg
    pg=await fresh(True);T=lambda a:pg.locator(f'[data-a="{a}"]').first.click()
    await pg.evaluate("""new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const s=q.result.transaction('clips','readwrite').objectStore('clips');const u=new Uint8Array(5000).map((_,i)=>i%251);s.put(u.buffer,'r:c1:0');s.put(new Uint8Array(u),'r:c1:1').onsuccess=r}})""")
    await pg.locator('[data-k="ask"]').click();await T('talk');await pg.wait_for_timeout(700)
    for i in range(2):
      await T('talkMic');await pg.wait_for_timeout(500)
      if not i:await pg.screenshot(path='/tmp/f_listen.png')
      await pg.wait_for_timeout(4500)
    await pg.screenshot(path='/tmp/f_talk.png');txt=await pg.inner_text('#tlog');print('talk rows',len(re.findall(r'맛있겠다',txt)),'heard Korean','치킨 먹었어' in txt,'heard English','I ate it with my friend' in txt)
    print('phrases passed to him','뭐 먹고' in g['P'][0] or '치킨 먹고 싶어 (' in g['P'][0]);await T('closePlay')
    await T('askMic');await pg.wait_for_timeout(4500);print('asked by voice:',(await pg.inner_text('#alog')).replace('\n',' | ')[:160]);await pg.locator('[data-k="listen"]').click()
    print('xp',await pg.evaluate("Object.values(JSON.parse(localStorage['dj.me']).me.days).reduce((a,b)=>a+b)"),'log',await pg.evaluate("JSON.stringify(JSON.parse(localStorage['dj.me']).me.log)"))
    await T('openSet');await pg.locator('#b-keys').check();await T('backup');await pg.wait_for_timeout(500);print('button',await pg.inner_text('#b-go'))
    await pg.evaluate("navigator.canShare=()=>false")
    async with pg.expect_download() as dl:await T('backup')
    f=await dl.value;await f.save_as('/tmp/backup.bin');print('file',f.suggested_filename)
    n=await fresh(False);await n.locator('[data-a="tourEnd"]').click();await n.locator('[data-a="openSet"]').click();await n.set_input_files('#b-in','/tmp/backup.bin');await n.wait_for_timeout(700);await n.screenshot(path='/tmp/f_moved.png')
    print('moved ask chat',await n.evaluate("(localStorage['dj.ask']||'').length")==await pg.evaluate("localStorage['dj.ask'].length"));print('moved chats',await n.evaluate("Object.keys(JSON.parse(localStorage['dj.convos'])).length"),'course',await n.evaluate("JSON.parse(localStorage['dj.course']).course.units.length"),'keys',await n.evaluate("Object.keys(JSON.parse(localStorage['dj.keys']))"),'same words',await n.evaluate("localStorage['dj.convos']")==await pg.evaluate("localStorage['dj.convos']"))
    print('sound',await n.evaluate("""new Promise(r=>{const q=indexedDB.open('dojang',1);q.onsuccess=()=>{const s=q.result.transaction('clips').objectStore('clips');s.get('r:c1:0').onsuccess=a=>s.get('r:c1:1').onsuccess=b=>{const x=new Uint8Array(a.target.result),y=b.target.result;r([x.length,x.every((v,i)=>v===i%251),y.constructor.name,y.every((v,i)=>v===i%251)])}}})"""))
    open('/tmp/bad.bin','w').write('nope');await n.locator('[data-a="tab"][data-k="listen"]').click();await n.locator('[data-a="openSet"]').click();await n.set_input_files('#b-in','/tmp/bad.bin');await n.wait_for_timeout(300);print('bad file says',await n.inner_text('#toast'));print('errors',errs)
  finally:srv.kill()
asyncio.run(main())
