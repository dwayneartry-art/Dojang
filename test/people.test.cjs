// One person who keeps being given a new number stays one person; a really different voice becomes a second one.
global.window={};const A=require('assert');global.Voice=require('../src/voice.js');global.Ears=require('../src/ears.js').Ears;const {Engine,Turns}=require('../src/engine.js');const R=16000;
const say=(hz,bright,secs)=>Int16Array.from({length:secs*R},(_,i)=>{let v=0;for(let k=1;k<18;k++)v+=Math.sin(2*Math.PI*hz*(1+.03*Math.sin(i/R*9))*k*i/R)*Math.exp(-k/bright);return v*2500});
const e=new Engine({key:'x'});e.turns.sess=0;let at=0;const merged=[];e.o.onSame=(a,b)=>merged.push([a,b]);
const talk=(sp,hz,br,secs,text,gap=.4)=>{const x=say(hz,br,secs);e.pcm.push(x);e.total+=x.length;const t=at;at+=secs*1000;const ch=e.turns.feed([{text,start_ms:t,end_ms:at,speaker:sp,language:'ko',is_final:true,confidence:.9,translation_status:'original'}]);ch.forEach(u=>e.study(u));const z=new Int16Array(gap*R);e.pcm.push(z);e.total+=z.length;at+=gap*1000;};
talk('1',200,5,2,'이거 얼마예요?');talk('2',205,5,2,'너무 비싸요.');talk('3',196,5,1.5,'깎아 주세요.');
A.deepEqual(Object.keys(e.speakers),['0:1'],'one voice, one person: '+Object.keys(e.speakers));
talk('4',110,2.2,2,'안 돼요.');A.equal(Object.keys(e.speakers).length,2,'a different voice is a second person');talk('2',203,5,2,'네, 알겠어요.');A.equal(Object.keys(e.speakers).length,2);A.equal(e.turns.list.at(-1).spk,'0:1');
// a flip in the middle of a sentence
const T=new Turns();T.smooth=true;const o=(text,speaker,a,b,language='ko')=>({text,language,speaker,start_ms:a,end_ms:b,is_final:true,translation_status:'original'});
T.feed([o('저는 오늘','1',0,500),o(' 시장에','2',520,900),o(' 갔어요.','2',910,1300),{text:'I went to the market today.',speaker:'2',language:'en',source_language:'ko',is_final:true,translation_status:'translation'}]);A.equal(T.list.length,1);A(T.list[0].tr.startsWith('I went'));T.feed([o(' 그래요?','2',1500,1900)]);A.equal(T.list.length,2,'after the sentence has ended a new speaker is a new line');
T.feed([o(' 음 그러니까','1',5000,5600),o(' 내일은','1',8000,8500)]);A.equal(T.list.length,3,'two and a half seconds to think does not break an unfinished sentence');A.equal(T.list[2].text.trim(),'음 그러니까 내일은');
console.log('ok');
