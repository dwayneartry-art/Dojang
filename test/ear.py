# The interpreter in your ear: says each sentence once, in order and only other people's; stops listening only when the sound comes out loud; and notices if it hears itself.
import asyncio,json,subprocess,wave,base64,sys,time
import numpy as np
from playwright.async_api import async_playwright
n=np.random.default_rng(0).normal(0,300,16000*60).astype('<i2')
with wave.open('/tmp/life.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(n.tobytes())
H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};bad=0
def ok(c,t):
    global bad;bad+=not c;print('ok  ' if c else 'FAIL',t)
OWN='es' if 'es' in sys.argv else 'en';DARK='dark' in sys.argv
def tk(s,l,w,t,a,src=None):
    o=[dict(text=w,start_ms=a,end_ms=a+600,is_final=True,speaker=s,language=l,confidence=.95,translation_status='original')] if w else []
    return o+([dict(text=t,is_final=True,speaker=s,language='en',source_language=l,translation_status='translation')] if t else [])
async def main():
  srv=subprocess.Popen(['python3','-m','http.server','8143','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/life.wav','--autoplay-policy=no-user-gesture-required']);errs=[];S=dict(script=[],tts=[],cfg=[],cancel=0,open=0,dead=False,phone=[],ai=[])
    async def stt(k):
        st=dict(b=0);S['k']=k;script=list(S['script'])
        def on(m):
            if isinstance(m,str):
                if m=='':k.send(json.dumps(dict(tokens=[],finished=True)))
                return
            st['b']+=len(m);S['bytes']=st['b']
            while script and st['b']/32>script[0][0]:k.send(json.dumps(dict(tokens=script.pop(0)[1])))
        k.on_message(on)
    async def tts(k):
        S['open']+=1
        if S['dead']:return await k.close(code=1000)
        def on(m):
            r=json.loads(m)
            if 'model' in r:S['cfg'].append(r)
            if r.get('cancel'):S['cancel']+=1;return k.send(json.dumps(dict(terminated=True,stream_id=r['stream_id'])))
            if 'text' in r:
                S['tts'].append((r['text'],time.time(),S.get('bytes',0)));a=(np.sin(np.arange(24000*1.2)*.06)*9000).astype('<i2').tobytes()
                for i in range(0,len(a),9600):k.send(json.dumps(dict(audio=base64.b64encode(a[i:i+9600]).decode(),audio_end=False,stream_id=r['stream_id'])))
                k.send(json.dumps(dict(terminated=True,stream_id=r['stream_id'])))
        k.on_message(on)
    async def claude(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        q=json.loads(r.request.post_data)['messages'][0]['content'];import re
        rows=re.findall(r'^(\d+)\|(\S+)\|(.*?)\|(.*?)\|(.*?)  <NEW>',q,re.M);S['ai'].append(q)
        await r.fulfill(headers=H,json=dict(content=[dict(type='text',text=json.dumps(dict(lines=[dict(i=int(i),ko='안녕하세요',en='CLAUDE '+(e or k)) for i,w,s,k,e in rows],replies=[],words=[],doubt=[]),ensure_ascii=False))]))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','sine=frequency=300:duration=1.3','-ar','24000','/tmp/say.mp3'],check=True);MP3=open('/tmp/say.mp3','rb').read()
    async def rest(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        if r.request.url.endswith('/tts'):
            q=json.loads(r.request.post_data)
            if S.get('noway'):return await r.fulfill(status=500,headers=H,body='')
            S['cfg'].append(q);S['tts'].append((q['text'],time.time(),0));S['rest']=S.get('rest',0)+1;return await r.fulfill(headers={**H,'content-type':'audio/mpeg'},body=MP3)
        if 'shared-voices' in r.request.url:return await r.fulfill(headers=H,json=dict(voices=[dict(id='k1',gender='female',accent='Korean',description='warm',style=[],use_case=[]),dict(id='us1',gender='female',accent='American' if OWN=='en' else 'Mexican Spanish',description='calm and clear',style=['clear'],use_case=[])]))
        await r.abort()
    async def page(gear,sets):
        c=await b.new_context(viewport=dict(width=390,height=790),device_scale_factor=2,permissions=['microphone'],service_workers='block');g=await c.new_page();g.on('pageerror',lambda e:errs.append(str(e)))
        async def app(r):x=await r.fetch();t=(await x.text()).replace('const boot = d =>',"window.peek=()=>({away:!!L?.eng?.away,on:L?.on,held:!!L?.held,gear:L?.gear,loud:!!L?.loud,talk:!!L?.ear?.talking,lines:L?.c.lines.map(x=>x.said==='ko'?x.ko:x.en),msg:L?.msg,eset:{ear:set.ear,by:set.earBy,mic:set.earMic}});const boot = d =>");await r.fulfill(response=x,body=t)
        await g.route('**/app.js',app);await g.route_web_socket('wss://stt-rt.soniox.com/**',stt);await g.route_web_socket('wss://tts-rt.soniox.com/**',tts);await g.route('https://api.anthropic.com/**',claude);await g.route('https://*.soniox.com/**',rest)
        s=dict(rr=True,clips=False,toured=True,skipvoice=True,stay=True,lang='ko',mine=OWN,place=False,dark=DARK,**sets)
        await g.add_init_script("window.LABELS=%s;const real=navigator.mediaDevices.enumerateDevices.bind(navigator.mediaDevices);navigator.mediaDevices.enumerateDevices=async()=>LABELS.map((l,i)=>({kind:'audioinput',label:l,deviceId:'d'+i}));window.spoken=[];window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};speechSynthesis.speak=u=>{if(window.MUTE)return;spoken.push([u.text,u.lang]);u.onstart?.();setTimeout(()=>u.onend?.(),500)};document.addEventListener('securitypolicyviolation',e=>{throw new Error('BLOCKED '+e.blockedURI)});if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.v3']='1';localStorage['dj.set']=JSON.stringify(%s)}"%(json.dumps(gear),json.dumps(s)))
        await g.goto('http://localhost:8143/index.html');await g.wait_for_timeout(500);return g
    async def shot(g,k):
        await g.screenshot(path=f'/tmp/ear_{k}.png');w=await g.evaluate('document.documentElement.scrollWidth');w>390 and print('   OVERFLOW',k,w)
    async def until(g,js,t=9000):
        for _ in range(t//50):
            if await g.evaluate(js):return True
            await g.wait_for_timeout(50)
        return False
    texts=lambda:[t for t,*_ in S['tts']]
    # the switch
    g=await page(['iPhone Microphone','AirPods Pro'],{});await shot(g,'home');ok(await g.locator('.earbar').get_attribute('aria-checked')=='false','the switch is on the home screen, off to begin with')
    # a shop, in headphones
    S['tts'].clear();S['script']=[(1500,tk('1','ko','어서 오세요.',' Welcome.',200)),(2200,tk('1','ko',' 뭐 찾으세요?',' What are you',900)),(2700,tk('1','ko','',' looking for?',0)),(5200,tk('2','en' if OWN=='en' else OWN,'Just looking, thanks' if OWN=='en' else 'Solo estoy mirando','그냥 보는 거예요',4200)),(7600,tk('1','ko','이거 지금 세일해요',' This is on sale now',6800)),(10200,tk('1','ja','こんにちは','',9400)),(13500,tk('1','ko','똑이, 잠깐.',' Ttogi, wait.',12800))]
    await g.click('.earbar');ok(True,'one tap');ok(await until(g,"peek().gear==='AirPods Pro'"),'it sees the headphones');ok(await until(g,"document.querySelector('#lear .say')"),'starts talking');ok(texts()[0].strip()=='Welcome.','the first sentence is said before the speaker has finished: '+str(texts()));pk=await g.evaluate('peek()');ok(pk['talk'] and not pk['held'],'and it keeps listening meanwhile');await shot(g,'live')
    await until(g,"peek().lines.length>=4");await g.wait_for_timeout(2600);t=texts();print('   ',t);ok([x.strip() for x in t[:3]]==['Welcome.','What are you looking for?','This is on sale now'],'every sentence once, in order');ok(not any('mirando' in x or 'looking, thanks' in x for x in t),'never your own words');ok(any('CLAUDE' in x for x in t),'a third language is said once Claude has translated it')
    await until(g,'!peek().on');ok(not any('wait' in x for x in texts()),'an order to him is not read out');ok((await g.evaluate('peek().msg'))=='','no complaints')
    # earphones fall out
    S['script']=[];await g.click('[data-a=mic]');await g.wait_for_timeout(500);await g.evaluate("LABELS=['iPhone Microphone'];navigator.mediaDevices.ondevicechange()");await g.wait_for_timeout(300);await shot(g,'out');S['k'].send(json.dumps(dict(tokens=tk('1','ko','괜찮아요.',' It is all fine.',20000))));ok(await until(g,'peek().talk&&peek().held'),'headphones out: it carries on from the phone');ok(await until(g,'!peek().talk&&!peek().held'),'and listens again after');await g.evaluate("LABELS=['iPhone Microphone','AirPods Pro'];navigator.mediaDevices.ondevicechange()");await g.wait_for_timeout(300);S['k'].send(json.dumps(dict(tokens=tk('1','ko','괜찮아요.',' It is fine.',24000))));await g.wait_for_timeout(1300);ok(texts()[-1].strip()=='It is fine.','back in: it carries on')
    # it hears itself
    S['k'].send(json.dumps(dict(tokens=tk('3',OWN,'It is fine','괜찮아요',26000))));await g.wait_for_timeout(700);pk=await g.evaluate('peek()');ok(pk['loud'] and 'It is fine' not in pk['lines'],'its own voice is not written down, and it says so: '+str(pk['msg']));await shot(g,'echo');S['k'].send(json.dumps(dict(tokens=tk('1','ko','네, 그럼요.',' Yes, of course.',29000))));ok(await until(g,'peek().talk&&peek().held'),'from then on it stops listening while it talks');ok(await until(g,'!peek().talk&&!peek().held'),'and listens again after')
    # switch off while it runs, then the good voice is unreachable
    S['k'].send(json.dumps(dict(tokens=tk('1','ko','하나 더 드릴까요?',' Would you like one more?',33000))));await until(g,'peek().talk');await g.click('#lear .earbar');await g.wait_for_timeout(200);pk=await g.evaluate('peek()');ok(not pk['talk'] and not pk['eset']['ear'],'switching it off is instant');k=len(S['tts']);S['k'].send(json.dumps(dict(tokens=tk('1','ko','안녕히 가세요.',' Goodbye.',36000))));await g.wait_for_timeout(1300);ok(len(S['tts'])==k,'and stays off');await g.click('#lear .earbar');S['dead']=True
    await g.evaluate("act_end=document.querySelector('[data-a=endLive]').click()");await g.wait_for_timeout(1500)
    S['script']=[(1500,tk('1','ko','감사합니다.',' Thank you.',300))];g=await page(['iPhone Microphone','AirPods Pro'],dict(ear=True));await g.click('[data-a=begin]');r0=S.get('rest',0);ok(await until(g,'peek().talk'),'the quick line is blocked: it takes the other way');ok(S['rest']>r0 and texts()[-1].strip()=='Thank you.' and await g.evaluate('spoken.length')==0,'with the same good voice: '+texts()[-1]);ok(not (await g.evaluate('peek().held')),'and it keeps listening')
    # no headphones, on an iPhone: one tap, then it takes turns by itself
    S['dead']=False;S['tts'].clear();S['script']=[(1500,tk('1','ko','어서 오세요.',' Welcome.',300)),(2000,tk('1','ko',' 뭐 찾으세요?',' What are you looking for?',900)),(5200,tk('1','ko','오천 원이에요.',' It is five thousand won.',4600))];g=await page(['iPhone Microphone'],{})
    await g.evaluate("""()=>{window.log=[];const s={get type(){return this.t||'auto'},set type(v){this.t=v;log.push(v)}};Object.defineProperty(navigator,'audioSession',{value:s,configurable:true});const m=navigator.mediaDevices,real=m.getUserMedia.bind(m);window.streams=[];m.getUserMedia=async c=>{log.push(s.type==='playback'?'MIC REFUSED':'mic');if(s.type==='playback')throw new DOMException('x','InvalidStateError');const t=await real(c);streams.push(t);return t};const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.startsWith('blob')&&peek().talk)log.push('say, mic '+(streams.at(-1).getTracks()[0].readyState==='live'?'OPEN':'closed'));return pl.call(this)}}""")
    await g.evaluate("HTMLMediaElement.prototype.constructor&&0");await g.click('.earbar');ok(await until(g,"!!document.querySelector('.nowno')&&document.querySelector('.nowno').textContent==='2'",15000),'on an iPhone it first finds out which way makes a sound');await shot(g,'count');ok(await until(g,"!!document.querySelector('[data-a=earPick]')",25000),'then asks for the number');await shot(g,'pick');L0=await g.evaluate('log');print('   ',L0);ok(len(await g.locator('[data-a=earPick]').all())==5 and 'MIC REFUSED' not in L0,'five ways tried');
    await g.click('[data-a=earNone]');await g.wait_for_timeout(200);await shot(g,'none');T0=await g.inner_text('.tech');print('   ',T0);ok(all(f'{i} ' in T0 and 'ok' in T0 for i in range(1,6)) and 'Error' not in T0,'heard nothing: it shows what each way did');await g.click('[data-a=earAgain]');await until(g,"!!document.querySelector('[data-a=earPick]')",25000);S['tts'].clear();await g.evaluate('log.length=0');await g.click('[data-a=earPick][data-k="0"]');ok(await until(g,'peek().on'),'tap the number and it is listening');ok(await g.evaluate("JSON.parse(localStorage['dj.set']).ways.phone")=='own','and remembered');ok(await until(g,'peek().talk'),'says it by itself');ok(await until(g,'!peek().talk&&peek().on&&!peek().away',12000),'and listens again');L1=await g.evaluate('log');print('   ',L1);ok([x.strip() for x in texts()]==['Welcome. What are you looking for?'],'both sentences in one go, once they stopped talking: '+str(texts()));ok('say, mic closed' in L1 and 'say, mic OPEN' not in L1 and 'MIC REFUSED' not in L1,'through the loudspeaker: the microphone is closed while it talks');ok(L1.index('playback')<L1.index('say, mic closed')<len(L1)-L1[::-1].index('mic')-1,'then opened again')
    ok(await until(g,"peek().lines.length>=2&&peek().talk"),'and the next one is heard and said too');await g.wait_for_timeout(300);await shot(g,'loud');ok('five thousand' in texts()[-1],texts()[-1]);await g.click('[data-a=mic]');await g.wait_for_timeout(900);pk=await g.evaluate('peek()');ok(not pk['talk'] and not pk['held'] and not pk['on'],'Pause stops the voice');await g.click('[data-a=mic]');await g.wait_for_timeout(500);S['k'].send(json.dumps(dict(tokens=tk('1','ko','영수증 드릴까요?',' Would you like a receipt?',9000))));await until(g,'peek().talk');await g.evaluate("document.querySelector('[data-a=endLive]').click()");await g.wait_for_timeout(1200);ok(await g.evaluate("navigator.audioSession.type==='auto'&&streams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))"),'Finish while it talks leaves no microphone open');ok(await g.locator('.earbar').get_attribute('aria-checked')=='true' if await g.locator('.earbar').count() else True,'the switch stays on for next time')
    # alone, trying it out: your own Korean is said back too; the good voice missing is no reason for silence
    S['noway']=True;S['script']=[(1500,tk('1',OWN,'I will try' if OWN=='en' else 'Voy a probar','해 볼게요',300)),(3600,tk('1','ko','물 주세요.',' Water, please.',3000))];g=await page(['iPhone Microphone'],dict(ear=True));await g.click('[data-a=begin]');ok(await until(g,"spoken.some(x=>x[0].includes('Water'))"),"your own Korean too, in the phone's voice if need be: "+str(await g.evaluate('spoken')));S['script']=[(1500,tk('1','ko','안녕.',' Hi there.',300))];g=await page(['iPhone Microphone'],dict(ear=True));await g.evaluate('window.MUTE=1');await g.click('[data-a=begin]');ok(await until(g,"(peek().msg||'').includes('500')"),'and if nothing works it says so on the screen: '+str(await g.evaluate('peek().msg')));await shot(g,'fail');ok(await until(g,'!peek().held&&peek().on'),'and goes on listening');S['noway']=False;S['script']=[]
    g=await page(['iPhone Microphone','AirPods Pro'],{});await g.click('[data-a=begin]');await until(g,"peek().gear");await g.wait_for_timeout(200);await shot(g,'hint');print('   ',(await g.inner_text('#lear')).replace('\n',' | '))
    for w in ('own','call','close','web','phone'): # each way, in a real recording: said, microphone back, the next sentence still heard
        S['tts'].clear();S['script']=[(1500,tk('1','ko','어서 오세요.',' Welcome.',300)),(3500,tk('2','ko','뭐 드릴까요?',' What can I get you?',3000))];g=await page(['iPhone Microphone'],dict(ear=True,ways=dict(phone=w)));await g.evaluate("()=>{const s={get type(){return this.t||'auto'},set type(v){this.t=v}};Object.defineProperty(navigator,'audioSession',{value:s,configurable:true})}");await g.click('[data-a=begin]');n=0
        for _ in range(2):
            a1=await until(g,'peek().talk',12000);b1=await until(g,'!peek().talk&&!peek().away&&!peek().held&&peek().on',12000);n+=a1 and b1
        pk=await g.evaluate('peek()');ok(n==2 and len(pk['lines'])==2 and not pk['msg'],f"{w}: two sentences said and heard {pk['lines']} {pk['msg']}")
        if w=='own':
            await shot(g,'two');ok('Person 2' in await g.inner_text('#talk') if OWN=='en' else True,'two voices');await g.locator('#talk .ln button').first.click();await shot(g,'one');await g.click('[data-a=oneOther]');await g.wait_for_timeout(300);ok('Person' not in await g.inner_text('#talk'),'"all one person" joins them')
    ok(not errs,f'no errors {errs}');await b.close()
  finally:srv.kill()
  print('BAD' if bad else 'all ok',bad)
asyncio.run(main())
