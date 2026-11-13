# Tour de App – tým Jesterky

**Členové týmu:** Anna Uhlířová & David Přibyl  
**Technologie:** Node.js (v26), Express, SQLite (vestavěný modul `node:sqlite`), vanilla JS (SPA)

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

---

## Co tento projekt dělá?

Tato aplikace je jednoduchý **výukový portál Think different Academy** (fáze 1).
- **Studenti / návštěvníci** mohou prohlížet nabídku kurzů a vyhledávat v nich bez nutnosti přihlášení.
- **Lektor** se může přihlásit do administrace (Dashboard) a spravovat kurzy (přidávat nové, upravovat název a popis, mazat).

Aplikace běží jako webový server na Node.js. V prohlížeči funguje jako moderní **SPA (Single Page Application)** – stránka se při klikání na odkazy nepřenačítá celá, pouze JavaScript dynamicky vyměňuje obsah.

---

## Jak projekt spustit

Projekt se spouští **přímo v terminálu** (PowerShell, Příkazový řádek nebo Bash) bez nutnosti instalovat Docker.

### Požadavky
- Nainstalovaný [Node.js](https://nodejs.org/) verze **v22.5 nebo novější** (plně otestováno a optimalizováno pro **Node.js v26**).

> **Proč není potřeba nic složitého instalovat?**  
> Používáme vestavěný modul `node:sqlite`, který je přímo součástí moderního Node.js. Díky tomu není potřeba kompilovat žádné externí knihovny přes C++ nástroje a projekt funguje okamžitě na všech počítačích.

### Postup spuštění

```bash
# 1. Přejdi do složky projektu
cd projekt_jesterky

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
projekt_jesterky/
├── server.js                  ← 🧠 Hlavní běžící server (Express + node:sqlite API)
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
│   │       ├── home.js        ← Domovská stránka (Hero, statistiky, přehled)
│   │       ├── courses.js     ← Seznam všech kurzů s vyhledáváním
│   │       ├── courseDetail.js← Detail konkrétního kurzu
│   │       ├── login.js       ← Přihlašovací formulář pro lektora
│   │       └── dashboard.js   ← Administrace kurzů (přidání, úprava, smazání)
│   └── assets/                ← Statické soubory podle brandmanuálu
│       ├── TdA _ Fonts/       ← Oficiální písmo Dosis (TTF soubory)
│       ├── TdA _ Icons/       ← Ikony v SVG a PNG (obtížnosti, akce, zvířátka)
│       └── TdA _ Logo/        ← Oficiální loga TdA v SVG a PNG
│
├── src/                       ← 🏗️ Modulární architektura pro budoucí fáze projektu
│   ├── server.js              ← Startovací skript backendu
│   ├── app.js                 ← Konfigurace Express aplikace a middleware
│   ├── config.js              ← Nastavení portů, limitů a přístupů
│   ├── db/
│   │   ├── index.js           ← Připojení k databázi
│   │   ├── schema.js          ← SQL schémata tabulek
│   │   └── seed.js            ← Naplnění databáze vzorovými daty
│   ├── middleware/
│   │   ├── auth.js            ← Kontrola přihlášení lektora
│   │   └── errors.js          ← Jednotné ošetření chyb (400, 404, 500)
│   ├── routes/                ← Oddělené routy pro jednotlivé fáze
│   │   ├── api.js             ← Informace o organizaci
│   │   ├── auth.js            ← Login, logout, ověření relace
│   │   ├── courses.js         ← Správa kurzů
│   │   ├── materials.js       ← Nahrávání a stahování podkladů (fáze 2)
│   │   ├── quizzes.js         ← Kvízy a testy (fáze 3)
│   │   ├── feed.js            ← Příspěvky v kurzech (fáze 4)
│   │   └── pages.js           ← Obsluha HTML šablon
│   └── services/
│       ├── sse.js             ← Real-time přenos dat (Server-Sent Events)
│       ├── feedEvents.js      ← Automatické generování příspěvků
│       └── favicon.js         ← Stahování ikon webů u odkazů
│
└── uploads/                   ← 📁 Úložiště pro nahrané soubory (materiály)
    └── .gitkeep
```

---

## Podrobný popis každého souboru a složky

### Kořenová složka projektu

#### `server.js`
Aktuální **hlavní server aplikace**.
- Využívá framework **Express**.
- Pro databázi využívá moderní vestavěný modul **`node:sqlite`** (`DatabaseSync`), který běží v paměti (`:memory:`).
- Při spuštění automaticky vytvoří tabulku `courses` a vloží základní ukázková data.
- Zpracovává všechny API požadavky (`/api/login`, `/api/courses` atd.).
- Servíruje statické soubory z adresáře `public/` pod URL předponou `/static/`.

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
- **`base.css`**: Základní nastavení vzhledu – import lokálního písma Dosis z `assets/`, definice barevných proměnných z brandmanuálu (`--blue: #0070bb`, `--blue-dark: #0257a5`, `--black: #1d1d1b`), CSS reset a globální nastavení textu.
- **`components.css`**: Styly pro opakující se komponenty – navigace, hero sekce, karty kurzů (`.card`), odznaky obtížnosti (`.badge`), formuláře a tlačítka.

#### Složka `public/js/`
- **`api.js`**: Pomocné funkce pro komunikaci se serverem:
  - `api(url, options)` – obal nad funkcí `fetch`, který automaticky nastavuje hlavičky a převádí data na JSON.
  - `diffBadge(level)` – vygeneruje HTML odznak s ikonkou podle zadané obtížnosti kurzu.
  - `formatDate(isoString)` – formátuje datum do přehledné české podoby.
- **`router.js`**: Klientský směrovač (router):
  - Hlídá změny v URL adrese (jak při kliknutí na odkaz, tak při použití tlačítek Zpět/Vpřed v prohlížeči).
  - Volá funkci `render()`, která podle cesty (`/`, `/courses`, `/login`, `/dashboard`) spustí odpovídající view.
  - Spravuje zobrazení přihlašovacího tlačítka v navigaci (`updateNav`).

#### Složka `public/js/views/`
Každá „stránka" má svůj vlastní oddělený soubor:
- **`home.js` (`viewHome`)**: Domovská stránka – uvítací Hero banner, živá statistika počtu kurzů a výběr nejnovějších kurzů.
- **`courses.js` (`viewCourses`)**: Kompletní přehled všech kurzů s interaktivním vyhledávacím polem.
- **`courseDetail.js` (`viewCourseDetail`)**: Obrazovka s podrobnostmi o kurzu a připravenými bloky pro materiály a kvízy.
- **`login.js` (`viewLogin`)**: Přihlašovací formulář pro lektora s ošetřením chyb.
- **`dashboard.js` (`viewDashboard`)**: Administrátorské rozhraní pro přihlášeného lektora – formulář pro přidání kurzu a možnost upravovat nebo mazat existující kurzy.

#### Složka `public/assets/`
Všechny grafické podklady z dodaného brandmanuálu:
- **`TdA _ Fonts/`**: TTF soubory písma Dosis (různé tloušťky i variabilní font).
- **`TdA _ Icons/`**: Vektorové (SVG) i rastrové (PNG) ikony pro jednotlivé úrovně obtížnosti (beginner, easy, medium, hard, extreme), systémové ikony a maskot.
- **`TdA _ Logo/`**: Oficiální logotypy Think different Academy v různých barevných variantách.

---

### Složka `src/` – Připravená modulární struktura backendu

Pro další rozvoj aplikace (fáze 2–4) je k dispozici čistě oddělená adresářová struktura, kam se postupně přenese logika ze souboru `server.js`:
- **`src/app.js`**: Nastavení Expressu, načtení middleware a registrace všech cest.
- **`src/config.js`**: Centrální konfigurace (číslo portu, limity velikosti nahrávaných souborů na 30 MB, povolené formáty).
- **`src/db/`**: Oddělené vytvoření databáze (`index.js`), SQL schémata všech tabulek (`schema.js`) a výchozí data (`seed.js`).
- **`src/middleware/`**: Bezpečnostní mezivrstvy – ověření lektora (`auth.js`) a chybové stavy (`errors.js`).
- **`src/routes/`**: Každá entita má své vlastní routy (`courses.js`, `materials.js`, `quizzes.js`, `feed.js`).
- **`src/services/`**: Speciální služby – `sse.js` pro Server-Sent Events, `feedEvents.js` pro automatické notifikace a `favicon.js` pro stahování ikon odkazů.

---

### Složka `uploads/`
Místo, kam se budou ukládat nahrané studijní materiály (PDF, prezentace, obrázky) ve fázi 2. Je ignorována systémem Git.

---

## Jak funguje aplikace uvnitř?

```
Uživatel v prohlížeči (index.html + router.js + views/*.js)
       │
       │  HTTP požadavky přes fetch (GET, POST, PUT, DELETE)
       ▼
   server.js (Express server běží na portu 3000)
       │
       ├── /api/courses  ──► SQLite databáze (v paměti přes node:sqlite)
       ├── /api/login    ──► Ověření jména/hesla → uložení relace do Set(sid)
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
| `POST` | `/api/logout` | Přihlášený | Odhlášení lektora a smazání session |
| `GET` | `/api/courses` | Veřejné | Seznam všech kurzů (podporuje vyhledávání přes `?q=název`) |
| `GET` | `/api/courses/:uuid` | Veřejné | Získání detailu jednoho kurzu podle UUID |
| `POST` | `/api/courses` | **Pouze lektor** | Vytvoření nového kurzu (`name`, `description`) |
| `PUT` | `/api/courses/:uuid` | **Pouze lektor** | Úprava existujícího kurzu |
| `DELETE` | `/api/courses/:uuid` | **Pouze lektor** | Smazání kurzu |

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
- [ ] **Fáze 2 – Studijní podklady a soubory**
  - Nahrávání souborů ke kurzu (limit do 30 MB, kontrola povolených přípon).
  - Ukládání souborů do složky `uploads/` a stahování pro studenty.
- [ ] **Fáze 3 – Kvízy a hodnocení**
  - Tvorba kvízových otázek a možností odpovědí lektorem.
  - Vyplňování kvízu studenty a vyhodnocení výsledků.
- [ ] **Fáze 4 – Živý feed a Server-Sent Events (SSE)**
  - Real-time proud zpráv pro studenty v kurzu.
  - Automatické generování událostí (přidání materiálu, spuštění kvízu).
