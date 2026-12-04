/* ══════════════════════════════════════════
   views/faq.js – často kladené dotazy
   Odpovědi vycházejí z reálného chování aplikace (limity z src/config.js).
   Obsah je statický, proto se nemusí escapovat; vyhledávání a rozbalování
   řeší skript níže (bez inline skriptů kvůli CSP).
   ══════════════════════════════════════════ */

const FAQ = [
  {
    id: 'zaciname', icon: 't-think', title: 'Začínáme',
    items: [
      {
        q: 'Co je Think different Academy a k čemu tento web slouží?',
        a: `<p>Think different Academy je nezisková organizace zaměřená na rozvoj kritického a kreativního myšlení. Tento web je její výukový portál: na jednom místě najdete <strong>kurzy</strong>, <strong>studijní materiály</strong>, <strong>kvízy</strong>, <strong>informační kanál</strong> s aktuálními zprávami od lektora i <strong>hodnocení a recenze</strong>.</p>
            <p>Cílem je učit se moderně a interaktivně, bez úmorného pročítání dlouhých odborných textů.</p>`,
      },
      {
        q: 'Musím se registrovat nebo přihlásit, abych mohl/a studovat?',
        a: `<p><strong>Ne.</strong> Kurzy, materiály, kvízy i informační kanál jsou přístupné každému bez přihlášení a bez zakládání účtu. Nikde nezadáváte e-mail ani heslo.</p>
            <p>Přihlášení je určeno jen pro <strong>lektory</strong>, kteří kurzy vytvářejí a spravují. Pokud chcete kurzy vytvářet, můžete se <a href="/register" data-link>zaregistrovat jako lektor</a>.</p>`,
      },
      {
        q: 'Stojí používání něco?',
        a: `<p>Aplikace neobsahuje žádné platby, předplatné ani reklamy. Think different Academy je nezisková organizace a portál je koncipovaný jako volně dostupný.</p>`,
      },
      {
        q: 'Jak mám začít s prvním kurzem?',
        a: `<ol>
              <li>V horní liště klikněte na <strong>Kurzy</strong> (nebo na úvodní stránce na <em>Prozkoumat kurzy</em> či na libovolný předmět nebo úroveň).</li>
              <li>Vyberte kurz, který vás zaujal. Pomůže vám náhled, název, popisek, předmět, hodnocení a štítek obtížnosti.</li>
              <li>V detailu kurzu najdete přehled základních údajů (jméno lektora, předmět, obtížnost, jazyk, termín uzavření a stav), tlačítka rychlé navigace i samotné <strong>Studijní materiály</strong>, <strong>Kvízy</strong>, kartu <strong>O lektorovi</strong>, <strong>Novinky v kurzu</strong> a <strong>Recenze kurzu</strong>.</li>
            </ol>
            <p>Pokud si nejste jistí úrovní, začněte kurzem se štítkem <em>Začátečník</em> nebo <em>Lehká</em>.</p>`,
      },
      {
        q: 'Na jakých zařízeních a v jakých prohlížečích web funguje?',
        a: `<p>Web je responzivní a ověřený v Chromu na telefonu (šířka 375 px), tabletu (768 px) i počítači (1366 px). Na úzkých displejích (do 768 px) se navigace změní na tlačítko <strong>menu (☰)</strong>, které rozbalí odkazy pod lištou, filtry na stránce Kurzy se zobrazí nad výpisem a v detailu kurzu se recenze přesunou na konec stránky, takže se nemusíte posouvat do stran.</p>
            <p>Používá se moderní JavaScript bez doplňků, proto doporučujeme aktuální verzi Chromu, Edge, Firefoxu nebo Safari.</p>`,
      },
      {
        q: 'Jak přepnu jazyk stránky nebo tmavý a světlý režim?',
        a: `<p>V pravé části horní lišty (na telefonu uvnitř rozbalovacího <strong>menu ☰</strong>) najdete dva přepínače:</p>
            <ul>
              <li><strong>Jazyk (CZ / EN / DE / SK / PL)</strong> – přeloží celé rozhraní, filtry, názvy předmětů, formáty dat i časté dotazy. Názvy, popisky, materiály, kvízy, příspěvky a recenze zadané uživateli zůstávají v původním jazyce kurzu.</li>
              <li><strong>Světlý / tmavý režim</strong> – tlačítko s ikonou měsíce nebo slunce přepne barevný vzhled celého webu i logo v liště.</li>
            </ul>
            <p>Obě volby se ukládají do prohlížeče (localStorage), takže při příští návštěvě zůstanou zachované.</p>`,
      },
    ],
  },
  {
    id: 'kurzy', icon: 't-idea', title: 'Kurzy a vyhledávání',
    items: [
      {
        q: 'Jak najdu konkrétní kurz?',
        a: `<p>Na stránce <a href="/courses" data-link>Kurzy</a> je vlevo panel <strong>Filtry</strong> (na telefonu nad výpisem):</p>
            <ul>
              <li><strong>Jen otevřené kurzy</strong> a <strong>Jen oblíbené</strong> – dvě rychlá zaškrtávací políčka úplně nahoře.</li>
              <li><strong>Hledání</strong> podle názvu kurzu.</li>
              <li><strong>Předmět</strong> – Informatika, Matematika, Fyzika, Chemie, Biologie, Design, Jazyky, Dějepis, Zeměpis, Ekonomie nebo Jiné. Nabídka je pevně daná, takže je stejná ve všech jazycích webu.</li>
              <li><strong>Obtížnost</strong> – od úrovně Začátečník po Extrémní.</li>
              <li><strong>Jazyk</strong> kurzu.</li>
              <li><strong>Kantor</strong> – zobrazí jen kurzy vybraného lektora.</li>
            </ul>
            <p>V každé skupině můžete zaškrtnout <strong>víc možností najednou</strong> (například Informatika i Design). Možnosti ze stejné skupiny se sčítají („nebo“), různé skupiny se kombinují („a zároveň“). Číslo u možnosti říká, kolik kurzů obsahuje.</p>
            <p>Nad výpisem najdete počet nalezených kurzů, <strong>řazení</strong> (Nejnovější, Nejstarší, Od nejlépe hodnoceného, Datum uzavření) a přepínač mřížky a seznamu. Zapnuté filtry se zobrazují jako štítky <em>Aktivní filtry</em> a zapisují se i do adresy stránky, takže si odkaz můžete uložit nebo sdílet. Každý filtr lze jedním kliknutím odebrat a <strong>Vymazat vše</strong> zruší všechny. Výsledky se aktualizují hned.</p>`,
      },
      {
        q: 'Co znamenají štítky obtížnosti?',
        a: `<p>Každý kurz může mít jednu z pěti úrovní obtížnosti označených ikonou a názvem:</p>
            <ul>
              <li><strong>Začátečník</strong> – nevyžaduje žádné předchozí znalosti.</li>
              <li><strong>Lehká</strong> – vhodné pro ty, kdo už se základy téma setkali.</li>
              <li><strong>Střední</strong> – počítá s určitou praxí a samostatnou prací.</li>
              <li><strong>Těžká</strong> – náročnější látka pro pokročilé.</li>
              <li><strong>Extrémní</strong> – nejvyšší úroveň, pro ty, kdo hledají opravdovou výzvu.</li>
            </ul>
            <p>Obtížnost určuje lektor při vytváření kurzu, takže jde o jeho odhad, ne o pevnou normu.</p>`,
      },
      {
        q: 'Co znamená, že je kurz „uzavřený“?',
        a: `<p>Každý kurz má <strong>termín uzavření</strong>. Po jeho uplynutí je kurz označen jako uzavřený a jeho náhledový obrázek se zobrazuje černobíle.</p>
            <p>U uzavřeného kurzu platí:</p>
            <ul>
              <li>kurz, jeho popis, seznam materiálů, kvízy, informační kanál i recenze si dál můžete <strong>prohlížet</strong>,</li>
              <li>běžní návštěvníci <strong>nemohou stahovat soubory</strong>,</li>
              <li>běžní návštěvníci <strong>nemohou vypracovávat kvízy</strong> (u kvízu se místo tlačítka zobrazí „Kvíz uzavřen“),</li>
              <li>autor kurzu k němu má přístup dál a může kurz prodloužit změnou termínu.</li>
            </ul>
            <p>Po uplynutí <strong>30 dnů</strong> od data uzavření se uzavřený kurz z databáze automaticky smaže (včetně nahraných souborů, kvízů, novinek a recenzí).</p>`,
      },
      {
        q: 'Mohu se do uzavřeného kurzu znovu dostat?',
        a: `<p>Kurz znovu otevře pouze jeho autor tím, že upraví <strong>termín uzavření</strong> na pozdější datum (pokud ještě neuplynulo 30 dnů a kurz nebyl smazán). Pokud potřebujete materiály z uzavřeného kurzu, požádejte o to lektora, jehož jméno je uvedené v informacích o kurzu i v kartě <em>O lektorovi</em>.</p>`,
      },
      {
        q: 'Proč na úvodní stránce vidím jen několik kurzů?',
        a: `<p>Úvodní stránka slouží jako přehled: nabízí vyhledávání, rotující <strong>Doporučený kurz</strong>, statistiky portálu, průvodce <em>Jak to funguje</em>, výběr až <strong>6 nejnovějších kurzů</strong> s rychlým filtrem předmětů, dlaždice úrovní a předmětů i vodorovný pás <em>Brzy se uzavírají</em>. Kompletní nabídku včetně všech filtrů najdete v sekci <a href="/courses" data-link>Kurzy</a>.</p>`,
      },
      {
        q: 'Co když kurz, který hledám, nevidím?',
        a: `<p>Podívejte se na řádek <strong>Aktivní filtry</strong> nad výpisem – možná máte zapnutý některý z filtrů (předmět, jazyk, obtížnost, kantor, „Jen otevřené kurzy“ nebo „Jen oblíbené“). Odeberte ho kliknutím na štítek nebo použijte <strong>Vymazat vše</strong> v horní části panelu filtrů. Pokud kurz stále chybí, lektor ho možná ještě nezveřejnil, smazal ho, nebo už uplynulo 30 dnů od jeho uzavření.</p>`,
      },
    ],
  },
  {
    id: 'materialy', icon: 'files', title: 'Studijní materiály',
    items: [
      {
        q: 'Jaké typy studijních materiálů najdu v kurzech?',
        a: `<p>Materiály mohou být dvojího druhu:</p>
            <ul>
              <li><strong>Soubory</strong> – ke stažení přímo z kurzu.</li>
              <li><strong>Odkazy</strong> na externí stránky; u odkazu se zobrazuje ikona (favicon) cílového webu, ať poznáte, kam vede.</li>
            </ul>
            <p>Každý materiál má název a může mít krátký popisek, který vysvětluje, k čemu slouží.</p>`,
      },
      {
        q: 'Jaké formáty souborů a jak velké soubory lze nahrát?',
        a: `<p>Lektor může k materiálu připojit soubory těchto typů: <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 a MP3</strong>. Jeden soubor smí mít nejvýše <strong>30 MB</strong>.</p>
            <p>Jiné přípony server odmítne. Typ souboru určuje server sám podle přípony, nikoli prohlížeč, aby se nedal obejít.</p>`,
      },
      {
        q: 'Proč nemohu stáhnout soubor?',
        a: `<p>Nejčastější důvody:</p>
            <ul>
              <li><strong>Kurz je uzavřený.</strong> U uzavřených kurzů smí soubory stahovat jen autor.</li>
              <li><strong>Soubor byl lektorem odebrán</strong> nebo byl celý kurz smazán.</li>
              <li><strong>Problém s připojením.</strong> U větších souborů (videa až do 30 MB) zkuste stahování zopakovat.</li>
            </ul>`,
      },
      {
        q: 'Je bezpečné otevírat odkazy z materiálů?',
        a: `<p>Odkazy přidává lektor kurzu a vedou na externí weby, za jejichž obsah portál nenese odpovědnost. Doporučujeme běžnou opatrnost: u neznámých stránek nezadávejte hesla ani osobní údaje. Pokud vám odkaz připadá podezřelý, informujte lektora.</p>`,
      },
      {
        q: 'Kdo smí materiály přidávat, upravovat a mazat?',
        a: `<p>Pouze <strong>autor kurzu</strong> po přihlášení. Jiný lektor materiály cizího kurzu měnit nemůže. Každá taková změna se navíc automaticky objeví v informačním kanálu kurzu, takže studenti vědí, že přibylo něco nového.</p>`,
      },
    ],
  },
  {
    id: 'kvizy', icon: 't-play', title: 'Kvízy',
    items: [
      {
        q: 'Jak kvíz funguje?',
        a: `<ol>
              <li>V detailu kurzu u vybraného kvízu klikněte na <strong>Spustit kvíz</strong>.</li>
              <li>Volitelně můžete vyplnit <strong>Jméno</strong> (jinak se pokus uloží anonymně) a odpovězte na otázky. U některých vybíráte <em>jednu správnou odpověď</em> (kolečka), u jiných <em>všechny správné odpovědi</em> (zaškrtávací políčka). Typ otázky je vždy uvedený pod jejím zněním.</li>
              <li>Klikněte na <strong>Odeslat kvíz</strong>.</li>
              <li>Okamžitě se zobrazí vaše skóre a u každé otázky vaše odpověď i správná odpověď. Správné odpovědi jsou označeny nejen barvou, ale i textem; kvíz si pak můžete spustit znovu tlačítkem <strong>Zkusit znovu</strong>.</li>
            </ol>`,
      },
      {
        q: 'Jak se počítají body?',
        a: `<p>Každá otázka má hodnotu <strong>1 bod</strong>.</p>
            <ul>
              <li><strong>Otázka s jednou správnou odpovědí:</strong> bod získáte, pokud vyberete tu správnou možnost.</li>
              <li><strong>Otázka s více správnými odpověďmi:</strong> bod získáte, jen když vyberete <strong>přesně všechny správné možnosti a žádnou špatnou</strong>. Částečně správná odpověď se nepočítá.</li>
              <li><strong>Nezodpovězená otázka</strong> znamená 0 bodů.</li>
            </ul>
            <p>Celkové skóre vidíte jako počet bodů i v procentech.</p>`,
      },
      {
        q: 'Mohu kvíz opakovat?',
        a: `<p>Ano. Počet pokusů není omezený, každé odeslání se vyhodnotí samostatně. U každého kvízu vidíte, kolikrát už byl vyplněn (například „Vyplněno 12×“). Opakování je skvělý způsob, jak si látku procvičit.</p>`,
      },
      {
        q: 'Ukládají se moje výsledky? Vidí je lektor?',
        a: `<p>K odeslání kvízu se nemusíte přihlašovat a neukládá se ID uživatele, IP adresa ani cookie. Při spuštění můžete dobrovolně vyplnit <strong>Jméno</strong> (max. 40 znaků) – pokud ho nevyplníte, výsledek se uloží <strong>anonymně</strong>.</p>
            <p>Přihlášený autor kurzu vidí v přehledu <strong>Výsledky</strong> počet vyplnění, průměrnou úspěšnost, úspěšnost jednotlivých otázek a seznam odevzdání (čas, skóre a případně zadané jméno, jinak pomlčku).</p>`,
      },
      {
        q: 'Proč nemohu kvíz spustit?',
        a: `<ul>
              <li><strong>Kvíz zatím nemá žádné otázky</strong> – tlačítko je neaktivní a lektor je teprve musí doplnit.</li>
              <li><strong>Kurz je uzavřený</strong> – u uzavřených kurzů je místo tlačítka štítek „Kvíz uzavřen“.</li>
              <li><strong>Stránka se nenačetla celá</strong> – zkuste ji obnovit.</li>
            </ul>`,
      },
      {
        q: 'Co se stane, když stránku s kvízem omylem zavřu?',
        a: `<p>Rozpracované odpovědi se neukládají, dokud kvíz neodešlete. Po zavření nebo obnovení stránky začínáte znovu. Neodeslaný kvíz se do statistik nezapočítá, takže vás nic nestojí.</p>`,
      },
      {
        q: 'Jak velký kvíz může lektor vytvořit?',
        a: `<p>Kvíz může mít až <strong>100 otázek</strong>, každá s <strong>2 až 10 možnostmi</strong>. Text otázky smí mít nejvýše 500 znaků a jedna možnost nejvýše 200 znaků. Typ otázky je buď jedna správná odpověď, nebo více správných.</p>`,
      },
    ],
  },
  {
    id: 'kanal', icon: 'activities', title: 'Informační kanál',
    items: [
      {
        q: 'Co je informační kanál kurzu?',
        a: `<p>Je to nástěnka přímo v detailu kurzu. Lektor v ní zveřejňuje <strong>vlastní příspěvky</strong> (oznámení, změny termínů, tipy) a systém do ní automaticky zapisuje <strong>události</strong> týkající se kurzu. Díky tomu máte vždy přehled, co je nového.</p>`,
      },
      {
        q: 'Které události se do kanálu zapisují automaticky?',
        a: `<ul>
              <li>vytvoření kurzu,</li>
              <li>změna názvu, popisku, předmětu, obtížnosti, jazyka kurzu, termínu uzavření nebo náhledového obrázku,</li>
              <li>přidání, úprava i odebrání studijního materiálu,</li>
              <li>přidání, úprava i odebrání kvízu.</li>
            </ul>
            <p>U změn se zobrazuje, co se změnilo, například původní a nový termín uzavření.</p>`,
      },
      {
        q: 'Musím stránku obnovovat, abych viděl/a nové příspěvky?',
        a: `<p><strong>Ne.</strong> Kanál se aktualizuje v reálném čase pomocí technologie Server-Sent Events (SSE). Nový příspěvek se objeví sám a krátce se zvýrazní. Stačí mít detail kurzu otevřený.</p>
            <p>Spojení se zavře, jakmile stránku opustíte, a otevře se znovu, když se vrátíte.</p>`,
      },
      {
        q: 'Co znamená štítek „upraveno“ u příspěvku?',
        a: `<p>Lektor může svůj příspěvek dodatečně opravit. Upravený příspěvek je označen štítkem <em>upraveno</em> s datem a časem poslední změny, takže poznáte, že text není původní.</p>`,
      },
      {
        q: 'Mohu do kanálu psát i já jako student?',
        a: `<p>Ne, příspěvky zveřejňuje jen lektor, který je autorem kurzu. Studenti informační kanál čtou. Máte-li dotaz k látce, obraťte se přímo na lektora.</p>`,
      },
    ],
  },
  {
    id: 'oblibene', icon: 'duck', title: 'Oblíbené kurzy a recenze',
    items: [
      {
        q: 'Jak si přidám kurz do oblíbených?',
        a: `<p>Klikněte na srdíčko <strong>♡</strong>. Najdete ho v levém horním rohu náhledu každého kurzu (na úvodní stránce i v katalogu) a také v detailu kurzu pod názvem, kde je u něj popisek „Přidat do oblíbených“. Po kliknutí se srdíčko vyplní (<strong>♥</strong>) a kurz je uložený. Dalším kliknutím ho z oblíbených odeberete.</p>
            <p>Přidat kurz do oblíbených můžete i u uzavřeného kurzu a nemusíte se k tomu přihlašovat.</p>`,
      },
      {
        q: 'Kde najdu své oblíbené kurzy?',
        a: `<p>Na stránce <a href="/courses" data-link>Kurzy</a> zaškrtněte <strong>Jen oblíbené</strong> úplně nahoře v panelu filtrů. Zobrazí se pouze kurzy, které jste si označili. Volbu lze kombinovat s ostatními filtry, například můžete hledat jen mezi oblíbenými kurzy s obtížností Lehká. Dalším kliknutím se vrátíte ke všem kurzům.</p>
            <p>Když kurz v tomto režimu odeberete z oblíbených, ze seznamu zmizí hned.</p>`,
      },
      {
        q: 'Proč se moje oblíbené nezobrazují na jiném zařízení nebo v jiném prohlížeči?',
        a: `<p>Portál nemá uživatelské účty, proto se oblíbené kurzy ukládají <strong>přímo ve vašem prohlížeči</strong> (v úložišti localStorage) a na server se neposílají. Důsledky:</p>
            <ul>
              <li>na jiném zařízení nebo v jiném prohlížeči začínáte s prázdným seznamem,</li>
              <li>po vymazání dat prohlížeče nebo v anonymním okně oblíbené zmizí,</li>
              <li>nikdo jiný vaše oblíbené nevidí a lektor také ne.</li>
            </ul>
            <p>Je-li ukládání v prohlížeči zakázané, drží se oblíbené jen do zavření stránky.</p>`,
      },
      {
        q: 'Co se stane, když oblíbený kurz lektor smaže?',
        a: `<p>Kurz z katalogu zmizí, a proto se v seznamu oblíbených neobjeví. Jeho identifikátor zůstane v prohlížeči nepoužitý, ale nic vám neškodí.</p>`,
      },
      {
        q: 'Jak napíšu recenzi kurzu?',
        a: `<ol>
              <li>Otevřete detail kurzu a přejděte do sekce <strong>Recenze kurzu</strong> (tlačítkem rychlé navigace, kliknutím na hodnocení v hlavičce kurzu nebo na telefonu sjetím na konec stránky).</li>
              <li>Vyberte počet hvězdiček od <strong>1 do 5</strong>. Hodnocení je jediné povinné pole.</li>
              <li>Volitelně vyplňte jméno (jinak se zobrazí „Anonym“, nejvýše 40 znaků) a svou zkušenost (nejvýše 1000 znaků).</li>
              <li>Klikněte na <strong>Odeslat recenzi</strong>. Recenze se hned objeví v seznamu a promítne se do průměrného hodnocení.</li>
            </ol>
            <p>K recenzi se nemusíte přihlašovat. Recenzovat lze i uzavřený kurz, třeba po jeho dokončení.</p>`,
      },
      {
        q: 'Kdo moji recenzi uvidí a jak se počítá průměrné hodnocení?',
        a: `<p>Recenze je <strong>veřejná</strong>, vidí ji každý návštěvník kurzu. Pište proto jen to, co chcete zveřejnit, a neuvádějte osobní údaje (telefon, adresu, e-mail).</p>
            <p>Průměr je obyčejný aritmetický průměr všech hvězdiček zaokrouhlený na jedno desetinné místo. U karty kurzu ho vidíte jako odznak ★ 4,5 s počtem recenzí v závorce, v detailu kurzu navíc jako rozpis podle počtu hvězd.</p>`,
      },
      {
        q: 'Mohu kurz ohodnotit víckrát? Mohu svou recenzi upravit nebo smazat?',
        a: `<p>Po odeslání recenze se v daném prohlížeči formulář nahradí poděkováním, aby jeden člověk nehodnotil opakovaně. Je to ale jen zábrana v prohlížeči, ne přísné pravidlo.</p>
            <p>Protože recenze jsou anonymní, <strong>nejde je po odeslání upravit ani samostatně smazat</strong>. Mazat je může jen lektor, který je autorem kurzu. Pokud jste se překlepli nebo recenzi chcete stáhnout, požádejte lektora.</p>`,
      },
      {
        q: 'Proč nejde recenzi odeslat?',
        a: `<ul>
              <li><strong>Nevybrali jste hvězdičky</strong> – hodnocení je povinné.</li>
              <li><strong>Text je příliš dlouhý</strong> – jméno smí mít nejvýše 40 znaků, text nejvýše 1000.</li>
              <li><strong>Příliš mnoho recenzí najednou</strong> – kvůli ochraně proti spamu lze z jedné adresy odeslat nejvýše 5 recenzí za minutu. Chvíli počkejte.</li>
              <li><strong>Kurz mezitím lektor smazal</strong> nebo vypadlo připojení.</li>
            </ul>`,
      },
      {
        q: 'Jaké recenze lektor odstraňuje?',
        a: `<p>Lektor může ze svého kurzu smazat recenzi, která je urážlivá, obsahuje reklamu, osobní údaje nebo s kurzem zjevně nesouvisí. Kritika kurzu ke smazání důvodem není. Poctivá negativní zpětná vazba pomáhá kurz zlepšit.</p>`,
      },
      {
        q: 'Mohu recenzovat nebo si oblíbit kurz přes API?',
        a: `<p>Ano. Recenze mají veřejné REST rozhraní <code>/api/courses/:uuid/reviews</code> (čtení a přidání) a smazání <code>DELETE /api/courses/:uuid/reviews/:reviewUuid</code> pro autora kurzu. Oblíbené se ukládají jen v prohlížeči, takže pro ně API neexistuje. Více v <code>README.md</code>.</p>`,
      },
    ],
  },
  {
    id: 'lektori', icon: 'duck', title: 'Pro lektory',
    items: [
      {
        q: 'Jak se jako lektor přihlásím?',
        a: `<p>Klikněte v horní liště na <a href="/login" data-link>Přihlásit se jako lektor</a> a zadejte přihlašovací jméno a heslo lektorského účtu. Po přihlášení se v liště objeví odkaz <strong>Dashboard</strong>, tlačítko <strong>Odhlásit</strong> a úplně vpravo kulatá <strong>profilová fotka</strong>, která vede na váš profil.</p>
            <p>Nemáte účet? <a href="/register" data-link>Zaregistrujte se</a>. Výchozí lektorský účet testovací instalace najdete v souboru <code>README.md</code> projektu.</p>`,
      },
      {
        q: 'Jak si upravím svůj profil?',
        a: `<p>Klikněte v liště vpravo na svou kulatou <strong>profilovou fotku</strong> (pokud žádnou nemáte, zobrazí se místo ní písmena). Otevře se stránka <a href="/profile" data-link>Můj profil</a> a tlačítkem <strong>Upravit profil</strong> můžete změnit:</p>
            <ul>
              <li><strong>jméno</strong> (nejvýše 80 znaků),</li>
              <li><strong>krátké představení</strong> „o mně“ (nejvýše 1000 znaků),</li>
              <li><strong>profilovou fotku</strong> (PNG, JPG, GIF nebo WebP, nejvýše 5 MB); fotku lze také odebrat.</li>
            </ul>
            <p>Fotka, jméno a představení se zobrazují veřejně v okénku <em>O lektorovi</em> a vaše jméno i v informacích u vašich kurzů (dokud ho nevyplníte, použije se přihlašovací jméno). Přihlašovací jméno se tím nemění.</p>`,
      },
      {
        q: 'Jak se zaregistruji jako lektor?',
        a: `<ol>
              <li>Na stránce <a href="/login" data-link>Přihlášení</a> klikněte na <strong>Zaregistrujte se</strong> (nebo otevřete rovnou <a href="/register" data-link>Registraci</a>).</li>
              <li>Zvolte <strong>přihlašovací jméno</strong> a <strong>heslo</strong> a heslo zadejte podruhé pro kontrolu.</li>
              <li>Klikněte na <strong>Zaregistrovat se</strong>. Rovnou budete přihlášeni a otevře se váš Dashboard, kde můžete založit první kurz.</li>
            </ol>
            <p>Nepotřebujete e-mail ani žádné další údaje. Studenti se registrovat nemusí, registrace je jen pro lektory.</p>`,
      },
      {
        q: 'Jaké musí být přihlašovací jméno a heslo?',
        a: `<ul>
              <li><strong>Přihlašovací jméno:</strong> 3 až 30 znaků, povolená jsou písmena bez diakritiky (a–z), číslice, tečka, podtržítko a pomlčka. Slouží k přihlášení; veřejné jméno si můžete upravit v profilu. Velikost písmen se při kontrole obsazenosti nerozlišuje, takže „Anna“ a „anna“ jsou pro portál stejné jméno.</li>
              <li><strong>Heslo:</strong> 8 až 128 znaků a nesmí být stejné jako přihlašovací jméno. Doporučujeme delší heslo (12 a více znaků), ideálně unikátní, které jinde nepoužíváte. Ukazatel síly pod polem je jen orientační.</li>
            </ul>`,
      },
      {
        q: 'Proč se mi nedaří zaregistrovat?',
        a: `<ul>
              <li><strong>„Toto přihlašovací jméno je již obsazené“</strong> – zvolte jiné.</li>
              <li><strong>Hesla se neshodují</strong> nebo je heslo kratší než 8 znaků.</li>
              <li><strong>Jméno obsahuje nepovolený znak</strong>, například háček, čárku nebo mezeru.</li>
              <li><strong>Příliš mnoho pokusů</strong> – z jedné adresy je z bezpečnostních důvodů povoleno 10 pokusů o registraci za hodinu.</li>
              <li><strong>Registrace je vypnutá</strong> – správce portálu ji může zakázat. Pak se obraťte na něj.</li>
            </ul>`,
      },
      {
        q: 'Může se zaregistrovat kdokoli? Co mohu jako nový lektor dělat?',
        a: `<p>Ano, registrace je otevřená každému, kdo chce kurzy vytvářet, pokud ji správce portálu nevypnul. Nový lektor může zakládat <strong>vlastní kurzy</strong> a spravovat jejich materiály, kvízy, příspěvky i recenze. Do cizích kurzů zasahovat nemůže.</p>`,
      },
      {
        q: 'Jak vytvořím nový kurz?',
        a: `<ol>
              <li>Přihlaste se a otevřete <strong>Dashboard</strong> a klikněte na <strong>+ Přidat kurz</strong>.</li>
              <li>Vyplňte všechna povinná pole: <strong>název</strong> (max. 120 znaků), <strong>popisek</strong> (max. 1000 znaků), <strong>předmět</strong> (vybíráte z pevné nabídky: Informatika, Matematika, Fyzika, Chemie, Biologie, Design, Jazyky, Dějepis, Zeměpis, Ekonomie nebo Jiné), <strong>obtížnost</strong>, <strong>jazyk kurzu</strong> (CZ, EN, DE, SK nebo PL) a <strong>datum uzavření</strong> (30 dnů po něm se kurz automaticky smaže).</li>
              <li>Volitelně nahrajte <strong>náhledový obrázek</strong> (PNG, JPG/JPEG, GIF, WEBP nebo SVG do 5 MB) nebo vložte URL adresu obrázku. Pokud žádný nezvolíte, použije se výchozí motiv s logem Think different Academy.</li>
              <li>Uložte. Kurz se objeví v katalogu a v jeho informačním kanálu vznikne první událost.</li>
            </ol>
            <p>Jako autor se ke kurzu přiřadí váš účet a zobrazuje se vaše jméno z profilu (nevyplněné zastoupí přihlašovací jméno).</p>`,
      },
      {
        q: 'Jak upravím kurz a spravuji jeho materiály, kvízy či novinky?',
        a: `<p>V <strong>Dashboardu</strong> klikněte u svého kurzu na tlačítko <strong>Upravit</strong>. Otevře se okno správy se čtyřmi záložkami:</p>
            <ul>
              <li><strong>Údaje o kurzu</strong> – úprava názvu, popisku, předmětu, obtížnosti, jazyka, termínu uzavření i náhledového obrázku,</li>
              <li><strong>Materiály</strong> – přidávání souborů nebo odkazů, úpravy a mazání,</li>
              <li><strong>Kvízy</strong> – vytváření a úprava kvízů i přehled tlačítkem <strong>Výsledky</strong> (úspěšnost otázek a jednotlivá odevzdání),</li>
              <li><strong>Informační kanál</strong> – psaní, úprava a mazání příspěvků pro studenty.</li>
            </ul>
            <p>Na všech záložkách je dole tlačítko <strong>Uložit změny</strong>, které po dokončení práce okno úprav rovnou zavře.</p>`,
      },
      {
        q: 'Mohu upravovat nebo mazat kurzy jiných lektorů?',
        a: `<p>Ne. Každý lektor spravuje <strong>pouze své vlastní kurzy</strong> včetně jejich materiálů, kvízů a příspěvků. Cizí kurz si může prohlížet jako kterýkoli návštěvník.</p>`,
      },
      {
        q: 'Co se stane s materiály a kvízy, když smažu kurz?',
        a: `<p>Smazáním kurzu se odstraní i všechno, co k němu patří: <strong>materiály, kvízy včetně výsledků a příspěvky v kanálu</strong>. Tuto akci nelze vrátit zpět, proto ji používejte uvážlivě. Pokud kurz jen chcete ukončit, nastavte raději termín uzavření.</p>`,
      },
      {
        q: 'Jak vytvořím kvíz?',
        a: `<p>Otevřete ve správě svůj kurz, přejděte do části kvízů a přidejte nový kvíz s názvem (max. 120 znaků). U každé otázky vyberte typ (jedna správná odpověď, nebo více správných), napište text, zadejte alespoň dvě možnosti a označte správné. U otázky s jednou správnou odpovědí musí být správná právě jedna možnost.</p>`,
      },
      {
        q: 'Jak dlouho zůstanu přihlášený/á?',
        a: `<p>Přihlášení platí <strong>8 hodin</strong>, poté se musíte přihlásit znovu. Pro zvýšení bezpečnosti je počet pokusů o přihlášení omezen na <strong>10 za minutu</strong> z jedné adresy. Při překročení limitu chvíli počkejte.</p>`,
      },
      {
        q: 'Zapomněl/a jsem heslo. Co mám dělat?',
        a: `<p>Obnovení hesla v aplikaci zatím není k dispozici. Obraťte se na správce portálu, který heslo lektorského účtu nastavil.</p>`,
      },
    ],
  },
  {
    id: 'technika', icon: 'connect', title: 'Soukromí, bezpečnost a technika',
    items: [
      {
        q: 'Používá web cookies?',
        a: `<p>Pouze jedinou technickou cookie <code>sid</code>, a to výhradně po <strong>přihlášení lektora</strong>. Slouží k udržení přihlášení, je označená jako <em>HttpOnly</em> (skripty na stránce ji nepřečtou) a po 8 hodinách vyprší. Běžní návštěvníci žádné cookies nedostanou a nejsou sledováni.</p>
            <p>Pro nastavení rozhraní (jazyk, světlý/tmavý režim, zobrazení katalogu, oblíbené kurzy a přehled již ohodnocených kurzů) používá prohlížeč jen lokální úložiště <code>localStorage</code>, které se na server neposílá.</p>`,
      },
      {
        q: 'Jaké osobní údaje o mně portál ukládá?',
        a: `<p><strong>Studenti:</strong> účet nepotřebujete. Kvízy i recenze jsou bez zadání dobrovolného jména (max. 40 znaků) anonymní; pokud jméno vyplníte, uloží se jen k danému odevzdání či recenzi. Oblíbené kurzy, jazyk a motiv vzhledu zůstávají jen ve vašem prohlížeči.</p>
            <p><strong>Lektoři:</strong> přihlašovací jméno, datum registrace, heslo uložené jako hash a nepovinné údaje z profilu (jméno, text „o mně“, případně profilová fotka). Nezjišťuje se e-mail ani jiný kontakt.</p>`,
      },
      {
        q: 'Jak jsou chráněna data a hesla?',
        a: `<ul>
              <li>Hesla lektorů se neukládají v čitelné podobě, ale jako hash (algoritmus scrypt).</li>
              <li>Veškerý text z databáze se na stránce escapuje, což brání vkládání škodlivého kódu (XSS).</li>
              <li>Databázové dotazy jsou parametrizované, čímž se předchází SQL injection.</li>
              <li>Stránky mají přísnou politiku CSP (žádné inline skripty) a změny dat jsou přijímány jen z vlastní stránky portálu.</li>
            </ul>`,
      },
      {
        q: 'Proč se po restartu serveru změnila data?',
        a: `<p>Aplikace běží nad databází SQLite uloženou <strong>v paměti</strong>. Při každém startu serveru se proto vytvoří znovu a naplní ukázkovými kurzy. Je to záměr: nic se nemusí instalovat ani migrovat a nasazení trvá jen několik sekund. Co do aplikace vložíte během provozu, po restartu zmizí (a uzavřené kurzy se za provozu navíc samy smažou 30 dnů po datu uzavření).</p>`,
      },
      {
        q: 'Má aplikace veřejné API?',
        a: `<p>Ano. Kurzy, materiály, kvízy i kanál jsou dostupné přes REST API (JSON) pod adresou <code>/api</code>. Podle zadání je API veřejné. Zapisovat přes něj lze bez přihlášení, pokud správce nezapne volbu <code>API_WRITE_AUTH=1</code>. Podrobnosti najdete v dokumentaci v souboru <code>README.md</code>.</p>`,
      },
      {
        q: 'Jaké je minimální vybavení pro spuštění aplikace?',
        a: `<p>Stačí <strong>Node.js 22.5 nebo novější</strong>. Docker ani externí databáze nejsou potřeba. Spuštění:</p>
            <pre><code>npm install
npm start</code></pre>
            <p>Aplikace poté běží na <code>http://localhost:3000</code> (port změníte proměnnou <code>PORT</code>).</p>`,
      },
      {
        q: 'Našel/a jsem chybu nebo mám nápad na vylepšení. Komu to mám říct?',
        a: `<p>Chyby i nápady nám pomáhají aplikaci zlepšovat. Napište autorům projektu, týmu <strong>Jesterky</strong>, nebo lektorovi, který vám přístup k portálu zajistil. U chyby uveďte, na které stránce k ní došlo, co jste dělali a v jakém prohlížeči.</p>`,
      },
    ],
  },
];

