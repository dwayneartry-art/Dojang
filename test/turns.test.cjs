global.window={};const {Turns}=require('../src/engine.js');const T=new Turns();T.sess=1;
const o=(text,language,speaker,a,b,status='original')=>({text,language,speaker,start_ms:a,end_ms:b,is_final:true,translation_status:status});
const t=(text,source_language,speaker)=>({text,source_language,language:source_language==='ko'?'en':'ko',speaker,is_final:true,translation_status:'translation'});
T.feed([o('밥 ','ko','1',500,700),o('먹었어?','ko','1',700,1200)]);
T.feed([o(' Not',"en",'2',2000,2100),t('Did you eat?','ko','1')]);           // translation arrives after he has begun answering
T.feed([o(" yet, I'm",'en','2',2100,2500),o(' hungry.','en','2',2500,2900),t('아직, 배고파.','en','2'),{text:' 뭐',language:'ko',speaker:'1',is_final:false,translation_status:'original'}]);
T.feed([o(' 진짜?','ko','2',3000,3300)]); // same person, new sentence, switches language
T.feed([o(' 응','ko','2',6000,6300)]);    // long pause
console.log(T.list.map(u=>[u.spk,u.lang,u.text.trim(),u.tr,u.start,u.end]),T.live);
