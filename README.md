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
