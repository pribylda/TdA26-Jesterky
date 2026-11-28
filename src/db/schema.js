// SQL schéma databáze. Tabulka users obsahuje lektory (výchozí účet i zaregistrovaní).
function createSchema(db) {
  db.exec(`
    CREATE TABLE users (
      uuid         TEXT PRIMARY KEY,
      username     TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      role         TEXT NOT NULL DEFAULT 'lecturer',
      createdAt    TEXT NOT NULL,
      displayName  TEXT NOT NULL DEFAULT '',   -- jméno zobrazené v profilu (prázdné = uživatelské jméno)
      bio          TEXT NOT NULL DEFAULT '',   -- krátké představení lektora („o mně“)
      avatarUrl    TEXT NOT NULL DEFAULT ''    -- cesta k profilové fotce (/uploads/avatars/…)
    );
    CREATE TABLE courses (
      uuid        TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      subject     TEXT NOT NULL DEFAULT '',   -- předmět (Informatika, Matematika, …)
      teacher     TEXT NOT NULL DEFAULT '',   -- jméno kantora (z přihlášení)
      difficulty  TEXT NOT NULL DEFAULT '',   -- beginner | easy | medium | hard | extreme
      language    TEXT NOT NULL DEFAULT 'cs', -- jazyk kurzu (cs | en | de | sk | pl)
      closedAt    TEXT NOT NULL DEFAULT '',   -- datum uzavření kurzu (ISO date)
      authorId    TEXT NOT NULL DEFAULT '',   -- uuid lektora z tabulky users
      imageUrl    TEXT NOT NULL DEFAULT '',   -- cesta k nahranému obrázku nebo URL
      createdAt   TEXT NOT NULL,
      updatedAt   TEXT NOT NULL
    );
    CREATE TABLE materials (
      uuid         TEXT PRIMARY KEY,
      courseId     TEXT NOT NULL REFERENCES courses(uuid) ON DELETE CASCADE,
      type         TEXT NOT NULL CHECK (type IN ('file', 'url')),
      name         TEXT NOT NULL,
      description  TEXT NOT NULL DEFAULT '',
      createdAt    TEXT NOT NULL,
      updatedAt    TEXT NOT NULL,
      -- type = 'file'
      storedName   TEXT,     -- název souboru na disku (uuid + přípona)
      originalName TEXT,     -- původní název souboru (pro stažení)
      mimeType     TEXT,
      sizeBytes    INTEGER,
      -- type = 'url'
      url          TEXT,
      faviconName  TEXT      -- název staženého faviconu v uploads/favicons
    );
    CREATE INDEX idx_materials_course ON materials(courseId, createdAt);

    -- Fáze 3: kvízy
    CREATE TABLE quizzes (
      uuid      TEXT PRIMARY KEY,
      courseId  TEXT NOT NULL REFERENCES courses(uuid) ON DELETE CASCADE,
      title     TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    CREATE INDEX idx_quizzes_course ON quizzes(courseId, createdAt);
    CREATE TABLE questions (
      uuid     TEXT PRIMARY KEY,
      quizId   TEXT NOT NULL REFERENCES quizzes(uuid) ON DELETE CASCADE,
      position INTEGER NOT NULL,
      type     TEXT NOT NULL CHECK (type IN ('singleChoice', 'multipleChoice')),
      question TEXT NOT NULL,
      options  TEXT NOT NULL,   -- JSON pole textů možností
      correct  TEXT NOT NULL    -- JSON pole indexů správných možností
    );
    CREATE INDEX idx_questions_quiz ON questions(quizId, position);
    -- Odevzdané kvízy: s volitelným jménem účastníka (prázdné = anonymní)
    CREATE TABLE submissions (
      uuid        TEXT PRIMARY KEY,
      quizId      TEXT NOT NULL REFERENCES quizzes(uuid) ON DELETE CASCADE,
      author      TEXT NOT NULL DEFAULT '',
      score       INTEGER NOT NULL,
      maxScore    INTEGER NOT NULL,
      answers     TEXT NOT NULL,   -- JSON: [{ questionUuid, selectedIndices, isCorrect }]
      submittedAt TEXT NOT NULL
    );
    CREATE INDEX idx_submissions_quiz ON submissions(quizId, submittedAt);

    -- Fáze 4: informační kanál (feed) kurzu – příspěvky lektora i automatické události
    CREATE TABLE feed_posts (
      uuid      TEXT PRIMARY KEY,
      courseId  TEXT NOT NULL REFERENCES courses(uuid) ON DELETE CASCADE,
      type      TEXT NOT NULL CHECK (type IN ('manual', 'system')),
      event     TEXT,                       -- jen u system: material_created, quiz_created, …
      message   TEXT NOT NULL,
      edited    INTEGER NOT NULL DEFAULT 0, -- 1 = příspěvek byl po vytvoření upraven
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    CREATE INDEX idx_feed_course ON feed_posts(courseId, createdAt);

    -- Recenze kurzů: veřejné a anonymní (portál nemá účty studentů), hodnocení 1–5 hvězd
    CREATE TABLE reviews (
      uuid      TEXT PRIMARY KEY,
      courseId  TEXT NOT NULL REFERENCES courses(uuid) ON DELETE CASCADE,
      author    TEXT NOT NULL DEFAULT '',
      rating    INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      text      TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL
    );
    CREATE INDEX idx_reviews_course ON reviews(courseId, createdAt);
  `);
}

module.exports = { createSchema };
