# Answers spoken in the quiz: right, right words in the wrong order, casual, wrong, and one only Claude can judge. And the voice.
import asyncio,json,subprocess,sys,re
from playwright.async_api import async_playwright
src=open('test/look.py').read().split('async def main')[0];g={};sys.argv=['x'];exec(src,g);seed={**g['seed'],'cards':{},'set':dict(rr=True,partner='',toured=True)};HEARD=[];J=[]
async def ws(s):
    st={'n':0,'sent':False}
    def on(m):
        if isinstance(m,str):
            if m=='':s.send(json.dumps(dict(tokens=[],finished=True)))
            else:J.append(('cfg',m))
            return
        st['n']+=len(m)
        if st['n']>30000 and not st['sent'] and HEARD:
            st['sent']=True;t=HEARD.pop(0);s.send(json.dumps(dict(tokens=[dict(text=t,start_ms=100,end_ms=900,is_final=True,speaker='1',language='en' if t.isascii() else 'ko',translation_status='original')])))
    s.on_message(on)
async def claude(r):
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    p=json.loads(r.request.post_data)['messages'][0]['content']
    if 'Mark it by one question' in p:
        J.append(('judge',p));h=re.search(r'heard them say: "(.*?)"',p)[1];o={'v':'ok','tip':'','same':True} if '들어가고' in h else {'v':'near','tip':'You asked for this one, not that one.','same':False};await asyncio.sleep(.5);return await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(o))]))
    await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text='[]')]))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8130','-d','www'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(.7)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    for mode in ('light','dark'):
     c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,color_scheme=mode,permissions=['microphone']);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if 'Content Security' in m.text else None)
     await pg.route('https://fonts.*/**',g['fonts']);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/v1/shared-voices**',g['soniox']);await pg.route('https://tts-rt.soniox.com/**',g['soniox']);await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws)
     seed['set']['dark']=mode=='dark'
     await pg.add_init_script(f"if(!localStorage['dj.v3'])Object.entries({json.dumps(seed,ensure_ascii=False)}).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))")
     async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
     async def shot(k):await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/m_{mode}_{k}.png')
     async def answer(t,k=None):
       q=await pg.inner_text('#play .ask');HEARD.append(t);await pg.locator('#play [data-a="drillMic"]').click();await pg.wait_for_selector('#play .heard b',timeout=9000);
       for _ in range(60):
         if 'Thinking about it' not in await pg.inner_text('#play section'):break
         await pg.wait_for_timeout(100)
       v=(await pg.inner_text('#play .heard')).replace('\n',' | ');print(' ',q,'<-',t,'=>',v,'| ways',await pg.locator('#play .ways button').count());
       if k:await shot(k)
     nx=lambda:pg.locator('#play footer [data-a="g"][data-ok="1"]').first.click()
     await pg.goto('http://localhost:8130/index.html');await pg.wait_for_timeout(700);print(mode,'voice chosen:',await pg.evaluate("JSON.parse(localStorage['dj.voxes']).list.map(v=>v.id)"))
     await tap('tab','[data-k="learn"]');await tap('path','[data-k="basics"]');await tap('check')
     await answer('이거 줘','casual');await nx();await answer('집에 들어가고 싶네요','ai');await nx();await answer('가요 집에','order');await nx();await answer('일해요','near');await tap('reveal');await shot('shown');await tap('g','[data-ok="0"]')
     await answer('한국어 배우고 있어요');await nx();await answer('How is this','english');await tap('g','[data-ok="1"]')
     for i in range(9):
       if 'Please speak slowly' in await pg.inner_text('#play .ask'):break
       await tap('reveal');await tap('g','[data-ok="1"]')
     await answer('말해, 천천히 주세요.','his');await nx();await tap('closePlay')
     cfg=[x[1] for x in J if x[0]=='cfg'];print('  recogniser told the answer:',any('이거 주세요' in x or '천천히 말해' in x for x in cfg));print('  Claude asked',len([x for x in J if x[0]=='judge']),'times');J.clear()
     print('  spoken',len(g['VOX']),'voices',{x[0]['voice'] for x in g['VOX']},'speeds',{x[0]['speed'] for x in g['VOX']},'dupes',len(g['VOX'])-len({(x[0]['text'],x[0]['speed'],x[0]['voice']) for x in g['VOX']}));n=len(g['VOX'])
     await tap('tab','[data-k="listen"]');await tap('openSet');await pg.locator('#voxes').scroll_into_view_if_needed();await shot('voices');await tap('voxPick','[data-id="Sora"]');await pg.wait_for_timeout(600);print('  picked',await pg.evaluate("JSON.parse(localStorage['dj.set']).vox"),'said',g['VOX'][-1][0]['text'],g['VOX'][-1][0]['voice']);await tap('voxPick','[data-id="Jiwoo"]');await tap('closeSet')
     g['VOXFAIL']['on']=402;await tap('prep','[data-k="taxi"]');await pg.locator('#play [data-a="speak"]').nth(3).click();await pg.wait_for_timeout(500);print('  no credit says:',await pg.inner_text('#toast'));g['VOXFAIL']['on']=0;await tap('closePlay')
     print('  errors',errs);g['VOX'].clear();await c.close()
  finally:srv.kill()
asyncio.run(main())