function faqIcon(name) {
  return `<img src="/static/assets/TdA _ Icons/vector/vector-black/${name}-black.svg" alt="">`;
}

/** FAQ v aktuálním jazyce (čeština = FAQ výše, ostatní jazyky z i18n/faq.*.js) */
function faqLocalized() {
  return FAQ.map(cat => {
    const tr = I18N.faq(cat.id);
    if (!tr || tr.items.length !== cat.items.length) return cat;
    return { ...cat, title: tr.title, items: cat.items.map((it, i) => ({ q: tr.items[i][0], a: tr.items[i][1] })) };
  });
}

function faqCategoryHtml(cat) {
  return `
    <section class="faq-cat" id="faq-${cat.id}" data-cat="${cat.id}">
      <h2 class="faq-cat-title">${faqIcon(cat.icon)} ${cat.title}
        <span class="faq-count">${cat.items.length}</span></h2>
      ${cat.items.map(it => `
        <details class="faq-item">
          <summary><span>${it.q}</span></summary>
          <div class="faq-answer">${it.a}</div>
        </details>`).join('')}
    </section>`;
}

function viewFaq() {
  const cats = faqLocalized();
  const total = cats.reduce((n, c) => n + c.items.length, 0);
  $('#app').innerHTML = `
    <section class="hero faq-hero">
      <h1>Často kladené dotazy</h1>
      <p>Odpovědi na ${total} nejčastějších otázek o kurzech, kvízech, oblíbených, recenzích i správě portálu.</p>
    </section>

    <div class="section faq-wrap">
      <div class="search-row faq-search">
        <input type="search" id="faq-q" placeholder="🔍  Hledat v dotazech…"
               aria-label="Hledat v často kladených dotazech" autocomplete="off">
      </div>

      <div class="faq-toolbar">
        <div class="faq-chips" role="group" aria-label="Kategorie dotazů">
          ${cats.map(c => `<a class="faq-chip" href="#faq-${c.id}" data-cat-link="${c.id}">${c.title}</a>`).join('')}
        </div>
        <div class="faq-actions">
          <button type="button" class="faq-btn" id="faq-open">Rozbalit vše</button>
          <button type="button" class="faq-btn" id="faq-close">Sbalit vše</button>
        </div>
      </div>

      <p class="faq-status" id="faq-status" role="status" aria-live="polite"></p>
      <div id="faq-list">${cats.map(faqCategoryHtml).join('')}</div>

      <div class="faq-empty" id="faq-empty" hidden>
        ${faqIcon('duck')}
        <p>Nic jsme nenašli. Zkuste jiné slovo, nebo se podívejte do kategorií výše.</p>
      </div>

      <div class="faq-contact">
        <h2>Nenašli jste odpověď?</h2>
        <p>Podívejte se do <a href="/courses" data-link>katalogu kurzů</a>, nebo se obraťte na lektora příslušného kurzu. Jeho jméno je uvedené u každého kurzu.</p>
      </div>
    </div>`;

  _initFaq();
}

