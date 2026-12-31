// Spoken orders: his name first, then "stop" or "pause", in any of the app's languages. Without the name, or with anything else after it, it is just talk.
const SPOKEN = (() => {
  const SURE = '똑이|똑기|똑끼|또기|또끼|똑히|t{1,2}og{1,2}(?:i|y|ie|ee)|t{1,2}ok{2}i|ttoki|トッ?ギ|トッ?キー?|とっ?ぎ|托吉|ต๊?อ?กกี้|ต๊กกี', MAYBE = '토끼|톡이|독이|toki|tokey|doki'; // the second lot are also ordinary words, so they only count at the start of a sentence
  const STOP = ['stop(?: recording| listening)?', 'finish', 'end', '그만(?:해|하자)?', '멈춰', '스톱', '스탑', '끝(?:내|내자)?', '종료', '止めて', 'とめて', '終わり', '終了', 'ストップ', '停(?:止|咗佢|咗)?', '完(?:咗|了)?', '结束', '結束', 'dừng(?: lại)?', 'kết thúc', 'หยุด', 'จบ', 'berhenti', 'selesai', 'setop', 'para', 'alto', 'termina', 'fin', 'arrêtes?(?: toi)?', 'arrête-toi', 'fini', 'termin[eé]e?', 'ferma(?:ti)?', 'basta', 'fine', 'stopp', 'ende', 'fertig', 'pare', 'fim', 'acabou'];
  const PAUSE = ['pause(?: recording| listening)?', 'wait', 'hold on', '일시 ?정지', '정지', '잠깐(?:만|만요)?', '잠시(?:만)?', '포즈', '퍼즈', '一時停止', '待って', 'ちょっと待って', 'ポーズ', '暫停', '暂停', '等(?:等|陣|一等|一下)', 'tạm dừng', 'chờ(?: chút)?', 'đợi(?: chút)?', 'หยุดชั่วคราว', 'พัก(?:ก่อน)?', 'รอ(?:ก่อน|แป๊บ)?', 'jeda', 'tunggu(?: sebentar)?', 'pausa', 'espera', 'attends', 'aspetta', 'warte', 'moment'];
  const re = (names, before) => new RegExp(`(${before})(?:(?:hey|ok|okay|ya|야|ねえ|喂),?\\s+)?(?:${names})(?:야|아|ちゃん)?[\\s,，、.!~]*(?:(${PAUSE.join('|')})|(${STOP.join('|')}))(?:\\s*(?:please|주세요|줘))?\\s*(?:[.!?。！？~]+|$)`, 'iu');
  const A = re(SURE, '^|[\\s.?!。？！,，、]'), B = re(MAYBE, '^|[.?!。？！]\\s*');
  return t => { const m = A.exec(t) || B.exec(t); return m ? { go: m[2] ? 'pause' : 'stop', cut: m[0].slice(m[1].length), rest: (t.slice(0, m.index + m[1].length) + t.slice(m.index + m[0].length)).trim() } : { rest: t }; };
})();
if (typeof module !== 'undefined') module.exports = SPOKEN;
