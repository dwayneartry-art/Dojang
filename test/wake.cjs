// Resting: does a voice wake it before the held-back sound runs out, and does a fan, a road or a dropped spoon leave it asleep? Needs /tmp/chat.wav from test/synth.py
global.window={};const V=global.Voice=require('../src/voice.js');global.Ears=require('../src/ears.js').Ears;const {Engine}=require('../src/engine.js'),fs=require('fs');
const rd=(p,h)=>{const b=fs.readFileSync(p).subarray(h);return Float32Array.from(new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),v=>v/32768)};
const chat=rd('/tmp/chat.wav',44),m=JSON.parse(fs.readFileSync('/tmp/chat.json'));
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647-.5};
const noise={still:n=>Float32Array.from({length:n},()=>rnd()*.0006),fan:n=>{let l=0;return Float32Array.from({length:n},(_,i)=>{l=l*.97+rnd()*.03;return l*.12+Math.sin(i*2*Math.PI*50/16000)*.001})},road:n=>{let l=0;return Float32Array.from({length:n},(_,i)=>{l=l*.99+rnd()*.01;return l*.5*(1+.7*Math.sin(i/16000*.8))})},hiss:n=>Float32Array.from({length:n},()=>rnd()*.02),clatter:n=>{const y=Float32Array.from({length:n},()=>rnd()*.001);for(let k=0;k<n;k+=16000*3+((rnd()+.5)*30000|0))for(let i=0;i<1600&&k+i<n;i++)y[k+i]+=rnd()*.5*Math.exp(-i/250);return y}};
const rms=x=>Math.sqrt(x.reduce((a,v)=>a+v*v,0)/x.length);
let bad=0;for(const k in noise){const secs=180,bg=noise[k](16000*secs);const row=[];
 const e=new Engine({key:'x',onRest(){}});e.on=true;e.ctx={sampleRate:16000};e.connect=()=>{};e.off='quiet';let wakes=0;for(let i=0;i+1024<=bg.length;i+=1024){e.audio([bg.slice(i,i+1024)]);if(!e.off){wakes++;e.off='quiet';e.loud=[]}}row.push('false wakes in 3 min '+wakes);bad+=wakes;
 for(const g of [.3,.1,.03,.01]){const lat=[];m.forEach((l,q)=>{const s=chat.slice(l.start*16|0,l.end*16|0),k0=g*.1/rms(s)/1;const e=new Engine({key:'x',onRest(){}});e.on=true;e.ctx={sampleRate:16000};e.connect=()=>{};e.off='quiet';e.fuss=0;const b=noise[k](16000*8+s.length);s.forEach((v,i)=>b[16000*8+i]+=v*k0);let at=null;for(let i=0;i+1024<=b.length;i+=1024){e.audio([b.slice(i,i+1024)]);if(!e.off&&at===null){at=i/16-8000;if(at<0){e.off='quiet';e.loud=[];at=null}else break}}lat.push(at===null?'-':Math.round(at))});if(g===.3)bad+=lat.filter(x=>x==='-'||x>2500).length;row.push(`speech ${(20*Math.log10(g*.1)).toFixed(0)}dB vs room ${(20*Math.log10(rms(bg))).toFixed(0)}: `+lat.join(' '))}
 console.log(k+'\n  '+row.join('\n  '))}

console.log(bad?'BAD '+bad:'ok');process.exit(bad?1:0);