function _initFaq() {
  const input  = $('#faq-q');
  const items  = [...document.querySelectorAll('.faq-item')];
  const cats   = [...document.querySelectorAll('.faq-cat')];
  const status = $('#faq-status');
  const empty  = $('#faq-empty');

  // Odstraní diakritiku a velikost písmen, aby „zakaznik“ našlo i „zákazník“
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const texts = items.map(el => norm(el.textContent));

  function filter() {
    const q = norm(input.value.trim());
    let shown = 0;
    items.forEach((el, i) => {
      const hit = !q || q.split(/\s+/).every(w => texts[i].includes(w));
      el.hidden = !hit;
      if (hit) shown++;
      if (q && hit) el.open = true;
      else if (!q) el.open = false;
    });
    cats.forEach(c => { c.hidden = !c.querySelector('.faq-item:not([hidden])'); });
    empty.hidden = shown > 0;
    status.textContent = q ? `Nalezeno dotazů: ${shown}` : '';
  }

  input.addEventListener('input', filter);
  $('#faq-open').onclick  = () => items.forEach(el => { if (!el.hidden) el.open = true; });
  $('#faq-close').onclick = () => items.forEach(el => { el.open = false; });

  // Skok na kategorii: plynule, bez změny SPA trasy
  document.querySelectorAll('[data-cat-link]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      input.value = ''; filter();
      const target = document.getElementById('faq-' + a.dataset.catLink);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
}
