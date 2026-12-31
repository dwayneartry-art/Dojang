# Changing language 30 times: no page restart, no blank picture, no other font, nothing left running from before.
import asyncio,json,subprocess,sys
sys.argv=['x'];exec(open('test/crawl.py').read().replace('asyncio.run(main())',''))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8177','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6);bad=[]
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--js-flags=--expose-gc']);c=await b.new_context(viewport=dict(width=390,height=844));g=await c.new_page();g.on('pageerror',lambda e:bad.append('ERR '+str(e)));out=[]
    def chk(n,ok,x=''):print('ok ' if ok else 'BAD',n,x);ok or bad.append(n)
    async def ext(r):out.append(r.request.url);await r.abort()
    await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),ext)
    await g.add_init_script("window.__iv=0;const s=setInterval,k=clearInterval,L=new Set();window.setInterval=(f,t)=>{const i=s(f,t);L.add(i);__iv=L.size;return i};window.clearInterval=i=>{L.delete(i);__iv=L.size;k(i)}")
    await g.goto('http://localhost:8177/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",seed('ko','en'));await g.goto('http://localhost:8177/index.html');await g.wait_for_timeout(700)
    chk('nothing is fetched from Google',not [u for u in out if 'google' in u or 'gstatic' in u],out[:2]);await g.evaluate("window.__same=1;openSet()")
    cd=await c.new_cdp_session(g);mem=lambda:g.evaluate("(gc(),performance.memory.usedJSHeapSize/1e6)")
    await g.evaluate("""()=>{window.__bad=[];const f=()=>{const h=document.querySelector('#set h1');if(!h||!h.innerText)__bad.push('blank');requestAnimationFrame(f)};f()}""")
    iv=await g.evaluate('__iv');m0=await mem();order=['ja','es','th','vi','yue','id','fr','it','de','pt','ko'];owns=['ko','ja','en','es','en','th'];n=0
    for k in range(30):
        a,x=('lang',order[k%11]) if k%3 else ('own',owns[k//3%6]);l=g.locator(f'[data-a={a}][data-c={x}]')
        if not await l.count():continue
        await l.click();await g.wait_for_function("([a,x])=>document.querySelector(`[data-a=${a}][data-c=${x}]`)?.getAttribute('aria-pressed')==='true'",arg=[a,x],timeout=4000);n+=1
    chk(f'{n} changes without restarting the page',await g.evaluate('window.__same')==1);chk('never a blank picture',not await g.evaluate('__bad.length'));chk('no clocks left running',await g.evaluate('__iv')<=iv,f'{iv} -> {await g.evaluate("__iv")}')
    m1=await mem();chk('memory stays put',m1<m0+25,f'{m0:.0f} -> {m1:.0f} MB')
    for a,x in(('own','en'),('lang','es')):
        l=g.locator(f'[data-a={a}][data-c={x}]');await l.click();await g.wait_for_timeout(400)
    await g.click('[data-a=closeSet]');await g.click('#nav [data-k=ask]');n1=await g.evaluate("(()=>{let k=0;const o=new MutationObserver(m=>{k++});o.observe(document.querySelector('#who'),{childList:true});document.querySelector('[data-a=howSheet]').click();return new Promise(r=>setTimeout(()=>r(k),200))})()");chk('one tap does one thing',n1==1,n1);chk('Spanish everywhere','Spanish' in await g.inner_text('#who'))
    await b.close()
  finally:srv.kill()
  print('PROBLEMS',bad);sys.exit(bool(bad))
asyncio.run(main())
