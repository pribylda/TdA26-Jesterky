/* ══════════════════════════════════════════
   views/faq.js – často kladené dotazy
   Psáno srozumitelně pro běžné uživatele i lektory (bez technických detailů backendu).
   Obsah je statický, proto se nemusí escapovat; vyhledávání a rozbalování
   řeší skript níže (bez inline skriptů kvůli CSP).
   ══════════════════════════════════════════ */

const FAQ = [
  {
    id: 'zaciname', icon: 't-think', title: 'Začínáme',
    items: [
      {
        q: 'Co je Think different Academy a k čemu tento web slouží?',
        a: `<p>Think different Academy je nezisková organizace zaměřená na rozvoj kritického a kreativního myšlení. Tento web je její výukový portál: na jednom místě najdete <strong>kurzy</strong>, <strong>studijní materiály</strong>, <strong>kvízy</strong>, <strong>informační kanál</strong> s novinkami od lektora i <strong>hodnocení a recenze</strong>.</p>
            <p>Cílem je učit se moderně a interaktivně, bez zdlouhavého pročítání složitých textů.</p>`,
      },
      {
        q: 'Musím se registrovat nebo přihlásit, abych mohl/a studovat?',
        a: `<p><strong>Ne.</strong> Kurzy, materiály, kvízy i novinky jsou přístupné každému bez přihlášení a bez zakládání účtu. Nikde nezadáváte e-mail ani heslo.</p>
            <p>Přihlášení slouží jen pro <strong>lektory</strong>, kteří kurzy vytvářejí a spravují. Pokud chcete tvořit vlastní kurzy, můžete se <a href="/register" data-link>zaregistrovat jako lektor</a>.</p>`,
      },
      {
        q: 'Stojí používání něco?',
        a: `<p>Ne. Na webu nejsou žádné platby, předplatné ani reklamy – celý portál je volně dostupný zdarma.</p>`,
      },
      {
        q: 'Jak mám začít s prvním kurzem?',
        a: `<ol>
              <li>V horní liště klikněte na <strong>Kurzy</strong> (nebo na úvodní stránce vyberte <em>Prozkoumat kurzy</em>, případně přímo předmět či úroveň).</li>
              <li>Vyberte kurz, který vás zaujal. Při výběru vám pomůže náhled, název, popisek, předmět, hodnocení a štítek obtížnosti.</li>
              <li>V detailu kurzu hned nahoře uvidíte základní přehled (jméno lektora, předmět, obtížnost, jazyk, termín uzavření a stav) a tlačítka pro rychlý skok na <strong>Studijní materiály</strong>, <strong>Kvízy</strong>, <strong>Novinky v kurzu</strong> a <strong>Recenze kurzu</strong>. Nechybí ani karta <strong>O lektorovi</strong>.</li>
            </ol>
            <p>Pokud si nejste jistí úrovní, začněte kurzem se štítkem <em>Začátečník</em> nebo <em>Lehká</em>.</p>`,
      },
      {
        q: 'Na jakých zařízeních web funguje?',
        a: `<p>Web je přizpůsobený pro mobilní telefon, tablet i počítač. Na menších displejích se horní lišta sbalí pod tlačítko <strong>menu (☰)</strong>, filtry kurzů se přesunou nad seznam a v detailu kurzu najdete recenze až úplně dole, aby se stránka dobře ovládala palcem.</p>
            <p>Stačí běžný aktuální prohlížeč (Chrome, Edge, Firefox nebo Safari) bez jakýchkoli doplňků.</p>`,
      },
      {
        q: 'Jak přepnu jazyk stránky nebo tmavý a světlý režim?',
        a: `<p>V pravé části horní lišty (na telefonu uvnitř <strong>menu ☰</strong>) najdete dva přepínače:</p>
            <ul>
              <li><strong>Jazyk (CZ / EN / DE / SK / PL)</strong> – přeloží nabídky, tlačítka, filtry, předměty, data i časté dotazy. Názvy, popisky, materiály, kvízy, příspěvky a recenze zadané uživateli zůstávají v původním jazyce kurzu.</li>
              <li><strong>Světlý / tmavý režim</strong> – tlačítko s ikonou měsíce nebo slunce přepne barevný vzhled celého webu i logo v liště.</li>
            </ul>
            <p>Obě volby si váš prohlížeč zapamatuje, takže při příští návštěvě zůstanou nastavené.</p>`,
      },
    ],
  },
  {
    id: 'kurzy', icon: 't-idea', title: 'Kurzy a vyhledávání',
    items: [
      {
        q: 'Jak najdu konkrétní kurz?',
        a: `<p>Na stránce <a href="/courses" data-link>Kurzy</a> najdete panel <strong>Filtry</strong> (na počítači vlevo, na telefonu nad seznamem):</p>
            <ul>
              <li><strong>Jen otevřené kurzy</strong> a <strong>Jen oblíbené</strong> – dva rychlé přepínače úplně nahoře.</li>
              <li><strong>Hledání</strong> podle názvu kurzu.</li>
              <li><strong>Předmět</strong> – Informatika, Matematika, Fyzika, Chemie, Biologie, Design, Jazyky, Dějepis, Zeměpis, Ekonomie nebo Jiné.</li>
              <li><strong>Obtížnost</strong> – od úrovně Začátečník po Extrémní.</li>
              <li><strong>Jazyk</strong> kurzu.</li>
              <li><strong>Kantor</strong> – zobrazí jen kurzy vybraného lektora.</li>
            </ul>
            <p>V každé skupině můžete zaškrtnout <strong>víc možností najednou</strong> (například Informatika i Design). Možnosti ze stejné skupiny se sčítají a různé skupiny se kombinují. Číslo u každé volby ukazuje, kolik kurzů obsahuje.</p>
            <p>Nad výpisem vidíte počet nalezených kurzů, <strong>řazení</strong> (Nejnovější, Nejstarší, Od nejlépe hodnoceného, Datum uzavření) a přepínač zobrazení mřížky a seznamu. Zapnuté filtry se ukazují jako štítky <em>Aktivní filtry</em> a zároveň se propíší do adresy stránky, takže si odkaz můžete uložit nebo poslat dál. Každý filtr zrušíte jedním kliknutím a tlačítko <strong>Vymazat vše</strong> zruší všechny najednou.</p>`,
      },
      {
        q: 'Co znamenají štítky obtížnosti?',
        a: `<p>Každý kurz má jednu z pěti úrovní obtížnosti označenou ikonou a názvem:</p>
            <ul>
              <li><strong>Začátečník</strong> – nevyžaduje žádné předchozí znalosti.</li>
              <li><strong>Lehká</strong> – vhodné pro ty, kdo se už se základy tématu setkali.</li>
              <li><strong>Střední</strong> – počítá s určitou praxí a samostatnou prací.</li>
              <li><strong>Těžká</strong> – náročnější látka pro pokročilé.</li>
              <li><strong>Extrémní</strong> – nejvyšší úroveň pro ty, kdo hledají opravdovou výzvu.</li>
            </ul>
            <p>Obtížnost vybírá lektor při vytváření kurzu jako orientační doporučení.</p>`,
      },
      {
        q: 'Co znamená, že je kurz „uzavřený“?',
        a: `<p>Každý kurz má <strong>datum uzavření</strong>. Po jeho uplynutí je označen jako uzavřený a jeho náhledový obrázek zešedne.</p>
            <p>U uzavřeného kurzu platí:</p>
            <ul>
              <li>kurz, jeho popis, seznam materiálů, kvízy, novinky i recenze si dál můžete <strong>prohlížet</strong>,</li>
              <li>návštěvníci <strong>nemohou stahovat soubory</strong>,</li>
              <li>návštěvníci <strong>nemohou vyplňovat kvízy</strong> (místo tlačítka se zobrazí „Kvíz uzavřen“),</li>
              <li>autor kurzu může kurz prodloužit úpravou termínu uzavření.</li>
            </ul>
            <p>Po uplynutí <strong>30 dnů</strong> od uzavření se kurz z portálu automaticky odstraní (včetně souborů, kvízů, novinek a recenzí).</p>`,
      },
      {
        q: 'Mohu se do uzavřeného kurzu znovu dostat?',
        a: `<p>Znovu otevřít ho může jen jeho autor posunutím <strong>data uzavření</strong> na pozdější termín (pokud ještě neuplynulo 30 dnů a kurz nebyl odstraněn). Pokud z uzavřeného kurzu něco potřebujete, ozvěte se lektorovi – jeho jméno najdete v přehledu kurzu i v kartě <em>O lektorovi</em>.</p>`,
      },
      {
        q: 'Co všechno najdu na úvodní stránce?',
        a: `<p>Úvodní stránka slouží jako rozcestník: nahoře nabízí vyhledávání a rotující <strong>Doporučený kurz</strong>, pod ním přehled počtu kurzů, předmětů a jazyků, krátký návod <em>Jak to funguje</em>, výběr až <strong>6 nejnovějších kurzů</strong> s rychlým přepínáním předmětů, dlaždice úrovní a předmětů a také pás kurzů, které se <em>Brzy uzavírají</em>. Kompletní nabídku se všemi filtry najdete v sekci <a href="/courses" data-link>Kurzy</a>.</p>`,
      },
      {
        q: 'Co když kurz, který hledám, nevidím?',
        a: `<p>Zkontrolujte řádek <strong>Aktivní filtry</strong> nad výpisem – možná máte zapnuté některé omezení (předmět, jazyk, obtížnost, kantor, „Jen otevřené kurzy“ nebo „Jen oblíbené“). Zrušte ho kliknutím na štítek nebo přes <strong>Vymazat vše</strong>. Pokud kurz stále chybí, lektor ho mohl stáhnout, ještě ho nezveřejnil, nebo už uplynulo 30 dnů od jeho uzavření.</p>`,
      },
    ],
  },
  {
    id: 'materialy', icon: 'files', title: 'Studijní materiály',
    items: [
      {
        q: 'Jaké typy studijních materiálů najdu v kurzech?',
        a: `<p>V kurzech můžete najít dva druhy podkladů:</p>
            <ul>
              <li><strong>Soubory</strong> – stáhnete si je přímo z kurzu tlačítkem <em>Stáhnout</em>.</li>
              <li><strong>Odkazy</strong> na užitečné externí stránky – otevřete je tlačítkem <em>Otevřít</em>. U odkazu bývá i malá ikonka cílového webu, abyste hned viděli, kam vede.</li>
            </ul>
            <p>Každý materiál má svůj název a může mít i krátký popisek.</p>`,
      },
      {
        q: 'Jaké soubory a v jaké velikosti lze do kurzu nahrát?',
        a: `<p>Lektor může nahrát soubory ve formátech <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 a MP3</strong>. Jeden soubor smí mít nejvýše <strong>30 MB</strong>.</p>
            <p>Jiné typy souborů systém z bezpečnostních důvodů nepřijímá.</p>`,
      },
      {
        q: 'Proč nemohu stáhnout soubor?',
        a: `<p>Nejčastější důvody jsou tyto:</p>
            <ul>
              <li><strong>Kurz je uzavřený.</strong> Po uzavření už návštěvníci soubory stahovat nemohou.</li>
              <li><strong>Lektor soubor odebral</strong> nebo celý kurz odstranil.</li>
              <li><strong>Chvilkový výpadek připojení.</strong> U větších souborů (např. videí do 30 MB) zkuste stahování spustit znovu.</li>
            </ul>`,
      },
      {
        q: 'Je bezpečné otevírat odkazy z materiálů?',
        a: `<p>Odkazy přidává lektor kurzu a vedou na externí weby, za které portál nezodpovídá. Řiďte se běžnou opatrností: na neznámých stránkách nezadávejte hesla ani osobní údaje. Pokud vám nějaký odkaz připadá podezřelý, dejte vědět lektorovi.</p>`,
      },
      {
        q: 'Kdo smí materiály přidávat, upravovat a mazat?',
        a: `<p>Pouze <strong>autor kurzu</strong> po svém přihlášení. Jiný lektor do cizích kurzů zasahovat nemůže. Každá změna se navíc hned ukáže v novinkách kurzu, aby studenti o novém materiálu věděli.</p>`,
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
              <li>Pokud chcete, můžete vyplnit své <strong>Jméno</strong> – jinak se výsledek uloží anonymně. Pak odpovězte na otázky: u některých vybíráte <em>jednu správnou odpověď</em> (kolečka), u jiných <em>všechny správné</em> (čtverečky). Pod otázkou je vždy napsáno, o jaký typ jde.</li>
              <li>Klikněte na <strong>Odeslat kvíz</strong>.</li>
              <li>Hned uvidíte své skóre a u každé otázky porovnání vaší odpovědi se správnou (označené barvou i textem). Tlačítkem <strong>Zkusit znovu</strong> si kvíz můžete projít znovu.</li>
            </ol>`,
      },
      {
        q: 'Jak se počítají body?',
        a: `<p>Za každou otázku je <strong>1 bod</strong>:</p>
            <ul>
              <li><strong>Jedna správná odpověď:</strong> bod získáte za správnou volbu.</li>
              <li><strong>Více správných odpovědí:</strong> bod získáte jen tehdy, když označíte <strong>přesně všechny správné možnosti a žádnou špatnou</strong>.</li>
              <li><strong>Nezodpovězená otázka</strong> znamená 0 bodů.</li>
            </ul>
            <p>Výsledek uvidíte v bodech i v procentech.</p>`,
      },
      {
        q: 'Mohu kvíz opakovat?',
        a: `<p>Ano, kolikrát chcete. Počet pokusů není omezený a každé odeslání se vyhodnotí zvlášť. U kvízu navíc vidíte, kolikrát už byl celkem vyplněn (například „Vyplněno 12×“).</p>`,
      },
      {
        q: 'Ukládají se moje výsledky? Vidí je lektor?',
        a: `<p>Kvíz můžete vyplnit úplně bez přihlášení. Pokud při spuštění nevyplníte nepovinné pole <strong>Jméno</strong> (max. 40 znaků), váš pokus zůstane <strong>anonymní</strong>.</p>
            <p>Autor kurzu po přihlášení vidí v sekci <strong>Výsledky</strong> počet vyplnění, průměrnou úspěšnost, úspěšnost jednotlivých otázek a přehled odevzdání (čas, skóre a případně dobrovolně zadané jméno, jinak jen pomlčku).</p>`,
      },
      {
        q: 'Proč nemohu kvíz spustit?',
        a: `<ul>
              <li><strong>Kvíz zatím nemá žádné otázky</strong> – tlačítko není aktivní, dokud je lektor nedoplní.</li>
              <li><strong>Kurz je uzavřený</strong> – místo tlačítka je zobrazený štítek „Kvíz uzavřen“.</li>
              <li><strong>Stránka se nenačetla celá</strong> – zkuste ji obnovit.</li>
            </ul>`,
      },
      {
        q: 'Co se stane, když stránku s kvízem omylem zavřu?',
        a: `<p>Rozpracované odpovědi se průběžně neukládají. Po zavření nebo obnovení stránky začnete od začátku a nedokončený pokus se nikam nezapočítá.</p>`,
      },
      {
        q: 'Jak velký kvíz může lektor vytvořit?',
        a: `<p>Jeden kvíz může mít až <strong>100 otázek</strong>, každou s <strong>2 až 10 možnostmi</strong>. Text otázky smí mít nejvýše 500 znaků a jedna možnost nejvýše 200 znaků.</p>`,
      },
    ],
  },
  {
    id: 'kanal', icon: 'activities', title: 'Novinky v kurzu',
    items: [
      {
        q: 'Co jsou novinky v kurzu (informační kanál)?',
        a: `<p>Je to nástěnka přímo v detailu kurzu. Lektor tam přidává <strong>vlastní oznámení</strong> (například změny termínů, tipy ke studiu) a automaticky se tam objevují i <strong>události</strong> o tom, co se v kurzu změnilo. Díky tomu máte vše důležité pohromadě.</p>`,
      },
      {
        q: 'Které události se do novinek zapisují samy?',
        a: `<ul>
              <li>vytvoření kurzu,</li>
              <li>změna názvu, popisku, předmětu, obtížnosti, jazyka kurzu, termínu uzavření nebo náhledového obrázku,</li>
              <li>přidání, úprava i odebrání studijního materiálu,</li>
              <li>přidání, úprava i odebrání kvízu.</li>
            </ul>
            <p>U úprav rovnou vidíte, co se změnilo (například původní a nový termín uzavření).</p>`,
      },
      {
        q: 'Musím stránku obnovovat, abych viděl/a nové zprávy?',
        a: `<p><strong>Ne.</strong> Novinky se obnovují automaticky v reálném čase – jakmile lektor něco zveřejní, příspěvek se sám objeví a krátce zvýrazní. Nad seznamem navíc vidíte indikátor, zda je živé připojení aktivní.</p>`,
      },
      {
        q: 'Co znamená štítek „upraveno“ u příspěvku?',
        a: `<p>Lektor může svůj příspěvek později opravit. Takový příspěvek má pak štítek <em>upraveno</em> s datem a časem poslední úpravy, abyste měli jasno, že byl aktualizovaný.</p>`,
      },
      {
        q: 'Mohu do novinek psát i já jako student?',
        a: `<p>Ne, příspěvky zveřejňuje jen lektor, který kurz vede. Pokud máte k látce dotaz nebo připomínku, můžete se obrátit přímo na něj.</p>`,
      },
    ],
  },
  {
    id: 'oblibene', icon: 'duck', title: 'Oblíbené kurzy a recenze',
    items: [
      {
        q: 'Jak si přidám kurz do oblíbených?',
        a: `<p>Klikněte na srdíčko <strong>♡</strong>. Najdete ho v levém horním rohu každé karty kurzu i v hlavičce detailu kurzu s popiskem „Přidat do oblíbených“. Po kliknutí se srdíčko vyplní (<strong>♥</strong>) a kurz je uložený. Dalším kliknutím ho zase odeberete.</p>
            <p>Oblíbit si můžete i uzavřený kurz a není k tomu potřeba žádné přihlášení.</p>`,
      },
      {
        q: 'Kde najdu své oblíbené kurzy?',
        a: `<p>Na stránce <a href="/courses" data-link>Kurzy</a> zaškrtněte úplně nahoře ve filtrech možnost <strong>Jen oblíbené</strong>. Zobrazí se jen vámi označené kurzy a tuto volbu můžete kombinovat i s ostatními filtry. Když v tomto pohledu srdíčko odkliknete, kurz ze seznamu hned zmizí.</p>`,
      },
      {
        q: 'Proč moje oblíbené nevidím na jiném zařízení nebo v jiném prohlížeči?',
        a: `<p>Protože studenti nemají vlastní účet, ukládají se oblíbené kurzy <strong>přímo ve vašem prohlížeči</strong>:</p>
            <ul>
              <li>na jiném mobilu, počítači nebo v jiném prohlížeči začínáte znovu s prázdným seznamem,</li>
              <li>v anonymním okně nebo po vymazání dat prohlížeče se seznam vymaže,</li>
              <li>nikdo jiný ani lektor vaše oblíbené kurzy nevidí.</li>
            </ul>`,
      },
      {
        q: 'Co se stane, když oblíbený kurz lektor smaže?',
        a: `<p>Kurz zmizí z katalogu, takže se přestane zobrazovat i mezi oblíbenými. Nemusíte se o nic starat.</p>`,
      },
      {
        q: 'Jak napíšu recenzi kurzu?',
        a: `<ol>
              <li>Otevřete detail kurzu a přejděte do sekce <strong>Recenze kurzu</strong> (tlačítkem rychlé navigace, kliknutím na hodnocení v hlavičce kurzu nebo na telefonu sjetím až na konec stránky).</li>
              <li>Vyberte počet hvězdiček od <strong>1 do 5</strong> – to je jediný povinný údaj.</li>
              <li>Pokud chcete, přidejte své jméno (max. 40 znaků, jinak se zobrazí „Anonym“) a text recenze (max. 1000 znaků).</li>
              <li>Klikněte na <strong>Odeslat recenzi</strong>. Recenze se hned zveřejní a započítá do průměru.</li>
            </ol>
            <p>Hodnotit můžete bez přihlášení a lze recenzovat i uzavřený kurz.</p>`,
      },
      {
        q: 'Kdo moji recenzi uvidí a jak se počítá průměrné hodnocení?',
        a: `<p>Recenze je <strong>veřejná</strong> a vidí ji každý návštěvník kurzu. Neuvádějte do ní proto citlivé ani osobní údaje (telefon, adresu, e-mail).</p>
            <p>Průměrné hodnocení se počítá ze všech hvězdiček na jedno desetinné místo. U karty kurzu ho vidíte jako štítek ★ 4,5 s počtem recenzí a v detailu kurzu navíc jako přehledný rozpis podle počtu hvězd.</p>`,
      },
      {
        q: 'Mohu kurz ohodnotit víckrát? Můžu svou recenzi upravit nebo smazat?',
        a: `<p>Po odeslání se ve vašem prohlížeči formulář nahradí poděkováním, aby se nehodnotilo omylem víckrát.</p>
            <p>Protože recenze nejsou vázané na účet, <strong>nelze je po odeslání dodatečně upravit ani sám smazat</strong>. Smazat recenzi může jen autor kurzu – pokud jste se překlepli nebo ji chcete stáhnout, ozvěte se mu.</p>`,
      },
      {
        q: 'Proč mi nejde recenzi odeslat?',
        a: `<ul>
              <li><strong>Nevybrali jste hvězdičky</strong> – hodnocení je povinné.</li>
              <li><strong>Text je příliš dlouhý</strong> – jméno může mít nejvýše 40 znaků a text nejvýše 1000 znaků.</li>
              <li><strong>Posíláte moc recenzí najednou</strong> – z jednoho připojení lze odeslat nejvýše 5 recenzí za minutu. Stačí chvilku počkat.</li>
              <li><strong>Kurz byl mezitím smazán</strong> nebo vypadl internet.</li>
            </ul>`,
      },
      {
        q: 'Jaké recenze lektor odstraňuje?',
        a: `<p>Lektor může smazat recenzi, která je urážlivá, obsahuje reklamu, osobní údaje nebo se kurzu vůbec netýká. Slušná kritika důvodem ke smazání není – upřímná zpětná vazba pomáhá kurzy zlepšovat.</p>`,
      },
      {
        q: 'Kde rychle poznám nejlépe hodnocené kurzy?',
        a: `<p>V katalogu <a href="/courses" data-link>Kurzy</a> stačí v nabídce řazení nad výpisem vybrat <strong>Od nejlépe hodnoceného</strong>. Průměrnou známku a počet recenzí navíc vidíte rovnou na každé kartě kurzu i v hlavičce jeho detailu.</p>`,
      },
    ],
  },
  {
    id: 'lektori', icon: 'duck', title: 'Pro lektory',
    items: [
      {
        q: 'Jak se jako lektor přihlásím?',
        a: `<p>Klikněte v horní liště na <a href="/login" data-link>Přihlásit se jako lektor</a> a zadejte své <strong>přihlašovací jméno</strong> a <strong>heslo</strong>. Po přihlášení se v liště objeví <strong>Dashboard</strong>, tlačítko <strong>Odhlásit</strong> a úplně vpravo vaše kulatá <strong>profilová fotka</strong> (nebo iniciály), která vede do profilu.</p>
            <p>Pokud ještě účet nemáte, můžete si ho vytvořit na stránce <a href="/register" data-link>Registrace</a>.</p>`,
      },
      {
        q: 'Jak si upravím svůj profil?',
        a: `<p>Klikněte vpravo v horní liště na svou <strong>profilovou fotku</strong> (nebo iniciály). Otevře se stránka <a href="/profile" data-link>Můj profil</a>, kde po kliknutí na <strong>Upravit profil</strong> změníte:</p>
            <ul>
              <li><strong>Jméno</strong> zobrazované návštěvníkům (nejvýše 80 znaků),</li>
              <li><strong>O mně</strong> – krátké představení (nejvýše 1000 znaků),</li>
              <li><strong>profilovou fotku</strong> (obrázek do 5 MB), případně ji můžete odebrat.</li>
            </ul>
            <p>Vaše jméno se zobrazuje u vašich kurzů i v kartě <em>O lektorovi</em> (dokud ho nevyplníte, používá se přihlašovací jméno). Samotné <strong>přihlašovací jméno</strong> se úpravou profilu nemění.</p>`,
      },
      {
        q: 'Jak se zaregistruji jako lektor?',
        a: `<ol>
              <li>Na stránce <a href="/login" data-link>Přihlášení</a> klikněte na <strong>Zaregistrujte se</strong> (nebo jděte rovnou na <a href="/register" data-link>Registraci</a>).</li>
              <li>Zvolte si <strong>přihlašovací jméno</strong> a <strong>heslo</strong> (heslo napište dvakrát pro kontrolu).</li>
              <li>Klikněte na <strong>Zaregistrovat se</strong>. Hned se přihlásíte a otevře se váš Dashboard, kde můžete založit první kurz.</li>
            </ol>
            <p>E-mail ani žádné další údaje nejsou potřeba. Registrace je určená pouze pro lektory – studenti ji nepotřebují.</p>`,
      },
      {
        q: 'Jaké musí být přihlašovací jméno a heslo?',
        a: `<ul>
              <li><strong>Přihlašovací jméno:</strong> 3 až 30 znaků – písmena bez diakritiky (a–z), číslice, tečka, podtržítko a pomlčka. Velikost písmen se nerozlišuje („Anna“ a „anna“ jsou stejné přihlašovací jméno). Veřejné jméno si pak kdykoli změníte v profilu.</li>
              <li><strong>Heslo:</strong> 8 až 128 znaků a nesmí být stejné jako přihlašovací jméno. Doporučujeme delší a jedinečné heslo (12 a více znaků). Ukazatel síly pod políčkem slouží pro orientaci.</li>
            </ul>`,
      },
      {
        q: 'Proč se mi nedaří zaregistrovat?',
        a: `<ul>
              <li><strong>„Toto přihlašovací jméno je již obsazené“</strong> – zvolte jiné.</li>
              <li><strong>Hesla se neshodují</strong> nebo je heslo kratší než 8 znaků.</li>
              <li><strong>Přihlašovací jméno obsahuje nepovolený znak</strong>, například háček, čárku nebo mezeru.</li>
              <li><strong>Příliš mnoho pokusů</strong> – za hodinu lze z jednoho místa provést nejvýše 10 pokusů o registraci. Chvíli počkejte.</li>
              <li><strong>Registrace je dočasně vypnutá</strong> – obraťte se na správce portálu.</li>
            </ul>`,
      },
      {
        q: 'Může se zaregistrovat kdokoli? Co mohu jako nový lektor dělat?',
        a: `<p>Ano, pokud ji správce portálu nevypnul. Jako lektor můžete zakládat <strong>vlastní kurzy</strong>, nahrávat k nim materiály, vytvářet kvízy, psát novinky a spravovat recenze. Do kurzů jiných lektorů zasahovat nemůžete.</p>`,
      },
      {
        q: 'Jak vytvořím nový kurz?',
        a: `<ol>
              <li>Přihlaste se, otevřete <strong>Dashboard</strong> a klikněte na <strong>+ Přidat kurz</strong>.</li>
              <li>Vyplňte povinná pole: <strong>název</strong> (max. 120 znaků), <strong>popisek</strong> (max. 1000 znaků), <strong>předmět</strong> (ze seznamu Informatika, Matematika, Fyzika, Chemie, Biologie, Design, Jazyky, Dějepis, Zeměpis, Ekonomie nebo Jiné), <strong>obtížnost</strong>, <strong>jazyk kurzu</strong> (CZ, EN, DE, SK nebo PL) a <strong>datum uzavření</strong> (po 30 dnech od uzavření se kurz automaticky odstraní).</li>
              <li>Volitelně přidejte <strong>náhledový obrázek</strong> (vlastní soubor do 5 MB nebo odkaz na obrázek). Bez něj se použije výchozí motiv Think different Academy.</li>
              <li>Uložte. Kurz se hned objeví v katalogu a v jeho novinkách vznikne první záznam.</li>
            </ol>
            <p>U kurzu se návštěvníkům zobrazuje vaše jméno z profilu (pokud ho ještě nemáte vyplněné, zobrazí se přihlašovací jméno).</p>`,
      },
      {
        q: 'Jak upravím kurz a spravuji jeho materiály, kvízy či novinky?',
        a: `<p>V <strong>Dashboardu</strong> klikněte u svého kurzu na <strong>Upravit</strong>. Otevře se přehledné okno se čtyřmi záložkami:</p>
            <ul>
              <li><strong>Údaje o kurzu</strong> – úprava názvu, popisku, předmětu, obtížnosti, jazyka, termínu uzavření i náhledového obrázku,</li>
              <li><strong>Materiály</strong> – přidávání souborů a odkazů, jejich úpravy i mazání,</li>
              <li><strong>Kvízy</strong> – zakládání a úprava kvízů a tlačítko <strong>Výsledky</strong> (úspěšnost otázek i jednotlivá odevzdání),</li>
              <li><strong>Informační kanál</strong> – psaní, úprava a mazání oznámení pro studenty.</li>
            </ul>
            <p>Na každé záložce najdete dole tlačítko <strong>Uložit změny</strong>, které úpravy uloží a okno zavře.</p>`,
      },
      {
        q: 'Mohu upravovat nebo mazat kurzy jiných lektorů?',
        a: `<p>Ne. Každý lektor spravuje <strong>pouze své vlastní kurzy</strong> včetně jejich materiálů, kvízů, novinek a recenzí. Cizí kurzy si můžete prohlížet stejně jako ostatní návštěvníci.</p>`,
      },
      {
        q: 'Co se stane s materiály a kvízy, když smažu kurz?',
        a: `<p>Smaže se všechno, co ke kurzu patří: <strong>materiály, kvízy včetně výsledků, novinky i recenze</strong>. Tuto akci nelze vrátit zpět. Pokud chcete kurz jen ukončit, raději nastavte dřívější datum uzavření.</p>`,
      },
      {
        q: 'Jak vytvořím kvíz?',
        a: `<p>V okně úprav kurzu přejděte na záložku <strong>Kvízy</strong> a klikněte na <strong>+ Nový kvíz</strong>. Zadejte název (max. 120 znaků), přidejte otázky, u každé zvolte, zda má jednu nebo více správných odpovědí, napište alespoň dvě možnosti a správné označte. Pak kvíz uložte.</p>`,
      },
      {
        q: 'Jak dlouho zůstanu přihlášený/á?',
        a: `<p>Přihlášení vydrží <strong>8 hodin</strong>, poté se stačí znovu přihlásit. Kvůli bezpečnosti lze z jednoho připojení provést nejvýše <strong>10 pokusů o přihlášení za minutu</strong> – pokud limit překročíte, chvíli počkejte.</p>`,
      },
      {
        q: 'Zapomněl/a jsem heslo. Co mám dělat?',
        a: `<p>Obnovení hesla přímo na webu zatím není dostupné. Obraťte se prosím na správce portálu, který vám účet pomůže obnovit.</p>`,
      },
    ],
  },
  {
    id: 'technika', icon: 'connect', title: 'Soukromí a bezpečnost',
    items: [
      {
        q: 'Ukládá si web moje údaje nebo nastavení?',
        a: `<p>Pokud studujete jako návštěvník, nepotřebujete účet ani přihlášení. Váš prohlížeč si jen lokálně pamatuje vaše volby pro pohodlnější používání: zvolený jazyk, světlý nebo tmavý režim, zobrazení mřížky/seznamu, oblíbené kurzy a to, který kurz jste už ohodnotili.</p>
            <p>Pouze po <strong>přihlášení lektora</strong> si prohlížeč krátkodobě uloží přihlášení (na 8 hodin), aby vás při přecházení mezi stránkami neodhlásil.</p>`,
      },
      {
        q: 'Jaké údaje o mně web uchovává?',
        a: `<p><strong>Studenti:</strong> nemusíte zadávat žádné osobní údaje. Kvízy i recenze jsou bez vyplnění nepovinného jména (max. 40 znaků) anonymní; pokud jméno zadáte, zobrazí se jen u daného odevzdání či recenze. Oblíbené kurzy a nastavení vzhledu zůstávají pouze ve vašem prohlížeči.</p>
            <p><strong>Lektoři:</strong> přihlašovací jméno, datum registrace, zabezpečené heslo a nepovinné údaje, které sami vyplníte v profilu (jméno, text „o mně“, případně fotka). E-mail ani telefon web nepožaduje.</p>`,
      },
      {
        q: 'Je používání portálu bezpečné?',
        a: `<p>Ano. Hesla lektorů nejsou uložená v čitelné podobě, příspěvky a recenze jsou chráněné proti vkládání škodlivého obsahu a upravovat či mazat kurzy smí vždy jen přihlášený autor daného kurzu.</p>
            <p>Přesto doporučujeme nesdílet v recenzích ani v příspěvcích žádné soukromé kontaktní údaje a dávat pozor na externí odkazy mimo portál.</p>`,
      },
      {
        q: 'Proč se někdy změny neuložily nebo kurz zmizel?',
        a: `<p>Nejčastější důvody jsou dva: uzavřený kurz se sám odstraní <strong>30 dnů</strong> po svém datu uzavření, nebo došlo k údržbě či restartu portálu, po které se mohou obnovit výchozí ukázkové kurzy. Pokud si nejste jistí, zkuste stránku obnovit nebo se zeptejte lektora.</p>`,
      },
      {
        q: 'Našel/a jsem chybu nebo mám nápad na vylepšení. Komu to mám říct?',
        a: `<p>Za každou zpětnou vazbu budeme rádi. Napište týmu <strong>Jesterky</strong> nebo lektorovi příslušného kurzu. U chyby prosím uveďte, na které stránce se objevila a co jste právě dělali, ať ji dokážeme rychle opravit.</p>`,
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
