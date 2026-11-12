# Tour de App – tým Jesterky

**Členové týmu:** Anna Uhlířová & David Přibyl  
**Technologie:** Node.js, Express, SQLite (better-sqlite3), vanilla JS, Docker

---

## 📋 Obsah

1. [Co tento projekt dělá?](#co-tento-projekt-dělá)
2. [Jak projekt spustit](#jak-projekt-spustit)
3. [Struktura souborů – přehled](#struktura-souborů--přehled)
4. [Popis každého souboru a složky](#popis-každého-souboru-a-složky)
5. [Jak funguje aplikace uvnitř?](#jak-funguje-aplikace-uvnitř)
6. [API – přehled dostupných adres](#api--přehled-dostupných-adres)
7. [Přihlášení](#přihlášení)

---

## Co tento projekt dělá?

Tato aplikace je jednoduchý **výukový portál** (zatím fáze 1). Lektor se může přihlásit a spravovat kurzy (přidávat, upravovat, mazat). Studenti vidí seznam kurzů bez přihlášení.

Aplikace běží jako webový server – tzn. otevřeš prohlížeč, zadáš adresu a uvidíš stránku.

---

## Jak projekt spustit

### Varianta A – pomocí Dockeru (doporučeno)

> **Co je Docker?**  
> Docker je nástroj, který zabalí celou aplikaci (včetně Node.js, všech knihoven atd.) do tzv. **kontejneru** – izolovaného „balíčku", který funguje stejně na každém počítači. Nemusíš nic instalovat ručně.

**Požadavky:** mít nainstalovaný [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
# 1. Přejdi do složky projektu
cd projekt_jesterky

# 2. Spusť aplikaci (první spuštění stáhne potřebné věci, může trvat pár minut)
docker compose up --build

# 3. Otevři prohlížeč a jdi na:
#    http://localhost
```

Aplikaci zastavíš zkratkou `Ctrl + C` v terminálu, nebo příkazem:
```bash
docker compose down
```

### Varianta B – přímo přes Node.js

> **Co je Node.js?**  
> Node.js umožňuje spouštět JavaScript na serveru (ne jen v prohlížeči). Je to prostředí, ve kterém náš server poběží.

**Požadavky:** mít nainstalovaný [Node.js](https://nodejs.org/) (verze 18+)

```bash
# 1. Nainstaluj závislosti (jen poprvé)
npm install

# 2. Spusť server
node server.js

# 3. Otevři prohlížeč:
#    http://localhost:80
```

---

## Struktura souborů – přehled

> [!NOTE]
> Níže je **plánovaná finální struktura** celého projektu (všechny fáze). Soubory označené _kurzívou_ zatím neexistují – vzniknou v dalších fázích.

```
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
```

---

## Popis každého souboru a složky

### Kořenové soubory

#### `Dockerfile` – recept pro Docker

> **Co je Dockerfile?**  
> Je to textový soubor s instrukcemi, jak sestavit Docker kontejner. Čte se odshora dolů, každý řádek je jeden krok.

```dockerfile
FROM node:22-slim           # Začni od oficiálního Node.js obrazu (verze 22, odlehčená)
WORKDIR /app                # Vše dělej ve složce /app uvnitř kontejneru
COPY package*.json ./       # Zkopíruj soubory s informacemi o závislostech
RUN npm install --omit=dev  # Nainstaluj závislosti (bez vývojářských nástrojů)
COPY . .                    # Zkopíruj zbytek projektu
ENV PORT=80                 # Nastav proměnnou prostředí – port 80
EXPOSE 80                   # Oznám Dockeru, že kontejner poslouchá na portu 80
CMD ["node", "server.js"]   # Příkaz, který se spustí po startu kontejneru
```

#### `docker-compose.yml` – orchestrace kontejnerů

> **Co je docker-compose?**  
> Nástroj pro spuštění jednoho nebo více Docker kontejnerů najednou. Definuješ nastavení v YAML souboru místo psaní dlouhých `docker run` příkazů.

```yaml
services:
  app:
    build: .      # Sestav obraz z Dockerfile v aktuální složce
    ports:
      - "80:80"   # Propoj port 80 počítače s portem 80 kontejneru
```

Příkaz `docker compose up --build` přečte tento soubor a spustí aplikaci.

#### `package.json` – manifest projektu

Říká Node.js:
- Jak se projekt jmenuje (`tda-app`) a jakou má verzi
- Který soubor spustit jako první (`server.js`)
- Jaké knihovny (závislosti) projekt potřebuje

```json
{
  "dependencies": {
    "better-sqlite3": "^11.5.0",   ← databáze SQLite
    "express":        "^4.21.0"    ← webový framework
  }
}
```

Po příkazu `npm install` se všechny závislosti stáhnou do složky `node_modules/` (ta v Gitu není, je moc velká).

#### `.dockerignore` – co Docker nemá kopírovat

Funguje podobně jako `.gitignore`. Říká Dockeru, které soubory a složky přeskočit při kopírování do kontejneru (typicky `node_modules/`, `uploads/`, `.git/`). Díky tomu je výsledný kontejner menší a build rychlejší.

---

### Složka `src/` – serverová logika

Tato složka obsahuje celý **backend** – tedy vše, co běží na serveru a o čem uživatel v prohlížeči přímo neví.

#### `src/server.js` – vstupní bod aplikace

Toto je soubor, který se spustí jako první (příkazem `node server.js`). Jeho jediný úkol je:
- načíst hotovou aplikaci z `app.js`
- pustit server na daném portu (výchozí: 80)

Je záměrně krátký – samotná logika je v `app.js`.

#### `src/app.js` – sestavení Express aplikace

> **Co je Express?**  
> Express je knihovna pro Node.js, která ti usnadní psát webové servery. Místo složitého kódu napíšeš jen pár řádků a máš funkční API.

Tento soubor:
- vytvoří Express aplikaci
- přidá **middleware** (mezivrstva, která zpracovává každý příchozí požadavek – např. parsování JSON těla, logování)
- napojí všechny routy ze složky `routes/`
- nastaví obsluhování statických souborů (`public/`)

#### `src/config.js` – centrální konfigurace

Jedno místo, kde jsou uloženy všechny nastavitelné hodnoty:
- číslo portu
- přihlašovací údaje lektora
- maximální velikost nahrávaného souboru (30 MB)
- povolené přípony souborů

Díky tomu nemusíš při změně nastavení prohledávat celý kód.

---

### Složka `src/db/` – databáze

> **Co je SQLite?**  
> SQLite je jednoduchá databáze uložená v jednom souboru (nebo v paměti). Nepotřebuje žádný samostatný databázový server – vše běží přímo v aplikaci. Hodí se pro menší projekty.

#### `src/db/index.js` – připojení k databázi

Otevře spojení se SQLite databází a exportuje ho, aby ho mohly používat ostatní části aplikace. Je to jako „zapnutí" databáze.

#### `src/db/schema.js` – struktura databáze (tabulky)

Definuje, jaké tabulky v databázi existují a jaké mají sloupce. Spustí se jednou při startu aplikace příkazem `CREATE TABLE IF NOT EXISTS ...`.

Plánované tabulky:

| Tabulka | K čemu slouží |
|---|---|
| `courses` | Kurzy (název, popis, časy) |
| `materials` | Studijní podklady přiřazené ke kurzu |
| `quizzes` | Kvízy v kurzu |
| `questions` | Otázky kvízu |
| `answers` | Možnosti odpovědí na otázky |
| `feed` | Příspěvky v živém feedu kurzu |

#### `src/db/seed.js` – počáteční data

Vloží do prázdné databáze základní ukázková data (např. 2 kurzy), aby aplikace po spuštění nebyla zcela prázdná. Spustí se automaticky při startu.

---

### Složka `src/middleware/` – mezivrstva

> **Co je middleware?**  
> Middleware je funkce, která se spustí při každém příchozím HTTP požadavku ještě _předtím_, než ho zpracuje samotná routa. Typické využití: kontrola přihlášení, zpracování chyb, logování.

#### `src/middleware/auth.js` – ověření přihlášení

Obsahuje dvě funkce:
- **`requireAuth`** – pokud uživatel není přihlášen, vrátí chybu `401 Unauthorized` a požadavek nepustí dál. Používá se u všech endpointů, které smí volat jen lektor.
- **`isAuth`** – pouze zkontroluje přihlášení a vrátí `true`/`false`, ale nepřeruší požadavek. Používá se tam, kde přihlášení není povinné, ale chování se podle něj mění.

#### `src/middleware/errors.js` – jednotné chybové odpovědi

Místo aby každá routa psala svůj vlastní formát chybové zprávy, zavolá tuto middleware funkci. Ta zajistí, že všechny chyby mají stejný JSON formát:
- `400 Bad Request` – špatný požadavek (chybějící nebo neplatná data)
- `404 Not Found` – zdroj nenalezen
- `500 Internal Server Error` – neočekávaná chyba serveru

---

### Složka `src/routes/` – API endpointy

> **Co je routa (route)?**  
> Routa je pravidlo: „když přijde požadavek na tuto adresu touto metodou, spusť tuto funkci." Např.: `GET /api/courses` → vrať seznam kurzů.

Každý soubor v této složce obsluhuje jednu oblast funkcionality:

#### `src/routes/api.js`
Základní endpoint `GET /api` – vrátí informace o organizaci (název: `Student Cyber Games`). Slouží hlavně k ověření, že server běží.

#### `src/routes/auth.js`
Přihlašování a odhlašování:
- `POST /api/login` – zkontroluje heslo, nastaví session cookie
- `POST /api/logout` – smaže session
- `GET /api/me` – vrátí, jestli je uživatel přihlášen

#### `src/routes/courses.js` _(fáze 1)_
Správa kurzů – plné CRUD (Create, Read, Update, Delete):
- `GET /api/courses` – seznam kurzů (s volitelným vyhledáváním)
- `GET /api/courses/:uuid` – detail jednoho kurzu
- `POST /api/courses` – vytvoření kurzu _(jen lektor)_
- `PUT /api/courses/:uuid` – úprava kurzu _(jen lektor)_
- `DELETE /api/courses/:uuid` – smazání kurzu _(jen lektor)_

#### `src/routes/materials.js` _(fáze 2)_
Nahrávání a správa studijních podkladů (soubory do 30 MB – PDF, obrázky atd.) přiřazených ke konkrétnímu kurzu.

#### `src/routes/quizzes.js` _(fáze 3)_
Kvízy v kurzu – otázky s možnostmi odpovědí. Studenti odesílají odpovědi, výsledky vidí jen lektor.

#### `src/routes/feed.js` _(fáze 4)_
Příspěvky v živém feedu kurzu. Propojeno se SSE – nový příspěvek se zobrazí všem přihlíženým uživatelům v reálném čase bez obnovení stránky.

#### `src/routes/pages.js`
Obsluhuje HTML stránky – pošle prohlížeči `index.html` pro adresy jako `/`, `/courses`, `/login` atd. Redirect `/dashboard` → `/login` pokud uživatel není přihlášen.

---

### Složka `src/services/` – pomocné služby

Služby jsou sdílené části logiky, které využívají různé routy. Nejde přímo o HTTP endpointy, ale o „pomocníky".

#### `src/services/sse.js` – Server-Sent Events

> **Co je SSE (Server-Sent Events)?**  
> Technika, kdy server může sám od sebe posílat zprávy prohlížeči – bez toho, aby se prohlížeč musel ptát znovu a znovu. Prohlížeč otevře jedno trvalé spojení a server přes něj průběžně posílá aktualizace. Používá se pro živé notifikace, chaty, real-time feedy.

Tento soubor:
- udržuje seznam připojených klientů (prohlížečů) pro každý kurz
- poskytuje funkci `broadcast()`, která pošle zprávu všem připojeným klientům daného kurzu

#### `src/services/feedEvents.js` – automatické události do feedu

Generuje systémové příspěvky do feedu automaticky, například:
- „Byl přidán nový studijní materiál: _název_"
- „Byl přidán nový kvíz: _název_"

Volá se z `materials.js` a `quizzes.js` po úspěšném vytvoření záznamu.

#### `src/services/favicon.js` – stahování favicon ikon

Když lektor přidá odkaz (URL) do feedu nebo materiálů, tento service stáhne malou ikonku webu (favicon) z cílové stránky. Ikonka se pak zobrazí u odkazu v UI pro lepší přehlednost.

---

### Složka `uploads/` – nahrané soubory

Sem se ukládají soubory nahrané lektorem (PDF skripta, obrázky, apod.). Složka:
- **není v Gitu** (je v `.gitignore`) – soubory jsou velké a patří k datům, ne ke kódu
- **musí existovat při startu** – aplikace ji vytvoří automaticky, pokud chybí

---

### Složka `public/` – frontend (co vidí uživatel)

Tato složka obsahuje vše, co server posílá přímo do prohlížeče.

#### `public/index.html` – jediná HTML stránka (SPA)

> **Co je SPA (Single Page Application)?**  
> Místo načítání nové stránky při každém kliknutí se pracuje s jedinou HTML stránkou. JavaScript dynamicky mění obsah podle toho, na jaké URL jsi. Stránka se „nepřenačítá", jen se změní část – je to rychlejší a působí plynuleji.

Soubor obsahuje:

| Část | Popis |
|---|---|
| `<nav id="nav">` | Navigační lišta – naplňuje ji JavaScript |
| `<main id="app">` | Hlavní obsah stránky – mění ho JavaScript podle URL |
| `<script src="/static/js/router.js">` | Načte klientský router |

#### Složka `public/css/`

| Soubor | Co dělá |
|---|---|
| `base.css` | Globální CSS proměnné (barvy, písma) z brandmanuálu. Všechny ostatní CSS soubory je používají. |
| `components.css` | Styly pro konkrétní UI komponenty – karty, tlačítka, formuláře atd. |

#### Složka `public/js/`

| Soubor | Co dělá |
|---|---|
| `router.js` | Klientský router – sleduje změny URL a volá správný view. Místo přenačtení stránky jen vymění obsah `<main id="app">`. |
| `api.js` | Fetch wrapper – pomocná funkce pro volání serverového API. Stará se o hlavičky, JSON serializaci a základní ošetření chyb. |

#### Složka `public/js/views/` – jednotlivé „stránky"

Každý soubor odpovídá jedné obrazovce aplikace. Router zavolá příslušný view podle aktuální URL:

| Soubor | URL | Co zobrazí |
|---|---|---|
| `home.js` | `/` | Domovská stránka s uvítáním |
| `courses.js` | `/courses` | Seznam všech kurzů s vyhledáváním |
| `courseDetail.js` | `/courses/:uuid` | Detail kurzu – podklady, kvízy, feed |
| `login.js` | `/login` | Přihlašovací formulář pro lektora |
| `dashboard.js` | `/dashboard` | Správa kurzů pro přihlášeného lektora |

#### Složka `public/assets/`

Statické soubory jako logo aplikace, ikony a obrázky. Odkazuje se na ně z HTML a CSS.

---

## Jak funguje aplikace uvnitř?

```
Prohlížeč (index.html + JavaScript)
        │
        │  HTTP požadavky (fetch / API volání)
        ▼
   server.js (Express)
        │
        ├── /api/courses  ──► SQLite databáze (in-memory)
        ├── /api/login    ──► kontrola hesla → uloží session
        └── /             ──► pošle index.html
```

1. Uživatel otevře `http://localhost` → server pošle `index.html`
2. Prohlížeč spustí JavaScript v `index.html`
3. JavaScript volá `/api/me` (zjistí přihlášení), pak `/api/courses` (načte kurzy)
4. Data se zobrazí na stránce bez jejího přenačtení

---

## API – přehled dostupných adres

| Metoda | Adresa | Kdo může | Co dělá |
|--------|--------|----------|---------|
| `GET` | `/api` | všichni | Základní info o organizaci |
| `GET` | `/api/me` | všichni | Zjistí, jestli jsi přihlášen |
| `POST` | `/api/login` | všichni | Přihlášení lektora |
| `POST` | `/api/logout` | přihlášený | Odhlášení |
| `GET` | `/api/courses` | všichni | Seznam kurzů (volitelně hledání `?q=...`) |
| `GET` | `/api/courses/:uuid` | všichni | Detail jednoho kurzu |
| `POST` | `/api/courses` | **lektor** | Vytvoření nového kurzu |
| `PUT` | `/api/courses/:uuid` | **lektor** | Úprava kurzu |
| `DELETE` | `/api/courses/:uuid` | **lektor** | Smazání kurzu |

> **Co je UUID?**  
> Universally Unique Identifier – náhodný řetězec znaků, který jednoznačně identifikuje záznam v databázi (např. `550e8400-e29b-41d4-a716-446655440000`). Každý kurz má své vlastní UUID.

---

## Přihlášení

Aplikace má jednoho pevně daného lektora:

| Položka | Hodnota |
|---------|---------|
| Uživatelské jméno | `lecturer` |
| Heslo | `TdA26!` |

> **⚠️ Pozor:** Heslo je natvrdo v kódu – to je v pořádku jen pro účely soutěže/školy. V reálné aplikaci by se hesla nikdy takto neukládala!

Po přihlášení server nastaví **cookie** `sid` s náhodným tokenem. Tento token se odesílá s každým dalším požadavkem a server ověřuje, jestli je v paměti (v `sessions`).

---

## 🗺️ Plán dalšího vývoje

Aplikace je rozdělena do fází:

- [x] **Fáze 1** – Správa kurzů (CRUD)
- [ ] **Fáze 2** – Nahrávání studijních materiálů (`/api/courses/:uuid/materials`, max 30 MB)
- [ ] **Fáze 3** – Kvízy a odpovědi studentů
- [ ] **Fáze 4** – Živý feed příspěvků přes SSE (Server-Sent Events)
