# 똑똑해 (Ttokttokae)

The name means "you're smart", and 똑똑 is the sound of a knock. The mascot is 똑이 (Ttogi), a walnut, drawn in `src/mascot.js`. The web address, storage names and bundle id still say Dojang on purpose: changing them would cut installed copies off from their data.

Learn Korean from your own conversations. One codebase, two ways to install it:

- **Home Screen app**: `.github/workflows/web.yml` puts `www/` on GitHub Pages. Open the address in Safari, Share, Add to Home Screen, leave "Open as Web App" on.
- **iPhone app**: `.github/workflows/iphone.yml` builds the Capacitor project in `ios/` on a cloud Mac. Start it by hand from the Actions tab. It uploads to TestFlight once these repository secrets exist: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (App Store Connect API key, Admin role), `APPLE_TEAM_ID`. Create the app record first with bundle ID `com.paroi.dojang`.

No keys are in this code. The Soniox and Claude keys are typed into the app and stay on the phone. Before giving the app to other people, move both keys behind a small server.

| File | Job |
|---|---|
| `src/engine.js` | Microphone, live Korean and English, lines, second listen |
| `src/ears.js` | Lifts faint and distant voices before they are sent for transcription |
| `src/recording.js` | Keeps each conversation's sound (packed 4 to 1) and plays it back |
| `src/voice.js` | Works out which voice is yours, on the phone |
| `src/app.js` | Screens, lessons, the course, storage, Claude |
| `src/phrases.js` | Phrases it knows instantly, topics, sample chat |
| `src/ko.js` | Romanisation, phonetics, text matching |

`npm run build` makes `www/`. `npm test` plays a two-voice bilingual chat through the real microphone path with stand-in services. `test/group.py` does the same for four people at a distance, transcribing the app's own microphone output with a real Korean recogniser (models from sherpa-onnx, in `/tmp/asr`).

## Beyond recording

- `src/basics.js`: thirteen sentence shapes and the "Where are you going?" phrases. Works offline with no key.
- Ask: a chat that follows the learner's own standing instruction. Falls back to the built-in phrases when Claude cannot be reached.
- Korean age: distinct Korean words the learner can say from memory or said in recordings, set against rough child vocabulary sizes. For fun, not an assessment.

- `src/ways.js`: other natural ways to say each built-in phrase (casual, polite, extra polite, slang) and the marking. An answer is right, understood with a tip, or not there yet. Word order at the front of a sentence is free; the action has to stay whole and last. Claude is asked only when the phone cannot tell.
- `src/say.js`: Korean woman's voice from Soniox text to speech, kept on the phone after the first time. Falls back to the phone's own voice.
- Look: yellow stage, white reading sheets, light by default (Dark colours is a setting). `src/scene.js` draws the little places behind Ttogi.

## Languages

Korean, Japanese, Cantonese, Vietnamese, Thai, Indonesian, English, Spanish, French, Italian, German and Portuguese. Cantonese is sent to the listening service as Chinese (`sx`) and uses the phone's own voice (`noTts`). In the code `ko` always means the language being learned and `en` the one already spoken.

- `src/lang.js`: which language is on, matching and marking for everything but Korean, Japanese readings, and `applyLang()`, which pours a pack over the Korean content before the app starts.
- `src/pack-xx.js`: one file per language: basics, places, what people say to you, Ttogi's lines, sample chat. To add one, write a pack, add a line to `LANGS`, and list the file in `index.html`, `build.mjs` and `sw.js`. English is the other packs turned round.
- Each language stores its chats and progress under its own prefix (`dj.es.convos`); Korean keeps the original names. Backups carry all of them.
- `test/langs.py` goes through each one like a new tester, `test/marks.langs.cjs` checks the marking, `test/langbackup.py` the backup.

## The app in the person's own language

The first question is "What do you speak?", already set from the phone's language, and it can be changed under Settings, Language. The screens are written in English; `src/ui.js` swaps each piece of text for the one in `src/ui-xx.js` just before it is painted (same list, same order, `{}` for what the app fills in). Learning English, the meanings come from that language's own course. For any other pair, the meanings no course has yet are written once by Claude and kept on the phone. `python3 test/langs.py 'ko>en'` walks through as a Korean speaker learning English and lists any wording still in English.

## Ttogi's life

He grows with the learner's age in the language (`grown()`), wears headphones while recording, gets hungry after 20 minutes of use or at mealtimes (say a food out loud to feed him, `FOODS` in `src/mascot.js`), earns clothes (`OUTFITS` in `src/app.js`), has a first birthday pick, and dresses up from 1 to 3 January. He is never drawn with folds: they read as wrinkles. `python3 test/life.py` lives through all of it.

## Staying in place, and any language in

