global.KO = require('../src/ko.js'); const H = require('../src/hints.js'), A = require('assert'), words = [...H.CITIES.map(c => c.ko), ...H.SIGHTS];
A.equal(H.nearest([36.05, 129.37]).ko, '포항'); A.equal(H.nearest([37.55, 126.99]).ko, '서울'); A.equal(H.nearest([-8.65, 115.13]), null);
console.log('tiger ->', H.guesses('호랑이.', words), '|', H.guesses('호랑이 가고 싶어', words)); A(H.guesses('호랑이.', words).includes('포항'));
A.deepEqual(H.changed('호랑이.', '포항'), { from: '호랑이', to: '포항' }); A.deepEqual(H.changed('호랑이에 가고 싶어요.', '포항에 가고 싶어요'), { from: '호랑이', to: '포항' }); A.equal(H.changed('안녕', '안녕!'), null);
const f = { from: '호랑이', to: '포항' }; A.equal(H.swap('호랑이.', f), '포항.'); A.equal(H.swap('아니 호랑이에서 왔어', f), '아니 포항에서 왔어'); A.equal(H.swap('호랑이띠예요', f), '호랑이띠예요'); A.equal(H.swap("Let's go to Po hang", { from: 'Po hang', to: 'Pohang' }), "Let's go to Pohang");
A(H.like('호랑이', '포항') >= .35); A(H.like('호랑이', '사과') < .35); console.log('places', words.length, 'chars', words.join('').length); console.log('ok');
