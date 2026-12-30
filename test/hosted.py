import asyncio,subprocess,json
from playwright.async_api import async_playwright
MOCK="""window.SpeechRecognition=undefined;
window.webkitSpeechRecognition=class{start(){window.__r=this}abort(){}stop(){}};const store={};window.__store=store;const samp=async()=>({text:''});
samp.json=async(p)=>{await new Promise(r=>setTimeout(r,120));if(p.includes('interpret live'))return{lines:[...p.matchAll(/^(\\d+)\\|(\\S+)\\|(\\w+)\\|(.*?)\\|.*<NEW>/gm)].map(m=>m[4].includes('아임')?{i:+m[1],who:'me',said:'en',ko:'나 피곤해',en:"I'm <b>tired</b>"}:{i:+m[1],who:'them',said:'ko',ko:m[4],en:'What are you doing?'}),replies:[{ko:'그냥 쉬고 있어',en:'Just resting'}]};
return{title:'Tired tonight',summary:'You said you were tired.',lines:[],items:[{id:'tired',side:'say',line:1,label:"I'm tired",ko:'',en:"I'm tired",words:[],reply:{ko:'나 피곤해',en:"I'm tired",words:[]}}]}};
window.claude={use:async n=>n==='sample'?samp:n==='user'?{id:async()=>'u1'}:n==='db'?{doc:p=>({set:async v=>{store[p]=v}}),collection:p=>({onSnapshot:cb=>setTimeout(()=>cb({docs:[],metadata:{fromCache:false}}),50)})}:null};
if(!localStorage['dj.convos']){localStorage['dj.uid']='"u1"';localStorage['dj.set']='{"rr":true,"slow":false,"scene":"store"}';localStorage['dj.convos']=JSON.stringify({c1:{id:'c1',t:Date.now()-9e6,scene:'store',title:'Old shop chat',done:true,updated:5,lines:[{id:'a',who:'them',ko:'봉투 필요하세요?',en:'Bag?'},{id:'b',who:'me',ko:'아니요',en:'No',better:'괜찮아요',betterEn:"I'm fine",why:'Softer.'}],items:[{id:'bag',side:'hear',label:'Bag?',ko:'봉투 필요하세요?',en:'Bag?',words:[],reply:{ko:'괜찮아요',en:"I'm fine",words:[]}}]}})}
"""
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8125','-d','src'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=await b.new_context(viewport={'width':375,'height':640},device_scale_factor=1.5);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script(MOCK);await pg.goto('http://localhost:8125/index.html');await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/h1.png')
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    say="t=>window.__r.onresult({results:[Object.assign([{transcript:t}],{isFinal:false})]})"
    await tap('begin');await pg.evaluate(say,'뭐 하고 있어');await pg.wait_for_timeout(1900);await pg.evaluate(say,'아임 타이어드');await pg.wait_for_timeout(1900);await pg.screenshot(path='/tmp/h2.png');print(await pg.locator('#llog').inner_text())
    await tap('endLive');await pg.wait_for_timeout(700);await tap('hideStamp');await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/h3.png')
    await tap('back');print(await pg.locator('.wrap').inner_text());await pg.locator('[data-id=c1]').click();await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/h4.png')
    await tap('tab','[data-k=listen]');await tap('scene','[data-k=solo]');await tap('begin');await tap('kb');await pg.fill('#ltype','How much is this?');await pg.keyboard.press('Enter');await pg.wait_for_timeout(500);print('SOLO',await pg.locator('#llog').inner_text());await pg.screenshot(path='/tmp/h5.png')
    print('stored',list(await pg.evaluate('Object.keys(window.__store)')),'ERR',errs,await pg.evaluate('document.documentElement.scrollWidth'));await b.close()
  finally:srv.kill()
asyncio.run(main())
