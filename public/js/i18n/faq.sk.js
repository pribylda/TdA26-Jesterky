/* i18n/faq.sk.js – FAQ po slovensky (rovnaké poradie ako FAQ vo views/faq.js) */
I18N.addFaq('sk', {
  zaciname: {
    title: 'Začíname', items: [
      ['Čo je Think different Academy a na čo tento web slúži?',
        `<p>Think different Academy je nezisková organizácia zameraná na rozvoj kritického a kreatívneho myslenia. Tento web je jej vzdelávací portál: na jednom mieste nájdete <strong>kurzy</strong>, <strong>študijné materiály</strong>, <strong>kvízy</strong>, <strong>informačný kanál</strong> s novinkami od lektora aj <strong>hodnotenia a recenzie</strong>.</p>
      <p>Cieľom je učiť sa moderne a interaktívne, bez zdĺhavého čítania zložitých textov.</p>`],
      ['Musím sa registrovať alebo prihlásiť, aby som mohol/a študovať?',
        `<p><strong>Nie.</strong> Kurzy, materiály, kvízy aj novinky sú prístupné každému bez prihlásenia a bez vytvárania účtu. Nikde nezadávate e-mail ani heslo.</p>
      <p>Prihlásenie slúži len pre <strong>lektorov</strong>, ktorí kurzy vytvárajú a spravujú. Ak chcete tvoriť vlastné kurzy, môžete sa <a href="/register" data-link>zaregistrovať ako lektor</a>.</p>`],
      ['Stojí používanie niečo?',
        `<p>Nie. Na webe nie sú žiadne platby, predplatné ani reklamy – celý portál je voľne dostupný zadarmo.</p>`],
      ['Ako mám začať s prvým kurzom?',
        `<ol>
        <li>V hornej lište kliknite na <strong>Kurzy</strong> (alebo na úvodnej stránke vyberte <em>Preskúmať kurzy</em>, prípadne priamo predmet či úroveň).</li>
        <li>Vyberte kurz, ktorý vás zaujal. Pri výbere vám pomôže náhľad, názov, popis, predmet, hodnotenie a štítok náročnosti.</li>
        <li>V detaile kurzu hneď hore uvidíte základný prehľad (meno lektora, predmet, náročnosť, jazyk, termín uzavretia a stav) a tlačidlá na rýchly skok na <strong>Študijné materiály</strong>, <strong>Kvízy</strong>, <strong>Novinky v kurze</strong> a <strong>Recenzie kurzu</strong>. Nechýba ani karta <strong>O lektorovi</strong>.</li>
      </ol>
      <p>Ak si nie ste istí úrovňou, začnite kurzom so štítkom <em>Začiatočník</em> alebo <em>Ľahká</em>.</p>`],
      ['Na akých zariadeniach web funguje?',
        `<p>Web je prispôsobený pre mobilný telefón, tablet aj počítač. Na menších displejoch sa horná lišta zbalí pod tlačidlo <strong>menu (☰)</strong>, filtre kurzov sa presunú nad zoznam a v detaile kurzu nájdete recenzie až úplne dole, aby sa stránka dobre ovládala palcom.</p>
      <p>Stačí bežný aktuálny prehliadač (Chrome, Edge, Firefox alebo Safari) bez akýchkoľvek doplnkov.</p>`],
      ['Ako prepnem jazyk stránky alebo tmavý a svetlý režim?',
        `<p>V pravej časti hornej lišty (na telefóne vo vnútri <strong>menu ☰</strong>) nájdete dva prepínače:</p>
      <ul>
        <li><strong>Jazyk (CZ / EN / DE / SK / PL)</strong> – preloží ponuky, tlačidlá, filtre, predmety, dátumy aj časté otázky. Názvy, popisy, materiály, kvízy, príspevky a recenzie zadané používateľmi zostávajú v pôvodnom jazyku kurzu.</li>
        <li><strong>Svetlý / tmavý režim</strong> – tlačidlo s ikonou mesiaca alebo slnka prepne farebný vzhľad celého webu aj logo v lište.</li>
      </ul>
      <p>Obe voľby si váš prehliadač zapamätá, takže pri ďalšej návšteve zostanú nastavené.</p>`],
    ]
  },
  kurzy: {
    title: 'Kurzy a vyhľadávanie', items: [
      ['Ako nájdem konkrétny kurz?',
        `<p>Na stránke <a href="/courses" data-link>Kurzy</a> nájdete panel <strong>Filtre</strong> (na počítači vľavo, na telefóne nad zoznamom):</p>
      <ul>
        <li><strong>Len otvorené kurzy</strong> a <strong>Len obľúbené</strong> – dva rýchle prepínače úplne hore.</li>
        <li><strong>Hľadanie</strong> podľa názvu kurzu.</li>
        <li><strong>Predmet</strong> – Informatika, Matematika, Fyzika, Chémia, Biológia, Dizajn, Jazyky, Dejepis, Geografia, Ekonómia alebo Iné.</li>
        <li><strong>Náročnosť</strong> – od úrovne Začiatočník po Extrémna.</li>
        <li><strong>Jazyk</strong> kurzu.</li>
        <li><strong>Vyučujúci</strong> – zobrazí len kurzy vybraného lektora.</li>
      </ul>
      <p>V každej skupine môžete zaškrtnúť <strong>viac možností naraz</strong> (napríklad Informatika aj Dizajn). Možnosti z rovnakej skupiny sa sčítavajú a rôzne skupiny sa kombinujú. Číslo pri každej voľbe ukazuje, koľko kurzov obsahuje.</p>
      <p>Nad výpisom vidíte počet nájdených kurzov, <strong>radenie</strong> (Najnovšie, Najstaršie, Od najlepšie hodnoteného, Dátum uzavretia) a prepínač zobrazenia mriežky a zoznamu. Zapnuté filtre sa ukazujú ako štítky <em>Aktívne filtre</em> a zároveň sa prepíšu do adresy stránky, takže si odkaz môžete uložiť alebo poslať ďalej. Každý filter zrušíte jedným kliknutím a tlačidlo <strong>Vymazať všetko</strong> zruší všetky naraz.</p>`],
      ['Čo znamenajú štítky náročnosti?',
        `<p>Každý kurz má jednu z piatich úrovní náročnosti označenú ikonou a názvom:</p>
      <ul>
        <li><strong>Začiatočník</strong> – nevyžaduje žiadne predchádzajúce znalosti.</li>
        <li><strong>Ľahká</strong> – vhodné pre tých, ktorí sa už so základmi témy stretli.</li>
        <li><strong>Stredná</strong> – počíta s určitou praxou a samostatnou prácou.</li>
        <li><strong>Ťažká</strong> – náročnejšia látka pre pokročilých.</li>
        <li><strong>Extrémna</strong> – najvyššia úroveň pre tých, ktorí hľadajú skutočnú výzvu.</li>
      </ul>
      <p>Náročnosť vyberá lektor pri vytváraní kurzu ako orientačné odporúčanie.</p>`],
      ['Čo znamená, že je kurz „uzavretý“?',
        `<p>Každý kurz má <strong>dátum uzavretia</strong>. Po jeho uplynutí je označený ako uzavretý a jeho náhľadový obrázok zošedivie.</p>
      <p>Pri uzavretom kurze platí:</p>
      <ul>
        <li>kurz, jeho popis, zoznam materiálov, kvízy, novinky aj recenzie si ďalej môžete <strong>prehliadať</strong>,</li>
        <li>návštevníci <strong>nemôžu sťahovať súbory</strong>,</li>
        <li>návštevníci <strong>nemôžu vypĺňať kvízy</strong> (namiesto tlačidla sa zobrazí „Kvíz uzavretý“),</li>
        <li>autor kurzu môže kurz predĺžiť úpravou termínu uzavretia.</li>
      </ul>
      <p>Po uplynutí <strong>30 dní</strong> od uzavretia sa kurz z portálu automaticky odstráni (vrátane súborov, kvízov, noviniek a recenzií).</p>`],
      ['Môžem sa do uzavretého kurzu znova dostať?',
        `<p>Znovu otvoriť ho môže len jeho autor posunutím <strong>dátumu uzavretia</strong> na neskorší termín (ak ešte neuplynulo 30 dní a kurz nebol odstránený). Ak z uzavretého kurzu niečo potrebujete, ozvite sa lektorovi – jeho meno nájdete v prehľade kurzu aj v karte <em>O lektorovi</em>.</p>`],
      ['Čo všetko nájdem na úvodnej stránke?',
        `<p>Úvodná stránka slúži ako rázcestník: hore ponúka vyhľadávanie a rotujúci <strong>Odporúčaný kurz</strong>, pod ním prehľad počtu kurzov, predmetov a jazykov, krátky návod <em>Ako to funguje</em>, výber až <strong>6 najnovších kurzov</strong> s rýchlym prepínaním predmetov, dlaždice úrovní a predmetov a tiež pás kurzov, ktoré sa <em>Čoskoro uzatvárajú</em>. Kompletnú ponuku so všetkými filtrami nájdete v sekcii <a href="/courses" data-link>Kurzy</a>.</p>`],
      ['Čo ak kurz, ktorý hľadám, nevidím?',
        `<p>Skontrolujte riadok <strong>Aktívne filtre</strong> nad výpisom – možno máte zapnuté nejaké obmedzenie (predmet, jazyk, náročnosť, vyučujúci, „Len otvorené kurzy“ alebo „Len obľúbené“). Zrušte ho kliknutím na štítok alebo cez <strong>Vymazať všetko</strong>. Ak kurz stále chýba, lektor ho mohol stiahnuť, ešte ho nezverejnil, alebo už uplynulo 30 dní od jeho uzavretia.</p>`],
    ]
  },
  materialy: {
    title: 'Študijné materiály', items: [
      ['Aké typy študijných materiálov nájdem v kurzoch?',
        `<p>V kurzoch môžete nájsť dva druhy podkladov:</p>
      <ul>
        <li><strong>Súbory</strong> – stiahnete si ich priamo z kurzu tlačidlom <em>Stiahnuť</em>.</li>
        <li><strong>Odkazy</strong> na užitočné externé stránky – otvoríte ich tlačidlom <em>Otvoriť</em>. Pri odkaze býva aj malá ikonka cieľového webu, aby ste hneď videli, kam vedie.</li>
      </ul>
      <p>Každý materiál má svoj názov a môže mať aj krátky popis.</p>`],
      ['Aké súbory a v akej veľkosti možno do kurzu nahrať?',
        `<p>Lektor môže nahrať súbory vo formátoch <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 a MP3</strong>. Jeden súbor smie mať najviac <strong>30 MB</strong>.</p>
      <p>Iné typy súborov systém z bezpečnostných dôvodov neprijíma.</p>`],
      ['Prečo nemôžem stiahnuť súbor?',
        `<p>Najčastejšie dôvody sú tieto:</p>
      <ul>
        <li><strong>Kurz je uzavretý.</strong> Po uzavretí už návštevníci súbory sťahovať nemôžu.</li>
        <li><strong>Lektor súbor odobral</strong> alebo celý kurz odstránil.</li>
        <li><strong>Chvíľkový výpadok pripojenia.</strong> Pri väčších súboroch (napr. videách do 30 MB) skúste sťahovanie spustiť znova.</li>
      </ul>`],
      ['Je bezpečné otvárať odkazy z materiálov?',
        `<p>Odkazy pridáva lektor kurzu a vedú na externé weby, za ktoré portál nezodpovedá. Riaďte sa bežnou opatrnosťou: na neznámych stránkach nezadávajte heslá ani osobné údaje. Ak vám nejaký odkaz pripadá podozrivý, dajte vedieť lektorovi.</p>`],
      ['Kto smie materiály pridávať, upravovať a mazať?',
        `<p>Iba <strong>autor kurzu</strong> po svojom prihlásení. Iný lektor do cudzích kurzov zasahovať nemôže. Každá zmena sa navyše hneď ukáže v novinkách kurzu, aby študenti o novom materiáli vedeli.</p>`],
    ]
  },
  kvizy: {
    title: 'Kvízy', items: [
      ['Ako kvíz funguje?',
        `<ol>
        <li>V detaile kurzu pri vybranom kvíze kliknite na <strong>Spustiť kvíz</strong>.</li>
        <li>Ak chcete, môžete vyplniť svoje <strong>Meno</strong> – inak sa výsledok uloží anonymne. Potom odpovedzte na otázky: pri niektorých vyberáte <em>jednu správnu odpoveď</em> (krúžky), pri iných <em>všetky správne</em> (štvorčeky). Pod otázkou je vždy napísané, o aký typ ide.</li>
        <li>Kliknite na <strong>Odoslať kvíz</strong>.</li>
        <li>Hneď uvidíte svoje skóre a pri každej otázke porovnanie vašej odpovede so správnou (označené farbou aj textom). Tlačidlom <strong>Skúsiť znova</strong> si kvíz môžete prejsť znova.</li>
      </ol>`],
      ['Ako sa počítajú body?',
        `<p>Za každú otázku je <strong>1 bod</strong>:</p>
      <ul>
        <li><strong>Jedna správna odpoveď:</strong> bod získate za správnu voľbu.</li>
        <li><strong>Viac správnych odpovedí:</strong> bod získate len vtedy, keď označíte <strong>presne všetky správne možnosti a žiadnu zlú</strong>.</li>
        <li><strong>Nezodpovedaná otázka</strong> znamená 0 bodov.</li>
      </ul>
      <p>Výsledok uvidíte v bodoch aj v percentách.</p>`],
      ['Môžem kvíz opakovať?',
        `<p>Áno, koľkokrát chcete. Počet pokusov nie je obmedzený a každé odoslanie sa vyhodnotí zvlášť. Pri kvíze navyše vidíte, koľkokrát už bol celkovo vyplnený (napríklad „Vyplnené 12×“).</p>`],
      ['Ukladajú sa moje výsledky? Vidí ich lektor?',
        `<p>Kvíz môžete vyplniť úplne bez prihlásenia. Ak pri spustení nevyplníte nepovinné pole <strong>Meno</strong> (max. 40 znakov), váš pokus zostane <strong>anonymný</strong>.</p>
      <p>Autor kurzu po prihlásení vidí v sekcii <strong>Výsledky</strong> počet vyplnení, priemernú úspešnosť, úspešnosť jednotlivých otázok a prehľad odovzdaní (čas, skóre a prípadne dobrovoľne zadané meno, inak len pomlčku).</p>`],
      ['Prečo nemôžem kvíz spustiť?',
        `<ul>
        <li><strong>Kvíz zatiaľ nemá žiadne otázky</strong> – tlačidlo nie je aktívne, kým ich lektor nedoplní.</li>
        <li><strong>Kurz je uzavretý</strong> – namiesto tlačidla je zobrazený štítok „Kvíz uzavretý“.</li>
        <li><strong>Stránka sa nenačítala celá</strong> – skúste ju obnoviť.</li>
      </ul>`],
      ['Čo sa stane, keď stránku s kvízom omylom zatvorím?',
        `<p>Rozpracované odpovede sa priebežne neukladajú. Po zatvorení alebo obnovení stránky začnete od začiatku a nedokončený pokus sa nikam nezapočíta.</p>`],
      ['Aký veľký kvíz môže lektor vytvoriť?',
        `<p>Jeden kvíz môže mať až <strong>100 otázok</strong>, každú s <strong>2 až 10 možnosťami</strong>. Text otázky smie mať najviac 500 znakov a jedna možnosť najviac 200 znakov.</p>`],
    ]
  },
  kanal: {
    title: 'Novinky v kurze', items: [
      ['Čo sú novinky v kurze (informačný kanál)?',
        `<p>Je to nástenka priamo v detaile kurzu. Lektor tam pridáva <strong>vlastné oznámenia</strong> (napríklad zmeny termínov, tipy k štúdiu) a automaticky sa tam objavujú aj <strong>udalosti</strong> o tom, čo sa v kurze zmenilo. Vďaka tomu máte všetko dôležité pohromade.</p>`],
      ['Ktoré udalosti sa do noviniek zapisujú samy?',
        `<ul>
        <li>vytvorenie kurzu,</li>
        <li>zmena názvu, popisu, predmetu, náročnosti, jazyka kurzu, termínu uzavretia alebo náhľadového obrázka,</li>
        <li>pridanie, úprava aj odobratie študijného materiálu,</li>
        <li>pridanie, úprava aj odobratie kvízu.</li>
      </ul>
      <p>Pri úpravách rovno vidíte, čo sa zmenilo (napríklad pôvodný a nový termín uzavretia).</p>`],
      ['Musím stránku obnovovať, aby som videl/a nové správy?',
        `<p><strong>Nie.</strong> Novinky sa obnovujú automaticky v reálnom čase – len čo lektor niečo zverejní, príspevok sa sám objaví a krátko zvýrazní. Nad zoznamom navyše vidíte indikátor, či je živé pripojenie aktívne.</p>`],
      ['Čo znamená štítok „upravené“ pri príspevku?',
        `<p>Lektor môže svoj príspevok neskôr opraviť. Taký príspevok má potom štítok <em>upravené</em> s dátumom a časom poslednej úpravy, aby ste mali jasno, že bol aktualizovaný.</p>`],
      ['Môžem do noviniek písať aj ja ako študent?',
        `<p>Nie, príspevky zverejňuje len lektor, ktorý kurz vedie. Ak máte k látke otázku alebo pripomienku, môžete sa obrátiť priamo na neho.</p>`],
    ]
  },
  oblibene: {
    title: 'Obľúbené kurzy a recenzie', items: [
      ['Ako si pridám kurz do obľúbených?',
        `<p>Kliknite na srdiečko <strong>♡</strong>. Nájdete ho v ľavom hornom rohu každej karty kurzu aj v hlavičke detailu kurzu s popisom „Pridať do obľúbených“. Po kliknutí sa srdiečko vyplní (<strong>♥</strong>) a kurz je uložený. Ďalším kliknutím ho zasa odoberiete.</p>
      <p>Obľúbiť si môžete aj uzavretý kurz a nie je k tomu potrebné žiadne prihlásenie.</p>`],
      ['Kde nájdem svoje obľúbené kurzy?',
        `<p>Na stránke <a href="/courses" data-link>Kurzy</a> zaškrtnite úplne hore vo filtroch možnosť <strong>Len obľúbené</strong>. Zobrazia sa len vami označené kurzy a túto voľbu môžete kombinovať aj s ostatnými filtrami. Keď v tomto pohľade srdiečko odkliknete, kurz zo zoznamu hneď zmizne.</p>`],
      ['Prečo svoje obľúbené nevidím na inom zariadení alebo v inom prehliadači?',
        `<p>Pretože študenti nemajú vlastný účet, ukladajú sa obľúbené kurzy <strong>priamo vo vašom prehliadači</strong>:</p>
      <ul>
        <li>na inom mobile, počítači alebo v inom prehliadači začínate znova s prázdnym zoznamom,</li>
        <li>v anonymnom okne alebo po vymazaní údajov prehliadača sa zoznam vymaže,</li>
        <li>nikto iný ani lektor vaše obľúbené kurzy nevidí.</li>
      </ul>`],
      ['Čo sa stane, keď obľúbený kurz lektor zmaže?',
        `<p>Kurz zmizne z katalógu, takže sa prestane zobrazovať aj medzi obľúbenými. Nemusíte sa o nič starať.</p>`],
      ['Ako napíšem recenziu kurzu?',
        `<ol>
        <li>Otvorte detail kurzu a prejdite do sekcie <strong>Recenzie kurzu</strong> (tlačidlom rýchlej navigácie, kliknutím na hodnotenie v hlavičke kurzu alebo na telefóne zídením až na koniec stránky).</li>
        <li>Vyberte počet hviezdičiek od <strong>1 do 5</strong> – to je jediný povinný údaj.</li>
        <li>Ak chcete, pridajte svoje meno (max. 40 znakov, inak sa zobrazí „Anonym“) a text recenzie (max. 1000 znakov).</li>
        <li>Kliknite na <strong>Odoslať recenziu</strong>. Recenzia sa hneď zverejní a započíta do priemeru.</li>
      </ol>
      <p>Hodnotiť môžete bez prihlásenia a možno recenzovať aj uzavretý kurz.</p>`],
      ['Kto moju recenziu uvidí a ako sa počíta priemerné hodnotenie?',
        `<p>Recenzia je <strong>verejná</strong> a vidí ju každý návštevník kurzu. Neuvádzajte do nej preto citlivé ani osobné údaje (telefón, adresu, e-mail).</p>
      <p>Priemerné hodnotenie sa počíta zo všetkých hviezdičiek na jedno desatinné miesto. Pri karte kurzu ho vidíte ako štítok ★ 4,5 s počtom recenzií a v detaile kurzu navyše ako prehľadný rozpis podľa počtu hviezd.</p>`],
      ['Môžem kurz ohodnotiť viackrát? Môžem svoju recenziu upraviť alebo zmazať?',
        `<p>Po odoslaní sa vo vašom prehliadači formulár nahradí poďakovaním, aby sa nehodnotilo omylom viackrát.</p>
      <p>Pretože recenzie nie sú viazané na účet, <strong>nemožno ich po odoslaní dodatočne upraviť ani sám zmazať</strong>. Zmazať recenziu môže len autor kurzu – ak ste sa preklepli alebo ju chcete stiahnuť, ozvite sa mu.</p>`],
      ['Prečo mi nejde recenziu odoslať?',
        `<ul>
        <li><strong>Nevybrali ste hviezdičky</strong> – hodnotenie je povinné.</li>
        <li><strong>Text je príliš dlhý</strong> – meno môže mať najviac 40 znakov a text najviac 1000 znakov.</li>
        <li><strong>Posielate veľa recenzií naraz</strong> – z jedného pripojenia možno odoslať najviac 5 recenzií za minútu. Stačí chvíľku počkať.</li>
        <li><strong>Kurz bol medzitým zmazaný</strong> alebo vypadol internet.</li>
      </ul>`],
      ['Aké recenzie lektor odstraňuje?',
        `<p>Lektor môže zmazať recenziu, ktorá je urážlivá, obsahuje reklamu, osobné údaje alebo sa kurzu vôbec netýka. Slušná kritika dôvodom na zmazanie nie je – úprimná spätná väzba pomáha kurzy zlepšovať.</p>`],
      ['Kde rýchlo spoznám najlepšie hodnotené kurzy?',
        `<p>V katalógu <a href="/courses" data-link>Kurzy</a> stačí v ponuke radenia nad výpisom vybrať <strong>Od najlepšie hodnoteného</strong>. Priemernú známku a počet recenzií navyše vidíte rovno na každej karte kurzu aj v hlavičke jeho detailu.</p>`],
    ]
  },
  lektori: {
    title: 'Pre lektorov', items: [
      ['Ako sa ako lektor prihlásim?',
        `<p>Kliknite v hornej lište na <a href="/login" data-link>Prihlásiť sa ako lektor</a> a zadajte svoje <strong>prihlasovacie meno</strong> a <strong>heslo</strong>. Po prihlásení sa v lište objaví <strong>Dashboard</strong>, tlačidlo <strong>Odhlásiť</strong> a úplne vpravo vaša okrúhla <strong>profilová fotka</strong> (alebo iniciály), ktorá vedie do profilu.</p>
      <p>Ak ešte účet nemáte, môžete si ho vytvoriť na stránke <a href="/register" data-link>Registrácia</a>.</p>`],
      ['Ako si upravím svoj profil?',
        `<p>Kliknite vpravo v hornej lište na svoju <strong>profilovú fotku</strong> (alebo iniciály). Otvorí sa stránka <a href="/profile" data-link>Môj profil</a>, kde po kliknutí na <strong>Upraviť profil</strong> zmeníte:</p>
      <ul>
        <li><strong>Meno</strong> zobrazované návštevníkom (najviac 80 znakov),</li>
        <li><strong>O mne</strong> – krátke predstavenie (najviac 1000 znakov),</li>
        <li><strong>profilovú fotku</strong> (obrázok do 5 MB), prípadne ju môžete odobrať.</li>
      </ul>
      <p>Vaše meno sa zobrazuje pri vašich kurzoch aj v karte <em>O lektorovi</em> (pokiaľ ho nevyplníte, používa sa prihlasovacie meno). Samotné <strong>prihlasovacie meno</strong> sa úpravou profilu nemení.</p>`],
      ['Ako sa zaregistrujem ako lektor?',
        `<ol>
        <li>Na stránke <a href="/login" data-link>Prihlásenie</a> kliknite na <strong>Zaregistrujte sa</strong> (alebo choďte rovno na <a href="/register" data-link>Registráciu</a>).</li>
        <li>Zvoľte si <strong>prihlasovacie meno</strong> a <strong>heslo</strong> (heslo napíšte dvakrát pre kontrolu).</li>
        <li>Kliknite na <strong>Zaregistrovať sa</strong>. Hneď sa prihlásite a otvorí sa váš Dashboard, kde môžete založiť prvý kurz.</li>
      </ol>
      <p>E-mail ani žiadne ďalšie údaje nie sú potrebné. Registrácia je určená len pre lektorov – študenti ju nepotrebujú.</p>`],
      ['Aké musí byť prihlasovacie meno a heslo?',
        `<ul>
        <li><strong>Prihlasovacie meno:</strong> 3 až 30 znakov – písmená bez diakritiky (a–z), číslice, bodka, podčiarkovník a pomlčka. Veľkosť písmen sa nerozlišuje („Anna“ a „anna“ sú rovnaké prihlasovacie meno). Verejné meno si potom kedykoľvek zmeníte v profile.</li>
        <li><strong>Heslo:</strong> 8 až 128 znakov a nesmie byť rovnaké ako prihlasovacie meno. Odporúčame dlhšie a jedinečné heslo (12 a viac znakov). Ukazovateľ sily pod políčkom slúži na orientáciu.</li>
      </ul>`],
      ['Prečo sa mi nedarí zaregistrovať?',
        `<ul>
        <li><strong>„Toto prihlasovacie meno je už obsadené“</strong> – zvoľte iné.</li>
        <li><strong>Heslá sa nezhodujú</strong> alebo je heslo kratšie ako 8 znakov.</li>
        <li><strong>Prihlasovacie meno obsahuje nepovolený znak</strong>, napríklad mäkčeň, dĺžeň alebo medzeru.</li>
        <li><strong>Príliš veľa pokusov</strong> – za hodinu možno z jedného miesta vykonať najviac 10 pokusov o registráciu. Chvíľu počkajte.</li>
        <li><strong>Registrácia je dočasne vypnutá</strong> – obráťte sa na správcu portálu.</li>
      </ul>`],
      ['Môže sa zaregistrovať ktokoľvek? Čo môžem ako nový lektor robiť?',
        `<p>Áno, pokiaľ ju správca portálu nevypol. Ako lektor môžete zakladať <strong>vlastné kurzy</strong>, nahrávať k nim materiály, vytvárať kvízy, písať novinky a spravovať recenzie. Do kurzov iných lektorov zasahovať nemôžete.</p>`],
      ['Ako vytvorím nový kurz?',
        `<ol>
        <li>Prihláste sa, otvorte <strong>Dashboard</strong> a kliknite na <strong>+ Pridať kurz</strong>.</li>
        <li>Vyplňte povinné polia: <strong>názov</strong> (max. 120 znakov), <strong>popis</strong> (max. 1000 znakov), <strong>predmet</strong> (zo zoznamu Informatika, Matematika, Fyzika, Chémia, Biológia, Dizajn, Jazyky, Dejepis, Geografia, Ekonómia alebo Iné), <strong>náročnosť</strong>, <strong>jazyk kurzu</strong> (CZ, EN, DE, SK alebo PL) a <strong>dátum uzavretia</strong> (po 30 dňoch od uzavretia sa kurz automaticky odstráni).</li>
        <li>Voliteľne pridajte <strong>náhľadový obrázok</strong> (vlastný súbor do 5 MB alebo odkaz na obrázok). Bez neho sa použije predvolený motív Think different Academy.</li>
        <li>Uložte. Kurz sa hneď objaví v katalógu a v jeho novinkách vznikne prvý záznam.</li>
      </ol>
      <p>Pri kurze sa návštevníkom zobrazuje vaše meno z profilu (ak ho ešte nemáte vyplnené, zobrazí sa prihlasovacie meno).</p>`],
      ['Ako upravím kurz a spravujem jeho materiály, kvízy či novinky?',
        `<p>V <strong>Dashboarde</strong> kliknite pri svojom kurze na <strong>Upraviť</strong>. Otvorí sa prehľadné okno so štyrmi záložkami:</p>
      <ul>
        <li><strong>Údaje o kurze</strong> – úprava názvu, popisu, predmetu, náročnosti, jazyka, termínu uzavretia aj náhľadového obrázka,</li>
        <li><strong>Materiály</strong> – pridávanie súborov a odkazov, ich úpravy aj mazanie,</li>
        <li><strong>Kvízy</strong> – zakladanie a úprava kvízov a tlačidlo <strong>Výsledky</strong> (úspešnosť otázok aj jednotlivé odovzdania),</li>
        <li><strong>Informačný kanál</strong> – písanie, úprava a mazanie oznámení pre študentov.</li>
      </ul>
      <p>Na každej záložke nájdete dole tlačidlo <strong>Uložiť zmeny</strong>, ktoré úpravy uloží a okno zatvorí.</p>`],
      ['Môžem upravovať alebo mazať kurzy iných lektorov?',
        `<p>Nie. Každý lektor spravuje <strong>iba svoje vlastné kurzy</strong> vrátane ich materiálov, kvízov, noviniek a recenzií. Cudzie kurzy si môžete prehliadať rovnako ako ostatní návštevníci.</p>`],
      ['Čo sa stane s materiálmi a kvízmi, keď zmažem kurz?',
        `<p>Zmaže sa všetko, čo ku kurzu patrí: <strong>materiály, kvízy vrátane výsledkov, novinky aj recenzie</strong>. Túto akciu nie je možné vrátiť späť. Ak chcete kurz len ukončiť, radšej nastavte skorší dátum uzavretia.</p>`],
      ['Ako vytvorím kvíz?',
        `<p>V okne úprav kurzu prejdite na záložku <strong>Kvízy</strong> a kliknite na <strong>+ Nový kvíz</strong>. Zadajte názov (max. 120 znakov), pridajte otázky, pri každej zvoľte, či má jednu alebo viac správnych odpovedí, napíšte aspoň dve možnosti a správne označte. Potom kvíz uložte.</p>`],
      ['Ako dlho zostanem prihlásený/á?',
        `<p>Prihlásenie vydrží <strong>8 hodín</strong>, potom sa stačí znova prihlásiť. Kvôli bezpečnosti možno z jedného pripojenia vykonať najviac <strong>10 pokusov o prihlásenie za minútu</strong> – ak limit prekročíte, chvíľu počkajte.</p>`],
      ['Zabudol/a som heslo. Čo mám robiť?',
        `<p>Obnovenie hesla priamo na webe zatiaľ nie je dostupné. Obráťte sa prosím na správcu portálu, ktorý vám účet pomôže obnoviť.</p>`],
    ]
  },
  technika: {
    title: 'Súkromie a bezpečnosť', items: [
      ['Ukladá si web moje údaje alebo nastavenia?',
        `<p>Ak študujete ako návštevník, nepotrebujete účet ani prihlásenie. Váš prehliadač si len lokálne pamätá vaše voľby pre pohodlnejšie používanie: zvolený jazyk, svetlý alebo tmavý režim, zobrazenie mriežky/zoznamu, obľúbené kurzy a to, ktorý kurz ste už ohodnotili.</p>
      <p>Iba po <strong>prihlásení lektora</strong> si prehliadač krátkodobo uloží prihlásenie (na 8 hodín), aby vás pri prechádzaní medzi stránkami neodhlásil.</p>`],
      ['Aké údaje o mne web uchováva?',
        `<p><strong>Študenti:</strong> nemusíte zadávať žiadne osobné údaje. Kvízy aj recenzie sú bez vyplnenia nepovinného mena (max. 40 znakov) anonymné; ak meno zadáte, zobrazí sa len pri danom odovzdaní či recenzii. Obľúbené kurzy a nastavenia vzhľadu zostávajú iba vo vašom prehliadači.</p>
      <p><strong>Lektori:</strong> prihlasovacie meno, dátum registrácie, zabezpečené heslo a nepovinné údaje, ktoré sami vyplníte v profile (meno, text „o mne“, prípadne fotka). E-mail ani telefón web nepožaduje.</p>`],
      ['Je používanie portálu bezpečné?',
        `<p>Áno. Heslá lektorov nie sú uložené v čitateľnej podobe, príspevky a recenzie sú chránené proti vkladaniu škodlivého obsahu a upravovať či mazať kurzy smie vždy len prihlásený autor daného kurzu.</p>
      <p>Napriek tomu odporúčame nezdieľať v recenziách ani v príspevkoch žiadne súkromné kontaktné údaje a dávať pozor na externé odkazy mimo portálu.</p>`],
      ['Prečo sa niekedy zmeny neuložili alebo kurz zmizol?',
        `<p>Najčastejšie dôvody sú dva: uzavretý kurz sa sám odstráni <strong>30 dní</strong> po svojom dátume uzavretia, alebo došlo k údržbe či reštartu portálu, po ktorom sa môžu obnoviť predvolené ukážkové kurzy. Ak si nie ste istí, skúste stránku obnoviť alebo sa opýtajte lektora.</p>`],
      ['Našiel/a som chybu alebo mám nápad na vylepšenie. Komu to mám povedať?',
        `<p>Za každú spätnú väzbu budeme radi. Napíšte tímu <strong>Jesterky</strong> alebo lektorovi príslušného kurzu. Pri chybe prosím uveďte, na ktorej stránke sa objavila a čo ste práve robili, nech ju dokážeme rýchlo opraviť.</p>`],
    ]
  },
});
