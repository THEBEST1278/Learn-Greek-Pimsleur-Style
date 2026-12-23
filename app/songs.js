// Songs for the Song tab. Only words that are free to use: a chant written for this app, two old children's
// rhymes that belong to everyone, and the Easter hymn, more than a thousand years old. (A modern
// song needs its writer's permission; one without it can still be "words only", with sections: [],
// teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Greek), en (meaning), gloss: [English, Greek] pairs in English order, so
//             the meaning lights up word by word. rom (the guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'stress',
    title: 'Πότε; Ποτέ!',
    titleEn: 'When? Never! (the stress chant)',
    artist: 'A stress chant · written for this app',
    source: '',
    video: '',
    about: 'Words that differ only by where the stress falls, then little sentences that use them. Exaggerate it: make the stressed syllable long and loud. Tap the table on the stress.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'Πότε; Ποτέ!', en: 'when? never!', gloss: [['when', 'Πότε'], ['never', 'Ποτέ']] },
        { th: 'Πίνω, γιατί πεινώ', en: 'I drink because I am hungry', gloss: [['I drink', 'Πίνω'], ['because', 'γιατί'], ['I am hungry', 'πεινώ']] },
        { th: 'Μιλώ με ένα μήλο', en: 'I am talking to an apple', gloss: [['I am talking', 'Μιλώ'], ['to', 'με'], ['an apple', 'ένα μήλο']] },
        { th: 'Θέλω άλλα, αλλά δεν μπορώ', en: 'I want others, but I can\'t', gloss: [['I want', 'Θέλω'], ['others', 'άλλα'], ['but', 'αλλά'], ["I can't", 'δεν μπορώ']] },
        { th: 'Ένας γέρος γερός', en: 'a strong old man', gloss: [['a', 'Ένας'], ['strong', 'γερός'], ['old man', 'γέρος']] },
        { th: 'Πότε χορός; Ποτέ, ποτέ!', en: 'when is the dance? never, never!', gloss: [['when', 'Πότε'], ['the dance', 'χορός'], ['never', 'Ποτέ'], ['never', 'ποτέ']] },
      ] },
    ],
    words: [
      { id: 'song-never', en: 'never', th: 'Ποτέ' },
      { id: 'song-apple', en: 'an apple', th: 'Ένα μήλο' },
      { id: 'song-i-drink', en: 'I drink', th: 'Πίνω' },
      { id: 'song-dance', en: 'a dance', th: 'Ένας χορός' },
    ],
    more: [
      { id: 'song-strong', en: 'strong (he is)', th: 'Γερός' },
      { id: 'song-others', en: 'others, other things', th: 'Άλλα' },
    ],
  },
  {
    id: 'moon',
    title: 'Φεγγαράκι μου λαμπρό',
    titleEn: 'My bright little moon',
    artist: 'A traditional children\'s song',
    source: '',
    video: '',
    about: 'The first song most Greek children learn. The story goes that under Ottoman rule children walked by moonlight to a secret night school. Greek children sing it to the tune of Twinkle, Twinkle, Little Star. The ending -άκι makes the moon small and dear.',
    sections: [
      { name: 'Song', lines: [
        { th: 'Φεγγαράκι μου λαμπρό,', en: 'my bright little moon,', gloss: [['my', 'μου'], ['bright', 'λαμπρό'], ['little moon', 'Φεγγαράκι']] },
        { th: 'φέγγε μου να περπατώ,', en: 'shine for me so that I can walk,', gloss: [['shine', 'φέγγε'], ['for me', 'μου'], ['so that I can walk', 'να περπατώ']] },
        { th: 'να πηγαίνω στο σχολειό,', en: 'so that I can go to school,', gloss: [['so that I can go', 'να πηγαίνω'], ['to school', 'στο σχολειό']] },
        { th: 'να μαθαίνω γράμματα,', en: 'so that I can learn my letters,', gloss: [['so that I can learn', 'να μαθαίνω'], ['my letters', 'γράμματα']] },
        { th: 'γράμματα, σπουδάματα,', en: 'letters and studies,', gloss: [['letters', 'γράμματα'], ['studies', 'σπουδάματα']] },
        { th: 'του Θεού τα πράματα.', en: 'the things of God.', gloss: [['the things', 'τα πράματα'], ['of God', 'του Θεού']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'the moon', th: 'Το φεγγάρι' },
      { id: 'song-bright', en: 'bright', th: 'Λαμπρό' },
      { id: 'song-walk', en: 'I walk', th: 'Περπατώ' },
      { id: 'song-letters', en: 'letters', th: 'Γράμματα' },
    ],
    more: [
      { id: 'song-little-moon', en: 'little moon', th: 'Φεγγαράκι' },
      { id: 'song-shine', en: 'shine! (give light)', th: 'Φέγγε!' },
    ],
  },
  {
    id: 'bee',
    title: 'Περνά, περνά η μέλισσα',
    titleEn: 'Here comes the bee',
    artist: 'A traditional singing game',
    source: '',
    video: '',
    about: 'Two children make a bridge with their arms and the others run under it in a line, singing. The bridge falls on the last one. The ending -όπουλο is a young one: μελισσόπουλο, a baby bee.',
    sections: [
      { name: 'Game', lines: [
        { th: 'Περνά, περνά η μέλισσα,', en: 'the bee is passing, is passing,', gloss: [['the bee', 'η μέλισσα'], ['is passing', 'Περνά'], ['is passing', 'περνά']] },
        { th: 'με τα μελισσόπουλα', en: 'with the baby bees', gloss: [['with', 'με'], ['the baby bees', 'τα μελισσόπουλα']] },
        { th: 'και με τα παιδόπουλα.', en: 'and with the little children.', gloss: [['and', 'και'], ['with', 'με'], ['the little children', 'τα παιδόπουλα']] },
      ] },
    ],
    words: [
      { id: 'song-bee', en: 'the bee', th: 'Η μέλισσα' },
      { id: 'song-passes', en: 'it passes, it goes by', th: 'Περνά' },
    ],
    more: [
      { id: 'song-baby-bees', en: 'the baby bees', th: 'Τα μελισσόπουλα' },
    ],
  },
  {
    id: 'easter',
    title: 'Χριστός ανέστη',
    titleEn: 'Christ is risen (the Easter hymn)',
    artist: 'The Easter hymn of the Orthodox Church · older than the 6th century · modern spelling',
    source: '',
    video: '',
    about: 'At midnight before Easter Sunday the lights go out, candles are lit one from another, and everyone sings this, believers or not. The words are the Greek of the early Church, said today with the modern sounds. Many of them you can still recognise: θάνατος, death; ζωή, life; χαρίζω, I give.',
    sections: [
      { name: 'Hymn', lines: [
        { th: 'Χριστός ανέστη εκ νεκρών,', en: 'Christ is risen from the dead,', gloss: [['Christ', 'Χριστός'], ['is risen', 'ανέστη'], ['from', 'εκ'], ['the dead', 'νεκρών']] },
        { th: 'θανάτω θάνατον πατήσας,', en: 'trampling down death by death,', gloss: [['trampling down', 'πατήσας'], ['death', 'θάνατον'], ['by death', 'θανάτω']] },
        { th: 'και τοις εν τοις μνήμασι', en: 'and to those in the tombs', gloss: [['and', 'και'], ['to those', 'τοις'], ['in', 'εν'], ['the', 'τοις'], ['tombs', 'μνήμασι']] },
        { th: 'ζωήν χαρισάμενος.', en: 'giving life.', gloss: [['giving', 'χαρισάμενος'], ['life', 'ζωήν']] },
      ] },
    ],
    words: [
      { id: 'song-life', en: 'life', th: 'Ζωή' },
      { id: 'song-death', en: 'death', th: 'Θάνατος' },
      { id: 'song-dead', en: 'from the dead (church Greek)', th: 'Εκ νεκρών' },
    ],
    more: [
      { id: 'song-giving', en: 'giving, granting (church Greek)', th: 'Χαρισάμενος' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
