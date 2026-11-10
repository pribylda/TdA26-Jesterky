# Tour de App – tým <název>
Členové a role: …
Technologie: Node.js, Express, SQLite (better-sqlite3), vanilla JS, Docker
Spuštění: `docker compose up --build` (nasazení cca … minut)

tda-app/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
├── .dockerignore
├── src/
│   ├── server.js              # jen start: načte app a poslouchá na portu
│   ├── app.js                 # Express, middleware, napojení rout
│   ├── config.js              # port, lektor, limity (30 MB), povolené přípony
│   ├── db/
│   │   ├── index.js           # připojení SQLite
│   │   ├── schema.js          # CREATE TABLE (courses, materials, quizzes, questions, answers, feed)
│   │   └── seed.js            # základní data při startu
│   ├── middleware/
│   │   ├── auth.js            # requireAuth, isAuth
│   │   └── errors.js          # jednotné 400/404/500 odpovědi
│   ├── routes/
│   │   ├── api.js             # GET /api
│   │   ├── auth.js            # /api/login, /api/logout, /api/me
│   │   ├── courses.js         # fáze 1
│   │   ├── materials.js       # fáze 2
│   │   ├── quizzes.js         # fáze 3
│   │   ├── feed.js            # fáze 4 (příspěvky)
│   │   └── pages.js           # servírování HTML stránek a redirect /dashboard
│   └── services/
│       ├── sse.js             # správa klientů a broadcast
│       ├── feedEvents.js      # automatické události (nový materiál, nový kvíz)
│       └── favicon.js         # stažení faviconu u odkazů
├── uploads/                   # nahrané soubory (v .gitignore, ale vytvořit při startu)
└── public/
    ├── index.html             # jedna stránka, nebo samostatné HTML pro každou sekci
    ├── css/
    │   ├── base.css           # barvy a písma z brandmanuálu (CSS proměnné)
    │   └── components.css
    ├── js/
    │   ├── router.js          # klientské routování
    │   ├── api.js             # fetch wrapper
    │   └── views/
    │       ├── home.js
    │       ├── courses.js
    │       ├── courseDetail.js
    │       ├── login.js
    │       └── dashboard.js
    └── assets/                # logo, ikony