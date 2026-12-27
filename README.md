# Learn Greek by Ear

*Ελληνικά με το αυτί*

A free, audio-first course in **modern Greek**, as people speak it every day in Athens, for English
speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading
required at the start**. Every phrase comes with a **pronunciation guide in English letters** that shows the
stress: *καλημέρα* is *kaliméra*, *ευχαριστώ* is *efkharistó*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear and Learn Russian by Ear: the same method and engine, adapted for Greek.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Greek alphabet, a few minutes a day.
4. **A few minutes, when you can: Listen › Hear the stress and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

Greek is said as it is written, and its spelling marks the stress with an accent. So there is no dictionary
and no model behind the guide: `app/lang.js` makes it from the spelling.

- **The guide:** *gh* for γ (*y* before e and i), *dh* for δ, *th* for θ, *kh* for χ (*h* before e and i),
  *u* for ου; αυ and ευ are *av*, *ev* or *af*, *ef*; μπ, ντ, γκ are *b*, *d*, *g*, with *m* or *n* before
  them inside a word. The stressed vowel has an accent.
- **The quick y:** in everyday words an unstressed ι before a vowel is a y (*παιδιά* is *pedhyá*), in words from
  books a full i (*βιβλίο* is *vivlío*). The usual endings go by rule; `GLIDE` and `FULL` in `app/lang.js` list
  the others, and `SAID` the few words said otherwise.
- **Letters** ([app/letters.js](app/letters.js)): 36 cards in 6 groups: the 24 letters (just like English, false
  friends, new shapes), then the pairs that make one sound. **Read** shows phrases you know by ear in Greek
  letters. There is a [printable chart](printables/alphabet.html).
- **Letters › Stress** ([app/tones.js](app/tones.js)): the stress falls on one of the last three syllables. A chart,
  twelve pairs that differ only by it (*πότε* / *ποτέ*, *νόμος* / *νομός*), and ten habits of Greek spelling.
- **Listen › Hear the stress:** a word plays and you see it without its accent; which syllable is stressed?
- **Listen › Tricky sounds:** 13 pairs a sound apart: *θέμα* / *δέμα*, *δίνω* / *ντύνω*, *χάνω* / *κάνω*,
  *βάζω* / *μπάζω*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Greek → English) and *How do you say…?* (English → Greek).
- **Two ways to say you.** The friendly *εσύ* and the polite *εσείς* are both taught, and the English prompt says
  which one is wanted.
- **A man's and a woman's forms.** *Είμαι κουρασμένος* for a man, *κουρασμένη* for a woman. The learner picks a
  voice, Nikos or Maria, and learns the forms that go with it.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): Greek words come apart, and English has borrowed the
  pieces: *φωτογραφία* is writing with light.
- **Songs:** a stress chant, *Φεγγαράκι μου λαμπρό*, *Περνά, περνά η μέλισσα* and the Easter hymn, *Χριστός ανέστη*.

### The voices

Microsoft's Greek neural voices, Nestoras (called Nikos here) and Athina (Maria), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 698 phrases, 37 conversations, 148 new sentences for
  listening, 4 songs, 36 letter cards, 12 stress pairs, 13 sound pairs, 116 word stories and 21 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Greek the engine needs: codes, voices, the pronunciation guide, syllables
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Greek alphabet, for the Letters tab
app/tones.js            the stress chart, stress pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the stress tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
tools/el.py             the word rules the tools share
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
I('want-tea', 'a tea, please', 'Ένα τσάι, παρακαλώ.'),
I('tired', "I'm tired", 'Είμαι {κουρασμένος|κουρασμένη}.'),   // a man's form | a woman's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, forms, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
