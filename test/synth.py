import ctypes,espeakng_loader as L,numpy as np,json,sys
from scipy.signal import resample_poly
e=ctypes.CDLL(L.get_library_path());sr=e.espeak_Initialize(1,0,L.get_data_path().encode(),0)
CB=ctypes.CFUNCTYPE(ctypes.c_int,ctypes.POINTER(ctypes.c_short),ctypes.c_int,ctypes.c_void_p);buf=[]
@CB
def cb(w,n,ev):
    if w and n>0:buf.append(np.ctypeslib.as_array(w,(n,)).copy())
    return 0
e.espeak_SetSynthCallback(cb)
def say(t,v,p):
    buf.clear();rc=e.espeak_SetVoiceByName(v.encode());assert rc==0,(v,rc);e.espeak_SetParameter(3,p,0);b=t.encode();e.espeak_Synth(b,len(b)+1,0,1,0,1,None,None);e.espeak_Synchronize()
    a=np.concatenate(buf)/32768;return resample_poly(a,320,441) if sr==22050 else a
S=[("them","밥 먹었어 자기야?","ko+f2",62),("me","Not yet, I'm really hungry.","en+m3",38),("them","뭐 먹고 싶어? 치킨 시킬까?","ko+f2",62),("me","네 좋아 치킨 먹자","ko+m3",38),("them","맥주도 마실래 오늘?","ko+f2",62),("me","Yes, but only one, I have work tomorrow.","en+m3",38),("them","Okay, that sounds good to me.","en+f2",62)]
rng=np.random.default_rng(1);out=[np.zeros(8000)];meta=[];n=8000
for w,t,v,p in S:
    a=say(t,v,p);a=a/abs(a).max()*(.3 if w=="me" else .12);meta.append(dict(who=w,text=t,start=n/16,end=(n+len(a))/16));out+=[a,np.zeros(6000)];n+=len(a)+6000
x=np.concatenate(out);x+=rng.normal(0,.003,len(x));(x*32767).astype('<i2').tofile('/tmp/chat.pcm');json.dump(meta,open('/tmp/chat.json','w'))
p=say("Hi, this is my voice. I am learning Korean and I live here right now. Yesterday I walked along the river for an hour.","en+m3",38);(p/abs(p).max()*.3*32767).astype('<i2').tofile('/tmp/enrol.pcm')
print([ (m['who'],round(m['end']-m['start'])) for m in meta])