The app never moves you by itself. A language change, a new version, or the phone closing the app in the background restarts it, so `keepPlace()` stores the screen, scroll position and an open Settings page, and `boot` brings them back (for 15 minutes). `test/stay.py` covers this.

A line can be spoken in a third language. `tongue()` in `engine.js` says which: `ko` is the language being learned, `en` the learner's own, `x-..` any other. Soniox only translates between the first two, so for a third one the words as spoken are kept in `src` and Claude fills in both the learned language and the learner's own. `test/tongue.py` and `test/tongue.test.cjs` cover this. `test/crawl.py` presses every button on every screen.

## Exactly what was heard

The words on a line are always the ones the listening service heard, live and after the second listen. Claude translates and may *ask* ("Did they say 포항?", `wonder` in `src/app.js`); only a yes changes a word, and then it is remembered in `set.fixes`. A no is remembered in `set.nos`. Words the service was less than 60% sure of (`Turns.UNSURE`) get dots under them. The listener is told only names it could not know by itself: names of people, words you taught it, and names near you.

"Ttogi, stop" and "Ttogi, pause" are in `src/orders.js`, in every language of the app. They need his name, and nothing after the order.

An open line to the listening service is charged even in silence, so pausing hangs up. After two minutes without a word (`Engine.QUIET`) it also hangs up by itself, and the phone listens for a voice on its own (`stirs`): three seconds of sound are held back so the first word is not lost. `test/exact.py`, `test/orders.test.cjs` and `test/wake.cjs` check all this.

The same goes for what the learner says or types: `AS_SAID` in `src/app.js` is part of every translation request. Claude gives their words first, may say how they sound, and may offer another wording after that, but never in its place.

## Feeding Ttogi

One state at a time, in `F.st`: ready, start, hear, think, eating, ate. The badge, the colour behind him and the button all follow it, and "Listening" only shows once the microphone really is open. It stops by itself after nine seconds without a word. `src/food.js` holds the menu and about thirty shapes that can be drawn in any colours, each in four stages from full to empty. A dish that is not on the menu goes to Claude once, which gives its name, a shape and colours; it is then kept in `dishes` on the phone. `test/feed.py` walks through all of it.

Feeding, talking and his clothes are always in the "Play with Ttogi" row on the home screen (`withHim`), in the same order. Anything new gets a badge there; one-off moments (first birthday pick, growing up) are cards below it and never take its place.

## Saying the translation out loud

One switch (`set.ear`), on the home screen and while recording. Switching it on at home starts listening at once. `src/ear.js` then says everything said in the other language in the learner's own, whoever said it. It uses the live translation, not Claude, because that is there first; only a third language, or a word the learner has put right, waits for Claude.

- **Headphones:** each sentence is said as soon as it is translated, through the sound engine that is listening, and it goes on listening.
- **No headphones:** it takes turns (`Ear.air`). It waits until they have stopped for a moment, lets go of the microphone, says it, and listens again.

Which way of playing makes a sound while an app also uses the microphone differs between iPhones, and a page cannot tell that it is silent. So `Engine.mute` / `utter` / `unmute` know five ways, and the first time `earCheck` says a number in each one and the learner taps the one they heard (`set.ways`, one for headphones and one without). "No sound?" on the recording screen and "Test the sound" in Settings run it again.

Headphones are only guessed from microphone names (`Ear.headset`). If it ever hears its own sentence it drops that line and starts taking turns (`earEcho`).

Every address the app calls must also be in the `csp` list in `build.mjs`, or the browser blocks it silently; `test/doors.test.cjs` checks that.

`test/ear.py` checks it with pretend headphones and a pretend iPhone sound system.

## One person, one number

The live service often gives one person several numbers, more so when it is hurried. Three things keep that off the screen: a change of speaker in the middle of a sentence is ignored (`slip` in `Turns.orig`), voices that sound the same are joined on the phone (`Engine.link`), and a voice heard for less than a second is not a new person yet (`speakers`). An unfinished sentence gets three seconds to go on, a finished one a second and a half. "It's all one person" on any line joins the rest. `test/people.test.cjs`.

## Speed

`build.mjs` joins the source files into one `www/app.js` (plus `early.js`, the page, and only the packs for the two languages in use). Everything runs inside one function in `src/shell.js`, so `restart()` can swap in a fresh app for another language without reloading the page: listeners, timers and observers of the old one are switched off with it. Code outside functions must therefore use `addEventListener`, `document.addEventListener`, `setTimeout` and `setInterval` as usual (the shell takes them over), never `window.setTimeout`.

Fonts are carried by the app (`src/fonts`, made with `tools/fonts.py`): the everyday letters sit inside the page, and the app draws once they are ready, so no other font is ever visible. Korean body text uses the phone's own Korean font. `test/speed.py` measures, `test/switch.py` checks language changes, `test/leave.py` checks the back arrow while recording.
