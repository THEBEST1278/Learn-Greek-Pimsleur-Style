# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Greek:** what people in Greece say, friendly (*εσύ*) or polite (*εσείς*), and say in the English
  prompt which one is wanted.
- **Spelling:** normal modern spelling with its accents. The question mark is `;`. Write numbers as words.
- **A man's and a woman's forms:** where they differ, write both, `{man's form|woman's form}`:
  `Είμαι {κουρασμένος|κουρασμένη}.` In a conversation, `{>…|…}` is a form that depends on whom the line is
  said to.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word where ι is a quick y
  goes in `GLIDE`, one where it is a full syllable in `FULL`, a word said otherwise in `SAID`.
- **Notes:** a note can have Greek in [square brackets]; the Greek voice says it.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched
  forms and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
