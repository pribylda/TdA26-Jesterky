// Výchozí data – databáze není perzistentní, proto se plní při každém startu.
const crypto = require('crypto');
const config = require('../config');
const { hashPassword } = require('../services/password');

const now = () => new Date().toISOString();

function seed(db) {
  const lecturerId = crypto.randomUUID();
  const insertUser = db.prepare(
    'INSERT INTO users (uuid, username, passwordHash, role, createdAt, displayName, bio) VALUES (?,?,?,?,?,?,?)');
  insertUser.run(
    lecturerId, config.LECTURER_USERNAME,
    hashPassword(config.LECTURER_PASSWORD), 'lecturer', now(),
    'Lektor Think different Academy',
    'Učím webové technologie a programování. Baví mě vysvětlovat složité věci jednoduše a vést studenty k tomu, aby přemýšleli po svém.');

  // Druhý lektor pro možnost testování oddělení kurzů více lektorů
  const otherLecturerId = crypto.randomUUID();
  insertUser.run(
    otherLecturerId, 'novak',
    hashPassword('TdA26!'), 'lecturer', now(),
    'Jan Novák',
    'Webový designér a lektor CSS. Věřím, že dobrý web musí být hezký i použitelný na každém zařízení.');

  // Jazyk kurzu je pevný – obsah kurzů se nepřekládá. Předdefinované kurzy: 2 od každého
  // podporovaného jazyka (cs, en, de, sk, pl). Datum uzavření je náhodné (14 až 365 dní dopředu), aby kurzy
  // nebyly po startu hned smazány (kurz se maže 30 dní po uzavření).
  const randomClose = () => new Date(Date.now() + (14 + Math.floor(Math.random() * 352)) * 86400000).toISOString().slice(0, 10);
  const L = config.LECTURER_USERNAME;

  // uuid, name, description, subject, teacher, difficulty, language, closedAt, authorId, imageUrl, createdAt, updatedAt
  const insert = db.prepare('INSERT INTO courses VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
  const courses = [
    // name, description, subject, teacher, difficulty, language, closedAt, authorId
    // čeština
    ['Úvod do HTML',               'Základy webových stránek – tagy, struktura, sémantika.',                  'Informatika',  L,        'easy',     'cs', randomClose(), lecturerId],
    ['JavaScript pro začátečníky', 'První kroky v programování – proměnné, funkce, DOM.',                     'Informatika',  L,        'medium',   'cs', randomClose(),  lecturerId],
    // angličtina
    ['CSS and Responsive Design',  'How to make a website look good on mobile and on desktop.',               'Design',       'novak',  'easy',     'en', randomClose(),  otherLecturerId],
    ['Introduction to Databases',  'Tables, SQL queries and the basics of database design.',                  'Informatika', L,    'hard',     'en', randomClose(),  lecturerId],
    // němčina
    ['Einführung in Python',       'Erste Schritte mit Python – Variablen, Schleifen und Funktionen.',        'Informatika', L,        'beginner', 'de', randomClose(), lecturerId],
    ['Barrierefreies Webdesign',   'Wie Webseiten für alle nutzbar werden – Kontraste, Tastatur, Screenreader.', 'Design',    'novak',  'medium',   'de', randomClose(),  otherLecturerId],
    // slovenština
    ['Úvod do Gitu',               'Verzie, vetvy a spolupráca na kóde – základy Gitu a GitHubu.',            'Informatika',  L,        'easy',     'sk', randomClose(), lecturerId],
    ['Matematika pre programátorov', 'Logika, množiny a základy kombinatoriky pre začiatočníkov.',            'Matematika',   'novak',  'medium',   'sk', randomClose(),  otherLecturerId],
    // polština
    ['Algorytmy i struktury danych', 'Sortowanie, wyszukiwanie, stosy i kolejki krok po kroku.',              'Informatika',  L,        'extreme',  'pl', randomClose(), lecturerId],
    ['Podstawy cyberbezpieczeństwa', 'Hasła, phishing i bezpieczne korzystanie z internetu.',                 'Informatika',  'novak',  'beginner', 'pl', randomClose(),  otherLecturerId],
  ];
  courses.forEach(([name, description, subject, teacher, difficulty, language, closedAt, authorId], i) => {
    // různé časy vytvoření, aby bylo seřazení podle data stabilní
    const t = new Date(Date.now() - (courses.length - i) * 1000).toISOString();
    const uuid = crypto.randomUUID();
    insert.run(uuid, name, description, subject, teacher, difficulty, language, closedAt, authorId, '', t, t);
    if (i === 0) { seedQuiz(db, uuid); seedFeed(db, uuid); }
    // Náhodné hodnocení u části kurzů (zbylé kurzy zůstanou bez hodnocení)
    if (i === 0 || Math.random() < 0.7) seedReviews(db, uuid, language);
  });
}

// Náhodné ukázkové recenze: 2–7 hodnocení, spíš kladná; text je v jazyce kurzu.
function seedReviews(db, courseId, language) {
  const AUTHORS = ['Anna', 'Petr', 'Eliška', 'Tomáš', 'Lucie', 'Jakub', 'Karolína', 'Martin', 'Sofie', 'Ondřej', ''];
  const TEXTS = {
    cs: ['Srozumitelný výklad, super příklady.', 'Pro začátečníky ideální.', 'Mohlo by být víc cvičení.', 'Skvělý lektor, doporučuji!', 'Tempo bylo tak akorát.'],
    en: ['Clear explanations and great examples.', 'Perfect for beginners.', 'Would love more exercises.', 'Great teacher, highly recommended!', 'Just the right pace.'],
    de: ['Verständlich erklärt, tolle Beispiele.', 'Ideal für Anfänger.', 'Mehr Übungen wären schön.', 'Toller Kurs, sehr empfehlenswert!', 'Genau das richtige Tempo.'],
    sk: ['Zrozumiteľný výklad, super príklady.', 'Ideálne pre začiatočníkov.', 'Mohlo by byť viac cvičení.', 'Skvelý lektor, odporúčam!', 'Tempo bolo akurát.'],
    pl: ['Zrozumiałe wyjaśnienia, świetne przykłady.', 'Idealny dla początkujących.', 'Przydałoby się więcej ćwiczeń.', 'Świetny prowadzący, polecam!', 'Tempo w sam raz.'],
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const insert = db.prepare('INSERT INTO reviews (uuid, courseId, author, rating, text, createdAt) VALUES (?,?,?,?,?,?)');
  const n = 2 + Math.floor(Math.random() * 6);
  for (let k = 0; k < n; k++) {
    const rating = pick([2, 3, 3, 4, 4, 4, 5, 5, 5, 5]);
    const text = Math.random() < 0.6 ? pick(TEXTS[language] || TEXTS.cs) : '';
    const t = new Date(Date.now() - (n - k) * 3600000 * (1 + Math.floor(Math.random() * 48))).toISOString();
    insert.run(crypto.randomUUID(), courseId, pick(AUTHORS), rating, text, t);
  }
}

// Ukázkový kvíz k prvnímu kurzu (aby šlo kvízy hned vyzkoušet).
function seedQuiz(db, courseId) {
  const t = now(), quizId = crypto.randomUUID();
  db.prepare('INSERT INTO quizzes (uuid, courseId, title, createdAt, updatedAt) VALUES (?,?,?,?,?)')
    .run(quizId, courseId, 'Základy HTML', t, t);
  const q = db.prepare('INSERT INTO questions (uuid, quizId, position, type, question, options, correct) VALUES (?,?,?,?,?,?,?)');
  [
    ['singleChoice', 'Který tag vytvoří odkaz?', ['<a>', '<link>', '<href>', '<url>'], [0]],
    ['multipleChoice', 'Které z těchto značek jsou sémantické?', ['<header>', '<div>', '<article>', '<span>', '<footer>'], [0, 2, 4]],
    ['singleChoice', 'Jaký atribut určuje cílovou adresu odkazu?', ['src', 'href', 'target', 'rel'], [1]],
  ].forEach(([type, text, options, correct], i) =>
    q.run(crypto.randomUUID(), quizId, i, type, text, JSON.stringify(options), JSON.stringify(correct)));
}

// Ukázkový kanál k prvnímu kurzu: jedna automatická událost a jeden příspěvek lektora.
function seedFeed(db, courseId) {
  const ins = db.prepare(`INSERT INTO feed_posts (uuid, courseId, type, event, message, edited, createdAt, updatedAt)
                          VALUES (?,?,?,?,?,0,?,?)`);
  const t1 = new Date(Date.now() - 2000).toISOString(), t2 = new Date(Date.now() - 1000).toISOString();
  ins.run(crypto.randomUUID(), courseId, 'system', 'quiz_created', 'Byl přidán nový kvíz: Základy HTML', t1, t1);
  ins.run(crypto.randomUUID(), courseId, 'manual', null, 'Vítejte v kurzu! Novinky a upozornění najdete tady.', t2, t2);
}

module.exports = { seed };
