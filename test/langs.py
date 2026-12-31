# Every language, the way a new tester meets it: choose it in the tour, look round, record, take a lesson, ask, and switch back.
import asyncio,json,re,subprocess,sys,wave
import numpy as np
from playwright.async_api import async_playwright
n=np.random.default_rng(0).normal(0,300,16000*60).astype('<i2')
with wave.open('/tmp/langs.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(n.tobytes())
# them, me in my own language, me in the new language
SAY=dict(id=[('id','Mau pesan apa?','What would you like to order?'),('en',"I'm really hungry",'Saya lapar sekali'),('id','Kopi satu ya','One coffee please')],
 ja=[('ja','何名様ですか？','How many people?'),('en',"I'm really hungry",'本当にお腹が空きました'),('ja','二人です','Two people')],
 es=[('es','¿Qué le traigo?','What can I bring you?'),('en',"I'm really hungry",'Tengo mucha hambre'),('es','Un café, por favor','A coffee please')],
 pt=[('pt','O que vai querer?','What will you have?'),('en',"I'm really hungry",'Estou com muita fome'),('pt','Um café, por favor','A coffee please')],
 fr=[('fr','Vous avez choisi ?','Have you chosen?'),('en',"I'm really hungry","J'ai très faim"),('fr',"Un café, s'il vous plaît",'A coffee please')],
 it=[('it','Volete ordinare?','Would you like to order?'),('en',"I'm really hungry",'Ho molta fame'),('it','Un caffè, per favore','A coffee please')],
 de=[('de','Möchten Sie bestellen?','Would you like to order?'),('en',"I'm really hungry",'Ich habe großen Hunger'),('de','Einen Kaffee, bitte','A coffee please')],
 vi=[('vi','Bạn gọi món gì?','What will you order?'),('en',"I'm really hungry",'Tôi đói quá'),('vi','Cho tôi một ly cà phê nhé','A coffee please')],
 th=[('th','รับอะไรดี?','What will you have?'),('en',"I'm really hungry",'หิวมากครับ'),('th','ขอกาแฟแก้วนึงครับ','A coffee please')],
 yue=[('zh','想食啲乜？','What do you want to eat?'),('en',"I'm really hungry",'我好肚餓'),('zh','要一杯咖啡，唔該','A coffee please')],
 en=[('en','What can I get you?','Mau pesan apa?'),('id','Saya lapar banget','I am very hungry'),('en','One coffee, please','Kopi satu ya')])
SAY['ko']=[('ko','뭐 드릴까요?','What can I get you?'),('en',"I'm really hungry",'진짜 배고파요'),('ko','커피 하나 주세요','One coffee, please')]
BCP=dict(ko='ko-KR',ja='ja-JP',yue='zh-HK',vi='vi-VN',th='th-TH',id='id-ID',en='en-GB',es='es-ES',fr='fr-FR',it='it-IT',de='de-DE',pt='pt-BR')
WANT=dict(ko='집에 가고 싶어요',id='Saya mau pulang',ja='家に帰りたいです',es='Quiero ir a casa',pt='Quero ir pra casa',en='I want to go home',fr='Je veux rentrer à la maison',it='Voglio andare a casa',de='Ich will nach Hause gehen',vi='Tôi muốn về nhà',th='อยากกลับบ้านครับ',yue='我想返屋企')
H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
async def one(p,L,own='en',fresh=False):
    global SAY
    BASE=SAY;OX='zh' if own=='yue' else own;pair=fresh or (own!='en' and L!='en')
    if pair:SAY={L:[(BASE[L][0][0],BASE[L][0][1],WANT[own]),(OX,WANT[own]+('.' if own not in('ko','ja','yue','th') else ''),BASE[L][1][2] if L!='en' else "I'm really hungry"),(BASE[L][2][0],BASE[L][2][1],WANT[own])]}
    try:return await walk(p,L,own,fresh,OX)
    finally:SAY=BASE
async def walk(p,L,own,fresh,OX):
    SX='zh' if L=='yue' else L
    log=dict(cfg=[],ai=[],tts=[],hear=None)
    def tk(i):
        l,t,e=SAY[L][i];a=1200+i*2200;o=OX if l==SX else SX;w=t.split(' ');sp='1' if i==0 else '2'
        return [dict(text=(' ' if k else '')+x,start_ms=a+k*150,end_ms=a+k*150+140,is_final=True,speaker=sp,language=l,confidence=.97,translation_status='original') for k,x in enumerate(w)]+[dict(text=e,is_final=True,speaker=sp,language=o,source_language=l,translation_status='translation')]
    async def ws(k):
        st=dict(b=0,i=0,sent=0)
        def on(m):
            if isinstance(m,str):
                if m=='':k.send(json.dumps(dict(tokens=[],finished=True)));return
                j=json.loads(m)
                if 'model' in j:log['cfg'].append(j)
                return
            st['b']+=len(m)
            if log['hear']:
                if not st['sent'] and st['b']>12000:st['sent']=1;k.send(json.dumps(dict(tokens=[dict(text=log['hear'],start_ms=100,end_ms=300,is_final=True,speaker='1',language=SX,translation_status='original')])))
            elif st['i']<3 and st['b']/32>1900+st['i']*2200:k.send(json.dumps(dict(tokens=tk(st['i']))));st['i']+=1
        k.on_message(on)
    async def claude(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        q=json.loads(r.request.post_data)['messages'][0]['content'];log['ai'].append(q)
        if 'is read aloud' in q:o=[dict(i=x['i'],r='yomi '+str(x['i'])) for x in json.loads(re.search(r'\[\{.*\}\]',q.split('Reply with')[0],re.S)[0])]
        elif 'interpret live' in q:o=dict(lines=[dict(i=int(i),who='them' if int(i)==0 else 'me',said=s,**(dict(target=SAY[L][int(i)][2]) if s=='meaning' else dict(meaning=SAY[L][int(i)][2]))) for i,w,s in re.findall(r'^(\d+)\|([^|\s]+)\|(\w+)\|.*<NEW>',q,re.M)],replies=[dict(target=WANT[L],meaning='REPLY')],fix=[],words=[],about='food')
        elif 'transcript to learn from' in q:o=dict(lines=[dict(i=i,who='them' if i==0 else 'me',target=SAY[L][i][1] if SAY[L][i][0]==SX else SAY[L][i][2],meaning=SAY[L][i][2] if SAY[L][i][0]==SX else SAY[L][i][1],words=[[WANT[L],'x']],better='',betterMeaning='',why='') for i in range(3)])
        elif 'chat for looking up' in q:o=dict(text='',cards=[dict(target=WANT[L],meaning='go home',note='',words=[])],how='')
        elif 'plan a personal' in q:o=dict(units=[dict(id='u',title='Being hungry',goal='g',icon='food',pattern=dict(name='n',how='h',examples=[dict(target=WANT[L],meaning='m')]),items=['hungry'],extra=[])])
        elif 'Pick what is worth' in q:o=dict(title='Ordering coffee',topic='food',summary='s',items=[dict(id='hungry',side='say',line=1,label='hungry',target='',meaning='hungry',words=[],reply=dict(target=SAY[L][1][2],meaning='hungry',words=[]))])
        elif 'the other ways' in q:o=[]
        elif 'Translate these short' in q:log['tr']=log.get('tr',0)+1;o={k:'≈'+re.sub('[A-Za-z]','·',v) for k,v in json.loads(re.search(r'data\.\n(\{.*\})\nReply',q,re.S)[1]).items()}
        else:o=dict(v='near',tip='t')
        await r.fulfill(headers=H,json=dict(content=[dict(type='text',text=json.dumps(o,ensure_ascii=False))]))
    async def rest(r):
        q=r.request
        if q.method in('OPTIONS','DELETE'):return await r.fulfill(status=204,headers=H)
        if 'shared-voices' in q.url:return await r.fulfill(headers=H,json=dict(voices=[dict(id='Ana',gender='female',accent='American',description='Warm voice',style=['warm'],use_case=[]),dict(id='Sora',gender='female',accent='Korean',description='x',style=[],use_case=[])]))
        if q.url.endswith('/files'):return await r.fulfill(headers=H,json=dict(id='f1'))
        if q.url.endswith('/transcript'):return await r.fulfill(headers=H,json=dict(tokens=[t for i in range(3) for t in tk(i)]))
        await r.fulfill(headers=H,json=dict(id='t1',status='completed'))
    async def tts(r):
        if r.request.method=='OPTIONS':return await r.fulfill(status=204,headers=H)
        log['tts'].append(json.loads(r.request.post_data));await r.fulfill(status=500,headers=H,body='')
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/langs.wav']);c=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=1.5,**(dict(locale=BCP[own]) if fresh else {}),permissions=['microphone']);pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    js=open('www/app.js').read().replace('const boot = d =>','Object.assign(window,{BASICS,WAYS,KO,MARK});const boot = d =>');await pg.route('**/app.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));await pg.route_web_socket('wss://stt-rt.soniox.com/**',ws);await pg.route('https://api.anthropic.com/**',claude);await pg.route('https://api.soniox.com/**',rest);await pg.route('https://tts-rt.soniox.com/**',tts)
    await pg.add_init_script("if(!localStorage['dj.keys']){localStorage['dj.keys']='{\"soniox\":\"k\",\"claude\":\"k\"}';localStorage['dj.set']='{\"rr\":true,\"clips\":true,\"skipvoice\":true,\"stay\":true,\"place\":false}';localStorage['dj.convos']='{\"k1\":{\"id\":\"k1\",\"t\":1,\"title\":\"KOREAN CHAT\",\"lines\":[{\"id\":\"a\",\"who\":\"me\",\"ko\":\"안녕\",\"en\":\"hi\"}],\"items\":[],\"done\":true}}'}")
    await pg.add_init_script('window.UI_WATCH=1;addEventListener("pagehide",()=>{localStorage.uimiss=JSON.stringify([...new Set([...JSON.parse(localStorage.uimiss||"[]"),...(window.UI_MISS||[])])])})')
    if fresh:await pg.add_init_script("if(localStorage['dj.set']&&!localStorage.f){delete localStorage['dj.set'];delete localStorage['dj.convos'];localStorage.f=1}")
    async def tap(a,x=''):await pg.locator(f'[data-a="{a}"]{x}').first.click()
    seen=[]
    async def shot(k):
        await pg.screenshot(path=f'/tmp/lg_{L if not fresh else own+"-"+L}_{k}.png');w=await pg.evaluate('document.documentElement.scrollWidth');t=await pg.evaluate('document.body.innerText')
        if w>390:print('OVERFLOW',L,k,w)
        t=re.sub('똑똑해|똑이|한국어','',t).replace('Korean\nJapanese','')
        if 'ko' in (L,own):t=re.sub('[가-힣]|Korea','',t)
        if re.search('[가-힣]',t) or 'undefined' in t or re.search(r'\bKorea',re.sub('Korean\n','',t)):seen.append((k,re.findall(r'.{0,30}(?:[가-힣]+|undefined|Korea).{0,30}',t)[:4]))
    async def loaded():
        await pg.wait_for_load_state('load');await pg.wait_for_timeout(450)
    await pg.goto('http://localhost:8135/index.html');await pg.wait_for_timeout(500);await shot('pick')
    if fresh:assert await pg.evaluate("[OWN.code,LANG.code]")==[own,'ko' if own=='en' else 'en'],await pg.evaluate("[OWN.code,LANG.code]")
    await tap('own',f'[data-c="{own}"]')
    if own!='en' and not fresh:await loaded()
    await pg.wait_for_timeout(150);await shot('pick2');was=await pg.evaluate('LANG.code');await tap('lang',f'[data-c="{L}"]')
    if was!=L:await loaded()
    for i in range(5):await shot(f'tour{i}');await (tap('tourGo','[data-d="1"]') if i<4 else tap('tourEnd'))
    await pg.wait_for_timeout(300);await shot('home');home=await pg.evaluate('document.body.innerText');assert 'KOREAN CHAT' not in home,'mixed up with the Korean chats'
    await tap('prep','[data-k="cafe"]');await shot('cafe');await tap('closePlay')
    await tap('begin');await pg.wait_for_timeout(8600);await shot('live');sp=f'en-{own}.' if L=='en' else '' if L=='ko' else L+'.';rows=await pg.evaluate(f"JSON.parse(localStorage['dj.{sp}live']).c.lines.map(x=>[x.who,x.said,x.ko,x.en])")
    good=[('them','ko',SAY[L][0][1],SAY[L][0][2]),('me','en',SAY[L][1][2],SAY[L][1][1]),('me','ko',SAY[L][2][1],SAY[L][2][2])];assert [tuple(r) for r in rows]==good,rows
    g=log['cfg'][0];assert g['language_hints']==[SX,OX] and g['translation']['language_a']==SX,g
    await tap('endLive');await pg.wait_for_timeout(2600);await pg.evaluate("document.querySelector('#stamp').hidden=true");await shot('chat');await tap('part','[data-k="study"]');await shot('study')
    await tap('tab','[data-k="learn"]');await tap('path','[data-k="basics"]');await pg.wait_for_timeout(250);await shot('learn');await tap('unit','[data-id="basic-want"]');await pg.wait_for_timeout(200);await shot('unit');await tap('studyUnit');await pg.wait_for_timeout(200);await shot('pattern');await tap('seen')
    log['hear']=WANT[L];await pg.wait_for_timeout(300);await pg.locator('[data-a="drillMic"]').click();await pg.wait_for_timeout(1500);await shot('said');t=await pg.evaluate("document.querySelector('.heard')?.innerText");assert t and (own!='en' or t.startswith('You said it')) and await pg.locator('.heard.ok').count(),t
    steps=set()
    for _ in range(260): # through the rest of the lesson
        if await pg.locator('.fin').count():break
        for a in ('g','optW','opt','put'):
            e=pg.locator(('#play footer [data-a="g"][data-ok="1"]' if await pg.locator('#play footer [data-a="g"][data-ok="1"]').count() else '#play footer [data-a="g"]') if a=='g' else f'#play section [data-a="{a}"]:not([disabled])')
            if await e.count():
                if a=='put' and 'build' not in steps:steps.add('build');await shot('build')
                if a=='optW' and 'swap' not in steps:steps.add('swap');await shot('swap')
                await e.first.click();break
        else:
            if await pg.locator('[data-a="reveal"]').count():
                if 'mem' not in steps:steps.add('mem');await shot('mem')
                await tap('reveal')
        await pg.wait_for_timeout(60)
    await shot('fin');fin=await pg.locator('.fin').count();await tap('closePlay')
    await tap('tab','[data-k="ask"]');await shot('ask0');await pg.fill('#askin','go home');await tap('nope') if 0 else await pg.locator('#asend').click();await pg.wait_for_timeout(500);await shot('ask');assert WANT[L] in await pg.evaluate('document.body.innerText')
    await tap('tab','[data-k="listen"]');await tap('openSet');await pg.wait_for_timeout(300);await shot('settings');await tap('closeSet');await tap('tab','[data-k="learn"]');await tap('unit');await pg.locator('[data-a="item"]').first.click();await shot('item');await tap('tab','[data-k="log"]')
    if await pg.locator('[data-a="back"]').count():await tap('back')
    await shot('log');await tap('tab','[data-k="listen"]');await tap('openSet');await pg.wait_for_timeout(200);await pg.locator('[data-a="lang"][data-c="'+[x for x in('fr','it','es') if x not in(L,own)][0]+'"]').scroll_into_view_if_needed();await shot('settings2');await pg.evaluate("document.querySelector('#set section,#set').scrollTop=1e6");await shot('settings3')
    marks=await pg.evaluate("""([w])=>{const o=[];const u=BASICS.find(x=>x.id==='want').say[0],t={ko:u[0],en:u[1],words:u[2]},m=x=>(LANG.mark||MARK(KO))(x,t,WAYS[t.ko]||[]).v;const last=t.ko.replace(/[^\\p{L}\\p{M}\\s]/gu,'');return [m(last),m(last.split(' ').slice(0,1).join(' ')||'x'),m('zzz qqq')]}""",[WANT[L]])
    tt={(x['language'],x['voice']) for x in log['tts']};wire=[q for q in log['ai'] if '"ko"' in q or '"en"' in q];korea=[re.findall(r'.{30}(?:Korea|[가-힣]).{20}',q)[:2] for q in log['ai'] if re.search('Korea|[가-힣]',q)]
    if fresh:
        miss=await pg.evaluate('[...new Set([...JSON.parse(localStorage.uimiss||"[]"),...(window.UI_MISS||[])])]');miss=[m for m in miss if not re.match(r'^\(|^≈|^\+|.*(soniox\.com|claude\.com)|OpenStreetMap|Ana$|Sora$|Warm voice|Ordering coffee|Being hungry|hungry$|go home$|s$',m) and re.search('[A-Za-z]{3}',m)];print(f'{own} learning {L}: lesson finished {bool(fin)} steps {sorted(steps)} marks {marks} translated in {log.get("tr",0)} goes ERR {errs} odd {seen} wire {len(wire)}\n   still English ({len(miss)}):',*miss,sep='\n     ',flush=True);await b.close();return log
    # and back to Korean: untouched
    await tap('lang','[data-c="ko"]');await loaded();t=await pg.evaluate("[LANG.code,BASICS[0].say[0][0],document.body.innerText.includes('KOREAN CHAT')]")
    print(f'{L}: lesson finished {bool(fin)} steps {sorted(steps)} marks {marks} spoken as {tt} back in Korean {t} ERR {errs} left-over Korean {seen} in prompts {korea[:2]} wire {len(wire)}',flush=True);await b.close();return log
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8135','-d','www'],stdout=-3,stderr=-3);await asyncio.sleep(.6)
    try:
        async with async_playwright() as p:
            for x in [a for a in sys.argv[1:] if '>' in a]:
                o,L=x.split('>')
                try:
                    log=await one(p,L,o,True)
                    if x=='ja>ko':open('/tmp/lg_prompts2.txt','w').write('\n\n=======\n\n'.join(log['ai']))
                except Exception as e:print(x,'FAIL',str(e)[:700])
            if any('>' in a for a in sys.argv[1:]):return
            for L in (sys.argv[1:] or ['id','ja','es','pt','fr','it','de','vi','th','yue','en']):
                try:
                    log=await one(p,L,'id' if L=='en' else 'en')
                    if L=='es':open('/tmp/lg_prompts.txt','w').write('\n\n=======\n\n'.join(log['ai']))
                except Exception as e:print(L,'FAIL',str(e)[:700])
    finally:srv.kill()
asyncio.run(main())
