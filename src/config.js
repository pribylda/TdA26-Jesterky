// Centrální konfigurace aplikace.
module.exports = {
  PORT: Number(process.env.PORT) || 3000,

  // Výchozí lektorský účet (další lektoři se mohou zaregistrovat, viz níže).
  // Hodnoty lze přepsat proměnnými prostředí, ve výchozím stavu platí zadání.
  LECTURER_USERNAME: process.env.LECTURER_USERNAME || 'lecturer',
  LECTURER_PASSWORD: process.env.LECTURER_PASSWORD || 'TdA26!',

  // Specifikace Tour de App říká, že API je veřejné (bez autentizace). Zápis do API je proto
  // ve výchozím stavu otevřený; přihlášení chrání jen administraci ve webu.
  // API_WRITE_AUTH=1 vyžaduje přihlášení i pro POST/PUT/DELETE.
  API_WRITE_AUTH: process.env.API_WRITE_AUTH === '1',

  // Registrace lektorů (REGISTRATION_ENABLED=0 ji vypne, nový lektor pak nevznikne)
  REGISTRATION_ENABLED: process.env.REGISTRATION_ENABLED !== '0',
  USERNAME_MIN: 3,
  USERNAME_MAX: 30,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 128,
  REGISTER_MAX_PER_HOUR: 10,            // pokusů o registraci z jedné adresy za hodinu

  SESSION_TTL_MS: 8 * 60 * 60 * 1000,   // platnost přihlášení: 8 hodin
  LOGIN_MAX_ATTEMPTS: 10,               // max. pokusů o přihlášení …
  LOGIN_WINDOW_MS: 60 * 1000,           // … za 1 minutu z jedné adresy

  BODY_LIMIT: '256kb',                  // kvíz s mnoha otázkami je větší než kurz

  // Fáze 2: studijní materiály
  UPLOAD_DIR: process.env.UPLOAD_DIR || require('path').join(__dirname, '..', 'uploads'),
  MAX_FILE_BYTES: 30 * 1024 * 1024,     // max. 30 MB na jeden soubor
  MATERIAL_NAME_MAX: 120,
  MATERIAL_DESCRIPTION_MAX: 1000,
  MATERIAL_URL_MAX: 2048,
  // Povolené přípony souborů a jejich MIME typ (typ určuje server, ne klient).
  ALLOWED_FILES: {
    pdf:  'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    txt:  'text/plain',
    png:  'image/png',
    jpg:  'image/jpeg',
    jpeg: 'image/jpeg',
    gif:  'image/gif',
    mp4:  'video/mp4',
    mp3:  'audio/mpeg',
  },
  FAVICON_TIMEOUT_MS: 3000,
  FAVICON_ALLOW_PRIVATE: process.env.FAVICON_ALLOW_PRIVATE === '1', // jen pro testy!
  // Fáze 3: kvízy
  QUIZ_TITLE_MAX: 120,
  QUIZ_AUTHOR_MAX: 40,
  QUIZ_QUESTION_MAX: 500,
  QUIZ_OPTION_MAX: 200,
  QUIZ_OPTIONS_MIN: 2,
  QUIZ_OPTIONS_MAX: 10,
  QUIZ_QUESTIONS_MAX: 100,
  // Fáze 4: informační kanál
  FEED_MESSAGE_MAX: 2000,
  SSE_HEARTBEAT_MS: 25 * 1000,          // komentář „:ping“ drží spojení otevřené i přes proxy
  // Recenze kurzů
  REVIEW_AUTHOR_MAX: 40,
  REVIEW_TEXT_MAX: 1000,
  REVIEW_MAX_PER_MINUTE: 5,             // ochrana proti spamu z jedné adresy
  // Profil lektora
  PROFILE_NAME_MAX: 80,
  PROFILE_BIO_MAX: 1000,
  AVATAR_MAX_BYTES: 5 * 1024 * 1024,    // max. 5 MB na profilovou fotku
  COURSE_NAME_MAX: 120,
  COURSE_DESCRIPTION_MAX: 1000,
  COURSE_SUBJECT_MAX: 80,
  // Předdefinované předměty (česky = klíč uložený v databázi; překládá se na klientovi, viz strings.subjects.js)
  COURSE_SUBJECTS: ['Informatika', 'Matematika', 'Fyzika', 'Chemie', 'Biologie', 'Design', 'Jazyky', 'Dějepis', 'Zeměpis', 'Ekonomie', 'Jiné'],
  COURSE_TEACHER_MAX: 80,
  // Povolené hodnoty obtížnosti (prázdný řetězec = nevyplněno)
  COURSE_DIFFICULTIES: ['', 'beginner', 'easy', 'medium', 'hard', 'extreme'],
  // Povolené jazyky kurzu (shodné s nabídkou jazyků stránky)
  COURSE_LANGUAGES: ['cs', 'en', 'de', 'sk', 'pl'],
  // Automatické mazání kurzů po uplynutí počtu dnů od data uzavření (closedAt)
  COURSE_RETENTION_DAYS: Number(process.env.COURSE_RETENTION_DAYS) || 30,
  COURSE_CLEANUP_INTERVAL_MS: Number(process.env.COURSE_CLEANUP_INTERVAL_MS) || 60 * 60 * 1000,
};
