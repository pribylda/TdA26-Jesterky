# Tour de App – tým Jesterky

## Tým

**Název týmu:** Jesterky

| Člen | Role |
|---|---|
| Anna Uhlířová | _doplňte roli_ |
| David Přibyl | _doplňte roli_ |

## Použité technologie

- **Backend:** Node.js (v22.5 a novější, testováno na v22 a v26), Express 4
- **Databáze:** SQLite přes vestavěný modul `node:sqlite` (žádné nativní knihovny, nic se nekompiluje)
- **Frontend:** vanilla JavaScript (SPA s vlastním routerem), HTML5, CSS3 – bez frameworků a bez build kroku
- **Real-time:** Server-Sent Events (SSE) pro informační kanál kurzu
- **Brandmanuál TdA:** písmo Dosis, barvy `#0070BB`, `#0257A5`, `#91F5AD`, `#1A1A1A`, oficiální loga a ikony ze složky `public/assets/`

## Rychlý start a doba nasazení

Potřebujete jen Node.js 22.5+ (Docker ani žádná databáze se neinstalují).

```bash
cd "projekt jesterky"
npm install      # jediná závislost je Express
npm start        # aplikace běží na http://localhost:3000
```

**Doba nasazení:** `npm install` trvá řádově sekundy (naměřeno cca 1 s s cache, na čisté instalaci do cca 10 s podle rychlosti sítě), server je po `npm start` připravený za méně než 1 s. Celé nasazení tedy zabere zhruba 10–15 sekund (bez instalace samotného Node.js). Databáze je v paměti a naplní se sama při startu, takže není co migrovat ani konfigurovat.

Port lze změnit proměnnou `PORT`. Přihlášení lektora: uživatel `lecturer`, heslo `TdA26!`.

## Co aplikace umí

- **Kurzy** – katalog s vyhledáváním a filtry (předmět, lektor, obtížnost, jazyk, přepínač jen otevřené kurzy, řazení včetně nejlépe hodnoceného), detail kurzu; lektor kurzy vytváří s povinnými poli (název, popisek, předmět, obtížnost, jazyk z nabídky stránky, datum uzavření; jméno lektora se propisuje automaticky z přihlášení), může nahrát volitelný náhledový obrázek (nebo se použije výchozí motiv s logem z `public/assets/`), upravuje a maže (pouze své vlastní kurzy). U uzavřených kurzů je obrázek černobílý a běžní uživatelé nemohou stahovat soubory ani vypracovávat kvízy; po 30 dnech od uzavření se kurzy automaticky mažou z databáze (včetně souborů a souvisejících záznamů).
- **Studijní materiály** – soubory (až 30 MB) a odkazy s faviconem; spravovat smí pouze autor kurzu (fáze 2).
- **Kvízy** – jednoduchá i vícenásobná volba, okamžité vyhodnocení, anonymní statistiky; kvízy smí vytvářet a upravovat pouze autor kurzu (fáze 3).
- **Registrace lektorů** – stránka `/register` (jméno 3–30 znaků `a-z A-Z 0-9 . _ -`, heslo 8–128 znaků, kontrola hesla, orientační ukazatel síly). Jména jsou jedinečná bez ohledu na velikost písmen, po registraci je uživatel rovnou přihlášen; limit 10 pokusů za hodinu z jedné adresy. `REGISTRATION_ENABLED=0` registraci vypne.
- **Oblíbené kurzy** – srdíčko ♡ u každého kurzu (karta i detail) a filtr „Jen oblíbené“ v katalogu. Portál nemá účty studentů, proto se oblíbené ukládají v prohlížeči (`localStorage`, klíč `tda_favorites`) a na server se neposílají.
- **Recenze kurzů** – kdokoli může kurz ohodnotit 1–5 hvězdami a volitelně napsat jméno a text (max. 40 / 1000 znaků). Recenze jsou veřejné a anonymní, kurz zobrazuje průměr a rozpis hvězdiček, na kartách je odznak s průměrem. Mazat je smí jen přihlášený autor kurzu; proti spamu platí limit 5 recenzí za minutu z jedné adresy.
- **Informační kanál** – příspěvky lektora (úprava s označením, mazání), automatické systémové události (vytvoření a jakákoli změna názvu, popisku, předmětu, obtížnosti, termínu či náhledu kurzu; přidání, úprava i odebrání materiálů a kvízů) a okamžité zobrazení v reálném čase přes SSE (fáze 4).

## Brandmanuál a responzivita

- Používáme pouze oficiální písmo, barvy, loga a ikony TdA; ikony akcí, kanálu a dalších prvků jsou z dodaných podkladů.
- Rozhraní jsme ověřili v Chromu v šířkách **375 px (telefon), 768 px (tablet) a 1366 px (počítač)** na všech stránkách (domů, kurzy, detail kurzu, přihlášení, dashboard, správa kurzu). Nikde se neobjevuje vodorovné posouvání, navigace se na malých displejích zmenšuje a tlačítka se zalamují pod text.
- Ovládací prvky mají popisky, stavy chyb mají `role="alert"` a animace respektují `prefers-reduced-motion`.

## Další informace

- Veškerý text z databáze se na frontendu escapuje (ochrana proti XSS), hesla jsou hashovaná (scrypt), SQL dotazy jsou parametrizované a platí CSP bez inline skriptů (podrobnosti v části Zabezpečení níže).
- Podrobná dokumentace API a jednotlivých fází je dále v tomto souboru.

---

## 📋 Obsah

