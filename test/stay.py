# The app only moves when you tell it to: settings, reading place and set-up survive a language change, a new version and the phone closing the app.
import asyncio,json,subprocess,sys
sys.argv=['x'];exec(open('test/crawl.py').read().replace('asyncio.run(main())',''))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8173','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6);bad=[]
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);c=await b.new_context(viewport=dict(width=390,height=844),device_scale_factor=1.5,permissions=['microphone']);g=await c.new_page();g.on('pageerror',lambda e:bad.append('ERR '+str(e)))
    await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),lambda r:r.abort());js=open('www/app.js').read();js=js.replace('const boot = d =>','window.__soon = () => { since = 1190; touched = Date.now(); }; const boot = d =>',1);await g.route('**/app.js*',lambda r:r.fulfill(status=200,content_type='text/javascript',body=js));await g.route_web_socket('wss://stt-rt.soniox.com/**',lambda k:k.on_message(lambda m:k.send(json.dumps(dict(tokens=[],finished=True))) if m=='' else None))
    async def load(S):await g.goto('http://localhost:8173/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",S);await g.goto('http://localhost:8173/index.html');await g.wait_for_timeout(400)
    def chk(n,ok,x=''):print('ok ' if ok else 'BAD',n,x);ok or bad.append(n)
    w=lambda ms=700:g.wait_for_timeout(ms);sig=lambda:g.evaluate(SIG);sy=lambda:g.evaluate("document.querySelector('#set section')?.scrollTop")
    await load(seed('ko','en'));await g.click('#nav [data-k=learn]');await g.evaluate("openSet()")
    for a,cd in(('lang','es'),('own','ko'),('lang','ja'),('own','en'),('lang','ko')):
        l=g.locator(f'[data-a={a}][data-c={cd}]');await l.scroll_into_view_if_needed();y=await sy();await l.click();await w(900);s=await sig();y2=await sy();on=await g.get_attribute(f'[data-a={a}][data-c={cd}]','aria-pressed');chk(f'{a} {cd}',s=='learn////SET////' and abs(y-y2)<40 and on=='true',f'{s} scroll {y}->{y2} chosen={on} title={await g.inner_text("#set h1")}')
        if cd=='ko':await g.screenshot(path='/tmp/s_ko.png')
    await g.click('[data-a=closeSet]');chk('close goes back to Learn',(await sig()).startswith('learn'))
    await g.evaluate("openSet()");await g.fill('#s-partner','Jisoo');await g.fill('#k-claude','sk-ant-typed');await g.click('[data-a=lang][data-c=fr]');await w(900);chk('what you typed is kept',await g.input_value('#s-partner')=='Jisoo' and await g.input_value('#k-claude')=='sk-ant-typed')
    await g.locator('[data-a=saveKeys]').click();await w(200);chk('saving keys stays in Settings','SET' in await sig(),await g.inner_text('#toast'))
    await g.locator('[data-a=tour]').click();await w(300);await g.click('[data-a=tourEnd]');await w(300);chk('the tour ends in Settings','SET' in await sig())
    await g.locator('[data-a=tour]').click();await w(300);await g.click('[data-a=tourGo][data-d="-1"]');await g.click('[data-a=lang][data-c=it]');await w(1000);s=await sig();await g.click('[data-a=tourEnd]');await w(300);chk('new language inside the tour, then back to Settings','PLAY' in s and 'SET' in await sig(),s)
    await g.locator('[data-a=teach]').click();await w(1500);await g.click('[data-a=endLive]');await w(1500);chk('teaching your voice ends in Settings','SET' in await sig(),await g.inner_text('#toast'))
    await load(seed('ko','en'));await g.click('#nav [data-k=log]');await g.locator('[data-a=open]').nth(2).click();await w(300);await g.evaluate("document.querySelector('#view').scrollTop=600");s=await sig();await g.reload();await w(700);chk('app closed by the phone while reading',await g.locator('#read').count()==1 and abs(await g.evaluate("document.querySelector('#view').scrollTop")-600)<5,s)
    S=seed('ko','en');S['keys']=dict(soniox='',claude='');await load(S);await g.click('[data-a=openSetup]');await w(200);await g.reload();await w(600);chk('fetching a key from another app keeps the set-up step','SETUP' in await sig())
    S=seed('es','ko');S['set']['toured']=False;S={k:v for k,v in S.items() if 'convos' not in k};await load(S);chk('first time still starts with the tour','PLAY' in await sig())
    # hungry: he asks on the home screen, he never covers what you are doing
    await load(seed('ko','en'));await g.click('#nav [data-k=learn]');await g.evaluate("__soon()");await w(15500);chk('hungry does not interrupt',await sig()=='learn////////',await sig());await g.click('#nav [data-k=listen]');await w(200);chk('he asks at home instead',await g.locator('.want[data-a=feed]').count()>0)
    await b.close()
  finally:srv.kill()
  print('PROBLEMS',bad);sys.exit(bool(bad))
asyncio.run(main())
