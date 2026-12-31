# Changing "I speak" by hand in Settings, on a phone that already has Korean chats: nothing is lost, and changing back brings everything back.
import asyncio,subprocess,json
from playwright.async_api import async_playwright
async def main():
    s=subprocess.Popen(['python3','-m','http.server','8141','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=await b.new_context(viewport=dict(width=390,height=800),locale='ko-KR');g=await c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
            chat={'k1':dict(id='k1',t=1,title='MY KOREAN CHAT',lines=[dict(id='a',who='me',ko='안녕',en='hi')],items=[],done=True)}
            await g.add_init_script("if(!localStorage['dj.set']){localStorage['dj.set']='{\"rr\":true,\"toured\":true,\"own\":\"id\"}';localStorage['dj.convos']=%s}"%json.dumps(json.dumps(chat)))
            await g.route('https://fonts.googleapis.com/**',lambda r:r.abort());await g.goto('http://localhost:8141/');await g.wait_for_timeout(500)
            st=lambda:g.evaluate("[OWN.code,LANG.code,document.querySelector('#nav').innerText.replace(/\\n/g,' '),document.body.innerText.includes('MY KOREAN CHAT')]")
            got=[await st()]
            for a,x in (('own','ja'),('own','ko'),('own','en'),('lang','ko')):
                if x=='ko' and a=='lang' and (await g.evaluate('LANG.code'))=='ko':continue
                await g.locator('#set [data-a="closeSet"]').count() or await g.locator('[data-a="openSet"]').first.click();await g.locator(f'#set [data-a="{a}"][data-c="{x}"]').click();await g.wait_for_load_state('load');await g.wait_for_timeout(500);got.append(await st())
            for r in got:print(r)
            assert [r[:2] for r in got]==[['en','ko'],['ja','ko'],['ko','ja'],['en','ja'],['en','ko']] and got[0][3] and got[1][3] and got[-1][3] and got[-1][2]=='Record Ask Learn History' and not er,er
            print('ok');await b.close()
    finally:s.kill()
asyncio.run(main())
