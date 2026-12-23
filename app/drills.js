// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Greek, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Καλησπέρα! Πώς σε λένε;', "Good evening! What's your name?"], ['Τη λένε Ελένη.', 'Her name is Eleni.'], ['Καλά, ευχαριστώ. Κι εσύ;', 'Fine, thanks. And you?'], ['Καληνύχτα, τα λέμε!', 'Good night, see you!']),
  S('getting-by', ['Δεν μιλάω ελληνικά.', "I don't speak Greek."], ['Καταλαβαίνω λίγο.', 'I understand a little.'], ['Δεν ξέρω τι είναι αυτό.', "I don't know what this is."], ['Ένα λεπτό, παρακαλώ.', 'One moment, please.']),
  S('numbers', ['Είκοσι πέντε.', 'Twenty-five.'], ['Τρεις χιλιάδες.', 'Three thousand.'], ['Εκατό πενήντα.', 'A hundred and fifty.'], ['Δεκατέσσερα.', 'Fourteen.']),
  S('money', ['Αυτό κάνει δύο ευρώ.', 'This costs two euros.'], ['Δεν έχω μετρητά.', "I don't have cash."], ['Ο καφές είναι φτηνός εδώ.', 'Coffee is cheap here.'], ['Μπορώ να πληρώσω εδώ;', 'Can I pay here?']),
  S('want-have-can', ['Δεν θέλω καφέ.', "I don't want coffee."], ['Έχετε νερό;', 'Do you have water?'], ['Πρέπει να πληρώσω.', 'I have to pay.'], ['Μου αρέσει ο καφές.', 'I like coffee.']),
  S('question-words', ['Πού μένετε;', 'Where do you live?'], ['Πότε ανοίγει;', 'When does it open?'], ['Ποιος είναι αυτός;', 'Who is this?'], ['Γιατί είσαι εδώ;', 'Why are you here?']),
  S('cafe', ['Δύο καφέδες, παρακαλώ.', 'Two coffees, please.'], ['Ένα τσάι με γάλα.', 'A tea with milk.'], ['Έναν καφέ για έξω.', 'A coffee to take away.'], ['Χωρίς παγάκια, παρακαλώ.', 'Without ice, please.']),
  S('food', ['Το κοτόπουλο είναι νόστιμο.', 'The chicken is delicious.'], ['Δεν πίνω κρασί.', "I don't drink wine."], ['Πεινάς;', 'Are you hungry?'], ['Λίγο ψωμί, παρακαλώ.', 'A little bread, please.']),
  S('market', ['Ένα κιλό πορτοκάλια.', 'A kilo of oranges.'], ['Είναι πολύ μεγάλο.', "It's too big."], ['Μου αρέσει το μαύρο.', 'I like the black one.'], ['Δύο μπουκάλια ελαιόλαδο.', 'Two bottles of olive oil.']),
  S('directions', ['Το ξενοδοχείο είναι δεξιά.', 'The hotel is on the right.'], ['Η τράπεζα είναι πίσω από την πλατεία.', 'The bank is behind the square.'], ['Δεν είναι μακριά.', "It isn't far."], ['Στρίψτε αριστερά στη γωνία.', 'Turn left at the corner.']),
  S('transport', ['Το λεωφορείο φεύγει στις δέκα.', 'The bus leaves at ten.'], ['Πάμε με το μετρό.', "Let's go by metro."], ['Το επόμενο τρένο έχει καθυστέρηση.', 'The next train is delayed.'], ['Κατεβαίνω στην πλατεία.', "I'm getting off at the square."]),
  S('airport', ['Ποια είναι η βαλίτσα σας;', 'Which is your suitcase?'], ['Είμαι εδώ για τρεις μέρες.', "I'm here for three days."], ['Πού είναι η έξοδος;', "Where's the exit?"], ['Η πτήση έχει καθυστέρηση.', 'The flight is delayed.']),
  S('hotel', ['Το δωμάτιο δεν έχει θέα.', 'The room has no view.'], ['Θέλω ένα δωμάτιο για μία νύχτα.', 'I want a room for one night.'], ['Δεν δουλεύει το ασανσέρ.', "The lift doesn't work."], ['Τι ώρα είναι το πρωινό;', 'What time is breakfast?']),
  S('about-you', ['Μένω στην Αθήνα.', 'I live in Athens.'], ['Ο γιατρός είναι Έλληνας.', 'The doctor is Greek.'], ['Πού δουλεύετε;', 'Where do you work?'], ['Δεν είμαι από εδώ.', "I'm not from here."]),
  S('family', ['Ο αδερφός μου μένει στην Κρήτη.', 'My brother lives in Crete.'], ['Έχουμε τρία παιδιά.', 'We have three children.'], ['Η κόρη μου είναι δέκα χρονών.', 'My daughter is ten years old.'], ['Πού είναι ο παππούς;', "Where's grandpa?"]),
  S('free-time', ['Δεν παίζω ποδόσφαιρο.', "I don't play football."], ['Πάμε μια βόλτα στην παραλία;', 'Shall we go for a walk on the beach?'], ['Μου αρέσει να μαγειρεύω.', 'I like cooking.'], ['Ο φίλος μου παίζει κιθάρα.', 'My friend plays the guitar.']),
  S('days', ['Αύριο είναι Σάββατο.', 'Tomorrow is Saturday.'], ['Την Κυριακή δεν δουλεύω.', "I don't work on Sunday."], ['Χθες ήταν Τρίτη.', 'Yesterday was Tuesday.'], ['Τον χειμώνα μένω στην Αθήνα.', 'In the winter I live in Athens.']),
  S('telling-time', ['Είναι δύο και μισή.', "It's half past two."], ['Το μουσείο ανοίγει στις εννέα.', 'The museum opens at nine.'], ['Τρώμε το μεσημέρι.', 'We eat at noon.'], ['Είναι δέκα παρά πέντε.', "It's five to ten."]),
  S('weather', ['Σήμερα δεν βρέχει.', "It isn't raining today."], ['Τον Αύγουστο κάνει πολλή ζέστη.', "It's very hot in August."], ['Φυσάει στο νησί.', "It's windy on the island."], ['Θα κάνει κρύο αύριο.', 'It will be cold tomorrow.']),
  S('feelings', ['Τα παιδιά είναι χαρούμενα.', 'The children are happy.'], ['Δεν φοβάμαι.', "I'm not afraid."], ['Μου λείπει η Ελλάδα.', 'I miss Greece.'], ['Γιατί είναι λυπημένη;', 'Why is she sad?']),
  S('health', ['Με πονάει το πόδι μου.', 'My foot hurts.'], ['Ο γιατρός είναι στο νοσοκομείο.', 'The doctor is at the hospital.'], ['Δεν έχω πυρετό.', "I don't have a fever."], ['Το φαρμακείο είναι κλειστό.', 'The pharmacy is closed.']),
  S('phone', ['Δεν έχω το τηλέφωνό σου.', "I don't have your number."], ['Θα σε πάρω το βράδυ.', "I'll call you in the evening."], ['Στείλε μου μια φωτογραφία.', 'Send me a photo.'], ['Η μαμά μου δεν είναι εδώ.', "My mum isn't here."]),
  S('city', ['Το μουσείο κλείνει στις τρεις.', 'The museum closes at three.'], ['Ψάχνω έναν φούρνο.', "I'm looking for a bakery."], ['Η πόλη έχει πολύ κόσμο.', 'There are lots of people in the city.'], ['Το χωριό είναι πολύ όμορφο.', 'The village is very beautiful.']),
  S('faith', ['Η εκκλησία είναι ανοιχτή.', 'The church is open.'], ['Πιστεύω στον Χριστό.', 'I believe in Christ.'], ['Διαβάζω τη Βίβλο κάθε πρωί.', 'I read the Bible every morning.'], ['Προσεύχομαι για την οικογένειά μου.', 'I pray for my family.']),
  S('manners', ['Ευχαριστώ για τον καφέ.', 'Thank you for the coffee.'], ['Ευχαριστώ για το δώρο.', 'Thank you for the gift.'], ['Έχω ένα δώρο για τη μητέρα σου.', 'I have a gift for your mother.'], ['Καλό καλοκαίρι!', 'Have a good summer!']),
  S('reactions', ['Ίσως έχεις δίκιο.', "Maybe you're right."], ['Δεν είναι αλήθεια!', "It isn't true!"], ['Τέλεια, πάμε!', "Great, let's go!"], ['Νομίζω ότι είναι κλειστό.', "I think it's closed."]),
  S('home', ['Η γάτα είναι κάτω από το τραπέζι.', 'The cat is under the table.'], ['Άνοιξε την πόρτα.', 'Open the door.'], ['Το γάλα είναι στο ψυγείο.', 'The milk is in the fridge.'], ['Το παράθυρο είναι ανοιχτό.', 'The window is open.']),
  S('problems', ['Έχασα τα κλειδιά μου.', 'I lost my keys.'], ['Δεν δουλεύει το τηλέφωνό μου.', "My phone doesn't work."], ['Ξέχασα το διαβατήριό μου.', 'I forgot my passport.'], ['Μπορείτε να με βοηθήσετε, παρακαλώ;', 'Can you help me, please?']),
  S('opinions', ['Συμφωνώ μαζί σου.', 'I agree with you.'], ['Προτιμώ τη θάλασσα.', 'I prefer the sea.'], ['Η ταινία είναι βαρετή.', 'The film is boring.'], ['Δεν είναι εύκολο.', "It isn't easy."]),
  S('work', ['Η αδερφή μου δουλεύει σε σχολείο.', 'My sister works at a school.'], ['Αύριο δεν δουλεύω.', "I'm not working tomorrow."], ['Τελειώνω αργά απόψε.', 'I finish late tonight.'], ['Μου αρέσει η δουλειά μου.', 'I like my work.']),
  S('describing', ['Το σπίτι είναι παλιό.', 'The house is old.'], ['Ο αδερφός μου είναι ψηλός.', 'My brother is tall.'], ['Η βαλίτσα είναι βαριά.', 'The suitcase is heavy.'], ['Τα μάτια της είναι πράσινα.', 'Her eyes are green.']),
  S('past', ['Χθες πήγα στο μουσείο.', 'Yesterday I went to the museum.'], ['Είδα τον φίλο μου.', 'I saw my friend.'], ['Έφαγα πολύ.', 'I ate a lot.'], ['Δεν κοιμήθηκα καλά.', "I didn't sleep well."]),
  S('future', ['Αύριο θα δουλέψω.', "I'll work tomorrow."], ['Θα αγοράσω εισιτήρια.', "I'll buy tickets."], ['Δεν θα βρέξει.', "It won't rain."], ['Θα φάμε στο σπίτι.', "We'll eat at home."]),
  S('now', ['Η μαμά μου μαγειρεύει τώρα.', 'My mum is cooking now.'], ['Το πλοίο φεύγει!', 'The boat is leaving!'], ['Το φαγητό δεν είναι έτοιμο ακόμα.', "The food isn't ready yet."], ['Περιμένω το λεωφορείο.', "I'm waiting for the bus."]),
  S('compare', ['Το τρένο είναι πιο ακριβό από το λεωφορείο.', 'The train is more expensive than the bus.'], ['Η αδερφή μου είναι πιο ψηλή από μένα.', 'My sister is taller than me.'], ['Αυτό είναι το καλύτερο κρασί.', 'This is the best wine.'], ['Σήμερα κάνει λιγότερη ζέστη.', "It's less hot today."]),
  S('joining', ['Θέλω να πάω, αλλά δεν έχω χρόνο.', "I want to go, but I don't have time."], ['Αν θέλεις, πάμε μαζί.', "If you want, let's go together."], ['Δεν τρώω γιατί δεν πεινάω.', "I'm not eating because I'm not hungry."], ['Μετά τη δουλειά πάω σπίτι.', 'After work I go home.']),
  S('story', ['Μια μέρα βρήκε ένα κλειδί.', 'One day he found a key.'], ['Μετά πήγε στο σπίτι του.', 'Then he went to his house.'], ['Ζούσε στο βουνό με τη γάτα της.', 'She lived on the mountain with her cat.'], ['Στο τέλος ήταν χαρούμενοι.', 'In the end they were happy.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
