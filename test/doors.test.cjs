// Every address the app calls must be on the page's own list, or the browser blocks it without a word. Pretend servers in the other tests do not notice.
const fs = require('fs'), path = require('path'), A = require('assert'), dir = path.join(__dirname, '..'), page = fs.readFileSync(dir + '/www/index.html', 'utf8'), list = page.match(/connect-src ([^;]*)/)[1].split(' ');
const js = fs.readdirSync(dir + '/src').filter(f => f.endsWith('.js')).map(f => [f, fs.readFileSync(dir + '/src/' + f, 'utf8')]); let n = 0;
for (const [f, s] of js) for (const m of s.matchAll(/(?:wss:\/\/[a-z0-9.-]+|(?<=fetch\([`'"])https:\/\/[a-z0-9.-]+|https:\/\/(?:api|tts|stt|nominatim)[a-z0-9.-]*)/g)) { n++; A(list.includes(m[0]), `${m[0]} in ${f} is not on the list`); }
A(n > 6, 'found too few addresses: ' + n); console.log('ok', n);
