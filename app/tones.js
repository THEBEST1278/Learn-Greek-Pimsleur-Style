// Stress and tricky sounds of Greek, for the Stress page (Letters › Stress), Listen › Hear the stress
// and Listen › Tricky sounds.
//
// Every Greek word of two syllables or more has one stressed syllable, said louder and longer than the
// rest, and it is always one of the last three. Greek spelling marks it with an accent (καλημέρα), so you
// can see it, and it can be the only difference between two words: πότε is when, ποτέ is never. The vowels
// keep their full sound whether they are stressed or not.
//
//   check(word)        the stress of a word: its syllables, which one is stressed, and how it is said
//   CHART              words of two, three and four syllables, by stressed syllable (counted from the end)
//   CONTRASTS          words that differ only in stress, for the Stress page and the ear drill
//   CHANGES            sounds that are not said letter by letter, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable counted from the END: 1 the last, 2 the one before it, 3 the
  // third from the end. The ear drill asks which syllable of the word it is (BY_SYLLABLE): the word is shown
  // without its accent, one button per syllable.
  const LIST = ['1', '2', '3'];
  const LABEL = { 1: 'Stress on the last', 2: 'Stress on the last but one', 3: 'Stress third from the end' };
  const SHORT = { 1: 'last', 2: 'last but one', 3: 'third from the end' };
  const TONE_NAMES = { 1: 'last-syllable', 2: 'last-but-one', 3: 'third-from-the-end' };
  const TONE_HOW = { 1: 'the last syllable is the strong one', 2: 'the last syllable but one is the strong one', 3: 'the third syllable from the end is the strong one' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(19), 2: peak(12), 3: peak(5) };

  // The stress of a word. Null for anything that is not one Greek word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^ΆΈ-ώ]/.test(w)) return null;
    const parts = LANG.syllables(w), n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // a long word without its accent (capitals)
    if (k < 0) k = 0;
    const tone = String(n - k);
    if (n > 1 && !LIST.includes(tone)) return null;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? s.text.toUpperCase() : s.text)).join('-');
    a.why = n < 2
      ? 'One syllable: nothing to choose, so it has no accent.'
      : `${n} syllables (${parts.map(s => s.ch).join('·')}): the stress is on ${tone === '1' ? 'the last' : tone === '2' ? 'the last but one' : 'the third from the end'}, ${parts[k].ch}. Said ${a.sound}. The accent in the spelling shows it.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables', '4 syllables'],
    cols: [
      { key: '3', label: '3rd', sub: 'from the end' },
      { key: '2', label: '2nd', sub: 'from the end' },
      { key: '1', label: 'Last', sub: 'syllable' },
    ],
    rows: {
      '2 syllables': { 3: [], 2: [W('χώρα', null, 'a country')], 1: [W('νερό', null, 'water')] },
      '3 syllables': { 3: [W('θάλασσα', null, 'the sea')], 2: [W('παρέα', null, 'company, friends')], 1: [W('ουρανός', null, 'the sky')] },
      '4 syllables': { 3: [W('εισιτήριο', null, 'a ticket')], 2: [W('καλησπέρα', null, 'good evening')], 1: [W('ευχαριστώ', null, 'thank you')] },
    },
  };

  // Words that differ only in stress. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'pote', title: 'πότε or ποτέ', note: 'When is PÓ-te. Never is po-TÉ. The pair every learner mixes up.', words: [W('πότε', null, 'when?'), W('ποτέ', null, 'never')] },
    { key: 'alla', title: 'άλλα or αλλά', note: 'Other things: Á-la. But: a-LÁ.', words: [W('άλλα', null, 'others'), W('αλλά', null, 'but')] },
    { key: 'nomos', title: 'νόμος or νομός', note: 'A law is NÓ-mos, as in astronomy. A region of Greece is no-MÓS.', words: [W('νόμος', null, 'a law'), W('νομός', null, 'a region, a prefecture')] },
    { key: 'geros', title: 'γέρος or γερός', note: 'An old man: YÉ-ros. Strong, sturdy: ye-RÓS.', words: [W('γέρος', null, 'an old man'), W('γερός', null, 'strong')] },
    { key: 'pino', title: 'πίνω or πεινώ', note: 'I drink: PÍ-no. I am hungry: pi-NÓ. The spelling differs, the sounds do not.', words: [W('πίνω', null, 'I drink'), W('πεινώ', null, 'I am hungry')] },
    { key: 'milo', title: 'μήλο or μιλώ', note: 'An apple: MÍ-lo. I speak: mi-LÓ.', words: [W('μήλο', null, 'an apple'), W('μιλώ', null, 'I speak')] },
    { key: 'khoros', title: 'χώρος or χορός', note: 'Space, a room: KHÓ-ros. A dance: kho-RÓS.', words: [W('χώρος', null, 'a space'), W('χορός', null, 'a dance')] },
    { key: 'thea', title: 'θέα or θεά', note: 'A view: THÉ-a. A goddess: the-Á.', words: [W('θέα', null, 'a view'), W('θεά', null, 'a goddess')] },
    { key: 'fora', title: 'φόρα or φορά', note: 'Speed, a run-up: FÓ-ra. A time, as in one time: fo-RÁ.', words: [W('φόρα', null, 'speed, a run-up'), W('φορά', null, 'a time, once')] },
    { key: 'monos', title: 'μόνος or μονός', note: 'Alone: MÓ-nos. Single, odd: mo-NÓS.', words: [W('μόνος', null, 'alone'), W('μονός', null, 'single; odd')] },
    { key: 'tzami', title: 'τζάμι or τζαμί', note: 'A window pane: DZÁ-mi. A mosque: dza-MÍ.', words: [W('τζάμι', null, 'a window pane'), W('τζαμί', null, 'a mosque')] },
    { key: 'perno', title: 'παίρνω or περνώ', note: 'I take: PÉR-no. I pass: per-NÓ.', words: [W('παίρνω', null, 'I take'), W('περνώ', null, 'I pass')] },
  ];

  // Sounds that are not said letter by letter. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'five-i', title: 'Six ways to write i', note: 'ι, η, υ, ει, οι and υι are all said i. Long ago they were different sounds, and the spelling remembers. You only need to read them, not choose between them.',
      words: [W('σπίτι', null, 'a house'), W('ήλιος', null, 'the sun'), W('ύπνος', null, 'sleep'), W('εκεί', null, 'there')] },
    { key: 'gamma', title: 'γ is gh, or y', note: 'Before a, o, u and consonants γ is a soft gh from the back of the mouth. Before e and i it is y: γάλα is GHÁ-la, but γυναίκα is yi-NÉ-ka.',
      words: [W('γάλα', null, 'milk'), W('εγώ', null, 'I'), W('γυναίκα', null, 'a woman'), W('γέρος', null, 'an old man')] },
    { key: 'khi', title: 'χ is kh, or a soft h', note: 'Before a, o, u and consonants χ is kh, as in loch. Before e and i it moves forward, like the h of huge: χαρά is kha-RÁ, but χέρι is HÉ-ri.',
      words: [W('χαρά', null, 'joy'), W('έχω', null, 'I have'), W('χέρι', null, 'a hand'), W('όχι', null, 'no')] },
    { key: 'av-af', title: 'αυ and ευ are av or af, ev or ef', note: 'The υ of αυ and ευ is a consonant. Before a vowel or a voiced sound it is v, before k, p, t, s, f, th, kh it is f: αύριο ÁV-ri-o, αυτό af-TÓ.',
      words: [W('αύριο', null, 'tomorrow'), W('αυτό', null, 'this'), W('δουλεύω', null, 'I work'), W('εύκολο', null, 'easy')] },
    { key: 'b-d-g', title: 'μπ is b, ντ is d, γκ is g', note: 'β, δ and γ are v, dh and gh, so Greek writes b, d and g with two letters. Inside a word many people add a little m or n before them: πέντε PÉN-de.',
      words: [W('μπαμπάς', null, 'dad'), W('ντομάτα', null, 'a tomato'), W('πέντε', null, 'five'), W('αγκαλιά', null, 'a hug')] },
    { key: 'glide', title: 'ι before a vowel becomes y', note: 'In everyday words an unstressed i before another vowel is not a syllable of its own but a quick y: παιδιά is pe-DHYÁ, in two syllables. Words from books keep the i: βιβλίο vi-VLÍ-o.',
      words: [W('παιδιά', null, 'children'), W('χωριό', null, 'a village'), W('μάτια', null, 'eyes'), W('ποιος', null, 'who?')] },
    { key: 'sz', title: 'σ is z before a voiced consonant', note: 'Before β, γ, δ, μ and ρ, σ is said z: κόσμος is KÓZ-mos, as in the English cosmos said lazily.',
      words: [W('κόσμος', null, 'the world; people'), W('σβήνω', null, 'I put out'), W('σεισμός', null, 'an earthquake')] },
    { key: 'double', title: 'Two of the same are said once', note: 'Double consonants sound like single ones: θάλασσα THÁ-la-sa. Only γγ is different: it is ng.',
      words: [W('θάλασσα', null, 'the sea'), W('άλλος', null, 'other'), W('Ελλάδα', null, 'Greece'), W('εκκλησία', null, 'a church')] },
    { key: 'moves', title: 'The stress moves', note: 'It must stay within the last three syllables, so when a word grows, the stress moves along: μάθημα, a lesson, but μαθήματα, lessons.',
      words: [W('μάθημα', null, 'a lesson'), W('μαθήματα', null, 'lessons'), W('άνθρωπος', null, 'a human being'), W('ανθρώπου', null, 'of a human being')] },
    { key: 'past', title: 'A verb pulls its stress back in the past', note: 'In the past the stress jumps to the third syllable from the end. A short verb gets an e in front to carry it: κάνω, I do; έκανα, I did.',
      words: [W('κάνω', null, 'I do'), W('έκανα', null, 'I did'), W('αγοράζω', null, 'I buy'), W('αγόρασα', null, 'I bought')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'thema', kind: 'th', title: 'θέμα or δέμα', words: [W('θέμα', null, 'a subject, a theme'), W('δέμα', null, 'a parcel')] },
    { key: 'dino', kind: 'dh', title: 'δίνω or ντύνω', words: [W('δίνω', null, 'I give'), W('ντύνω', null, 'I dress (someone)')] },
    { key: 'dosi', kind: 'dh', title: 'δόση or τόση', words: [W('δόση', null, 'a dose'), W('τόση', null, 'so much')] },
    { key: 'khano', kind: 'kh', title: 'χάνω or κάνω', words: [W('χάνω', null, 'I lose'), W('κάνω', null, 'I do, I make')] },
    { key: 'khali', kind: 'kh', title: 'χαλί or καλή', words: [W('χαλί', null, 'a carpet'), W('καλή', null, 'good (she is)')] },
    { key: 'hina', kind: 'kh', title: 'χήνα or Κίνα', words: [W('χήνα', null, 'a goose'), W('Κίνα', null, 'China')] },
    { key: 'ghoma', kind: 'gh', title: 'γόμα or χώμα', words: [W('γόμα', null, 'an eraser'), W('χώμα', null, 'soil, earth')] },
    { key: 'ghala', kind: 'gh', title: 'γάλα or γκάλα', words: [W('γάλα', null, 'milk'), W('γκάλα', null, 'a gala')] },
    { key: 'vazo', kind: 'v', title: 'βάζω or μπάζω', words: [W('βάζω', null, 'I put'), W('μπάζω', null, 'I let in')] },
    { key: 'thiki', kind: 'th', title: 'θήκη or φύκι', words: [W('θήκη', null, 'a case, a cover'), W('φύκι', null, 'seaweed')] },
    { key: 'righa', kind: 'r', title: 'ρίγα or λίγα', words: [W('ρίγα', null, 'a stripe'), W('λίγα', null, 'a few')] },
    { key: 'psari', kind: 'ps', title: 'ψάρι or σάρι', words: [W('ψάρι', null, 'a fish'), W('σάρι', null, 'a sari')] },
    { key: 'xeni', kind: 'ps', title: 'ξένα or σένα', words: [W('ξένα', null, 'foreign things'), W('σένα', null, 'you')] },
  ];
  const KINDS = { th: 'θ or δ, θ or φ', dh: 'δ, ντ or τ', kh: 'χ or κ', gh: 'γ, χ or γκ', v: 'β or μπ', r: 'ρ or λ', ps: 'ψ and ξ' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
