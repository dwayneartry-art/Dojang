import asyncio,json,subprocess
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1'
def ws(s):
    st={}
    def on(m):
        if isinstance(m,str) and m.startswith('{'):
            assert 'api_key' not in m;pr=s.protocols() if callable(s.protocols) else s.protocols;k=pr[1];st['k']=k
            if k=='wrong':s.send('{"error_code":401,"error_message":"Invalid API key."}')
            if k=='empty':s.send('{"error_code":402,"error_message":"Organization balance exhausted."}')
        elif m=='' and st['k']=='good':s.send('{"tokens":[],"finished":true}')
    s.on_message(on)
async def cl(r):
    H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
    bad='x' in r.request.headers['x-api-key'][7:];await r.fulfill(status=401 if bad else 200,headers=H,json={'content':[]})
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8127','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);errs=[];n=[0]
    async def flow(standalone):
      c=await b.new_context(viewport={'width':397,'height':740},device_scale_factor=1.5,user_agent=UA,color_scheme='dark',permissions=['microphone']);pg=await c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',cl)
      if standalone:await pg.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})")
      await pg.goto('http://localhost:8127/index.html');await pg.wait_for_timeout(400);await pg.locator('[data-a="tourEnd"]').click()
      async def shot():n[0]+=1;await pg.screenshot(path=f'/tmp/u{n[0]}.png');assert await pg.evaluate('document.documentElement.scrollWidth')<=397
      async def tap(a):await pg.locator(f'[data-a="{a}"]').first.click();await pg.wait_for_timeout(250)
      async def key(k,v):await pg.fill('#new-'+k,v);await tap('checkKey');await pg.wait_for_timeout(300);m=pg.locator('#keymsg');return (await m.inner_text()) if await m.count() and await m.is_visible() else '-> '+await pg.locator('#set h1').inner_text()
      await shot();await tap('begin');await shot()
      if not standalone:await tap('staySafari')
      for v in ['','sk-ant-a','wrong','empty']:print(repr(v),await key('soniox',v))
      await pg.evaluate("localStorage.removeItem('dj.keys')");print('good',await key('soniox','good'));await shot()
      for v in ['good','sk-ant-xx']:print(v,await key('claude',v))
      await pg.fill('#new-claude','sk-ant-ok');await tap('checkKey');await pg.wait_for_timeout(700);print('voice step open:',await pg.locator('#live').is_visible(),await pg.locator('#live header').inner_text());await c.close()
    await flow(False);await flow(True);print('ERR',errs);await b.close()
  finally:srv.kill()
asyncio.run(main())
