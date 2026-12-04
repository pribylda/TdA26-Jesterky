/* i18n/faq.pl.js – FAQ po polsku (ta sama kolejność co FAQ w views/faq.js) */
I18N.addFaq('pl', {
  zaciname: { title: 'Pierwsze kroki', items: [
    ['Czym jest Think different Academy i do czego służy ta strona?',
     `<p>Think different Academy to organizacja non-profit, która rozwija krytyczne i kreatywne myślenie. Ta strona jest jej portalem edukacyjnym: w jednym miejscu znajdziesz <strong>kursy</strong>, <strong>materiały do nauki</strong>, <strong>quizy</strong>, <strong>kanał informacyjny</strong> z aktualnymi wiadomościami od prowadzącego oraz <strong>oceny i recenzje</strong>.</p>
      <p>Celem jest nauka w nowoczesny, interaktywny sposób, bez żmudnego czytania długich tekstów specjalistycznych.</p>`],
    ['Czy muszę się rejestrować lub logować, żeby się uczyć?',
     `<p><strong>Nie.</strong> Kursy, materiały, quizy i kanał informacyjny są dostępne dla każdego bez logowania i bez zakładania konta. Nigdzie nie podajesz adresu e-mail ani hasła.</p>
      <p>Logowanie jest przeznaczone tylko dla <strong>prowadzących</strong>, którzy tworzą kursy i nimi zarządzają. Jeśli chcesz tworzyć kursy, możesz się <a href="/register" data-link>zarejestrować jako prowadzący</a>.</p>`],
    ['Czy korzystanie jest płatne?',
     `<p>Aplikacja nie zawiera żadnych płatności, subskrypcji ani reklam. Think different Academy to organizacja non-profit, a portal jest pomyślany jako ogólnodostępny.</p>`],
    ['Jak zacząć pierwszy kurs?',
     `<ol>
        <li>W górnym pasku kliknij <strong>Kursy</strong> (albo na stronie głównej <em>Przeglądaj kursy</em> lub dowolny kafel przedmiotu albo poziomu).</li>
        <li>Wybierz kurs, który cię zainteresował. Pomogą ci podgląd, nazwa, opis, przedmiot, ocena i etykieta poziomu trudności.</li>
        <li>Na stronie kursu znajdziesz przegląd podstawowych informacji (imię prowadzącego, przedmiot, poziom trudności, język, termin zamknięcia i status), przyciski szybkiej nawigacji, a także same <strong>Materiały do nauki</strong>, <strong>Quizy</strong>, ramkę <strong>O prowadzącym</strong>, <strong>Nowości w kursie</strong> oraz <strong>Recenzje kursu</strong>.</li>
      </ol>
      <p>Jeśli nie jesteś pewien swojego poziomu, zacznij od kursu z etykietą <em>Początkujący</em> lub <em>Łatwa</em>.</p>`],
    ['Na jakich urządzeniach i w jakich przeglądarkach działa strona?',
     `<p>Strona jest responsywna i sprawdzona w Chrome na telefonie (szerokość 375 px), tablecie (768 px) i komputerze (1366 px). Na wąskich ekranach (do 768 px) nawigacja zmienia się w przycisk <strong>menu (☰)</strong>, który rozwija linki pod paskiem, filtry na stronie Kursy pojawiają się nad listą, a w szczegółach kursu recenzje przenoszą się na sam dół strony, więc nie trzeba przewijać na boki.</p>
      <p>Używany jest nowoczesny JavaScript bez dodatków, dlatego zalecamy aktualną wersję Chrome, Edge, Firefoksa lub Safari.</p>`],
    ['Jak przełączyć język strony albo tryb ciemny i jasny?',
     `<p>Po prawej stronie górnego paska (na telefonie wewnątrz rozwijanego <strong>menu ☰</strong>) znajdziesz dwa przełączniki:</p>
      <ul>
        <li><strong>Język (CZ / EN / DE / SK / PL)</strong> – tłumaczy cały interfejs, filtry, nazwy przedmiotów, formaty dat oraz FAQ. Tytuły, opisy, materiały, quizy, wpisy i recenzje wpisane przez użytkowników pozostają w oryginalnym języku kursu.</li>
        <li><strong>Tryb jasny / ciemny</strong> – przycisk z ikoną księżyca lub słońca przełącza kolorystykę całej strony oraz logo na pasku.</li>
      </ul>
      <p>Oba wybory zapisują się w przeglądarce (localStorage), więc pozostają zachowane przy kolejnej wizycie.</p>`],
  ]},
  kurzy: { title: 'Kursy i wyszukiwanie', items: [
    ['Jak znajdę konkretny kurs?',
     `<p>Na stronie <a href="/courses" data-link>Kursy</a> po lewej znajduje się panel <strong>Filtry</strong> (na telefonie nad listą):</p>
      <ul>
        <li><strong>Tylko otwarte kursy</strong> i <strong>Tylko ulubione</strong> – dwa szybkie pola wyboru na samej górze.</li>
        <li><strong>Wyszukiwanie</strong> po nazwie kursu.</li>
        <li><strong>Przedmiot</strong> – Informatyka, Matematyka, Fizyka, Chemia, Biologia, Design, Języki, Historia, Geografia, Ekonomia lub Inne. Lista jest stała, więc jest taka sama we wszystkich językach strony.</li>
        <li><strong>Poziom trudności</strong> – od Początkującego do Ekstremalnego.</li>
        <li><strong>Język</strong> kursu.</li>
        <li><strong>Nauczyciel</strong> – pokazuje tylko kursy wybranego prowadzącego.</li>
      </ul>
      <p>W każdej grupie można zaznaczyć <strong>kilka opcji naraz</strong> (na przykład Informatyka i Design). Opcje z tej samej grupy się sumują („lub”), różne grupy się łączy („i jednocześnie”). Liczba przy opcji pokazuje, ile kursów zawiera.</p>
      <p>Nad listą znajdziesz liczbę znalezionych kursów, <strong>sortowanie</strong> (Najnowsze, Najstarsze, Najlepiej oceniane, Data zamknięcia) i przełącznik siatki oraz listy. Włączone filtry widać jako etykiety <em>Aktywne filtry</em> i zapisują się one również w adresie strony, więc link można zapisać lub udostępnić. Każdy filtr można usunąć jednym kliknięciem, a <strong>Wyczyść wszystko</strong> usuwa wszystkie. Wyniki odświeżają się od razu.</p>`],
    ['Co oznaczają etykiety poziomu trudności?',
     `<p>Każdy kurs może mieć jeden z pięciu poziomów trudności oznaczonych ikoną i nazwą:</p>
      <ul>
        <li><strong>Początkujący</strong> – nie wymaga żadnej wcześniejszej wiedzy.</li>
        <li><strong>Łatwa</strong> – odpowiednia dla tych, którzy znają już podstawy tematu.</li>
        <li><strong>Średnia</strong> – zakłada pewną praktykę i samodzielną pracę.</li>
        <li><strong>Trudna</strong> – bardziej wymagający materiał dla zaawansowanych.</li>
        <li><strong>Ekstremalna</strong> – najwyższy poziom dla tych, którzy szukają prawdziwego wyzwania.</li>
      </ul>
      <p>Poziom trudności określa prowadzący podczas tworzenia kursu, więc to jego szacunek, a nie sztywna norma.</p>`],
    ['Co oznacza, że kurs jest „zamknięty”?',
     `<p>Każdy kurs ma <strong>termin zamknięcia</strong>. Po jego upływie kurs jest oznaczany jako zamknięty, a jego obraz podglądu wyświetla się w czerni i bieli.</p>
      <p>W zamkniętym kursie obowiązuje:</p>
      <ul>
        <li>kurs, jego opis, listę materiałów, quizy, kanał informacyjny i recenzje nadal możesz <strong>przeglądać</strong>,</li>
        <li>zwykli odwiedzający <strong>nie mogą pobierać plików</strong>,</li>
        <li>zwykli odwiedzający <strong>nie mogą rozwiązywać quizów</strong> (zamiast przycisku przy quizie pojawia się „Quiz zamknięty”),</li>
        <li>autor kursu nadal ma do niego dostęp i może go przedłużyć, zmieniając termin.</li>
      </ul>
      <p>Po upływie <strong>30 dni</strong> od daty zamknięcia zamknięty kurs jest automatycznie usuwany z bazy danych (wraz z przesłanymi plikami, quizami, nowościami i recenzjami).</p>`],
    ['Czy mogę wrócić do zamkniętego kursu?',
     `<p>Kurs może ponownie otworzyć tylko jego autor, zmieniając <strong>termin zamknięcia</strong> na późniejszą datę (jeśli nie minęło jeszcze 30 dni i kurs nie został usunięty). Jeśli potrzebujesz materiałów z zamkniętego kursu, poproś o nie prowadzącego, którego imię jest podane w informacjach o kursie oraz w ramce <em>O prowadzącym</em>.</p>`],
    ['Dlaczego na stronie głównej widzę tylko kilka kursów?',
     `<p>Strona główna służy jako przegląd: oferuje wyszukiwanie, obracający się <strong>Polecany kurs</strong>, statystyki portalu, przewodnik <em>Jak to działa</em>, wybór do <strong>6 najnowszych kursów</strong> z szybkim filtrem przedmiotów, kafelki poziomów i przedmiotów oraz poziomy pasek <em>Wkrótce się zamykają</em>. Pełną ofertę ze wszystkimi filtrami znajdziesz w sekcji <a href="/courses" data-link>Kursy</a>.</p>`],
    ['Co zrobić, jeśli nie widzę kursu, którego szukam?',
     `<p>Spójrz na wiersz <strong>Aktywne filtry</strong> nad listą – być może włączony jest któryś z filtrów (przedmiot, język, poziom trudności, nauczyciel, „Tylko otwarte kursy” lub „Tylko ulubione”). Usuń go kliknięciem w etykietę albo użyj <strong>Wyczyść wszystko</strong> u góry panelu filtrów. Jeśli kursu nadal brakuje, prowadzący mógł go jeszcze nie opublikować, usunął go albo minęło już 30 dni od jego zamknięcia.</p>`],
  ]},
  materialy: { title: 'Materiały do nauki', items: [
    ['Jakie rodzaje materiałów do nauki znajdę w kursach?',
     `<p>Materiały mogą być dwojakiego rodzaju:</p>
      <ul>
        <li><strong>Pliki</strong> – do pobrania bezpośrednio z kursu.</li>
        <li><strong>Linki</strong> do zewnętrznych stron; przy linku wyświetla się ikona (favicon) strony docelowej, abyś wiedział, dokąd prowadzi.</li>
      </ul>
      <p>Każdy materiał ma nazwę i może mieć krótki opis wyjaśniający, do czego służy.</p>`],
    ['Jakie formaty plików i jak duże pliki można przesłać?',
     `<p>Prowadzący może dołączyć do materiału pliki tych typów: <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 i MP3</strong>. Jeden plik może mieć maksymalnie <strong>30 MB</strong>.</p>
      <p>Inne rozszerzenia serwer odrzuca. Typ pliku określa sam serwer na podstawie rozszerzenia, a nie przeglądarka, aby nie dało się tego obejść.</p>`],
    ['Dlaczego nie mogę pobrać pliku?',
     `<p>Najczęstsze powody:</p>
      <ul>
        <li><strong>Kurs jest zamknięty.</strong> W zamkniętych kursach pliki może pobierać tylko autor.</li>
        <li><strong>Plik został usunięty przez prowadzącego</strong> albo cały kurs został usunięty.</li>
        <li><strong>Problem z połączeniem.</strong> Przy większych plikach (filmy do 30 MB) spróbuj pobrać ponownie.</li>
      </ul>`],
    ['Czy otwieranie linków z materiałów jest bezpieczne?',
     `<p>Linki dodaje prowadzący kursu i prowadzą one do zewnętrznych stron, za których zawartość portal nie ponosi odpowiedzialności. Zalecamy zwykłą ostrożność: na nieznanych stronach nie podawaj haseł ani danych osobowych. Jeśli link wydaje ci się podejrzany, powiadom prowadzącego.</p>`],
    ['Kto może dodawać, edytować i usuwać materiały?',
     `<p>Tylko <strong>autor kursu</strong> po zalogowaniu. Inny prowadzący nie może zmieniać materiałów cudzego kursu. Każda taka zmiana dodatkowo pojawia się automatycznie w kanale informacyjnym kursu, więc uczniowie wiedzą, że doszło coś nowego.</p>`],
  ]},
  kvizy: { title: 'Quizy', items: [
    ['Jak działa quiz?',
     `<ol>
        <li>Na stronie kursu przy wybranym quizie kliknij <strong>Rozpocznij quiz</strong>.</li>
        <li>Opcjonalnie możesz wpisać swoje <strong>Imię</strong> (w przeciwnym razie próba zostanie zapisana anonimowo) i odpowiedz na pytania. Przy niektórych wybierasz <em>jedną poprawną odpowiedź</em> (kółka), przy innych <em>wszystkie poprawne odpowiedzi</em> (pola wyboru). Typ pytania jest zawsze podany pod jego treścią.</li>
        <li>Kliknij <strong>Wyślij quiz</strong>.</li>
        <li>Od razu pojawi się twój wynik, a przy każdym pytaniu twoja odpowiedź i poprawna odpowiedź. Poprawne odpowiedzi są oznaczone nie tylko kolorem, ale i tekstem; quiz możesz uruchomić ponownie przyciskiem <strong>Spróbuj ponownie</strong>.</li>
      </ol>`],
    ['Jak liczone są punkty?',
     `<p>Każde pytanie jest warte <strong>1 punkt</strong>.</p>
      <ul>
        <li><strong>Pytanie z jedną poprawną odpowiedzią:</strong> punkt dostajesz, jeśli wybierzesz właściwą opcję.</li>
        <li><strong>Pytanie z kilkoma poprawnymi odpowiedziami:</strong> punkt dostajesz tylko wtedy, gdy wybierzesz <strong>dokładnie wszystkie poprawne opcje i żadnej błędnej</strong>. Częściowo poprawna odpowiedź się nie liczy.</li>
        <li><strong>Pytanie bez odpowiedzi</strong> oznacza 0 punktów.</li>
      </ul>
      <p>Łączny wynik widzisz jako liczbę punktów i w procentach.</p>`],
    ['Czy mogę powtórzyć quiz?',
     `<p>Tak. Liczba prób nie jest ograniczona, a każde przesłanie jest oceniane osobno. Przy każdym quizie widzisz, ile razy został już wypełniony (na przykład „Wypełniono 12×”). Powtarzanie to świetny sposób na przećwiczenie materiału.</p>`],
    ['Czy moje wyniki są zapisywane? Czy widzi je prowadzący?',
     `<p>Aby wysłać quiz, nie musisz się logować i nie jest zapisywane ID użytkownika, adres IP ani plik cookie. Przy rozpoczęciu możesz dobrowolnie wpisać <strong>Imię</strong> (maks. 40 znaków) – jeśli je pominiesz, wynik zostanie zapisany <strong>anonimowo</strong>.</p>
      <p>Zalogowany autor kursu widzi w widoku <strong>Wyniki</strong> liczbę wypełnień, średnią skuteczność, skuteczność poszczególnych pytań oraz listę zgłoszeń (czas, wynik i ewentualnie podane imię, w przeciwnym razie kreskę).</p>`],
    ['Dlaczego nie mogę rozpocząć quizu?',
     `<ul>
        <li><strong>Quiz nie ma jeszcze pytań</strong> – przycisk jest nieaktywny, a prowadzący musi je dopiero uzupełnić.</li>
        <li><strong>Kurs jest zamknięty</strong> – w zamkniętych kursach zamiast przycisku jest etykieta „Quiz zamknięty”.</li>
        <li><strong>Strona nie wczytała się w całości</strong> – spróbuj ją odświeżyć.</li>
      </ul>`],
    ['Co się stanie, jeśli przez pomyłkę zamknę stronę z quizem?',
     `<p>Rozpoczęte odpowiedzi nie są zapisywane, dopóki nie wyślesz quizu. Po zamknięciu lub odświeżeniu strony zaczynasz od nowa. Niewysłany quiz nie wlicza się do statystyk, więc nic cię to nie kosztuje.</p>`],
    ['Jak duży quiz może utworzyć prowadzący?',
     `<p>Quiz może mieć do <strong>100 pytań</strong>, każde z <strong>2 do 10 opcjami</strong>. Treść pytania może mieć najwyżej 500 znaków, a jedna opcja najwyżej 200 znaków. Typ pytania to albo jedna poprawna odpowiedź, albo kilka poprawnych.</p>`],
  ]},
  kanal: { title: 'Kanał informacyjny', items: [
    ['Czym jest kanał informacyjny kursu?',
     `<p>To tablica ogłoszeń bezpośrednio na stronie kursu. Prowadzący publikuje w niej <strong>własne wpisy</strong> (ogłoszenia, zmiany terminów, wskazówki), a system automatycznie zapisuje w niej <strong>zdarzenia</strong> dotyczące kursu. Dzięki temu zawsze wiesz, co jest nowego.</p>`],
    ['Jakie zdarzenia są zapisywane w kanale automatycznie?',
     `<ul>
        <li>utworzenie kursu,</li>
        <li>zmiana nazwy, opisu, przedmiotu, poziomu trudności, języka kursu, terminu zamknięcia lub obrazu podglądu,</li>
        <li>dodanie, edycja i usunięcie materiału do nauki,</li>
        <li>dodanie, edycja i usunięcie quizu.</li>
      </ul>
      <p>Przy zmianach wyświetla się, co się zmieniło, na przykład dawny i nowy termin zamknięcia.</p>`],
    ['Czy muszę odświeżać stronę, żeby zobaczyć nowe wpisy?',
     `<p><strong>Nie.</strong> Kanał aktualizuje się w czasie rzeczywistym dzięki technologii Server-Sent Events (SSE). Nowy wpis pojawia się sam i jest krótko wyróżniony. Wystarczy mieć otwartą stronę kursu.</p>
      <p>Połączenie zamyka się, gdy opuścisz stronę, i otwiera się ponownie, gdy wrócisz.</p>`],
    ['Co oznacza etykieta „edytowano” przy wpisie?',
     `<p>Prowadzący może później poprawić swój wpis. Edytowany wpis jest oznaczony etykietą <em>edytowano</em> z datą i godziną ostatniej zmiany, więc wiesz, że tekst nie jest oryginalny.</p>`],
    ['Czy ja jako uczeń mogę pisać w kanale?',
     `<p>Nie, wpisy publikuje tylko prowadzący, który jest autorem kursu. Uczniowie czytają kanał informacyjny. Jeśli masz pytanie dotyczące materiału, zwróć się bezpośrednio do prowadzącego.</p>`],
  ]},
  oblibene: { title: 'Ulubione kursy i recenzje', items: [
    ['Jak dodać kurs do ulubionych?',
     `<p>Kliknij serduszko <strong>♡</strong>. Znajdziesz je w lewym górnym rogu podglądu każdego kursu (na stronie głównej i w katalogu), a także na stronie kursu pod nazwą, gdzie ma podpis „Dodaj do ulubionych”. Po kliknięciu serduszko się wypełnia (<strong>♥</strong>) i kurs jest zapisany. Kolejnym kliknięciem usuniesz go z ulubionych.</p>
      <p>Do ulubionych możesz dodać także zamknięty kurs i nie musisz się w tym celu logować.</p>`],
    ['Gdzie znajdę swoje ulubione kursy?',
     `<p>Na stronie <a href="/courses" data-link>Kursy</a> zaznacz <strong>Tylko ulubione</strong> na samej górze panelu filtrów. Wyświetlą się tylko kursy, które oznaczyłeś. Opcję można łączyć z innymi filtrami, na przykład możesz szukać tylko wśród ulubionych kursów o łatwym poziomie. Kolejne kliknięcie przywraca wszystkie kursy.</p>
      <p>Gdy w tym trybie usuniesz kurs z ulubionych, zniknie z listy od razu.</p>`],
    ['Dlaczego moje ulubione nie wyświetlają się na innym urządzeniu lub w innej przeglądarce?',
     `<p>Portal nie ma kont użytkowników, dlatego ulubione kursy są zapisywane <strong>bezpośrednio w twojej przeglądarce</strong> (w pamięci localStorage) i nie są wysyłane na serwer. Konsekwencje:</p>
      <ul>
        <li>na innym urządzeniu lub w innej przeglądarce zaczynasz z pustą listą,</li>
        <li>po wyczyszczeniu danych przeglądarki lub w oknie prywatnym ulubione znikają,</li>
        <li>nikt inny nie widzi twoich ulubionych, prowadzący również nie.</li>
      </ul>
      <p>Jeśli zapisywanie w przeglądarce jest zablokowane, ulubione są trzymane tylko do zamknięcia strony.</p>`],
    ['Co się stanie, jeśli prowadzący usunie ulubiony kurs?',
     `<p>Kurs zniknie z katalogu, a więc nie pojawi się na liście ulubionych. Jego identyfikator pozostanie w przeglądarce nieużywany, ale ci nie zaszkodzi.</p>`],
    ['Jak napisać recenzję kursu?',
     `<ol>
        <li>Otwórz stronę kursu i przejdź do sekcji <strong>Recenzje kursu</strong> (przyciskiem szybkiej nawigacji, klikając ocenę w nagłówku kursu albo na telefonie przewijając na sam dół strony).</li>
        <li>Wybierz liczbę gwiazdek od <strong>1 do 5</strong>. Ocena jest jedynym wymaganym polem.</li>
        <li>Opcjonalnie wpisz imię (w przeciwnym razie wyświetli się „Anonim”, najwyżej 40 znaków) i swoje doświadczenie (najwyżej 1000 znaków).</li>
        <li>Kliknij <strong>Wyślij recenzję</strong>. Recenzja od razu pojawi się na liście i zostanie uwzględniona w średniej ocenie.</li>
      </ol>
      <p>Aby napisać recenzję, nie musisz się logować. Recenzować można także zamknięty kurs, na przykład po jego ukończeniu.</p>`],
    ['Kto zobaczy moją recenzję i jak liczona jest średnia ocena?',
     `<p>Recenzja jest <strong>publiczna</strong>, widzi ją każdy odwiedzający kurs. Pisz więc tylko to, co chcesz opublikować, i nie podawaj danych osobowych (telefonu, adresu, e-maila).</p>
      <p>Średnia to zwykła średnia arytmetyczna wszystkich gwiazdek zaokrąglona do jednego miejsca po przecinku. Na karcie kursu widzisz ją jako odznakę ★ 4,5 z liczbą recenzji w nawiasie, a na stronie kursu dodatkowo jako zestawienie według liczby gwiazdek.</p>`],
    ['Czy mogę ocenić kurs więcej niż raz? Czy mogę edytować lub usunąć swoją recenzję?',
     `<p>Po wysłaniu recenzji formularz w danej przeglądarce zostaje zastąpiony podziękowaniem, aby jedna osoba nie oceniała wielokrotnie. Jest to jednak tylko zabezpieczenie w przeglądarce, a nie ścisła reguła.</p>
      <p>Ponieważ recenzje są anonimowe, <strong>po wysłaniu nie można ich edytować ani samodzielnie usunąć</strong>. Usuwać je może tylko prowadzący, który jest autorem kursu. Jeśli zrobiłeś literówkę lub chcesz wycofać recenzję, poproś prowadzącego.</p>`],
    ['Dlaczego nie można wysłać recenzji?',
     `<ul>
        <li><strong>Nie wybrałeś gwiazdek</strong> – ocena jest wymagana.</li>
        <li><strong>Tekst jest za długi</strong> – imię może mieć najwyżej 40 znaków, tekst najwyżej 1000.</li>
        <li><strong>Zbyt wiele recenzji naraz</strong> – w ramach ochrony przed spamem z jednego adresu można wysłać najwyżej 5 recenzji na minutę. Poczekaj chwilę.</li>
        <li><strong>Prowadzący w międzyczasie usunął kurs</strong> albo zerwało się połączenie.</li>
      </ul>`],
    ['Jakie recenzje usuwa prowadzący?',
     `<p>Prowadzący może usunąć ze swojego kursu recenzję, która jest obraźliwa, zawiera reklamę, dane osobowe albo oczywiście nie ma związku z kursem. Krytyka kursu nie jest powodem do usunięcia. Uczciwa negatywna opinia pomaga ulepszyć kurs.</p>`],
    ['Czy mogę recenzować lub dodawać kurs do ulubionych przez API?',
     `<p>Tak. Recenzje mają publiczny interfejs REST <code>/api/courses/:uuid/reviews</code> (odczyt i dodawanie) oraz usuwanie <code>DELETE /api/courses/:uuid/reviews/:reviewUuid</code> dla autora kursu. Ulubione są zapisywane tylko w przeglądarce, więc API dla nich nie istnieje. Więcej w <code>README.md</code>.</p>`],
  ]},
  lektori: { title: 'Dla prowadzących', items: [
    ['Jak zalogować się jako prowadzący?',
     `<p>Kliknij na górnym pasku <a href="/login" data-link>Zaloguj się jako prowadzący</a> i wpisz nazwę logowania oraz hasło konta prowadzącego. Po zalogowaniu na pasku pojawi się link <strong>Dashboard</strong>, przycisk <strong>Wyloguj</strong> oraz po prawej stronie okrągłe <strong>zdjęcie profilowe</strong>, które prowadzi do Twojego profilu.</p>
      <p>Nie masz konta? <a href="/register" data-link>Zarejestruj się</a>. Domyślne konto prowadzącego instalacji testowej znajdziesz w pliku <code>README.md</code> projektu.</p>`],
    ['Jak edytować swój profil?',
     `<p>Kliknij po prawej stronie paska swoje okrągłe <strong>zdjęcie profilowe</strong> (jeśli go nie masz, zobaczysz litery). Otworzy się strona <a href="/profile" data-link>Mój profil</a>, a przyciskiem <strong>Edytuj profil</strong> możesz zmienić:</p>
      <ul>
        <li><strong>imię</strong> (najwyżej 80 znaków),</li>
        <li>krótki opis <strong>„o mnie”</strong> (najwyżej 1000 znaków),</li>
        <li><strong>zdjęcie profilowe</strong> (PNG, JPG, GIF lub WebP, najwyżej 5 MB); zdjęcie można też usunąć.</li>
      </ul>
      <p>Zdjęcie, imię i opis są publicznie widoczne w ramce <em>O prowadzącym</em>, a twoje imię wyświetla się także w informacjach przy twoich kursach (dopóki go nie uzupełnisz, używana jest nazwa logowania). Nazwa logowania się nie zmienia.</p>`],
    ['Jak zarejestrować się jako prowadzący?',
     `<ol>
        <li>Na stronie <a href="/login" data-link>Logowanie</a> kliknij <strong>Zarejestruj się</strong> (albo otwórz od razu <a href="/register" data-link>Rejestrację</a>).</li>
        <li>Wybierz <strong>nazwę logowania</strong> i <strong>hasło</strong>, a hasło wpisz drugi raz dla kontroli.</li>
        <li>Kliknij <strong>Zarejestruj się</strong>. Od razu zostaniesz zalogowany i otworzy się twój Panel, w którym możesz założyć pierwszy kurs.</li>
      </ol>
      <p>Nie potrzebujesz e-maila ani żadnych innych danych. Uczniowie nie muszą się rejestrować, rejestracja jest tylko dla prowadzących.</p>`],
    ['Jaka musi być nazwa logowania i hasło?',
     `<ul>
        <li><strong>Nazwa logowania:</strong> od 3 do 30 znaków; dozwolone są litery bez znaków diakrytycznych (a–z), cyfry, kropka, podkreślenie i myślnik. Służy do logowania; publiczne imię możesz zmienić w profilu. Przy sprawdzaniu zajętości wielkość liter nie jest rozróżniana, więc „Anna” i „anna” to dla portalu ta sama nazwa.</li>
        <li><strong>Hasło:</strong> od 8 do 128 znaków i nie może być takie samo jak nazwa logowania. Zalecamy dłuższe hasło (12 i więcej znaków), najlepiej unikalne, którego nie używasz gdzie indziej. Wskaźnik siły pod polem ma charakter orientacyjny.</li>
      </ul>`],
    ['Dlaczego nie udaje mi się zarejestrować?',
     `<ul>
        <li><strong>„Ta nazwa logowania jest już zajęta”</strong> – wybierz inną.</li>
        <li><strong>Hasła nie są zgodne</strong> albo hasło jest krótsze niż 8 znaków.</li>
        <li><strong>Nazwa zawiera niedozwolony znak</strong>, na przykład znak diakrytyczny, przecinek lub spację.</li>
        <li><strong>Zbyt wiele prób</strong> – ze względów bezpieczeństwa z jednego adresu dozwolonych jest 10 prób rejestracji na godzinę.</li>
        <li><strong>Rejestracja jest wyłączona</strong> – administrator portalu może ją zablokować. Wtedy zwróć się do niego.</li>
      </ul>`],
    ['Czy zarejestrować się może każdy? Co mogę robić jako nowy prowadzący?',
     `<p>Tak, rejestracja jest otwarta dla każdego, kto chce tworzyć kursy, o ile administrator portalu jej nie wyłączył. Nowy prowadzący może zakładać <strong>własne kursy</strong> i zarządzać ich materiałami, quizami, wpisami i recenzjami. Nie może ingerować w cudze kursy.</p>`],
    ['Jak utworzyć nowy kurs?',
     `<ol>
        <li>Zaloguj się, otwórz <strong>Dashboard</strong> i kliknij <strong>+ Dodaj kurs</strong>.</li>
        <li>Wypełnij wszystkie wymagane pola: <strong>nazwę</strong> (maks. 120 znaków), <strong>opis</strong> (maks. 1000 znaków), <strong>przedmiot</strong> (wybierasz ze stałej listy: Informatyka, Matematyka, Fizyka, Chemia, Biologia, Design, Języki, Historia, Geografia, Ekonomia lub Inne), <strong>poziom trudności</strong>, <strong>język kursu</strong> (CZ, EN, DE, SK lub PL) oraz <strong>datę zamknięcia</strong> (po 30 dniach od niej kurs zostanie automatycznie usunięty).</li>
        <li>Opcjonalnie prześlij <strong>obrazek podglądu</strong> (PNG, JPG/JPEG, GIF, WEBP lub SVG do 5 MB) albo wklej adres URL obrazka. Jeśli żadnego nie wybierzesz, użyty zostanie domyślny motyw z logo Think different Academy.</li>
        <li>Zapisz. Kurs pojawi się w katalogu, a w jego kanale informacyjnym powstanie pierwsze zdarzenie.</li>
      </ol>
      <p>Jako autor do kursu zostaje przypisane twoje konto i wyświetlane jest imię z profilu (niewypełnione zastępuje nazwa logowania).</p>`],
    ['Jak edytować kurs oraz zarządzać materiałami, quizami lub nowościami?',
     `<p>W <strong>Dashboardzie</strong> kliknij przy swoim kursie przycisk <strong>Edytuj</strong>. Otworzy się okno zarządzania z czterema zakładkami:</p>
      <ul>
        <li><strong>Dane kursu</strong> – edycja nazwy, opisu, przedmiotu, poziomu trudności, języka, terminu zamknięcia i obrazka podglądu,</li>
        <li><strong>Materiały</strong> – dodawanie plików lub linków, edycja i usuwanie,</li>
        <li><strong>Quizy</strong> – tworzenie i edycja quizów oraz podgląd przyciskiem <strong>Wyniki</strong> (skuteczność pytań i poszczególne zgłoszenia),</li>
        <li><strong>Kanał informacyjny</strong> – pisanie, edycja i usuwanie wpisów dla uczniów.</li>
      </ul>
      <p>Na każdej zakładce znajduje się na dole przycisk <strong>Zapisz zmiany</strong>, który po zakończeniu pracy od razu zamyka okno edycji.</p>`],
    ['Czy mogę edytować lub usuwać kursy innych prowadzących?',
     `<p>Nie. Każdy prowadzący zarządza <strong>tylko swoimi własnymi kursami</strong>, łącznie z ich materiałami, quizami i wpisami. Cudzy kurs może przeglądać jak każdy odwiedzający.</p>`],
    ['Co się stanie z materiałami i quizami, jeśli usunę kurs?',
     `<p>Usunięcie kursu kasuje także wszystko, co do niego należy: <strong>materiały, quizy wraz z wynikami i wpisy w kanale</strong>. Tej akcji nie można cofnąć, dlatego używaj jej rozważnie. Jeśli chcesz kurs tylko zakończyć, ustaw raczej termin zamknięcia.</p>`],
    ['Jak utworzyć quiz?',
     `<p>Otwórz w zarządzaniu swój kurs, przejdź do części quizów i dodaj nowy quiz z tytułem (maks. 120 znaków). Przy każdym pytaniu wybierz typ (jedna poprawna odpowiedź lub kilka poprawnych), wpisz treść, podaj co najmniej dwie opcje i zaznacz poprawne. W pytaniu z jedną poprawną odpowiedzią poprawna musi być dokładnie jedna opcja.</p>`],
    ['Jak długo pozostaję zalogowany?',
     `<p>Logowanie jest ważne <strong>8 godzin</strong>, potem musisz zalogować się ponownie. Dla większego bezpieczeństwa liczba prób logowania jest ograniczona do <strong>10 na minutę</strong> z jednego adresu. Po przekroczeniu limitu poczekaj chwilę.</p>`],
    ['Zapomniałem hasła. Co mam zrobić?',
     `<p>Odzyskiwanie hasła nie jest jeszcze dostępne w aplikacji. Zwróć się do administratora portalu, który ustawił hasło konta prowadzącego.</p>`],
  ]},
  technika: { title: 'Prywatność, bezpieczeństwo i technika', items: [
    ['Czy strona używa plików cookie?',
     `<p>Tylko jednego technicznego pliku cookie <code>sid</code>, i to wyłącznie po <strong>zalogowaniu prowadzącego</strong>. Służy do utrzymania logowania, jest oznaczony jako <em>HttpOnly</em> (skrypty na stronie go nie odczytają) i wygasa po 8 godzinach. Zwykli odwiedzający nie dostają żadnych plików cookie i nie są śledzeni.</p>
      <p>Do ustawień interfejsu (język, tryb jasny/ciemny, widok katalogu, ulubione kursy i lista już ocenionych kursów) przeglądarka używa wyłącznie lokalnej pamięci <code>localStorage</code>, która nie jest wysyłana na serwer.</p>`],
    ['Jakie dane osobowe o mnie przechowuje portal?',
     `<p><strong>Uczniowie:</strong> nie potrzebujesz konta. Quizy i recenzje są bez podania dobrowolnego imienia (maks. 40 znaków) anonimowe; jeśli je wpiszesz, zapisze się tylko przy danym zgłoszeniu lub recenzji. Ulubione kursy, język i motyw kolorystyczny pozostają wyłącznie w twojej przeglądarce.</p>
      <p><strong>Prowadzący:</strong> nazwa logowania, data rejestracji, hasło zapisane jako hash oraz opcjonalne dane z profilu (imię, tekst „o mnie”, ewentualnie zdjęcie profilowe). Nie jest zbierany e-mail ani inny kontakt.</p>`],
    ['Jak chronione są dane i hasła?',
     `<ul>
        <li>Hasła prowadzących nie są przechowywane w czytelnej postaci, tylko jako hash (algorytm scrypt).</li>
        <li>Cały tekst z bazy danych jest na stronie escapowany, co zapobiega wstrzykiwaniu złośliwego kodu (XSS).</li>
        <li>Zapytania do bazy danych są parametryzowane, co zapobiega SQL injection.</li>
        <li>Strony mają rygorystyczną politykę CSP (brak skryptów inline), a zmiany danych są przyjmowane tylko z własnej strony portalu.</li>
      </ul>`],
    ['Dlaczego po restarcie serwera dane się zmieniły?',
     `<p>Aplikacja działa na bazie danych SQLite przechowywanej <strong>w pamięci</strong>. Przy każdym uruchomieniu serwera jest więc tworzona od nowa i wypełniana przykładowymi kursami. To zamierzone: nic nie trzeba instalować ani migrować, a wdrożenie trwa kilka sekund. To, co wprowadzisz do aplikacji w trakcie działania, po restarcie zniknie (a zamknięte kursy w trakcie pracy usuwają się dodatkowo automatycznie 30 dni po dacie zamknięcia).</p>`],
    ['Czy aplikacja ma publiczne API?',
     `<p>Tak. Kursy, materiały, quizy i kanał są dostępne przez REST API (JSON) pod adresem <code>/api</code>. Zgodnie z zadaniem API jest publiczne. Zapisywać przez nie można bez logowania, o ile administrator nie włączy opcji <code>API_WRITE_AUTH=1</code>. Szczegóły znajdziesz w dokumentacji w pliku <code>README.md</code>.</p>`],
    ['Jakie są minimalne wymagania do uruchomienia aplikacji?',
     `<p>Wystarczy <strong>Node.js 22.5 lub nowszy</strong>. Nie potrzeba Dockera ani zewnętrznej bazy danych. Uruchomienie:</p>
      <pre><code>npm install
npm start</code></pre>
      <p>Aplikacja działa następnie pod adresem <code>http://localhost:3000</code> (port zmienisz zmienną <code>PORT</code>).</p>`],
    ['Znalazłem błąd lub mam pomysł na ulepszenie. Komu mam o tym powiedzieć?',
     `<p>Błędy i pomysły pomagają nam ulepszać aplikację. Napisz do autorów projektu, zespołu <strong>Jesterky</strong>, albo do prowadzącego, który zapewnił ci dostęp do portalu. Przy błędzie podaj, na której stronie wystąpił, co robiłeś i w jakiej przeglądarce.</p>`],
  ]},
});
