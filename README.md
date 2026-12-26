# Tour de App – tým Jesterky

**Think different Academy – Dopravní síť kampusu**

## Tým

**Název týmu:** Jesterky

| Člen | Role |
|---|---|
| Anna Uhlířová | _doplňte roli_ |
| David Přibyl | _doplňte roli_ |

## O projektu

Webová aplikace pro studenty, mentory a návštěvníky rozsáhlého kampusu **Think different Academy**. Umožňuje přehledně procházet zastávky dopravní sítě kampusu, vyhledávat v nich podle názvu i vybavení a zobrazovat detailní informace o každé zastávce. Součástí je také REST API s validací, zabezpečením zápisových operací pomocí API klíče a automatickou přípravou databáze při startu.

Projekt je licencován pod **MIT licencí** pro Tour de App (viz soubor [LICENSE](LICENSE)).

## Použité technologie

- **Backend:** Node.js (v22.5+, testováno na v24 v Dockeru), Express 4
- **Databáze:** SQLite přes vestavěný modul `node:sqlite` (bez nativních knihoven a externího serveru)
- **Migrace a seed:** automatické spuštění při startu aplikace (`src/db/migrations.js` + `src/db/seed.js` ze souboru `src/db/data/stops.csv`)
- **Frontend:** vanilla JavaScript (SPA s vlastním routerem), HTML5, CSS3 – bez frameworků a build kroku
- **Brandmanuál TdA:** písmo Dosis, barvy `#0070BB`, `#0257A5`, `#91F5AD`, `#1A1A1A`, světlý i tmavý režim, oficiální loga a ikony ze složky `public/assets/`

## Rychlý start

Požadavky: Node.js **v22.5 nebo novější**.

```bash
npm install      # jediná závislost je Express
npm start        # aplikace běží na http://localhost:3000
```

Proměnné prostředí (volitelné):
- `PORT` – port serveru (výchozí `3000`)
- `DB_PATH` – cesta k SQLite souboru (výchozí `:memory:`)
- `ADMIN_API_KEY` – administrátorský Bearer klíč pro zápisové operace API

## Co aplikace umí

- **Domovská stránka (`/`)** – přehled kampusu, rychlé vyhledávání zastávek, živý stav služby (`Status: OK` z `/api/v1/health`), doporučená zastávka, statistiky sítě a výběr zastávek.
- **Katalog zastávek (`/stops`)** – kompletní seznam všech zastávek z API s obrázky, vyhledáváním podle názvu i vybavení (bez ohledu na diakritiku) a rychlými filtry vlastností (přestupní, bezbariérová, přístřešek, lavička, automat na jízdenky, informační displej).
- **Detail zastávky (`/stops/:id`)** – obrázek zastávky, typ (přestupní / běžná), poloha v kampusu a přehled všech prvků vybavení; srozumitelná zpráva při chybě nebo neexistující zastávce.
- **Identita týmu v patičce** – název týmu a jména členů se načítají dynamicky z databáze přes `/api/v1/team`.

## Struktura projektu

```text
projekt_jesterky/
├── server.js                      ← Vstupní bod (spouští src/server.js)
├── package.json                   ← Konfigurace, skripty a licence MIT
├── Dockerfile                     ← Kontejnerizace (node:24-slim)
├── tourdeapp.yaml                 ← Konfigurace nasazení na Tour de Cloud
├── LICENSE                        ← MIT licence pro Tour de App
├── docs/
│   └── openapi/                   ← OpenAPI specifikace zastávek
│       ├── stops-happy-path.yaml
│       ├── stops-sad-path.yaml
│       └── stops-auth.yaml
├── src/
│   ├── server.js                  ← Spuštění HTTP serveru
│   ├── app.js                     ← Nastavení Express aplikace a rout
│   ├── config.js                  ← Konfigurace (port, DB_PATH, ADMIN_API_KEY)
│   ├── db/
│   │   ├── index.js               ← Připojení k SQLite + spuštění migrací a seedu
│   │   ├── migrations.js          ← Verze databázového schématu (team, team_members, stops)
│   │   ├── seed.js                ← Automatické naplnění daty ze stops.csv
│   │   └── data/
│   │       └── stops.csv          ← Výchozí data 15 zastávek kampusu
│   ├── middleware/
│   │   ├── auth.js                ← Ověření Bearer API klíče (timingSafeEqual)
│   │   ├── errors.js              ← Jednotné JSON chyby ({ "error": "..." })
│   │   └── security.js            ← Bezpečnostní hlavičky (CSP, X-Frame-Options…)
│   └── routes/
│       ├── api.js                 ← /api, /api/v1/health, /api/v1/team
│       ├── stops.js               ← REST API CRUD pro /api/v1/stops
│       └── pages.js               ← Servírování statických souborů a SPA fallback
└── public/
    ├── index.html                 ← Kostra SPA aplikace
    ├── css/                       ← Styly podle brandmanuálu TdA
    ├── js/
    │   ├── api.js                 ← Fetch wrapper a sdílené pomocné funkce
    │   ├── theme.js               ← Přepínání světlého a tmavého režimu
    │   ├── router.js              ← Klientský router a načtení týmu do patičky
    │   └── views/
    │       ├── home.js            ← Domovská stránka
    │       ├── stops.js           ← Seznam, vyhledávání a filtrování zastávek
    │       └── stopDetail.js      ← Detail zastávky
    └── assets/
        ├── stopsImages/           ← Fotografie / ilustrace 15 zastávek
        ├── TdA _ Fonts/           ← Oficiální písmo Dosis
        ├── TdA _ Icons/           ← Oficiální ikony TdA
        └── TdA _ Logo/            ← Oficiální loga TdA
```

## REST API – přehled endpointů

| Metoda | Adresa | Oprávnění | Popis |
|---|---|---|---|
| `GET` | `/api/v1/health` | Veřejné | Stav služby (`200 OK`, `{"status":"ok"}`) |
| `GET` | `/api/v1/team` | Veřejné | Název týmu a jména členů z databáze |
| `GET` | `/api/v1/stops` | Veřejné | Seznam všech zastávek (`200 OK`) |
| `GET` | `/api/v1/stops/:id` | Veřejné | Detail zastávky (`200 OK`, `400`, `404`) |
| `POST` | `/api/v1/stops` | Bearer API klíč | Vytvoření nové zastávky (`201 Created`, `400`, `401`) |
| `PUT` | `/api/v1/stops/:id` | Bearer API klíč | Kompletní úprava zastávky (`200 OK`, `400`, `401`, `404`) |
| `DELETE` | `/api/v1/stops/:id` | Bearer API klíč | Smazání zastávky (`204 No Content`, `400`, `401`, `404`) |

Zápisové operace (`POST`, `PUT`, `DELETE`) vyžadují HTTP hlavičku:

```http
Authorization: Bearer <ADMIN_API_KEY>
```

Chybové odpovědi API dodržují jednotný formát:

```json
{
  "error": "Popis chyby"
}
```

## Zabezpečení

- Všechny SQL dotazy jsou parametrizované.
- Zápisové operace `/api/v1/stops` vyžadují platný Bearer klíč porovnávaný v konstantním čase (`crypto.timingSafeEqual`).
- Přísná validace vstupních dat (povinná pole, typy boolean, platná HTTP/HTTPS URL, délky do 255 znaků, zákaz neznámých polí, validace `:id`).
- Bezpečnostní hlavičky (`Content-Security-Policy` bez inline skriptů, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`).
- Ochrana proti XSS escapováním všech textů vkládaných do HTML.
