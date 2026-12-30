# Four realistic voices round a table, 0.5 to 4 m from the phone. Needs sherpa-onnx models in /tmp/asr.
import sys,os,json,wave;os.chdir('/tmp/asr');sys.argv=['x'];import numpy as np
from scipy.signal import resample_poly
exec(open('bench.py').read().split('if __name__')[0].split("P='sherpa")[0]);exec(open('bench.py').read().split("def room")[1].join(["def room",""]).split("C={")[0])
s=so.OfflineTtsSupertonicModelConfig(**{k:D+f for k,f in dict(duration_predictor='duration_predictor.int8.onnx',text_encoder='text_encoder.int8.onnx',vector_estimator='vector_estimator.int8.onnx',vocoder='vocoder.int8.onnx',tts_json='tts.json',unicode_indexer='unicode_indexer.bin',voice_style='voice.bin').items()})
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=s,num_threads=2)))
def say(x,sid):
    g=so.GenerationConfig();g.sid=sid;g.num_steps=10;g.extra['lang']='ko' if re.search('[가-힣]',x) else 'en';a=t.generate(x,g);return resample_poly(np.array(a.samples),16000,a.sample_rate)
def hz(x):
    f=[]
    for i in range(0,len(x)-1600,800):
        w=x[i:i+1600];
        if (w**2).mean()<1e-4:continue
        c=np.correlate(w,w,'full')[1599:];l=42+c[42:246].argmax();f.append(16000/l)
    return round(float(np.median(f)))
if 'voices' in os.environ:print([(i,hz(say('안녕하세요 오늘 날씨가 정말 좋네요',i))) for i in range(10)]);raise SystemExit
ME,A,B,C_=[int(v) for v in os.environ.get('V','5,0,7,2').split(',')]
W=[(A,-46,'너 오늘 뭐 했어?'),(ME,-30,'I worked all day and I am so tired.'),(B,-53,'우리 치킨 먹으러 갈까?'),(C_,-50,'좋아, 나 배고파 죽겠어'),(ME,-30,'저도 갈래요'),(A,-46,'이번 주말에 시간 있어?'),(B,-53,'다음에 같이 바다 보러 가자'),(ME,-30,'That sounds really fun.'),(C_,-50,'오늘 날씨가 너무 추워요')]
parts=[];meta=[];n=16000
for sid,lv,x in W:
    a=say(x,sid);y=room(a,.4,6 if sid==ME else 1.6);y=y/np.sqrt((y**2).mean())*10**(lv/20);meta.append(dict(who='me' if sid==ME else 'them',spk=str([ME,A,B,C_].index(sid)+1),text=x,start=n/16,end=(n+len(a))/16));parts.append((n,y));n+=len(a)+11000
o=noise(n+16000)*10**(-66/20)
for p,y in parts:o[p:p+len(y)]+=y
o=(np.clip(o,-1,1)*32767).astype('<i2')
import scipy.signal as S_;st=np.zeros((len(o),2),'<i2');st[:,0 if os.environ.get('SIDE')!='R' else 1]=o # one live channel, as iPhones do
with wave.open('/tmp/group.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(16000);w.writeframes(st.tobytes()+b'\0'*128000)
json.dump(meta,open('/tmp/group.json','w'));e=say('Hi, I live here now and I am learning the language every day. Yesterday I went for a long walk by the river.',ME);(e/abs(e).max()*.3*32767).astype('<i2').tofile('/tmp/enrol2.pcm');print(len(meta),'lines',round(n/16000),'s')
