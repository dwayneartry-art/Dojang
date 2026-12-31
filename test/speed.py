# How long things take, on a processor slowed down 4 times, with 40 saved conversations.   python3 test/speed.py [folder] [pair]
import asyncio,json,subprocess,sys,statistics as st
A=sys.argv[1:];DIR=A[0] if A else 'www';PAIR=A[1] if len(A)>1 else 'ko-en';sys.argv=['x'];exec(open('test/crawl.py').read().replace('asyncio.run(main())',''))
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8181','-d',DIR],stdout=-3,stderr=-3);await asyncio.sleep(.6);lang,mine=PAIR.split('-');S=seed(lang,mine);k=[x for x in S if x.endswith('convos')][0];base=list(S[k].values())
  S[k]={f'c{n}':{**base[n%7],'id':f'c{n}','t':now-n*D/3,'title':f'Chat {n}','lines':(base[n%7]['lines']*2)} for n in range(40)};R={}
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for run in range(5):
     c=await b.new_context(viewport=dict(width=390,height=844));g=await c.new_page();cd=await c.new_cdp_session(g);kb=[0,0]
     async def ext(r):kb[1]+=1;await r.abort()
     await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),ext);g.on('request',lambda r:kb.__setitem__(0,kb[0]+1) if 'localhost' in r.url else None)
     await g.goto('http://localhost:8181/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",S);await cd.send('Emulation.setCPUThrottlingRate',dict(rate=4));kb[:]=[0,0]
     await g.goto('http://localhost:8181/index.html');await g.wait_for_timeout(1200)
     t=await g.evaluate("""()=>{const n=performance.getEntriesByType('navigation')[0],r=performance.getEntriesByType('resource').filter(x=>/\\.js/.test(x.name));return {'start: first picture':performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0,'start: ready to use':n.domContentLoadedEventEnd,'script files':r.length,'script KB':Math.round(r.reduce((a,x)=>a+x.decodedBodySize,0)/1024)}}""");t['outside requests']=kb[1]
     t.update(await g.evaluate("""async()=>{const o={},f=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),m=async(n,fn)=>{await f();await f();const a=performance.now();fn();document.body.offsetHeight;await f();o[n]=performance.now()-a};const click=s=>document.querySelector(s).click();
      await m('open Ask',()=>click('#nav [data-k=ask]'));await m('open Learn',()=>click('#nav [data-k=learn]'));await m('open History',()=>click('#nav [data-k=log]'));await m('open a conversation',()=>click('[data-a=open]'));await m('back to Record',()=>click('#nav [data-k=listen]'));await m('open Settings',()=>click('[data-a=openSet]'));await m('close Settings',()=>click('[data-a=closeSet]'));await m('open Shop phrases',()=>click('[data-a=prep]'));return o}"""))
     for a,v in t.items():R.setdefault(a,[]).append(v)
     if run==4:
      prof=[];await cd.send('Profiler.enable');await cd.send('Profiler.setSamplingInterval',dict(interval=500));await cd.send('Profiler.start');await g.reload();await g.wait_for_timeout(600);await g.evaluate("closePlay();go('learn');go('listen');go('learn')");pr=(await cd.send('Profiler.stop'))['profile'];self={};ids={n['id']:n for n in pr['nodes']}
      for s,dt in zip(pr['samples'],pr['timeDeltas']):
       n=ids[s]['callFrame'];self[(n['functionName'] or '(top)',n['url'].split('/')[-1],n['lineNumber']+1)]=self.get((n['functionName'] or '(top)',n['url'].split('/')[-1],n['lineNumber']+1),0)+dt/1000
      print('where the time goes (ms):',', '.join(f'{k[0]} {k[1]}:{k[2]} {v:.0f}' for k,v in sorted(self.items(),key=lambda x:-x[1])[:22] if k[0]!='(idle)'))
     await c.close()
    await b.close()
  finally:srv.kill()
  for a,v in R.items():print(f'{a:24}',round(st.median(v)))
asyncio.run(main())
