/* i18n/faq.sk.js – FAQ po slovensky (rovnaké poradie ako FAQ v views/faq.js) */
I18N.addFaq('sk', {
  zaciname: { title: 'Začíname', items: [
    ['Čo je Think different Academy a načo slúži tento web?',
     `<p>Think different Academy je nezisková organizácia zameraná na rozvoj kritického a kreatívneho myslenia. Tento web je jej výukový portál: na jednom mieste nájdete <strong>kurzy</strong>, <strong>študijné materiály</strong>, <strong>kvízy</strong>, <strong>informačný kanál</strong> s aktuálnymi správami od lektora aj <strong>hodnotenia a recenzie</strong>.</p>
      <p>Cieľom je učiť sa moderne a interaktívne, bez únavného prečítavania dlhých odborných textov.</p>`],
    ['Musím sa registrovať alebo prihlásiť, aby som mohol/mohla študovať?',
     `<p><strong>Nie.</strong> Kurzy, materiály, kvízy aj informačný kanál sú prístupné každému bez prihlásenia a bez zakladania účtu. Nikde nezadávate e-mail ani heslo.</p>
      <p>Prihlásenie je určené len pre <strong>lektorov</strong>, ktorí kurzy vytvárajú a spravujú. Ak chcete kurzy vytvárať, môžete sa <a href="/register" data-link>zaregistrovať ako lektor</a>.</p>`],
    ['Stojí používanie niečo?',
     `<p>Aplikácia neobsahuje žiadne platby, predplatné ani reklamy. Think different Academy je nezisková organizácia a portál je koncipovaný ako voľne dostupný.</p>`],
    ['Ako mám začať s prvým kurzom?',
     `<ol>
        <li>V hornej lište kliknite na <strong>Kurzy</strong> (alebo na úvodnej stránke na <em>Preskúmať kurzy</em> či na ľubovoľný predmet alebo úroveň).</li>
        <li>Vyberte kurz, ktorý vás zaujal. Pomôže vám náhľad, názov, popis, predmet, hodnotenie a štítok obtiažnosti.</li>
        <li>V detaile kurzu nájdete prehľad základných údajov (meno lektora, predmet, obtiažnosť, jazyk, termín uzavretia a stav), tlačidlá rýchlej navigácie aj samotné <strong>Študijné materiály</strong>, <strong>Kvízy</strong>, kartu <strong>O lektorovi</strong>, <strong>Novinky v kurze</strong> a <strong>Recenzie kurzu</strong>.</li>
      </ol>
      <p>Ak si nie ste istí úrovňou, začnite kurzom so štítkom <em>Začiatočník</em> alebo <em>Ľahká</em>.</p>`],
    ['Na akých zariadeniach a v akých prehliadačoch web funguje?',
     `<p>Web je responzívny a overený v Chrome na telefóne (šírka 375 px), tablete (768 px) aj počítači (1366 px). Na úzkych displejoch (do 768 px) sa navigácia zmení na tlačidlo <strong>menu (☰)</strong>, ktoré rozbalí odkazy pod lištou, filtre na stránke Kurzy sa zobrazia nad zoznamom a v detaile kurzu sa recenzie presunú na koniec stránky, takže sa nemusíte posúvať do strán.</p>
      <p>Používa sa moderný JavaScript bez doplnkov, preto odporúčame aktuálnu verziu Chrome, Edge, Firefoxu alebo Safari.</p>`],
    ['Ako prepnem jazyk stránky alebo tmavý a svetlý režim?',
     `<p>V pravej časti hornej lišty (na telefóne vo vnútri rozbaľovacieho <strong>menu ☰</strong>) nájdete dva prepínače:</p>
      <ul>
        <li><strong>Jazyk (CZ / EN / DE / SK / PL)</strong> – preloží celé rozhranie, filtre, názvy predmetov, formáty dátumov aj časté otázky. Názvy, popisy, materiály, kvízy, príspevky a recenzie zadané používateľmi zostávajú v pôvodnom jazyku kurzu.</li>
        <li><strong>Svetlý / tmavý režim</strong> – tlačidlo s ikonou mesiaca alebo slnka prepne farebný vzhľad celého webu aj logo v lište.</li>
      </ul>
      <p>Obe voľby sa ukladajú do prehliadača (localStorage), takže pri ďalšej návšteve zostanú zachované.</p>`],
  ]},
  kurzy: { title: 'Kurzy a vyhľadávanie', items: [
    ['Ako nájdem konkrétny kurz?',
     `<p>Na stránke <a href="/courses" data-link>Kurzy</a> je vľavo panel <strong>Filtre</strong> (na telefóne nad zoznamom):</p>
      <ul>
        <li><strong>Len otvorené kurzy</strong> a <strong>Len obľúbené</strong> – dve rýchle zaškrtávacie polia úplne hore.</li>
        <li><strong>Hľadanie</strong> podľa názvu kurzu.</li>
        <li><strong>Predmet</strong> – Informatika, Matematika, Fyzika, Chémia, Biológia, Dizajn, Jazyky, Dejepis, Geografia, Ekonómia alebo Iné. Ponuka je pevne daná, takže je rovnaká vo všetkých jazykoch webu.</li>
        <li><strong>Obtiažnosť</strong> – od úrovne Začiatočník po Extrémna.</li>
        <li><strong>Jazyk</strong> kurzu.</li>
        <li><strong>Učiteľ</strong> – zobrazí len kurzy vybraného lektora.</li>
      </ul>
      <p>V každej skupine môžete zaškrtnúť <strong>viac možností naraz</strong> (napríklad Informatika aj Dizajn). Možnosti z rovnakej skupiny sa sčítavajú („alebo“), rôzne skupiny sa kombinujú („a zároveň“). Číslo pri možnosti hovorí, koľko kurzov obsahuje.</p>
      <p>Nad zoznamom nájdete počet nájdených kurzov, <strong>radenie</strong> (Najnovšie, Najstaršie, Od najlepšie hodnoteného, Dátum uzavretia) a prepínač mriežky a zoznamu. Zapnuté filtre sa zobrazujú ako štítky <em>Aktívne filtre</em> a zapisujú sa aj do adresy stránky, takže si odkaz môžete uložiť alebo zdieľať. Každý filter možno odobrať jedným kliknutím a <strong>Vymazať všetko</strong> zruší všetky. Výsledky sa aktualizujú hneď.</p>`],
    ['Čo znamenajú štítky obtiažnosti?',
     `<p>Každý kurz môže mať jednu z piatich úrovní obtiažnosti označených ikonou a názvom:</p>
      <ul>
        <li><strong>Začiatočník</strong> – nevyžaduje žiadne predchádzajúce znalosti.</li>
        <li><strong>Ľahká</strong> – vhodné pre tých, ktorí sa už so základmi témy stretli.</li>
        <li><strong>Stredná</strong> – počíta s určitou praxou a samostatnou prácou.</li>
        <li><strong>Ťažká</strong> – náročnejšia látka pre pokročilých.</li>
        <li><strong>Extrémna</strong> – najvyššia úroveň pre tých, ktorí hľadajú skutočnú výzvu.</li>
      </ul>
      <p>Obtiažnosť určuje lektor pri vytváraní kurzu, takže ide o jeho odhad, nie o pevnú normu.</p>`],
    ['Čo znamená, že je kurz „uzavretý“?',
     `<p>Každý kurz má <strong>termín uzavretia</strong>. Po jeho uplynutí je kurz označený ako uzavretý a jeho náhľadový obrázok sa zobrazuje čiernobielo.</p>
      <p>Pri uzavretom kurze platí:</p>
      <ul>
        <li>kurz, jeho popis, zoznam materiálov, kvízy, informačný kanál aj recenzie si môžete ďalej <strong>prehliadať</strong>,</li>
        <li>bežní návštevníci <strong>nemôžu sťahovať súbory</strong>,</li>
        <li>bežní návštevníci <strong>nemôžu vypracúvať kvízy</strong> (pri kvíze sa namiesto tlačidla zobrazí „Kvíz uzavretý“),</li>
        <li>autor kurzu k nemu má prístup naďalej a môže kurz predĺžiť zmenou termínu.</li>
      </ul>
      <p>Po uplynutí <strong>30 dní</strong> od dátumu uzavretia sa uzavretý kurz z databázy automaticky zmaže (vrátane nahraných súborov, kvízov, noviniek a recenzií).</p>`],
    ['Môžem sa do uzavretého kurzu znova dostať?',
     `<p>Kurz znova otvorí iba jeho autor tým, že upraví <strong>termín uzavretia</strong> na neskorší dátum (ak ešte neuplynulo 30 dní a kurz nebol zmazaný). Ak potrebujete materiály z uzavretého kurzu, požiadajte o ne lektora, ktorého meno je uvedené v informáciách o kurze aj v karte <em>O lektorovi</em>.</p>`],
    ['Prečo na úvodnej stránke vidím len niekoľko kurzov?',
     `<p>Úvodná stránka slúži ako prehľad: ponúka vyhľadávanie, rotujúci <strong>Odporúčaný kurz</strong>, štatistiky portálu, sprievodcu <em>Ako to funguje</em>, výber až <strong>6 najnovších kurzov</strong> s rýchlym filtrom predmetov, dlaždice úrovní a predmetov aj vodorovný pás <em>Čoskoro sa uzatvárajú</em>. Kompletnú ponuku vrátane všetkých filtrov nájdete v sekcii <a href="/courses" data-link>Kurzy</a>.</p>`],
    ['Čo ak kurz, ktorý hľadám, nevidím?',
     `<p>Pozrite sa na riadok <strong>Aktívne filtre</strong> nad zoznamom – možno máte zapnutý niektorý z filtrov (predmet, jazyk, obtiažnosť, učiteľ, „Len otvorené kurzy“ alebo „Len obľúbené“). Odoberte ho kliknutím na štítok alebo použite <strong>Vymazať všetko</strong> v hornej časti panelu filtrov. Ak kurz stále chýba, lektor ho možno ešte nezverejnil, zmazal ho alebo už uplynulo 30 dní od jeho uzavretia.</p>`],
  ]},
  materialy: { title: 'Študijné materiály', items: [
    ['Aké typy študijných materiálov nájdem v kurzoch?',
     `<p>Materiály môžu byť dvojakého druhu:</p>
      <ul>
        <li><strong>Súbory</strong> – na stiahnutie priamo z kurzu.</li>
        <li><strong>Odkazy</strong> na externé stránky; pri odkaze sa zobrazuje ikona (favicon) cieľového webu, aby ste poznali, kam vedie.</li>
      </ul>
      <p>Každý materiál má názov a môže mať krátky popis, ktorý vysvetľuje, načo slúži.</p>`],
    ['Aké formáty súborov a ako veľké súbory sa dajú nahrať?',
     `<p>Lektor môže k materiálu pripojiť súbory týchto typov: <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 a MP3</strong>. Jeden súbor môže mať najviac <strong>30 MB</strong>.</p>
      <p>Iné prípony server odmietne. Typ súboru určuje server sám podľa prípony, nie prehliadač, aby sa nedal obísť.</p>`],
    ['Prečo nemôžem stiahnuť súbor?',
     `<p>Najčastejšie dôvody:</p>
      <ul>
        <li><strong>Kurz je uzavretý.</strong> Pri uzavretých kurzoch môže súbory sťahovať len autor.</li>
        <li><strong>Súbor bol lektorom odstránený</strong> alebo bol celý kurz zmazaný.</li>
        <li><strong>Problém s pripojením.</strong> Pri väčších súboroch (videá až do 30 MB) skúste sťahovanie zopakovať.</li>
      </ul>`],
    ['Je bezpečné otvárať odkazy z materiálov?',
     `<p>Odkazy pridáva lektor kurzu a vedú na externé weby, za ktorých obsah portál nenesie zodpovednosť. Odporúčame bežnú opatrnosť: pri neznámych stránkach nezadávajte heslá ani osobné údaje. Ak sa vám odkaz zdá podozrivý, informujte lektora.</p>`],
    ['Kto smie materiály pridávať, upravovať a mazať?',
     `<p>Iba <strong>autor kurzu</strong> po prihlásení. Iný lektor materiály cudzieho kurzu meniť nemôže. Každá takáto zmena sa navyše automaticky objaví v informačnom kanáli kurzu, takže študenti vedia, že pribudlo niečo nové.</p>`],
  ]},
  kvizy: { title: 'Kvízy', items: [
    ['Ako kvíz funguje?',
     `<ol>
        <li>V detaile kurzu pri vybranom kvíze kliknite na <strong>Spustiť kvíz</strong>.</li>
        <li>Voliteľne môžete vyplniť <strong>Meno</strong> (inak sa pokus uloží anonymne) a odpovedzte na otázky. Pri niektorých vyberáte <em>jednu správnu odpoveď</em> (kolieska), pri iných <em>všetky správne odpovede</em> (zaškrtávacie políčka). Typ otázky je vždy uvedený pod jej znením.</li>
        <li>Kliknite na <strong>Odoslať kvíz</strong>.</li>
        <li>Okamžite sa zobrazí vaše skóre a pri každej otázke vaša odpoveď aj správna odpoveď. Správne odpovede sú označené nielen farbou, ale aj textom; kvíz si potom môžete spustiť znova tlačidlom <strong>Skúsiť znova</strong>.</li>
      </ol>`],
    ['Ako sa počítajú body?',
     `<p>Každá otázka má hodnotu <strong>1 bod</strong>.</p>
      <ul>
        <li><strong>Otázka s jednou správnou odpoveďou:</strong> bod získate, ak vyberiete tú správnu možnosť.</li>
        <li><strong>Otázka s viacerými správnymi odpoveďami:</strong> bod získate, len keď vyberiete <strong>presne všetky správne možnosti a žiadnu zlú</strong>. Čiastočne správna odpoveď sa nepočíta.</li>
        <li><strong>Nezodpovedaná otázka</strong> znamená 0 bodov.</li>
      </ul>
      <p>Celkové skóre vidíte ako počet bodov aj v percentách.</p>`],
    ['Môžem kvíz opakovať?',
     `<p>Áno. Počet pokusov nie je obmedzený, každé odoslanie sa vyhodnotí samostatne. Pri každom kvíze vidíte, koľkokrát už bol vyplnený (napríklad „Vyplnené 12×“). Opakovanie je skvelý spôsob, ako si látku precvičiť.</p>`],
    ['Ukladajú sa moje výsledky? Vidí ich lektor?',
     `<p>Na odoslanie kvízu sa nemusíte prihlasovať a neukladá sa ID používateľa, IP adresa ani cookie. Pri spustení môžete dobrovoľne vyplniť <strong>Meno</strong> (max. 40 znakov) – ak ho nevyplníte, výsledok sa uloží <strong>anonymne</strong>.</p>
      <p>Prihlásený autor kurzu vidí v prehľade <strong>Výsledky</strong> počet vyplnení, priemernú úspešnosť, úspešnosť jednotlivých otázok a zoznam odovzdaní (čas, skóre a prípadne zadané meno, inak pomlčku).</p>`],
    ['Prečo nemôžem kvíz spustiť?',
     `<ul>
        <li><strong>Kvíz zatiaľ nemá žiadne otázky</strong> – tlačidlo je neaktívne a lektor ich musí ešte doplniť.</li>
        <li><strong>Kurz je uzavretý</strong> – pri uzavretých kurzoch je namiesto tlačidla štítok „Kvíz uzavretý“.</li>
        <li><strong>Stránka sa nenačítala celá</strong> – skúste ju obnoviť.</li>
      </ul>`],
    ['Čo sa stane, keď stránku s kvízom omylom zatvorím?',
     `<p>Rozpracované odpovede sa neukladajú, kým kvíz neodošlete. Po zatvorení alebo obnovení stránky začínate odznova. Neodoslaný kvíz sa do štatistík nezapočíta, takže vás nič nestojí.</p>`],
    ['Aký veľký kvíz môže lektor vytvoriť?',
     `<p>Kvíz môže mať až <strong>100 otázok</strong>, každá s <strong>2 až 10 možnosťami</strong>. Text otázky môže mať najviac 500 znakov a jedna možnosť najviac 200 znakov. Typ otázky je buď jedna správna odpoveď, alebo viac správnych.</p>`],
  ]},
  kanal: { title: 'Informačný kanál', items: [
    ['Čo je informačný kanál kurzu?',
     `<p>Je to nástenka priamo v detaile kurzu. Lektor v nej zverejňuje <strong>vlastné príspevky</strong> (oznámenia, zmeny termínov, tipy) a systém do nej automaticky zapisuje <strong>udalosti</strong> týkajúce sa kurzu. Vďaka tomu máte vždy prehľad, čo je nové.</p>`],
    ['Ktoré udalosti sa do kanála zapisujú automaticky?',
     `<ul>
        <li>vytvorenie kurzu,</li>
        <li>zmena názvu, popisu, predmetu, obtiažnosti, jazyka kurzu, termínu uzavretia alebo náhľadového obrázka,</li>
        <li>pridanie, úprava aj odstránenie študijného materiálu,</li>
        <li>pridanie, úprava aj odstránenie kvízu.</li>
      </ul>
      <p>Pri zmenách sa zobrazuje, čo sa zmenilo, napríklad pôvodný a nový termín uzavretia.</p>`],
    ['Musím stránku obnovovať, aby som videl/a nové príspevky?',
     `<p><strong>Nie.</strong> Kanál sa aktualizuje v reálnom čase pomocou technológie Server-Sent Events (SSE). Nový príspevok sa objaví sám a krátko sa zvýrazní. Stačí mať detail kurzu otvorený.</p>
      <p>Spojenie sa zatvorí, hneď ako stránku opustíte, a otvorí sa znova, keď sa vrátite.</p>`],
    ['Čo znamená štítok „upravené“ pri príspevku?',
     `<p>Lektor môže svoj príspevok dodatočne opraviť. Upravený príspevok je označený štítkom <em>upravené</em> s dátumom a časom poslednej zmeny, takže poznáte, že text nie je pôvodný.</p>`],
    ['Môžem do kanála písať aj ja ako študent?',
     `<p>Nie, príspevky zverejňuje len lektor, ktorý je autorom kurzu. Študenti informačný kanál čítajú. Ak máte otázku k látke, obráťte sa priamo na lektora.</p>`],
  ]},
  oblibene: { title: 'Obľúbené kurzy a recenzie', items: [
    ['Ako si pridám kurz do obľúbených?',
     `<p>Kliknite na srdiečko <strong>♡</strong>. Nájdete ho v ľavom hornom rohu náhľadu každého kurzu (na úvodnej stránke aj v katalógu) a tiež v detaile kurzu pod názvom, kde je pri ňom popis „Pridať do obľúbených“. Po kliknutí sa srdiečko vyplní (<strong>♥</strong>) a kurz je uložený. Ďalším kliknutím ho z obľúbených odstránite.</p>
      <p>Pridať kurz do obľúbených môžete aj pri uzavretom kurze a nemusíte sa na to prihlasovať.</p>`],
    ['Kde nájdem svoje obľúbené kurzy?',
     `<p>Na stránke <a href="/courses" data-link>Kurzy</a> zaškrtnite <strong>Len obľúbené</strong> úplne hore v paneli filtrov. Zobrazia sa len kurzy, ktoré ste si označili. Voľbu možno kombinovať s ostatnými filtrami, napríklad môžete hľadať len medzi obľúbenými kurzami s obtiažnosťou Ľahká. Ďalším kliknutím sa vrátite ku všetkým kurzom.</p>
      <p>Keď kurz v tomto režime odoberiete z obľúbených, zo zoznamu zmizne hneď.</p>`],
    ['Prečo sa moje obľúbené nezobrazujú na inom zariadení alebo v inom prehliadači?',
     `<p>Portál nemá používateľské účty, preto sa obľúbené kurzy ukladajú <strong>priamo vo vašom prehliadači</strong> (v úložisku localStorage) a na server sa neposielajú. Dôsledky:</p>
      <ul>
        <li>na inom zariadení alebo v inom prehliadači začínate s prázdnym zoznamom,</li>
        <li>po vymazaní údajov prehliadača alebo v anonymnom okne obľúbené zmiznú,</li>
        <li>nikto iný vaše obľúbené nevidí a lektor tiež nie.</li>
      </ul>
      <p>Ak je ukladanie v prehliadači zakázané, obľúbené sa držia len do zatvorenia stránky.</p>`],
    ['Čo sa stane, keď obľúbený kurz lektor zmaže?',
     `<p>Kurz z katalógu zmizne, a preto sa v zozname obľúbených neobjaví. Jeho identifikátor zostane v prehliadači nepoužitý, ale nič vám neškodí.</p>`],
    ['Ako napíšem recenziu kurzu?',
     `<ol>
        <li>Otvorte detail kurzu a prejdite do sekcie <strong>Recenzie kurzu</strong> (tlačidlom rýchlej navigácie, kliknutím na hodnotenie v hlavičke kurzu alebo na telefóne zídením na koniec stránky).</li>
        <li>Vyberte počet hviezdičiek od <strong>1 do 5</strong>. Hodnotenie je jediné povinné pole.</li>
        <li>Voliteľne vyplňte meno (inak sa zobrazí „Anonym“, najviac 40 znakov) a svoju skúsenosť (najviac 1000 znakov).</li>
        <li>Kliknite na <strong>Odoslať recenziu</strong>. Recenzia sa hneď objaví v zozname a premietne sa do priemerného hodnotenia.</li>
      </ol>
      <p>Na recenziu sa nemusíte prihlasovať. Recenzovať sa dá aj uzavretý kurz, napríklad po jeho dokončení.</p>`],
    ['Kto moju recenziu uvidí a ako sa počíta priemerné hodnotenie?',
     `<p>Recenzia je <strong>verejná</strong>, vidí ju každý návštevník kurzu. Píšte preto len to, čo chcete zverejniť, a neuvádzajte osobné údaje (telefón, adresu, e-mail).</p>
      <p>Priemer je obyčajný aritmetický priemer všetkých hviezdičiek zaokrúhlený na jedno desatinné miesto. Pri karte kurzu ho vidíte ako odznak ★ 4,5 s počtom recenzií v zátvorke, v detaile kurzu navyše ako rozpis podľa počtu hviezd.</p>`],
    ['Môžem kurz ohodnotiť viackrát? Môžem svoju recenziu upraviť alebo zmazať?',
     `<p>Po odoslaní recenzie sa v danom prehliadači formulár nahradí poďakovaním, aby jeden človek nehodnotil opakovane. Je to však len zábrana v prehliadači, nie prísne pravidlo.</p>
      <p>Keďže recenzie sú anonymné, <strong>nedajú sa po odoslaní upraviť ani samostatne zmazať</strong>. Mazať ich môže len lektor, ktorý je autorom kurzu. Ak ste sa preklepli alebo chcete recenziu stiahnuť, požiadajte lektora.</p>`],
    ['Prečo sa recenzia nedá odoslať?',
     `<ul>
        <li><strong>Nevybrali ste hviezdičky</strong> – hodnotenie je povinné.</li>
        <li><strong>Text je príliš dlhý</strong> – meno môže mať najviac 40 znakov, text najviac 1000.</li>
        <li><strong>Príliš veľa recenzií naraz</strong> – kvôli ochrane proti spamu sa z jednej adresy dá odoslať najviac 5 recenzií za minútu. Chvíľu počkajte.</li>
        <li><strong>Kurz medzitým lektor zmazal</strong> alebo vypadlo pripojenie.</li>
      </ul>`],
    ['Aké recenzie lektor odstraňuje?',
     `<p>Lektor môže zo svojho kurzu zmazať recenziu, ktorá je urážlivá, obsahuje reklamu, osobné údaje alebo s kurzom zjavne nesúvisí. Kritika kurzu nie je dôvodom na zmazanie. Poctivá negatívna spätná väzba pomáha kurz zlepšiť.</p>`],
    ['Môžem recenzovať alebo si obľúbiť kurz cez API?',
     `<p>Áno. Recenzie majú verejné REST rozhranie <code>/api/courses/:uuid/reviews</code> (čítanie a pridanie) a zmazanie <code>DELETE /api/courses/:uuid/reviews/:reviewUuid</code> pre autora kurzu. Obľúbené sa ukladajú len v prehliadači, takže pre ne API neexistuje. Viac v <code>README.md</code>.</p>`],
  ]},
  lektori: { title: 'Pre lektorov', items: [
    ['Ako sa ako lektor prihlásim?',
     `<p>Kliknite v hornej lište na <a href="/login" data-link>Prihlásiť sa ako lektor</a> a zadajte prihlasovacie meno a heslo lektorského účtu. Po prihlásení sa v lište objaví odkaz <strong>Dashboard</strong>, tlačidlo <strong>Odhlásiť</strong> a úplne vpravo okrúhla <strong>profilová fotka</strong>, ktorá vedie na váš profil.</p>
      <p>Nemáte účet? <a href="/register" data-link>Zaregistrujte sa</a>. Predvolený lektorský účet testovacej inštalácie nájdete v súbore <code>README.md</code> projektu.</p>`],
    ['Ako si upravím svoj profil?',
     `<p>Kliknite v lište vpravo na svoju okrúhlu <strong>profilovú fotku</strong> (ak žiadnu nemáte, zobrazia sa namiesto nej písmená). Otvorí sa stránka <a href="/profile" data-link>Môj profil</a> a tlačidlom <strong>Upraviť profil</strong> môžete zmeniť:</p>
      <ul>
        <li><strong>meno</strong> (najviac 80 znakov),</li>
        <li><strong>krátke predstavenie</strong> „o mne“ (najviac 1000 znakov),</li>
        <li><strong>profilovú fotku</strong> (PNG, JPG, GIF alebo WebP, najviac 5 MB); fotku možno aj odstrániť.</li>
      </ul>
      <p>Fotka, meno a predstavenie sa zobrazujú verejne v okienku <em>O lektorovi</em> a vaše meno aj v informáciách pri vašich kurzoch (kým ho nevyplníte, použije sa prihlasovacie meno). Prihlasovacie meno sa tým nemení.</p>`],
    ['Ako sa zaregistrujem ako lektor?',
     `<ol>
        <li>Na stránke <a href="/login" data-link>Prihlásenie</a> kliknite na <strong>Zaregistrujte sa</strong> (alebo otvorte rovno <a href="/register" data-link>Registráciu</a>).</li>
        <li>Zvoľte <strong>prihlasovacie meno</strong> a <strong>heslo</strong> a heslo zadajte druhýkrát na kontrolu.</li>
        <li>Kliknite na <strong>Zaregistrovať sa</strong>. Hneď budete prihlásení a otvorí sa váš Dashboard, kde môžete založiť prvý kurz.</li>
      </ol>
      <p>Nepotrebujete e-mail ani žiadne ďalšie údaje. Študenti sa registrovať nemusia, registrácia je len pre lektorov.</p>`],
    ['Aké musí byť prihlasovacie meno a heslo?',
     `<ul>
        <li><strong>Prihlasovacie meno:</strong> 3 až 30 znakov, povolené sú písmená bez diakritiky (a–z), číslice, bodka, podčiarkovník a pomlčka. Slúži na prihlásenie; verejné meno si môžete upraviť v profile. Veľkosť písmen sa pri kontrole obsadenosti nerozlišuje, takže „Anna“ a „anna“ sú pre portál rovnaké meno.</li>
        <li><strong>Heslo:</strong> 8 až 128 znakov a nesmie byť rovnaké ako prihlasovacie meno. Odporúčame dlhšie heslo (12 a viac znakov), ideálne unikátne, ktoré inde nepoužívate. Ukazovateľ sily pod poľom je len orientačný.</li>
      </ul>`],
    ['Prečo sa mi nedarí zaregistrovať?',
     `<ul>
        <li><strong>„Toto prihlasovacie meno je už obsadené“</strong> – zvoľte iné.</li>
        <li><strong>Heslá sa nezhodujú</strong> alebo je heslo kratšie ako 8 znakov.</li>
        <li><strong>Meno obsahuje nepovolený znak</strong>, napríklad mäkčeň, čiarku alebo medzeru.</li>
        <li><strong>Príliš veľa pokusov</strong> – z jednej adresy je z bezpečnostných dôvodov povolených 10 pokusov o registráciu za hodinu.</li>
        <li><strong>Registrácia je vypnutá</strong> – správca portálu ju môže zakázať. Potom sa obráťte na neho.</li>
      </ul>`],
    ['Môže sa zaregistrovať ktokoľvek? Čo môžem ako nový lektor robiť?',
     `<p>Áno, registrácia je otvorená každému, kto chce kurzy vytvárať, ak ju správca portálu nevypol. Nový lektor môže zakladať <strong>vlastné kurzy</strong> a spravovať ich materiály, kvízy, príspevky aj recenzie. Do cudzích kurzov zasahovať nemôže.</p>`],
    ['Ako vytvorím nový kurz?',
     `<ol>
        <li>Prihláste sa, otvorte <strong>Dashboard</strong> a kliknite na <strong>+ Pridať kurz</strong>.</li>
        <li>Vyplňte všetky povinné polia: <strong>názov</strong> (max. 120 znakov), <strong>popis</strong> (max. 1000 znakov), <strong>predmet</strong> (vyberáte z pevnej ponuky: Informatika, Matematika, Fyzika, Chémia, Biológia, Dizajn, Jazyky, Dejepis, Geografia, Ekonómia alebo Iné), <strong>obtiažnosť</strong>, <strong>jazyk kurzu</strong> (CZ, EN, DE, SK alebo PL) a <strong>dátum uzavretia</strong> (30 dní po ňom sa kurz automaticky zmaže).</li>
        <li>Voliteľne nahrajte <strong>náhľadový obrázok</strong> (PNG, JPG/JPEG, GIF, WEBP alebo SVG do 5 MB) alebo vložte URL adresu obrázka. Ak žiadny nezvolíte, použije sa predvolený motív s logom Think different Academy.</li>
        <li>Uložte. Kurz sa objaví v katalógu a v jeho informačnom kanáli vznikne prvá udalosť.</li>
      </ol>
      <p>Ako autor sa ku kurzu priradí váš účet a zobrazuje sa vaše meno z profilu (nevyplnené zastúpi prihlasovacie meno).</p>`],
    ['Ako upravím kurz a spravujem jeho materiály, kvízy či novinky?',
     `<p>V <strong>Dashboarde</strong> kliknite pri svojom kurze na tlačidlo <strong>Upraviť</strong>. Otvorí sa okno správy so štyrmi kartami:</p>
      <ul>
        <li><strong>Údaje o kurze</strong> – úprava názvu, popisu, predmetu, obtiažnosti, jazyka, termínu uzavretia aj náhľadového obrázka,</li>
        <li><strong>Materiály</strong> – pridávanie súborov alebo odkazov, úpravy a mazanie,</li>
        <li><strong>Kvízy</strong> – vytváranie a úprava kvízov aj prehľad tlačidlom <strong>Výsledky</strong> (úspešnosť otázok a jednotlivé odovzdania),</li>
        <li><strong>Informačný kanál</strong> – písanie, úprava a mazanie príspevkov pre študentov.</li>
      </ul>
      <p>Na všetkých kartách je dole tlačidlo <strong>Uložiť zmeny</strong>, ktoré po dokončení práce okno úprav rovno zatvorí.</p>`],
    ['Môžem upravovať alebo mazať kurzy iných lektorov?',
     `<p>Nie. Každý lektor spravuje <strong>iba svoje vlastné kurzy</strong> vrátane ich materiálov, kvízov a príspevkov. Cudzí kurz si môže prehliadať ako ktorýkoľvek návštevník.</p>`],
    ['Čo sa stane s materiálmi a kvízmi, keď zmažem kurz?',
     `<p>Zmazaním kurzu sa odstráni aj všetko, čo k nemu patrí: <strong>materiály, kvízy vrátane výsledkov a príspevky v kanáli</strong>. Túto akciu nie je možné vrátiť späť, preto ju používajte uvážlivo. Ak kurz len chcete ukončiť, nastavte radšej termín uzavretia.</p>`],
    ['Ako vytvorím kvíz?',
     `<p>Otvorte v správe svoj kurz, prejdite do časti kvízov a pridajte nový kvíz s názvom (max. 120 znakov). Pri každej otázke vyberte typ (jedna správna odpoveď, alebo viac správnych), napíšte text, zadajte aspoň dve možnosti a označte správne. Pri otázke s jednou správnou odpoveďou musí byť správna práve jedna možnosť.</p>`],
    ['Ako dlho zostanem prihlásený/á?',
     `<p>Prihlásenie platí <strong>8 hodín</strong>, potom sa musíte prihlásiť znova. Na zvýšenie bezpečnosti je počet pokusov o prihlásenie obmedzený na <strong>10 za minútu</strong> z jednej adresy. Pri prekročení limitu chvíľu počkajte.</p>`],
    ['Zabudol/a som heslo. Čo mám robiť?',
     `<p>Obnovenie hesla v aplikácii zatiaľ nie je k dispozícii. Obráťte sa na správcu portálu, ktorý heslo lektorského účtu nastavil.</p>`],
  ]},
  technika: { title: 'Súkromie, bezpečnosť a technika', items: [
    ['Používa web cookies?',
     `<p>Iba jedinú technickú cookie <code>sid</code>, a to výhradne po <strong>prihlásení lektora</strong>. Slúži na udržanie prihlásenia, je označená ako <em>HttpOnly</em> (skripty na stránke ju neprečítajú) a po 8 hodinách vyprší. Bežní návštevníci žiadne cookies nedostanú a nie sú sledovaní.</p>
      <p>Na nastavenie rozhrania (jazyk, svetlý/tmavý režim, zobrazenie katalógu, obľúbené kurzy a prehľad už ohodnotených kurzov) používa prehliadač len lokálne úložisko <code>localStorage</code>, ktoré sa na server neposiela.</p>`],
    ['Aké osobné údaje o mne portál ukladá?',
     `<p><strong>Študenti:</strong> účet nepotrebujete. Kvízy aj recenzie sú bez zadania dobrovoľného mena (max. 40 znakov) anonymné; ak meno vyplníte, uloží sa len k danému odovzdaniu či recenzii. Obľúbené kurzy, jazyk a motív vzhľadu zostávajú len vo vašom prehliadači.</p>
      <p><strong>Lektori:</strong> prihlasovacie meno, dátum registrácie, heslo uložené ako hash a nepovinné údaje z profilu (meno, text „o mne“, prípadne profilová fotka). Nezisťuje sa e-mail ani iný kontakt.</p>`],
    ['Ako sú chránené dáta a heslá?',
     `<ul>
        <li>Heslá lektorov sa neukladajú v čitateľnej podobe, ale ako hash (algoritmus scrypt).</li>
        <li>Všetok text z databázy sa na stránke escapuje, čo bráni vkladaniu škodlivého kódu (XSS).</li>
        <li>Databázové dotazy sú parametrizované, čím sa predchádza SQL injection.</li>
        <li>Stránky majú prísnu politiku CSP (žiadne inline skripty) a zmeny dát sa prijímajú len z vlastnej stránky portálu.</li>
      </ul>`],
    ['Prečo sa po reštarte servera zmenili dáta?',
     `<p>Aplikácia beží nad databázou SQLite uloženou <strong>v pamäti</strong>. Pri každom štarte servera sa preto vytvorí znova a naplní ukážkovými kurzami. Je to zámer: nič sa nemusí inštalovať ani migrovať a nasadenie trvá len niekoľko sekúnd. Čo do aplikácie vložíte počas prevádzky, po reštarte zmizne (a uzavreté kurzy sa počas prevádzky navyše samy zmažú 30 dní po dátume uzavretia).</p>`],
    ['Má aplikácia verejné API?',
     `<p>Áno. Kurzy, materiály, kvízy aj kanál sú dostupné cez REST API (JSON) pod adresou <code>/api</code>. Podľa zadania je API verejné. Zapisovať cez neho sa dá bez prihlásenia, ak správca nezapne voľbu <code>API_WRITE_AUTH=1</code>. Podrobnosti nájdete v dokumentácii v súbore <code>README.md</code>.</p>`],
    ['Aké je minimálne vybavenie na spustenie aplikácie?',
     `<p>Stačí <strong>Node.js 22.5 alebo novší</strong>. Docker ani externá databáza nie sú potrebné. Spustenie:</p>
      <pre><code>npm install
npm start</code></pre>
      <p>Aplikácia potom beží na <code>http://localhost:3000</code> (port zmeníte premennou <code>PORT</code>).</p>`],
    ['Našiel/a som chybu alebo mám nápad na vylepšenie. Komu to mám povedať?',
     `<p>Chyby aj nápady nám pomáhajú aplikáciu zlepšovať. Napíšte autorom projektu, tímu <strong>Jesterky</strong>, alebo lektorovi, ktorý vám prístup k portálu zabezpečil. Pri chybe uveďte, na ktorej stránke k nej došlo, čo ste robili a v akom prehliadači.</p>`],
  ]},
});
