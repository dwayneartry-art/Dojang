# A backup made while learning Korean has to bring the Spanish and English-from-Indonesian chats too, and nothing may cross over.
import asyncio,json,subprocess
from playwright.async_api import async_playwright
C=lambda i,t:json.dumps({i:dict(id=i,t=1,updated=5,title=t,lines=[dict(id='a',who='me',ko='x',en='y')],items=[],done=True)})
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8137','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    async def page(init):
      c=await b.new_context(viewport={'width':390,'height':800},accept_downloads=True);pg=await c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)));await pg.route(lambda u:u.startswith('https:'),lambda r:r.abort())
      await pg.add_init_script("if(!localStorage['x']){localStorage['x']=1;Object.entries("+json.dumps(init)+").forEach(([k,v])=>localStorage[k]=v)}");await pg.goto('http://localhost:8137/index.html');await pg.wait_for_timeout(400);return pg
    S=json.dumps(dict(toured=True,stay=True,place=False))
    a=await page({'dj.set':S,'dj.convos':C('k','KO CHAT'),'dj.es.convos':C('s','ES CHAT'),'dj.en-id.convos':C('e','EN CHAT')})
    await a.evaluate("delete navigator.canShare;Object.defineProperty(navigator,'canShare',{value:undefined})")
    await a.locator('[data-a="openSet"]').first.click();await a.locator('#b-go').click();await a.wait_for_timeout(600)
    async with a.expect_download() as d:await a.locator('#b-go').click()
    f='/tmp/lb.bin';await (await d.value).save_as(f)
    n=await page({'dj.set':S.replace('"toured"','"lang": "es", "toured"')});await n.locator('[data-a="openSet"]').first.click();await n.locator('#b-in').set_input_files(f);await n.wait_for_timeout(1500)
    r=await n.evaluate("Object.fromEntries(Object.keys(localStorage).filter(k=>k.endsWith('convos')).map(k=>[k,Object.values(JSON.parse(localStorage[k])).map(c=>c.title)]))");print(r,'now',await n.evaluate('LANG.code'),a.errs+n.errs);assert r=={'dj.convos':['KO CHAT'],'dj.es.convos':['ES CHAT'],'dj.en-id.convos':['EN CHAT']}
    await b.close()
  finally:srv.kill()
asyncio.run(main())
