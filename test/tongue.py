# Speak three languages at it: whatever is spoken must come out in the language being learned, never only in the learner's own.
import asyncio,json,subprocess,sys,re
sys.path.insert(0,'test');sys.argv=['x']
src=open('test/crawl.py').read().replace('asyncio.run(main())','');exec(src)
SAY={'es-ko':[('en',"I'm really hungry",None),('ko','배고파','Tengo hambre'),('es','¿Qué quieres comer?','뭐 먹고 싶어?'),('ja','お腹すいた',None)],'ko-en':[('es','Tengo mucha hambre',None),('en',"I'm hungry",'배고파'),('ko','뭐 먹고 싶어?','What do you want to eat?'),('ja','お腹すいた',None)],'id-en':[('ko','배고파',None),('en',"I'm hungry",'Aku lapar'),('ms','Awak nak makan apa?','What do you want to eat?'),('de','Ich habe Hunger',None)]}
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8172','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6);bad=0
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    for pair,says in SAY.items():
     lang,mine=pair.split('-');S=seed(lang,mine);S['set']['clips']=False;cfg=[];asks=[]
     c=await b.new_context(viewport=dict(width=390,height=844),device_scale_factor=1.5,permissions=['microphone'],locale='en-GB');g=await c.new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
     await g.route(lambda u:'localhost' not in u and not u.startswith(('data:','blob:')),lambda r:r.abort());mode=dict(say=says)
     async def cl(r):
      if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
      t=json.loads(r.request.post_data)['messages'][0]['content'];asks.append(t);await r.fulfill(status=200,headers=H,json=dict(content=[dict(type='text',text=json.dumps(reply(t,lang,mine),ensure_ascii=False))]))
     await g.route('https://api.anthropic.com/**',cl)
     def ws(k):
      st=dict(n=0,i=0)
      def on(m):
       if isinstance(m,str):
        if m=='':return k.send(json.dumps(dict(tokens=[],finished=True)))
        if 'model' in m:cfg.append(json.loads(m))
        return
       st['n']+=len(m);i=st['i'];q=mode['say']
       if i<len(q) and st['n']/32>600+i*1700:
        l,t,tr=q[i];o=(lang if l==mine else mine);tk=[dict(text=t,start_ms=i*1700,end_ms=i*1700+900,is_final=True,speaker=str(1+(l==lang)),language=l,confidence=.95,translation_status='original' if tr else 'none')]
        if tr:tk.append(dict(text=tr,is_final=True,speaker=str(1+(l==lang)),language=o,source_language=l,translation_status='translation'))
        k.send(json.dumps(dict(tokens=tk),ensure_ascii=False));st['i']+=1
      k.on_message(on)
     await g.route_web_socket('wss://stt-rt.soniox.com/**',ws)
     await g.goto('http://localhost:8172/manifest.webmanifest');await g.evaluate("s=>{localStorage.clear();Object.entries(s).forEach(([k,v])=>localStorage['dj.'+k]=JSON.stringify(v))}",S);await g.goto('http://localhost:8172/index.html');await g.wait_for_timeout(400)
     await g.click('[data-a=begin]');await g.wait_for_timeout(9500);await g.screenshot(path=f'/tmp/t_{pair}.png')
     await g.click('[data-a=endLive]');await g.wait_for_timeout(1500);await g.screenshot(path=f'/tmp/t2_{pair}.png')
     pre='' if lang=='ko' else lang+'.'
     ls=await g.evaluate("p=>Object.values(JSON.parse(localStorage['dj.'+p+'convos'])).sort((a,b)=>b.t-a.t)[0]",pre);print('==',pair,'hints',cfg[0]['language_hints'],'errors',errs)
     h=PH[lang][2]
     for x,(l,t,tr) in zip(ls['lines'],says):
      ok=x['ko'] in((t,) if l in(lang,'ms') else (tr,h)) and (x['said']=='ko')==(l in(lang,'ms')) and (x.get('src')==t if not tr else True) and bool(x['en']);bad+=not ok;print('  ','ok ' if ok else 'BAD',l,'|',t,'->',{k:x.get(k) for k in('who','said','src','ko','en')})
     q=[a for a in asks if 'interpret live' in a];print('   told Claude:',re.findall(r'^.*other \(.*$',q[0],re.M)[:1])
     # Talk with Ttogi and Ask by voice
     for l,t,_ in says[:4]:
      mode['say']=[(l,t,None)];await g.evaluate("document.querySelector('#stamp').hidden=true;closePlay();talk()");await g.wait_for_timeout(500);await g.click('[data-a=talkMic]');await g.wait_for_timeout(3000);m=await g.evaluate("[...document.querySelectorAll('#tlog .ln.me')].at(-1)?.innerText.replace(/\\n/g,' / ')");ok=m and t in m and (l in(lang,'ms') or h in m);bad+=not ok;print('   talk','ok ' if ok else 'BAD',l,'->',m)
     await g.evaluate("closePlay();go('ask')");mode['say']=[says[0]];await g.click('#amic');await g.wait_for_timeout(3000);a=[x for x in asks if 'their chat for looking up' in x][-1];print('   ask by voice heard:',re.findall(r'learner: (.*)',a)[-1]);await g.screenshot(path=f'/tmp/t3_{pair}.png');print('   errors',errs);bad+=len(errs);await c.close()
    await b.close()
  finally:srv.kill()
  print('PROBLEMS',bad);sys.exit(bool(bad))
asyncio.run(main())