1. [Co tento projekt dělá?](#co-tento-projekt-dělá)
2. [Jak projekt spustit](#jak-projekt-spustit)
3. [Aktuální struktura souborů a složek](#aktuální-struktura-souborů-a-složek)
4. [Podrobný popis každého souboru a složky](#podrobný-popis-každého-souboru-a-složky)
5. [Jak funguje aplikace uvnitř?](#jak-funguje-aplikace-uvnitř)
6. [API – přehled dostupných adres](#api--přehled-dostupných-adres)
7. [Přihlášení](#přihlášení)
8. [Plán dalšího vývoje](#-plán-dalšího-vývoje)
9. [Zabezpečení](#zabezpečení)
10. [Soulad s OpenAPI specifikací](#soulad-s-openapi-specifikací-tour-de-app)
11. [Fáze 2 – studijní podklady ke kurzu](#fáze-2--studijní-podklady-ke-kurzu)
12. [Fáze 3 – kvízy](#fáze-3--kvízy)
13. [Fáze 4 – informační kanál a SSE](#fáze-4--informační-kanál-a-sse)

---

## Co tento projekt dělá?

Tato aplikace je jednoduchý **výukový portál Think different Academy** (fáze 1–4: kurzy, studijní materiály, kvízy a informační kanál).
- **Studenti / návštěvníci** mohou prohlížet nabídku kurzů a vyhledávat v nich bez nutnosti přihlášení.
- **Lektor** se může přihlásit do administrace (Dashboard) a spravovat kurzy (přidávat nové, upravovat název a popis, mazat), k nim studijní materiály (soubory a odkazy), kvízy a příspěvky v informačním kanálu.
- **Studenti** ke kurzu navíc vidí materiály, mohou vyplňovat kvízy a sledovat novinky v kurzu živě.

Aplikace běží jako webový server na Node.js. V prohlížeči funguje jako moderní **SPA (Single Page Application)** – stránka se při klikání na odkazy nepřenačítá celá, pouze JavaScript dynamicky vyměňuje obsah.

---

## Jak projekt spustit

Projekt se spouští **přímo v terminálu** (PowerShell, Příkazový řádek nebo Bash) bez nutnosti instalovat Docker.

### Požadavky
- Nainstalovaný [Node.js](https://nodejs.org/) verze **v22.5 nebo novější** (testováno na v22 a v26).

> **Proč není potřeba nic složitého instalovat?**  
> Používáme vestavěný modul `node:sqlite`, který je přímo součástí moderního Node.js. Díky tomu není potřeba kompilovat žádné externí knihovny přes C++ nástroje a projekt funguje okamžitě na všech počítačích.

### Postup spuštění

```bash
# 1. Přejdi do složky projektu
cd "projekt jesterky"

# 2. Nainstaluj závislosti (pouze při prvním spuštění nebo po stažení z GitHubu)
npm install

# 3. Spusť server
npm start
# nebo přímo: node server.js

# 4. Otevři webový prohlížeč a přejdi na:
http://localhost:3000
```

Server ukončíš stisknutím zkratky `Ctrl + C` v terminálu.

---

## Aktuální struktura souborů a složek

```
projekt jesterky/
├── server.js                  ← 🧠 Vstupní bod, jen spouští src/server.js
├── package.json               ← 📦 Konfigurace projektu, skripty a závislosti
├── package-lock.json          ← 🔒 Přesné uzamčené verze nainstalovaných balíčků
├── .gitignore                 ← 🙈 Seznam souborů, které se nenahrávají na GitHub
├── README.md                  ← 📖 Dokumentace k projektu
│
├── public/                    ← 🌐 Frontend (soubory posílané do prohlížeče)
│   ├── index.html             ← 🖥️ Čistá kostra aplikace (načítá CSS a JS moduly)
│   ├── css/
│   │   ├── base.css           ← Písma (Dosis), barvy, CSS proměnné, reset
│   │   └── components.css     ← Styly pro navigaci, karty kurzů, tlačítka, formuláře
│   ├── js/
│   │   ├── api.js             ← Pomocné funkce pro volání API a formátování
│   │   ├── router.js          ← Klientský router (obsluha URL a přepínání stránek)
│   │   └── views/             ← Samostatné JavaScriptové moduly jednotlivých obrazovek
│   │       ├── home.js        ← Domovská stránka (Hero, „O nás“, nejnovější kurzy)
│   │       ├── courses.js     ← Seznam všech kurzů s vyhledáváním
│   │       ├── courseDetail.js← Detail kurzu včetně studijních materiálů
│   │       ├── login.js       ← Přihlašovací formulář pro lektora
│   │       ├── dashboard.js   ← Dashboard: přehled kurzů (Upravit / Smazat) a stránka Přidat kurz
│   │       ├── courseForm.js  ← Sdílený formulář kurzu (nový kurz i úprava)
│   │       ├── quiz.js        ← Kvízy na stránce kurzu: spuštění, vyplnění, výsledek (fáze 3)
│   │       ├── feed.js        ← Informační kanál kurzu: živé zobrazení (SSE), správa příspěvků pro lektora (fáze 4)
│   │       ├── dashboardQuizzes.js ← Správa kvízů a jejich výsledků pro lektora (fáze 3)
│   │       └── dashboardCourse.js ← Stránka kurzu: úprava údajů, materiály, kvízy a novinky (fáze 2 + 3)
│   └── assets/                ← Statické soubory podle brandmanuálu
│       ├── TdA _ Fonts/       ← Oficiální písmo Dosis (TTF soubory)
│       ├── TdA _ Icons/       ← Ikony v SVG a PNG (úrovně, akce, zvířátka)
│       └── TdA _ Logo/        ← Oficiální loga TdA v SVG a PNG
│
├── src/                       ← 🏗️ Backend: Express aplikace, databáze, middleware, routy a služby
│   ├── server.js              ← Startovací skript backendu
│   ├── app.js                 ← Konfigurace Express aplikace a middleware
│   ├── config.js              ← Nastavení portů, limitů a přístupů
│   ├── db/
│   │   ├── index.js           ← Připojení k databázi
│   │   ├── schema.js          ← SQL schémata tabulek (users, courses, materials, quizzes, questions, submissions, feed_posts)
│   │   └── seed.js            ← Naplnění databáze vzorovými daty
│   ├── middleware/
│   │   ├── auth.js            ← Kontrola přihlášení lektora
│   │   ├── errors.js          ← Jednotné ošetření chyb (400, 404, 500)
│   │   ├── security.js        ← Bezpečnostní hlavičky (CSP…) a kontrola Origin (CSRF)
│   │   └── rateLimit.js       ← Omezení počtu neúspěšných přihlášení
│   ├── routes/                ← Oddělené routy pro jednotlivé fáze
│   │   ├── api.js             ← Informace o organizaci
│   │   ├── auth.js            ← Login, logout, ověření relace
│   │   ├── courses.js         ← Správa kurzů
│   │   ├── materials.js       ← API podkladů kurzu: soubory a odkazy (fáze 2)
│   │   ├── files.js           ← Stahování souborů (/uploads) a faviconů (/favicons)
│   │   ├── quizzes.js         ← API kvízů, odevzdání a výsledků (fáze 3)
│   │   ├── feed.js            ← API informačního kanálu a SSE stream (fáze 4)
│   │   └── pages.js           ← Obsluha HTML šablon
│   └── services/
│       ├── password.js        ← Hashování hesel (scrypt)
│       ├── materials.js       ← Převod podkladů z databáze na JSON podle specifikace
│       ├── quizzes.js         ← Kvízy: validace, ukládání, vyhodnocení, statistiky (fáze 3)
│       ├── multipart.js       ← Zpracování nahrávaných souborů (multipart/form-data)
│       ├── files.js           ← Ukládání a mazání souborů na disku
│       ├── sse.js             ← Server-Sent Events: odběratelé podle kurzu, rozesílání, heartbeat (fáze 4)
│       ├── feedEvents.js      ← Ukládání příspěvků a automatických událostí + jejich rozeslání (fáze 4)
│       └── favicon.js         ← Stahování ikon webů u odkazů (s ochranou proti SSRF)
│
└── uploads/                   ← 📁 Nahrané soubory (název = UUID); favicons/ = ikony odkazů
    └── .gitkeep
```

---

## Podrobný popis každého souboru a složky

### Kořenová složka projektu

#### `server.js`
Pouze vstupní bod – načte `src/server.js`. Veškerá logika backendu je ve složce `src/`.

#### `package.json`
Základní konfigurační soubor Node.js projektu.
- Definuje název a verzi projektu.
- Obsahuje příkaz pro start: `"scripts": { "start": "node server.js" }`.
- Obsahuje seznam potřebných balíčků: v naší verzi je to pouze čistý `"express"`.

#### `.gitignore`
Soubor s pravidly pro Git. Zajišťuje, aby se na GitHub nenahrávaly zbytečné nebo citlivé soubory:
- `node_modules/` – složka se staženými knihovnami (má desítky MB, každý si ji nainstaluje sám přes `npm install`).
- `uploads/*` – uživatelem nahrané soubory (nepatří do zdrojového kódu).
- Systémové a logovací soubory (`.log`, `.DS_Store`, `Thumbs.db`).

---

### Složka `public/` – Frontend v prohlížeči

Tato složka je rozdělena na samostatné soubory tak, aby byl kód přehledný, udržitelný a snadno rozšiřitelný.

#### `public/index.html`
Jediný HTML soubor aplikace (Single Page Application). Neobsahuje žádné zbytečné inline skripty ani obří styly:
- Načítá CSS soubory z `public/css/`.
- Obsahuje fixní hlavičku `<nav>` a prázdný `<main id="app">`, do kterého JavaScript vykresluje aktuální obrazovku.
- Načítá JavaScriptové soubory ve správném pořadí (pomocné funkce → jednotlivé pohledy → router).

#### Složka `public/css/`
- **`base.css`**: Základní nastavení vzhledu – import lokálního písma Dosis z `assets/`, definice barevných proměnných z brandmanuálu (`--blue: #0070bb`, `--blue-dark: #0257a5`, `--black: #1a1a1a`), CSS reset a globální nastavení textu.
- **`components.css`**: Styly pro opakující se komponenty – navigace, hero sekce, karty kurzů (`.card`), formuláře a tlačítka.

#### Složka `public/js/`
- **`api.js`**: Pomocné funkce pro komunikaci se serverem:
  - `api(url, options)` – obal nad funkcí `fetch`, který automaticky nastavuje hlavičky a převádí data na JSON.
  - `esc(text)` – escapuje text před vložením do HTML (ochrana proti XSS).
  - `formatDate(isoString)` – formátuje datum do přehledné české podoby.
- **`router.js`**: Klientský směrovač (router):
  - Hlídá změny v URL adrese (jak při kliknutí na odkaz, tak při použití tlačítek Zpět/Vpřed v prohlížeči).
  - Volá funkci `render()`, která podle cesty (`/`, `/courses`, `/courses/:uuid`, `/login`, `/dashboard`, `/dashboard/courses/:uuid`, jinak stránka 404) spustí odpovídající view.
  - Spravuje zobrazení přihlašovacího tlačítka v navigaci (`updateNav`).

#### Složka `public/js/views/`
Každá „stránka" má svůj vlastní oddělený soubor:
- **`home.js` (`viewHome`)**: Domovská stránka – uvítací Hero banner, krátký text „O nás“ a výběr až 6 nejnovějších kurzů.
- **`courses.js` (`viewCourses`)**: Kompletní přehled všech kurzů s interaktivním vyhledáváním a filtry (podle předmětu, lektora, obtížnosti, jazyka, přepínače jen otevřené kurzy a řazení).
- **`courseDetail.js` (`viewCourseDetail`)**: Detail kurzu – informace o kurzu (předmět, lektor, obtížnost, jazyk, datum uzavření), informační kanál (Novinky v kurzu), studijní materiály ke stažení a kvízy.
- **`login.js` (`viewLogin`)**: Přihlašovací formulář pro lektora s ošetřením chyb.
- **`dashboard.js` (`viewDashboard`, `viewDashboardNew`)**: Dashboard přihlášeného lektora je přehled kurzů; u vlastního kurzu je **Upravit** (otevře stránku kurzu) a **Smazat**, u cizího **Zobrazit detail**. Tlačítko **+ Přidat kurz** vede na `/dashboard/new`, po uložení se otevře stránka nového kurzu, kde lektor přidává materiály a kvízy.
- **`courseForm.js`**: Sdílený formulář kurzu (název, popisek, předmět, obtížnost, jazyk, datum uzavření, náhledový obrázek) pro vytvoření i úpravu.
- **`dashboardCourse.js` (`viewDashboardCourse`)**: Stránka `/dashboard/courses/:uuid` – nahoře formulář pro úpravu údajů kurzu, dále studijní materiály (soubory a odkazy), informační kanál a kvízy.
- **`dashboardQuizzes.js`**: Editor kvízů a zobrazení jejich výsledků pro lektora (součást `dashboardCourse.js`).
- **`quiz.js`**: Kvízy na stránce kurzu – spuštění, vyplnění a zobrazení výsledku (součást `courseDetail.js`).
- **`feed.js`**: Informační kanál kurzu – živé zobrazení přes SSE a správa příspěvků pro lektora (součást `courseDetail.js` a `dashboardCourse.js`).

#### Složka `public/assets/`
Všechny grafické podklady z dodaného brandmanuálu:
- **`TdA _ Fonts/`**: TTF soubory písma Dosis (různé tloušťky i variabilní font).
- **`TdA _ Icons/`**: Vektorové (SVG) i rastrové (PNG) ikony (úrovně obtížnosti beginner až extreme, akce, systémové ikony a maskot). Aplikace používá jen část z nich; kurzy zatím obtížnost nemají.
- **`TdA _ Logo/`**: Oficiální logotypy Think different Academy v různých barevných variantách.

---

### Složka `src/` – Backend

- **`server.js`** – spuštění serveru, **`app.js`** – sestavení Express aplikace (middleware + routy), **`config.js`** – nastavení (port, limity, lektorský účet; lze přepsat proměnnými prostředí `PORT`, `LECTURER_USERNAME`, `LECTURER_PASSWORD`).
- **`db/`** – `index.js` (připojení, SQLite v paměti), `schema.js` (tabulky `users`, `courses`, `materials`, `quizzes`, `questions`, `submissions`, `feed_posts`), `seed.js` (výchozí data při každém startu).
- **`middleware/`** – `auth.js` (session, `requireAuth`), `security.js` (hlavičky, CSP, kontrola Origin), `rateLimit.js` (omezení pokusů o login), `errors.js` (JSON chyby).
- **`routes/`** – `api.js`, `auth.js`, `courses.js`, `pages.js` (SPA); `materials.js` (fáze 2) a `quizzes.js` (fáze 3) jsou hotové, `feed.js` (fáze 4) je hotový.
- **`services/`** – `password.js` (hashování hesel); `sse.js` a `feedEvents.js` (fáze 4), `favicon.js` (fáze 2) a další služby kvízů a souborů.

---

## Zabezpečení

- Hesla jsou hashovaná (scrypt se solí), porovnání je v konstantním čase i pro neexistující uživatele.
- Session: náhodné 256bitové ID, cookie `HttpOnly; SameSite=Lax` (+ `Secure` přes HTTPS), platnost 8 h, nové ID při každém přihlášení.
- Administrace webu (`/dashboard`, `/dashboard/courses/:uuid`) přesměruje nepřihlášeného na `/login` a výsledky kvízů (`GET /api/quizzes/{quizId}/results`) vyžadují přihlášení vždy (401).
- Zápisové endpointy API (`POST/PUT/DELETE` u kurzů, materiálů, kvízů a kanálu) jsou podle zadání (OpenAPI) **ve výchozím stavu veřejné**. Po nastavení proměnné prostředí `API_WRITE_AUTH=1` vyžadují přihlášení lektora (401).
- Omezení pokusů o přihlášení (10 neúspěšných za minutu z jedné adresy → 429).
- Ochrana proti XSS: veškerý text z databáze se na frontendu escapuje; CSP `script-src 'self'` (bez inline skriptů).
- Další hlavičky: `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Cache-Control: no-store` pro API; kontrola hlavičky `Origin` (ochrana proti CSRF) platí vždy pro `/api/login` a `/api/logout`; pro ostatní zápisy do API se zapíná spolu s `API_WRITE_AUTH=1`.
- Všechny SQL dotazy jsou parametrizované; vstupy se validují (typ, délka názvu a popisku, formát UUID); limit velikosti těla požadavku.

---

### Složka `uploads/`
Místo, kam se ukládají nahrané studijní materiály (soubory z fáze 2) a ve složce `favicons/` ikony webů u odkazů. Obsah složky je ignorován systémem Git (kromě `.gitkeep`).

---

## Jak funguje aplikace uvnitř?

```
Uživatel v prohlížeči (index.html + router.js + views/*.js)
       │
       │  HTTP požadavky přes fetch (GET, POST, PUT, DELETE)
       ▼
   server.js → src/server.js (Express server běží na portu 3000)
       │
       ├── /api/courses  ──► SQLite databáze (v paměti přes node:sqlite)
       ├── /api/login    ──► Ověření jména/hesla → uložení relace v paměti serveru (Map sid → uživatel)
       ├── /static/*     ──► Vrací CSS, JS skripty a obrázky z public/
       └── /*            ──► Vrací index.html (SPA fallback pro všechny URL)
```

1. Uživatel zadá `http://localhost:3000`.
2. Server odešle soubor `index.html`.
3. Prohlížeč stáhne styly a skripty.
4. `router.js` zjistí aktuální URL adresu a zavolá příslušnou view funkci (např. `viewHome`).
5. JavaScript si přes funkci `api('/api/courses')` stáhne data v JSON formátu a vykreslí HTML karty do `<main id="app">`.
6. Při kliknutí na odkaz se stránka znovu nenačítá ze serveru – pouze se změní URL v adresním řádku a JavaScript překreslí obsah.

---

## API – přehled dostupných adres

| Metoda | Adresa | Oprávnění | Popis |
|---|---|---|---|
| `GET` | `/api` | Veřejné | Informace o organizaci (Student Cyber Games) |
| `GET` | `/api/me` | Veřejné | Zjistí, zda je uživatel aktuálně přihlášen jako lektor |
| `POST` | `/api/login` | Veřejné | Přihlášení lektora (ověří heslo a nastaví cookie `sid`) |
| `POST` | `/api/logout` | Veřejné | Odhlášení lektora a smazání session |
| `GET` | `/api/courses` | Veřejné | Seznam všech kurzů (podporuje vyhledávání přes `?q=název`) |
| `GET` | `/api/courses/:uuid` | Veřejné | Získání detailu jednoho kurzu podle UUID |
| `POST` | `/api/courses` | Zápis (viz poznámka) | Vytvoření nového kurzu (`name`, `description`) |
| `PUT` | `/api/courses/:uuid` | Zápis (viz poznámka) | Úprava existujícího kurzu |
| `DELETE` | `/api/courses/:uuid` | Zápis (viz poznámka) | Smazání kurzu |

**Poznámka k oprávněním „Zápis“:** podle OpenAPI specifikace je API veřejné, proto je zápis ve výchozím stavu otevřený. S `API_WRITE_AUTH=1` je dostupný jen přihlášenému lektorovi (jinak `401`). Přihlášení chrání vždy administraci ve webu.

---

## Přihlášení

Do administrace lektora je v kódu nastaven výchozí testovací účet:

| Údaj | Hodnota |
|---|---|
| **Uživatelské jméno** | `lecturer` |
| **Heslo** | `TdA26!` |

Po úspěšném přihlášení server vygeneruje náhodné ID relace a pošle jej prohlížeči v zabezpečené `HttpOnly` cookie s názvem `sid`.

---

## 🗺️ Plán dalšího vývoje

Projekt je rozdělen do navazujících soutěžních fází:

- [x] **Fáze 1 – Základní správa kurzů (CRUD)**
  - Vytvoření, zobrazení, vyhledávání, úprava a mazání kurzů.
  - Přihlašování lektora a ochrana administrátorských endpointů.
  - Responzivní frontend s využitím oficiální identity TdA (font Dosis, ikony, barvy).
- [x] **Fáze 2 – Studijní podklady a soubory**
  - Nahrávání souborů ke kurzu (limit do 30 MB, kontrola povolených přípon).
  - Ukládání souborů do složky `uploads/` a stahování pro studenty.
- [x] **Fáze 3 – Kvízy a hodnocení**
  - Tvorba, úprava a mazání kvízů a jednotlivých otázek lektorem.
  - Vyplňování kvízu studenty, skóre a správné odpovědi po odevzdání, anonymní výsledky pro lektora.
- [x] **Fáze 4 – Informační kanál a Server-Sent Events (SSE)**
  - Příspěvky lektora (přidání, úprava s označením „upraveno“, mazání).
  - Automatické události (nový materiál, nový kvíz).
  - Okamžité zobrazení u všech připojených uživatelů přes SSE, vše uloženo v databázi.

## Soulad s OpenAPI specifikací (Tour de App)

- Všechny cesty z dodané specifikace jsou implementované, včetně `/api/courses/{courseId}/quizzes/{quizId}` a `/submit`; odevzdání kvízu vrací `200`, odpovědi se přiřazují podle `uuid` otázky a odpověď obsahuje `correctPerQuestion`.
- Otázky kvízů vždy obsahují správnou odpověď (`correctIndex` / `correctIndices`), jak říká schéma `Question`. Webový frontend ji studentovi ukáže až po odevzdání kvízu.

- Specifikace říká, že API je veřejné bez autentizace, proto jsou `POST/PUT/DELETE /api/courses` ve výchozím stavu bez přihlášení. Přihlášení lektora chrání administraci ve webu. Přihlášení pro zápis do API lze zapnout proměnnou prostředí `API_WRITE_AUTH=1`.
- `PUT /api/courses/{id}` přijímá `name` i `description` nepovinně (mění jen poslaná pole).
- `GET /api/courses/{id}` vrací i pole `materials`, `quizzes` a `feed` (informační kanál, od nejnovějšího).

## Fáze 2 – studijní podklady ke kurzu

**API** (`/api/courses/{courseId}/materials`, viz OpenAPI): `GET` (seznam od nejnovějšího), `POST`, `PUT /{materialId}`, `DELETE /{materialId}`.

- **Soubor** (`multipart/form-data`: `type=file`, `name`, `description`, `file`): povoleny `.pdf .docx .txt .png .jpg .jpeg .gif .mp4 .mp3`, max. 30 MB. Nepodporovaný formát nebo příliš velký soubor → `400 Bad Request`. Soubory se ukládají do `uploads/` pod náhodným UUID názvem a stahují se vždy jako příloha (`/uploads/<uuid>.<přípona>`).
- **Odkaz** (`application/json`: `type=url`, `name`, `description`, `url`): jen `http://` a `https://`. Favicon cílové stránky se stáhne na server (`/favicons/…`); stahování je chráněné proti SSRF (žádné lokální/privátní adresy, časový a velikostní limit).
- `PUT` mění jen poslaná pole; u souboru lze poslat i nový soubor (starý se smaže). Typ materiálu měnit nelze.
- Smazání kurzu nebo materiálu smaže i soubory z disku. Při startu se osiřelé soubory z minulého běhu smažou (databáze je jen v paměti).
- Do detailu kurzu (`GET /api/courses/{id}`) se materiály vracejí v poli `materials`.

**Frontend:** studenti vidí materiály v detailu kurzu pod hlavními informacemi (`/courses/:uuid`). Lektor je spravuje v `/dashboard` → tlačítko **Materiály a kvízy** u kurzu (`/dashboard/courses/:uuid`).

**Nastavení** (`src/config.js`): `UPLOAD_DIR` (proměnná prostředí, výchozí `uploads/`), `MAX_FILE_BYTES`, `ALLOWED_FILES`.

> Pozor: na hostingu musí být adresář pro nahrávání zapisovatelný. Jinak nastavte `UPLOAD_DIR` na zapisovatelnou cestu (např. `/tmp/uploads`).

## Fáze 3 – kvízy

**Model:** kvíz patří ke kurzu a má otázky dvou typů – `singleChoice` (jedna správná odpověď) a `multipleChoice` (více správných). Kvíz, otázka i odevzdání mají vlastní UUID. Kurz může mít libovolně kvízů; vždy se řadí od nejnovějšího.

**API:**

| Metoda | Adresa | Oprávnění | Popis |
|---|---|---|---|
| `GET` | `/api/courses/{courseId}/quizzes` | Veřejné | Kvízy kurzu (nejnovější první), včetně `attemptsCount` |
| `POST` | `/api/courses/{courseId}/quizzes` | zápis (viz níže) | Vytvoření kvízu (`title`, `questions`) → `201` |
| `GET` | `/api/courses/{courseId}/quizzes/{quizId}` | Veřejné | Detail kvízu |
| `PUT` | `/api/courses/{courseId}/quizzes/{quizId}` | zápis | Úprava názvu a/nebo otázek |
| `DELETE` | `/api/courses/{courseId}/quizzes/{quizId}` | zápis | Smazání kvízu i jeho výsledků → `204` |
| `POST` | `/api/courses/{courseId}/quizzes/{quizId}/submit` | Veřejné | Odevzdání kvízu, vrací skóre a správné odpovědi → `200` |
| `GET` | `/api/courses/{courseId}/quizzes/{quizId}/results` | **Pouze lektor** | Anonymní výsledky všech odevzdání |

Stejné operace jsou dostupné i na zkrácených adresách `/api/quizzes/{quizId}`, `/api/quizzes/{quizId}/submit` a `/api/quizzes/{quizId}/results` (používá je frontend). Kvíz, který nepatří do kurzu v adrese, vrací `404`.

„Zápis“ se řídí stejně jako u kurzů: ve výchozím stavu otevřený, s `API_WRITE_AUTH=1` jen pro přihlášeného lektora. Výsledky (`/results`) vyžadují přihlášení **vždy**.

**Otázka** (`questions[]` při vytvoření / úpravě):

```json
{ "type": "singleChoice",   "question": "Který tag vytvoří odkaz?", "options": ["<a>", "<link>"], "correctIndex": 0 }
{ "type": "multipleChoice", "question": "Které značky jsou sémantické?", "options": ["<header>", "<div>", "<footer>"], "correctIndices": [0, 2] }
```

Limity: 2–10 možností, název kvízu max. 120 znaků, text otázky 500, možnost 200, max. 100 otázek (`src/config.js`). Neplatný vstup → `400`, neexistující kvíz/kurz/otázka → `404`.

**Úprava otázek:** `PUT` s polem `questions` posílá celý nový seznam. Otázka s existujícím `uuid` se upraví (UUID zůstane), otázka bez `uuid` se přidá, otázky, které v seznamu chybí, se smažou. Pořadí otázek určuje pořadí v poli. Úprava je atomická (transakce).

**Odevzdání:** `POST …/submit` s tělem `{ "author"?: "…", "answers": [{ "uuid": "…", "selectedIndices": [0, 2] }] }`, kde `author` je nepovinné jméno (max. 40 znaků) a `uuid` je UUID otázky (u `singleChoice` lze poslat i `selectedIndex`; přijímá se také `questionUuid` a nepovinný `comment`). Za každou otázku je 1 bod; u `multipleChoice` se bod dá jen když jsou vybrány přesně všechny správné možnosti a žádná špatná. Nezodpovězená otázka = 0 bodů. Odpověď (`200`) obsahuje `quizUuid`, `author`, `score`, `maxScore`, `submittedAt`, `correctPerQuestion` (pole `true`/`false` v pořadí otázek), `attemptsCount` a u každé otázky v poli `results` také `selectedIndices`, `correctIndices`, `isCorrect`.

**Správné odpovědi** jsou podle OpenAPI součástí každé otázky v `GET` (`correctIndex` u `singleChoice`, `correctIndices` u `multipleChoice`). Webová aplikace je studentovi ukáže až po odevzdání kvízu.

**Anonymita:** tabulka `submissions` obsahuje jen nepovinné jméno (`author`, prázdné při nevyplnění), skóre, odpovědi a čas odevzdání – žádné ID uživatele, IP adresu ani cookie. Veřejně je vidět pouze počet vyplnění (`attemptsCount`, na stránce kurzu „Vyplněno 3×“), zatímco lektor ve výsledcích vidí u jednotlivých odevzdání buď zadané jméno, nebo pomlčku.

**Frontend:** studenti vidí kvízy v detailu kurzu pod materiály a spouští je tlačítkem **Spustit kvíz** přímo na stránce; po odeslání vidí skóre, svoje odpovědi a správné odpovědi. Lektor kvízy spravuje v `/dashboard` → **Materiály a kvízy** (`/dashboard/courses/:uuid`): přidání, úprava jednotlivých otázek a možností, mazání a tlačítko **Výsledky** (počet vyplnění, průměrná úspěšnost, úspěšnost jednotlivých otázek, seznam odevzdání).

> Poznámka: úpravou textu nebo možností otázky se starší výsledky nepřepočítávají; zůstávají tak, jak byly v okamžiku odevzdání.

## Fáze 4 – informační kanál a SSE

**Model:** každý kurz má vlastní kanál. Položka (`feed_posts`) má unikátní `uuid`, `type`, `message`, `edited` a časová razítka `createdAt` a `updatedAt` (ISO 8601, UTC). Jsou dva typy:

- `manual` – příspěvek lektora. Lze ho upravit (pak má `edited: true` a v kanálu je vidět štítek „upraveno“ s časem úpravy) a smazat.
- `system` – automatická událost s polem `event` (`material_created` při přidání studijního materiálu, `quiz_created` při vytvoření kvízu). Neupravuje se (`403`), smazat ji lze.

**API:**

| Metoda | Adresa | Oprávnění | Popis |
|---|---|---|---|
| `GET` | `/api/courses/{courseId}/feed` | Veřejné | Kanál kurzu, nejnovější první |
| `POST` | `/api/courses/{courseId}/feed` | zápis | Nový příspěvek lektora (`message`, max. 2000 znaků) → `201` |
| `PUT` | `/api/courses/{courseId}/feed/{postId}` | zápis | Úprava textu, nastaví `edited: true` |
| `DELETE` | `/api/courses/{courseId}/feed/{postId}` | zápis | Smazání → `204` |
| `GET` | `/api/courses/{courseId}/feed/stream` | Veřejné | SSE stream (`text/event-stream`) |

„Zápis“ se řídí stejně jako u kurzů a kvízů (ve výchozím stavu otevřený, s `API_WRITE_AUTH=1` jen pro přihlášeného lektora). Prázdná nebo příliš dlouhá zpráva → `400`, neexistující kurz nebo příspěvek → `404`.

**SSE:** prohlížeč si otevře jediné trvalé spojení (`new EventSource('/api/courses/{id}/feed/stream')`) a server do něj posílá pojmenované události, jejichž `data` je JSON:

| Událost | Kdy | Obsah `data` |
|---|---|---|
| `created` | nový příspěvek nebo automatická událost | celý příspěvek |
| `new_post` | totéž jako `created` (název z příkladu v OpenAPI, pro jiné klienty) | celý příspěvek |
| `updated` | příspěvek byl upraven | celý příspěvek |
| `deleted` | příspěvek byl smazán | `{ "uuid": "…" }` |

Postup je vždy stejný: akce → uložení do databáze → okamžité rozeslání všem připojeným uživatelům daného kurzu. Server posílá každých 25 s komentář `: ping`, aby spojení nezavřela proxy, a hlavičku `X-Accel-Buffering: no`, aby odpověď nebyla bufferována. Po výpadku se prohlížeč připojí sám (`retry: 3000`) a frontend si kanál znovu načte, aby nic nezmeškal. Při smazání kurzu se jeho spojení zavřou.

**Frontend:** studenti vidí sekci **Novinky v kurzu** nad materiály v detailu kurzu a nové položky se objeví samy (indikátor „Živě“). Lektor kanál spravuje v `/dashboard/courses/:uuid` (formulář pro nový příspěvek, **Upravit**, **Smazat**); přidá-li tam materiál nebo kvíz, událost se v kanálu objeví automaticky. Text se vždy escapuje (XSS) a spojení se zavírá při opuštění stránky.

> Poznámka: databáze je v paměti, takže se kanál po restartu serveru vrací k výchozím datům (viz `src/db/seed.js`).

---

## Oblíbené kurzy a recenze

**Oblíbené** jsou čistě klientská funkce (`public/js/api.js`: `favList`, `favToggle`, `favButtonHtml`); uložené UUID kurzů zůstanou jen v prohlížeči daného uživatele.

**Recenze** (tabulka `reviews`, `src/routes/reviews.js`, frontend `public/js/views/reviews.js`):

| Metoda | Adresa | Popis |
|---|---|---|
| GET | `/api/courses/:courseId/reviews` | `{ count, average, distribution, reviews[] }`, recenze od nejnovější |
| POST | `/api/courses/:courseId/reviews` | tělo `{ rating: 1–5, author?, text? }` → `201` s recenzí; bez přihlášení |
| DELETE | `/api/courses/:courseId/reviews/:reviewId` | `204`; pouze přihlášený autor kurzu (`401` / `403` / `404`) |

Chyby validace vrací `400` s polem `message`, překročení limitu `429`. Seznam i detail kurzu (`GET /api/courses`, `GET /api/courses/:uuid`) navíc obsahují pole `reviewsCount` a `ratingAverage` (`null`, když kurz nemá recenze). Smazáním kurzu se smažou i jeho recenze.

---

## Registrace lektorů

| Metoda | Adresa | Popis |
|---|---|---|
| GET | `/api/register` | `{ enabled, usernameMin, usernameMax, passwordMin, passwordMax }` |
| POST | `/api/register` | tělo `{ username, password }` → `201 { ok, username }` a nastaví přihlašovací cookie; `400` neplatný vstup, `403` registrace vypnutá, `409` jméno obsazené, `429` příliš mnoho pokusů |

Proměnná prostředí `REGISTRATION_ENABLED=0` registraci vypne (výchozí účet a už zaregistrovaní lektoři zůstávají funkční). Hesla se ukládají jako scrypt hash, požadavek musí přijít z naší stránky (kontrola `Origin`). Registrovaný lektor spravuje jen své vlastní kurzy. Jako všechna data i účty jsou v paměti a po restartu serveru zmizí.


## Profil lektora

Přihlášený lektor má v navigaci odkaz s avatarem a jménem, který vede na stránku `/profile`
(nepřihlášený je přesměrován na `/login`). Profil obsahuje **profilovou fotku**, **jméno** a krátké
představení **o mně**; tlačítkem **Upravit profil** se vše změní, fotku lze vyměnit nebo odebrat.
Bez fotky se zobrazí kruh s iniciálami, bez vyplněného jména se použije uživatelské jméno.

| Metoda | Adresa | Popis |
|---|---|---|
| GET | `/api/me/profile` | `{ uuid, username, displayName, bio, avatarUrl }` přihlášeného lektora (`401` bez přihlášení) |
| PUT | `/api/me/profile` | JSON `{ displayName?, bio?, removeAvatar? }` nebo `multipart/form-data` s polem `avatar` (soubor) → upravený profil; `400` neplatný vstup |
| GET | `/api/courses/{courseId}/lecturer` | **Veřejné.** Lektor kurzu (`displayName`, `bio`, `avatarUrl`) – zobrazuje se v okénku **O lektorovi** v detailu kurzu; `404` neexistující kurz |
| GET | `/uploads/avatars/{název}` | Profilová fotka (veřejně, zobrazuje se inline) |

Limity: jméno max. 80 znaků, popis max. 1000 znaků, fotka PNG / JPG / GIF / WebP do 5 MB (server kontroluje
příponu i začátek souboru, SVG se nepřijímá). Při výměně nebo odebrání se stará fotka smaže z disku.
Požadavek `PUT` musí přijít z naší stránky (kontrola `Origin`). Data jsou jako ostatní v paměti
(po restartu se vrátí výchozí profily ze seedu).

## Zalamování dlouhých textů

Texty zadané lektory a studenty (názvy a popisy kurzů, předmět, jména, příspěvky, recenze, kvízy, materiály)
se zalomí i uprostřed slova, takže extrémně dlouhé slovo bez mezer nerozbije vzhled ani nezpůsobí vodorovné
posouvání stránky. Řeší to jediné pravidlo `overflow-wrap: anywhere` na `#app` a navigaci v
`public/css/components.css` (dědí se na veškerý obsah); štítky předmětu a lektora smí zalomit.

## Vícejazyčnost (CZ / EN / DE / SK / PL)

Web má v navigaci přepínač jazyka (CZ, EN, DE, SK, PL). Volba se ukládá v prohlížeči
(`localStorage`, klíč `tda_lang`); při první návštěvě se použije jazyk prohlížeče, jinak čeština.
Po přepnutí se stránka vykreslí znovu, takže se změní i formát dat a čísel.

Soubory jsou v `public/js/i18n/`:

| Soubor | Obsah |
| --- | --- |
| `i18n.js` | jádro: překlad textů, atributů (`placeholder`, `title`, `aria-label`, `alt`), `alert`/`confirm`, přepínač |
| `strings.ui.js`, `strings.admin.js` | slovníky rozhraní, hlášek ze serveru, automatických událostí kanálu a ukázkových dat |
| `faq.en.js`, `faq.de.js`, `faq.sk.js`, `faq.pl.js` | kompletní překlady FAQ (stejné pořadí jako `FAQ` ve `views/faq.js`) |
| `init.js` | spuštění překladu po načtení všech slovníků |

**Jak to funguje:** zdrojovým jazykem zůstává čeština (views se nemění). Překlad se provádí na klientovi
podle slovníku „český text → překlad“, proto se **neměnilo API ani databáze**. Hlášky serveru
a automatické události v kanálu se tak zobrazují přeložené, ale v API zůstávají česky.

**Přidání nebo oprava textu:** řádek ve `strings.ui.js` / `strings.admin.js` ve tvaru
`česky ¦ English ¦ Deutsch ¦ Slovenčina ¦ Polski`. Proměnné se zapisují `{0}`, `{1}`
(např. `Vyplněno {0}× ¦ Completed {0}× ¦ …`). Text, který ve slovníku není, zůstane česky.
Do kódu views lze psát dál česky; v JS lze přeložený text získat přes `I18N.t('Český text')`.

**Co se nepřekládá:** obsah zadaný lektory (názvy a popisy kurzů, materiály, příspěvky, jména).
