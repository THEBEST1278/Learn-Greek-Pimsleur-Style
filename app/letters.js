// The Greek alphabet, for the Letters tab: 24 letters, then the pairs of letters that make one sound.
// Eight look and sound much like English, six look like English letters but are other sounds (the false
// friends: Β is v, Η is i, Ν is n but its small form ν looks like v, Ρ is r, Υ is i, Χ is kh), and ten are
// new shapes, many of them known from maths. Greek is said the way it is written once you know the pairs:
// αι is e, ει and οι are i, ου is u, μπ is b, ντ is d.
//
// Each item is one letter or pair.
//   th      – the letter, capital and small, shown big on screen
//   name    – the letter's name, said by the voice (for a pair, the names of its two letters)
//   rom     – the name in Latin letters (from app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel' or 'pair'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'same', title: 'Letters 1 · Just like English',
        items: [
          S('same', 'Α α', 'άλφα', 'a', 'Alpha is a, as in father', ex('αγάπη', 'love')),
          S('same', 'Ε ε', 'έψιλον', 'e', 'Epsilon is e, as in met', ex('εδώ', 'here')),
          S('same', 'Ζ ζ', 'ζήτα', 'z', 'Zeta is z', ex('ζωή', 'life')),
          S('same', 'Ι ι', 'γιώτα', 'i', 'Iota is i, like the ee in see, but short. The small one has no dot', ex('ιδέα', 'an idea')),
          S('same', 'Κ κ', 'κάπα', 'k', 'Kappa is k, without the puff of air English puts after it', ex('καφές', 'coffee')),
          S('same', 'Μ μ', 'μι', 'm', 'Mu is m. The small one has a tail at the front', ex('μαμά', 'mum')),
          S('same', 'Ο ο', 'όμικρον', 'o', 'Omicron, the little o, is o, as in more', ex('όνομα', 'a name')),
          S('same', 'Τ τ', 'ταυ', 't', 'Tau is t, with the tongue against the teeth', ex('τώρα', 'now')),
        ],
      },
      {
        key: 'false', title: 'Letters 2 · False friends',
        items: [
          S('false', 'Β β', 'βήτα', 'v', 'Beta looks like B but is v', ex('βιβλίο', 'a book')),
          S('false', 'Η η', 'ήτα', 'i', 'Eta looks like H but is a vowel: i, just like iota. The small one looks like an n', ex('ημέρα', 'a day')),
          S('false', 'Ν ν', 'νι', 'n', 'Nu is n. Only the small one is tricky: it looks like a v', ex('νερό', 'water')),
          S('false', 'Ρ ρ', 'ρο', 'r', 'Rho looks like P but is r, a quick tap of the tongue tip', ex('ρολόι', 'a watch, a clock')),
          S('false', 'Υ υ', 'ύψιλον', 'i', 'Upsilon looks like Y or u but is i, the third way to write it', ex('ύπνος', 'sleep')),
          S('false', 'Χ χ', 'χι', 'kh', 'Chi looks like X but is kh, like the ch of Scottish loch. Before an e or i sound it is softer, like the h of huge', ex('χαρά', 'joy')),
        ],
      },
      {
        key: 'new1', title: 'Letters 3 · New shapes',
        items: [
          S('new', 'Γ γ', 'γάμα', 'gh', 'Gamma is gh: a soft g made far back, as if you were gargling lightly. Before an e or i sound it is y, as in yes', ex('γάτα', 'a cat')),
          S('new', 'Δ δ', 'δέλτα', 'dh', 'Delta is dh, the th of this and mother', ex('δέντρο', 'a tree')),
          S('new', 'Θ θ', 'θήτα', 'th', 'Theta is th, the th of think', ex('θάλασσα', 'the sea')),
          S('new', 'Λ λ', 'λάμδα', 'l', 'Lambda is l', ex('λεμόνι', 'a lemon')),
          S('new', 'Π π', 'πι', 'p', 'Pi is p, as in the number pi', ex('πόρτα', 'a door')),
        ],
      },
      {
        key: 'new2', title: 'Letters 4 · More new shapes',
        items: [
          S('new', 'Ξ ξ', 'ξι', 'x', 'Xi is ks, the x of box, and it can start a word', ex('ξένος', 'a stranger, a foreigner')),
          S('new', 'Σ σ ς', 'σίγμα', 's', 'Sigma is s. It has two small forms: the second one stands only at the end of a word', ex('σεισμός', 'an earthquake')),
          S('new', 'Φ φ', 'φι', 'f', 'Phi is f', ex('φίλος', 'a friend')),
          S('new', 'Ψ ψ', 'ψι', 'ps', 'Psi is ps, as in lips, and you say both, even at the start of a word', ex('ψωμί', 'bread')),
          S('new', 'Ω ω', 'ωμέγα', 'o', 'Omega, the big o, the last letter. It sounds exactly like omicron', ex('ώρα', 'an hour')),
        ],
      },
      {
        key: 'vowels', title: 'Letters 5 · Two vowels, one sound',
        items: [
          S('pair', 'αι', 'άλφα γιώτα', 'e', 'Alpha iota together is e, as in met', ex('παιδί', 'a child')),
          S('pair', 'ει', 'έψιλον γιώτα', 'i', 'Epsilon iota together is i, like iota alone', ex('είναι', 'is')),
          S('pair', 'οι', 'όμικρον γιώτα', 'i', 'Omicron iota together is i too', ex('οικογένεια', 'a family')),
          S('pair', 'ου', 'όμικρον ύψιλον', 'u', 'Omicron upsilon together is u, as in rule', ex('ουρανός', 'the sky')),
          S('pair', 'αυ', 'άλφα ύψιλον', 'av, af', 'Alpha upsilon is av, or af before a sound like k, s or t', ex('αύριο', 'tomorrow')),
          S('pair', 'ευ', 'έψιλον ύψιλον', 'ev, ef', 'Epsilon upsilon is ev, or ef before a sound like k, kh or t', ex('ευχαριστώ', 'thank you')),
        ],
      },
      {
        key: 'pairs', title: 'Letters 6 · Two consonants, one sound',
        items: [
          S('pair', 'μπ', 'μι πι', 'b', 'Mu pi is b: Greek has no letter for it, as beta is v. Inside a word it is often mb', ex('μπίρα', 'a beer')),
          S('pair', 'ντ', 'νι ταυ', 'd', 'Nu tau is d, as delta is dh. Inside a word it is often nd', ex('ντομάτα', 'a tomato')),
          S('pair', 'γκ', 'γάμα κάπα', 'g', 'Gamma kappa is g, as in go. Inside a word it is often ng', ex('γκαράζ', 'a garage')),
          S('pair', 'γγ', 'δύο γάμα', 'ng', 'Two gammas are ng, as in finger', ex('Αγγλία', 'England')),
          S('pair', 'τσ', 'ταυ σίγμα', 'ts', 'Tau sigma is ts, as in cats', ex('τσάντα', 'a bag')),
          S('pair', 'τζ', 'ταυ ζήτα', 'dz', 'Tau zeta is dz, as in adze', ex('τζατζίκι', 'tzatziki')),
        ],
      },
    ],
  };

  // The names and the examples in Latin letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
