/* i18n/faq.pl.js – FAQ po polsku (taka sama kolejność jak FAQ w views/faq.js) */
I18N.addFaq('pl', {
  zaciname: {
    title: 'Na początek', items: [
      ['Czym jest Think different Academy i do czego służy ta strona?',
        `<p>Think different Academy to organizacja non-profit skupiona na rozwijaniu krytycznego i kreatywnego myślenia. Ta strona to jej portal edukacyjny: w jednym miejscu znajdziesz <strong>kursy</strong>, <strong>materiały dydaktyczne</strong>, <strong>quizy</strong>, <strong>kanał informacyjny</strong> z aktualnościami od prowadzącego oraz <strong>oceny i recenzje</strong>.</p>
      <p>Celem jest nowoczesna i interaktywna nauka bez przedzierania się przez długie, skomplikowane teksty.</p>`],
      ['Czy muszę się rejestrować lub logować, aby się uczyć?',
        `<p><strong>Nie.</strong> Kursy, materiały, quizy i aktualności są dostępne dla każdego bez logowania i bez zakładania konta. Nigdzie nie podajesz e-maila ani hasła.</p>
      <p>Logowanie służy wyłącznie <strong>prowadzącym</strong>, którzy tworzą i zarządzają kursami. Jeśli chcesz tworzyć własne kursy, możesz <a href="/register" data-link>zarejestrować się jako prowadzący</a>.</p>`],
      ['Czy korzystanie z portalu coś kosztuje?',
        `<p>Nie. Na stronie nie ma żadnych opłat, subskrypcji ani reklam – cały portal jest w pełni darmowy.</p>`],
      ['Jak zacząć od pierwszego kursu?',
        `<ol>
        <li>W górnym pasku kliknij <strong>Kursy</strong> (albo na stronie głównej wybierz <em>Przeglądaj kursy</em> lub od razu przedmiot czy poziom).</li>
        <li>Wybierz kurs, który Cię interesuje. W wyborze pomogą podgląd, nazwa, opis, przedmiot, ocena i etykieta poziomu trudności.</li>
        <li>W szczegółach kursu od razu na górze zobaczysz podstawowe informacje (imię prowadzącego, przedmiot, trudność, język, datę zamknięcia i status) oraz przyciski szybkiego przejścia do <strong>Materiałów</strong>, <strong>Quizów</strong>, <strong>Aktualności kursu</strong> i <strong>Recenzji kursu</strong>. Jest tam też karta <strong>O prowadzącym</strong>.</li>
      </ol>
      <p>Jeśli nie masz pewności co do poziomu, zacznij od kursu oznaczonego jako <em>Początkujący</em> lub <em>Łatwy</em>.</p>`],
      ['Na jakich urządzeniach działa strona?',
        `<p>Strona dostosowuje się do telefonu, tabletu i komputera. Na mniejszych ekranach górny pasek zwija się pod przycisk <strong>menu (☰)</strong>, filtry kursów przenoszą się nad listę, a w szczegółach kursu recenzje znajdują się na samym dole, aby stronę wygodnie obsługiwało się kciukiem.</p>
      <p>Wystarczy zwykła aktualna przeglądarka (Chrome, Edge, Firefox lub Safari) bez żadnych dodatków.</p>`],
      ['Jak zmienić język strony lub przełączyć tryb ciemny i jasny?',
        `<p>Po prawej stronie górnego paska (na telefonie wewnątrz <strong>menu ☰</strong>) znajdziesz dwa przełączniki:</p>
      <ul>
        <li><strong>Język (CZ / EN / DE / SK / PL)</strong> – tłumaczy menu, przyciski, filtry, przedmioty, daty i FAQ. Nazwy, opisy, materiały, quizy, wpisy i recenzje dodane przez użytkowników pozostają w oryginalnym języku kursu.</li>
        <li><strong>Tryb jasny / ciemny</strong> – przycisk z ikoną księżyca lub słońca zmienia kolorystykę całej strony oraz logo na pasku.</li>
      </ul>
      <p>Twoja przeglądarka zapamięta oba wybory na kolejną wizytę.</p>`],
    ]
  },
  kurzy: {
    title: 'Kursy i wyszukiwanie', items: [
      ['Jak znaleźć konkretny kurs?',
        `<p>Na stronie <a href="/courses" data-link>Kursy</a> znajdziesz panel <strong>Filtry</strong> (na komputerze po lewej, na telefonie nad listą):</p>
      <ul>
        <li><strong>Tylko otwarte kursy</strong> oraz <strong>Tylko ulubione</strong> – dwa szybkie przełączniki na samej górze.</li>
        <li><strong>Szukaj</strong> według nazwy kursu.</li>
        <li><strong>Przedmiot</strong> – Informatyka, Matematyka, Fizyka, Chemia, Biologia, Design, Języki, Historia, Geografia, Ekonomia lub Inne.</li>
        <li><strong>Poziom trudności</strong> – od Początkującego po Ekstremalny.</li>
        <li><strong>Język</strong> kursu.</li>
        <li><strong>Prowadzący</strong> – pokazuje tylko kursy wybranego wykładowcy.</li>
      </ul>
      <p>W każdej grupie możesz zaznaczyć <strong>kilka opcji naraz</strong> (na przykład Informatyka i Design). Opcje w ramach jednej grupy się sumują, a różne grupy się łączą. Liczba przy każdej opcji pokazuje, ile zawiera kursów.</p>
      <p>Nad listą widać liczbę znalezionych kursów, <strong>sortowanie</strong> (Najnowsze, Najstarsze, Najwyżej oceniane, Data zamknięcia) oraz przełącznik widoku siatki i listy. Aktywne filtry wyświetlają się jako etykiety <em>Aktywne filtry</em> i trafiają do adresu strony, dzięki czemu link możesz zapisać lub udostępnić. Każdy filtr usuniesz jednym kliknięciem, a <strong>Wyczyść wszystko</strong> usuwa wszystkie naraz.</p>`],
      ['Co oznaczają poziomy trudności?',
        `<p>Każdy kurs ma jeden z pięciu poziomów trudności oznaczony ikoną i nazwą:</p>
      <ul>
        <li><strong>Początkujący</strong> – nie wymaga wcześniejszej wiedzy.</li>
        <li><strong>Łatwy</strong> – dla osób, które zetknęły się już z podstawami tematu.</li>
        <li><strong>Średni</strong> – zakłada pewną praktykę i samodzielną pracę.</li>
        <li><strong>Trudny</strong> – bardziej wymagający materiał dla zaawansowanych.</li>
        <li><strong>Ekstremalny</strong> – najwyższy poziom dla osób szukających prawdziwego wyzwania.</li>
      </ul>
      <p>Trudność wybiera prowadzący podczas tworzenia kursu jako orientacyjną wskazówkę.</p>`],
      ['Co oznacza, że kurs jest „zamknięty”?',
        `<p>Każdy kurs ma <strong>datę zamknięcia</strong>. Po jej upływie jest oznaczony jako zamknięty, a jego obrazek podglądu staje się czarno-biały.</p>
      <p>Dla zamkniętego kursu obowiązuje:</p>
      <ul>
        <li>kurs, jego opis, listę materiałów, quizy, aktualności i recenzje nadal można <strong>przeglądać</strong>,</li>
        <li>odwiedzający <strong>nie mogą pobierać plików</strong>,</li>
        <li>odwiedzający <strong>nie mogą rozwiązywać quizów</strong> (zamiast przycisku widać napis „Quiz zamknięty”),</li>
        <li>autor kursu może go przedłużyć, zmieniając datę zamknięcia.</li>
      </ul>
      <p>Po upływie <strong>30 dni</strong> od zamknięcia kurs jest automatycznie usuwany z portalu (wraz z plikami, quizami, aktualnościami i recenzjami).</p>`],
      ['Czy mogę ponownie uzyskać dostęp do zamkniętego kursu?',
        `<p>Ponownie otworzyć może go tylko autor, przesuwając <strong>datę zamknięcia</strong> na późniejszy termin (o ile nie minęło jeszcze 30 dni i kurs nie został usunięty). Jeśli czegoś z niego potrzebujesz, skontaktuj się z prowadzącym – jego imię znajdziesz w podsumowaniu kursu oraz na karcie <em>O prowadzącym</em>.</p>`],
      ['Co znajdę na stronie głównej?',
        `<p>Strona główna pełni rolę punktu startowego: na górze oferuje wyszukiwarkę i zmieniający się <strong>Polecany kurs</strong>, poniżej liczbę kursów, przedmiotów i języków, krótki przewodnik <em>Jak to działa</em>, do <strong>6 najnowszych kursów</strong> z szybkim filtrowaniem przedmiotów, kafelki poziomów i przedmiotów oraz pasek kursów, które <em>Wkrótce się zamykają</em>. Pełną ofertę ze wszystkimi filtrami znajdziesz w zakładce <a href="/courses" data-link>Kursy</a>.</p>`],
      ['Co jeśli nie widzę kursu, którego szukam?',
        `<p>Sprawdź wiersz <strong>Aktywne filtry</strong> nad listą – może być włączone jakieś ograniczenie (przedmiot, język, trudność, prowadzący, „Tylko otwarte kursy” lub „Tylko ulubione”). Usuń je kliknięciem na etykietę albo wybierz <strong>Wyczyść wszystko</strong>. Jeśli kursu nadal nie ma, prowadzący mógł go usunąć, jeszcze nie opublikować albo minęło już 30 dni od jego zamknięcia.</p>`],
    ]
  },
  materialy: {
    title: 'Materiały dydaktyczne', items: [
      ['Jakie rodzaje materiałów znajdę w kursach?',
        `<p>W kursach występują dwa rodzaje materiałów:</p>
      <ul>
        <li><strong>Pliki</strong> – pobierasz je bezpośrednio z kursu przyciskiem <em>Pobierz</em>.</li>
        <li><strong>Linki</strong> do przydatnych stron zewnętrznych – otwierasz je przyciskiem <em>Otwórz</em>. Obok linku często widać małą ikonę strony docelowej, aby od razu było wiadomo, dokąd prowadzi.</li>
      </ul>
      <p>Każdy materiał ma tytuł i może zawierać krótki opis.</p>`],
      ['Jakie pliki i o jakiej wielkości można przesłać do kursu?',
        `<p>Prowadzący może przesyłać pliki w formatach <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 oraz MP3</strong>. Pojedynczy plik może mieć maksymalnie <strong>30 MB</strong>.</p>
      <p>Inne typy plików są ze względów bezpieczeństwa odrzucane.</p>`],
      ['Dlaczego nie mogę pobrać pliku?',
        `<p>Najczęstsze przyczyny to:</p>
      <ul>
        <li><strong>Kurs jest zamknięty.</strong> Po zamknięciu odwiedzający nie mogą już pobierać plików.</li>
        <li><strong>Prowadzący usunął plik</strong> albo cały kurs.</li>
        <li><strong>Chwilowy problem z połączeniem.</strong> Przy większych plikach (np. filmach do 30 MB) spróbuj pobrać plik ponownie.</li>
      </ul>`],
      ['Czy otwieranie linków z materiałów jest bezpieczne?',
        `<p>Linki dodaje prowadzący i prowadzą one do zewnętrznych witryn, za które portal nie odpowiada. Zachowaj zwykłą ostrożność: na nieznanych stronach nie wpisuj haseł ani danych osobowych. Jeśli któryś link wydaje się podejrzany, zgłoś to prowadzącemu.</p>`],
      ['Kto może dodawać, edytować i usuwać materiały?',
        `<p>Wyłącznie <strong>autor kursu</strong> po zalogowaniu. Inny prowadzący nie może modyfikować cudzych kursów. Każda zmiana pojawia się od razu w aktualnościach kursu, aby uczestnicy wiedzieli o nowych materiałach.</p>`],
    ]
  },
  kvizy: {
    title: 'Quizy', items: [
      ['Jak działa quiz?',
        `<ol>
        <li>W szczegółach kursu przy wybranym quizie kliknij <strong>Rozpocznij quiz</strong>.</li>
        <li>Jeśli chcesz, możesz wpisać swoje <strong>Imię</strong> – w przeciwnym razie wynik zapisze się anonimowo. Następnie odpowiedz na pytania: w niektórych wybierasz <em>jedną poprawną odpowiedź</em> (kółka), w innych <em>wszystkie poprawne</em> (kwadraciki). Pod pytaniem zawsze jest podane, jakiego to jest typu.</li>
        <li>Kliknij <strong>Wyślij quiz</strong>.</li>
        <li>Od razu zobaczysz wynik i przy każdym pytaniu porównanie Twojej odpowiedzi z poprawną (oznaczone kolorem i tekstem). Przyciskiem <strong>Spróbuj ponownie</strong> możesz rozwiązać quiz jeszcze raz.</li>
      </ol>`],
      ['Jak liczone są punkty?',
        `<p>Za każde pytanie przyznawany jest <strong>1 punkt</strong>:</p>
      <ul>
        <li><strong>Jedna poprawna odpowiedź:</strong> punkt otrzymujesz za właściwy wybór.</li>
        <li><strong>Wiele poprawnych odpowiedzi:</strong> punkt otrzymujesz tylko wtedy, gdy zaznaczysz <strong>dokładnie wszystkie poprawne opcje i żadnej błędnej</strong>.</li>
        <li><strong>Brak odpowiedzi</strong> oznacza 0 punktów.</li>
      </ul>
      <p>Wynik wyświetlany jest zarówno w punktach, jak i w procentach.</p>`],
      ['Czy mogę powtarzać quiz?',
        `<p>Tak, dowolną liczbę razy. Liczba prób jest nieograniczona, a każde wysłanie oceniane jest osobno. Przy quizie widać dodatkowo, ile razy został już łącznie rozwiązany (na przykład „Rozwiązano 12×”).</p>`],
      ['Czy moje wyniki się zapisują? Czy prowadzący je widzi?',
        `<p>Quiz możesz wypełnić bez żadnego logowania. Jeśli nie wypełnisz opcjonalnego pola <strong>Imię</strong> (maks. 40 znaków), Twoja próba pozostanie <strong>anonimowa</strong>.</p>
      <p>Autor kursu po zalogowaniu widzi w sekcji <strong>Wyniki</strong> liczbę podejść, średnią skuteczność, skuteczność poszczególnych pytań oraz listę zgłoszeń (czas, wynik i ewentualnie dobrowolnie podane imię, w przeciwnym razie tylko myślnik).</p>`],
      ['Dlaczego nie mogę uruchomić quizu?',
        `<ul>
        <li><strong>Quiz nie ma jeszcze żadnych pytań</strong> – przycisk pozostaje nieaktywny, dopóki prowadzący ich nie doda.</li>
        <li><strong>Kurs jest zamknięty</strong> – zamiast przycisku wyświetla się etykieta „Quiz zamknięty”.</li>
        <li><strong>Strona nie wczytała się w całości</strong> – spróbuj ją odświeżyć.</li>
      </ul>`],
      ['Co się stanie, gdy przypadkowo zamknę stronę z quizem?',
        `<p>Rozpoczęte odpowiedzi nie zapisują się na bieżąco. Po zamknięciu lub odświeżeniu strony zaczynasz od początku, a niedokończona próba nigdzie się nie liczy.</p>`],
      ['Jak duży quiz może utworzyć prowadzący?',
        `<p>Jeden quiz może zawierać do <strong>100 pytań</strong>, każde z <strong>2 do 10 odpowiedziami</strong>. Treść pytania może mieć maksymalnie 500 znaków, a jedna odpowiedź maksymalnie 200 znaków.</p>`],
    ]
  },
  kanal: {
    title: 'Aktualności kursu', items: [
      ['Czym są aktualności kursu (kanał informacyjny)?',
        `<p>To tablica ogłoszeń bezpośrednio w szczegółach kursu. Prowadzący publikuje tam <strong>własne ogłoszenia</strong> (np. zmiany terminów, wskazówki do nauki), a automatycznie pojawiają się tam również <strong>zdarzenia</strong> dotyczące zmian w kursie. Dzięki temu wszystko, co ważne, masz w jednym miejscu.</p>`],
      ['Jakie zdarzenia pojawiają się w aktualnościach automatycznie?',
        `<ul>
        <li>utworzenie kursu,</li>
        <li>zmiana nazwy, opisu, przedmiotu, trudności, języka kursu, daty zamknięcia lub obrazka podglądu,</li>
        <li>dodanie, edycja i usunięcie materiału dydaktycznego,</li>
        <li>dodanie, edycja i usunięcie quizu.</li>
      </ul>
      <p>Przy zmianach od razu widać, co się zmieniło (np. stara i nowa data zamknięcia).</p>`],
      ['Czy muszę odświeżać stronę, aby zobaczyć nowe wiadomości?',
        `<p><strong>Nie.</strong> Aktualności odświeżają się automatycznie w czasie rzeczywistym – gdy tylko prowadzący coś opublikuje, wpis sam się pojawi i na chwilę podświetli. Nad listą widać też wskaźnik informujący, czy połączenie na żywo jest aktywne.</p>`],
      ['Co oznacza etykieta „edytowano” przy wpisie?',
        `<p>Prowadzący może później poprawić swój wpis. Taki wpis otrzymuje wtedy etykietę <em>edytowano</em> z datą i godziną ostatniej zmiany, aby było jasne, że został zaktualizowany.</p>`],
      ['Czy mogę pisać w aktualnościach jako uczeń?',
        `<p>Nie, wpisy publikuje tylko prowadzący kurs. Jeśli masz pytanie lub uwagę do materiału, skontaktuj się z nim bezpośrednio.</p>`],
    ]
  },
  oblibene: {
    title: 'Ulubione kursy i recenzje', items: [
      ['Jak dodać kurs do ulubionych?',
        `<p>Kliknij serduszko <strong>♡</strong>. Znajdziesz je w lewym górnym rogu każdej karty kursu oraz w nagłówku szczegółów kursu z opisem „Dodaj do ulubionych”. Po kliknięciu serduszko się wypełni (<strong>♥</strong>) i kurs zostanie zapisany. Kolejne kliknięcie usunie go z ulubionych.</p>
      <p>Możesz polubić także zamknięty kurs i nie wymaga to logowania.</p>`],
      ['Gdzie znajdę moje ulubione kursy?',
        `<p>Na stronie <a href="/courses" data-link>Kursy</a> zaznacz na samej górze panelu filtrów opcję <strong>Tylko ulubione</strong>. Wyświetlą się tylko oznaczone przez Ciebie kursy i tę opcję możesz łączyć z innymi filtrami. Gdy w tym widoku odznaczysz serduszko, kurs od razu zniknie z listy.</p>`],
      ['Dlaczego nie widzę ulubionych na innym urządzeniu lub w innej przeglądarce?',
        `<p>Ponieważ uczniowie nie mają konta, ulubione kursy zapisywane są <strong>bezpośrednio w Twojej przeglądarce</strong>:</p>
      <ul>
        <li>na innym telefonie, komputerze lub w innej przeglądarce zaczynasz z pustą listą,</li>
        <li>w trybie incognito lub po wyczyszczeniu danych przeglądarki lista się usuwa,</li>
        <li>nikt inny ani prowadzący nie widzi Twoich ulubionych.</li>
      </ul>`],
      ['Co się stanie, gdy prowadzący usunie ulubiony kurs?',
        `<p>Kurs zniknie z katalogu, więc przestanie się też wyświetlać w ulubionych. Nie musisz nic robić.</p>`],
      ['Jak napisać recenzję kursu?',
        `<ol>
        <li>Otwórz szczegóły kursu i przejdź do sekcji <strong>Recenzje kursu</strong> (przyciskiem szybkiej nawigacji, kliknięciem na ocenę w nagłówku kursu albo na telefonie przewijając na sam dół strony).</li>
        <li>Wybierz liczbę gwiazdek od <strong>1 do 5</strong> – to jedyne obowiązkowe pole.</li>
        <li>Opcjonalnie wpisz swoje imię (maks. 40 znaków, w przeciwnym razie wyświetli się „Anonim”) oraz treść recenzji (maks. 1000 znaków).</li>
        <li>Kliknij <strong>Wyślij recenzję</strong>. Pojawi się od razu i wliczy do średniej.</li>
      </ol>
      <p>Oceniać można bez logowania, także w przypadku zamkniętego kursu.</p>`],
      ['Kto zobaczy moją recenzję i jak obliczana jest średnia ocena?',
        `<p>Recenzja jest <strong>publiczna</strong> i widzi ją każdy odwiedzający kurs. Nie podawaj w niej wrażliwych ani prywatnych danych (telefon, adres, e-mail).</p>
      <p>Średnia liczona jest ze wszystkich gwiazdek do jednego miejsca po przecinku. Na karcie kursu widać ją jako etykietę ★ 4,5 z liczbą recenzji, a w szczegółach kursu dodatkowo jako przejrzysty rozkład według liczby gwiazdek.</p>`],
      ['Czy mogę ocenić kurs więcej niż raz? Czy mogę edytować lub usunąć swoją recenzję?',
        `<p>Po wysłaniu formularz w Twojej przeglądarce zmienia się w podziękowanie, aby nie oceniać przypadkiem wielokrotnie.</p>
      <p>Ponieważ recenzje nie są powiązane z kontem, <strong>nie możesz ich później samodzielnie edytować ani usunąć</strong>. Usunąć recenzję może tylko autor kursu – jeśli popełniłeś/aś literówkę lub chcesz ją wycofać, skontaktuj się z nim.</p>`],
      ['Dlaczego nie mogę wysłać recenzji?',
        `<ul>
        <li><strong>Nie wybrano gwiazdek</strong> – ocena jest obowiązkowa.</li>
        <li><strong>Tekst jest za długi</strong> – imię może mieć maks. 40 znaków, a treść maks. 1000 znaków.</li>
        <li><strong>Zbyt wiele recenzji naraz</strong> – z jednego połączenia można wysłać maks. 5 recenzji na minutę. Poczekaj chwilę.</li>
        <li><strong>Kurs został w międzyczasie usunięty</strong> lub przerwano połączenie z internetem.</li>
      </ul>`],
      ['Jakie recenzje usuwa prowadzący?',
        `<p>Prowadzący może usunąć recenzję obraźliwą, zawierającą reklamę, dane osobowe lub niezwiązaną z kursem. Uprzejma krytyka nie jest powodem do usunięcia – szczera opinia pomaga ulepszać kursy.</p>`],
      ['Gdzie szybko znaleźć najwyżej oceniane kursy?',
        `<p>W katalogu <a href="/courses" data-link>Kursy</a> wybierz w menu sortowania nad listą opcję <strong>Najwyżej oceniane</strong>. Średnią ocenę i liczbę recenzji widać też bezpośrednio na każdej karcie kursu oraz w nagłówku jego strony.</p>`],
    ]
  },
  lektori: {
    title: 'Dla prowadzących', items: [
      ['Jak zalogować się jako prowadzący?',
        `<p>Kliknij w górnym pasku <a href="/login" data-link>Zaloguj się jako prowadzący</a> i wpisz swój <strong>login</strong> oraz <strong>hasło</strong>. Po zalogowaniu w pasku pojawią się <strong>Dashboard</strong>, przycisk <strong>Wyloguj</strong> oraz po prawej Twoje okrągłe <strong>zdjęcie profilowe</strong> (lub inicjały) prowadzące do profilu.</p>
      <p>Jeśli nie masz jeszcze konta, możesz je utworzyć na stronie <a href="/register" data-link>Rejestracja</a>.</p>`],
      ['Jak edytować swój profil?',
        `<p>Kliknij po prawej stronie górnego paska swoje <strong>zdjęcie profilowe</strong> (lub inicjały). Otworzy się strona <a href="/profile" data-link>Mój profil</a>, gdzie po kliknięciu <strong>Edytuj profil</strong> zmienisz:</p>
      <ul>
        <li>publiczne <strong>Imię i nazwisko</strong> (maks. 80 znaków),</li>
        <li><strong>O mnie</strong> – krótki opis (maks. 1000 znaków),</li>
        <li><strong>zdjęcie profilowe</strong> (obraz do 5 MB) lub możesz je usunąć.</li>
      </ul>
      <p>Twoje imię wyświetla się przy kursach oraz na karcie <em>O prowadzącym</em> (dopóki go nie uzupełnisz, widoczny jest login). Sam <strong>login</strong> nie ulega zmianie.</p>`],
      ['Jak zarejestrować się jako prowadzący?',
        `<ol>
        <li>Na stronie <a href="/login" data-link>Logowanie</a> kliknij <strong>Zarejestruj się</strong> (lub przejdź od razu do <a href="/register" data-link>Rejestracji</a>).</li>
        <li>Wybierz <strong>login</strong> i <strong>hasło</strong> (hasło wpisz dwukrotnie dla potwierdzenia).</li>
        <li>Kliknij <strong>Zarejestruj się</strong>. Od razu zostaniesz zalogowany/a i przejdziesz do Dashboardu, gdzie utworzysz pierwszy kurs.</li>
      </ol>
      <p>E-mail ani żadne inne dane nie są wymagane. Rejestracja dotyczy tylko prowadzących – uczniowie jej nie potrzebują.</p>`],
      ['Jakie wymagania muszą spełniać login i hasło?',
        `<ul>
        <li><strong>Login:</strong> od 3 do 30 znaków – litery bez znaków diakrytycznych (a–z), cyfry, kropka, podkreślenie i myślnik. Wielkość liter nie ma znaczenia („Anna” i „anna” to ten sam login). Publiczne imię możesz w każdej chwili zmienić w profilu.</li>
        <li><strong>Hasło:</strong> od 8 do 128 znaków i nie może być takie samo jak login. Zalecamy dłuższe, unikalne hasło (12 lub więcej znaków). Pasek siły pod polem służy jako podpowiedź.</li>
      </ul>`],
      ['Dlaczego nie mogę się zarejestrować?',
        `<ul>
        <li><strong>„Ten login jest już zajęty”</strong> – wybierz inny.</li>
        <li><strong>Hasła nie są identyczne</strong> albo hasło ma mniej niż 8 znaków.</li>
        <li><strong>Login zawiera niedozwolony znak</strong>, na przykład polski znak diakrytyczny, przecinek lub spację.</li>
        <li><strong>Zbyt wiele prób</strong> – z jednego połączenia dozwolone jest maksymalnie 10 prób rejestracji na godzinę. Poczekaj chwilę.</li>
        <li><strong>Rejestracja jest tymczasowo wyłączona</strong> – skontaktuj się z administratorem portalu.</li>
      </ul>`],
      ['Czy każdy może się zarejestrować? Co mogę robić jako nowy prowadzący?',
        `<p>Tak, o ile administrator portalu nie wyłączył rejestracji. Jako prowadzący możesz zakładać <strong>własne kursy</strong>, przesyłać do nich materiały, tworzyć quizy, pisać aktualności i zarządzać recenzjami. Nie możesz ingerować w kursy innych osób.</p>`],
      ['Jak utworzyć nowy kurs?',
        `<ol>
        <li>Zaloguj się, otwórz <strong>Dashboard</strong> i kliknij <strong>+ Dodaj kurs</strong>.</li>
        <li>Wypełnij wymagane pola: <strong>tytuł</strong> (maks. 120 znaków), <strong>opis</strong> (maks. 1000 znaków), <strong>przedmiot</strong> (z listy Informatyka, Matematyka, Fizyka, Chemia, Biologia, Design, Języki, Historia, Geografia, Ekonomia lub Inne), <strong>trudność</strong>, <strong>język kursu</strong> (CZ, EN, DE, SK lub PL) oraz <strong>datę zamknięcia</strong> (po 30 dniach od zamknięcia kurs zostanie automatycznie usunięty).</li>
        <li>Opcjonalnie dodaj <strong>obrazek podglądu</strong> (własny plik do 5 MB lub link do obrazka). Bez niego użyty zostanie domyślny motyw Think different Academy.</li>
        <li>Zapisz. Kurs od razu pojawi się w katalogu, a w jego aktualnościach powstanie pierwszy wpis.</li>
      </ol>
      <p>Przy kursie odwiedzający widzą Twoje imię z profilu (jeśli nie jest jeszcze ustawione, widoczny jest login).</p>`],
      ['Jak edytować kurs oraz zarządzać materiałami, quizami i aktualnościami?',
        `<p>W <strong>Dashboardzie</strong> kliknij <strong>Edytuj</strong> przy swoim kursie. Otworzy się czytelne okno z czterema zakładkami:</p>
      <ul>
        <li><strong>Dane kursu</strong> – edycja nazwy, opisu, przedmiotu, trudności, języka, daty zamknięcia i obrazka podglądu,</li>
        <li><strong>Materiały</strong> – dodawanie plików i linków, ich edycja i usuwanie,</li>
        <li><strong>Quizy</strong> – tworzenie i edycja quizów oraz przycisk <strong>Wyniki</strong> (skuteczność pytań i lista zgłoszeń),</li>
        <li><strong>Kanał informacyjny</strong> – pisanie, edycja i usuwanie ogłoszeń dla uczniów.</li>
      </ul>
      <p>Na każdej zakładce na dole znajdziesz przycisk <strong>Zapisz zmiany</strong>, który zapisuje zmiany i zamyka okno.</p>`],
      ['Czy mogę edytować lub usuwać kursy innych prowadzących?',
        `<p>Nie. Każdy prowadzący zarządza <strong>wyłącznie własnymi kursami</strong> wraz z ich materiałami, quizami, aktualnościami i recenzjami. Cudze kursy możesz przeglądać tak samo jak inni odwiedzający.</p>`],
      ['Co stanie się z materiałami i quizami po usunięciu kursu?',
        `<p>Usuwane jest wszystko, co należy do kursu: <strong>materiały, quizy wraz z wynikami, aktualności i recenzje</strong>. Tej operacji nie można cofnąć. Jeśli chcesz tylko zakończyć kurs, lepiej ustawić wcześniejszą datę zamknięcia.</p>`],
      ['Jak utworzyć quiz?',
        `<p>W oknie edycji kursu przejdź do zakładki <strong>Quizy</strong> i kliknij <strong>+ Nowy quiz</strong>. Wpisz tytuł (maks. 120 znaków), dodaj pytania, dla każdego wybierz jedną lub wiele poprawnych odpowiedzi, podaj co najmniej dwie opcje, zaznacz poprawne i zapisz.</p>`],
      ['Jak długo pozostaję zalogowany/a?',
        `<p>Sesja trwa <strong>8 godzin</strong>, po czym wystarczy zalogować się ponownie. Ze względów bezpieczeństwa z jednego połączenia dozwolone jest maksymalnie <strong>10 prób logowania na minutę</strong> – jeśli przekroczysz limit, poczekaj chwilę.</p>`],
      ['Zapomniałem/am hasła. Co zrobić?',
        `<p>Resetowanie hasła bezpośrednio na stronie nie jest jeszcze dostępne. Skontaktuj się z administratorem portalu, który pomoże odzyskać dostęp do konta.</p>`],
    ]
  },
  technika: {
    title: 'Prywatność i bezpieczeństwo', items: [
      ['Czy strona zapisuje moje dane lub ustawienia?',
        `<p>Jeśli uczysz się jako gość, nie potrzebujesz konta ani logowania. Twoja przeglądarka zapamiętuje tylko lokalnie wygodne ustawienia: wybrany język, tryb jasny lub ciemny, widok siatki/listy, ulubione kursy oraz informację, który kurs już oceniłeś/aś.</p>
      <p>Dopiero po <strong>zalogowaniu prowadzącego</strong> przeglądarka tymczasowo zapamiętuje logowanie (na 8 godzin), aby nie wylogowywać Cię podczas przechodzenia między stronami.</p>`],
      ['Jakie dane o mnie przechowuje portal?',
        `<p><strong>Uczniowie:</strong> nie musisz podawać żadnych danych osobowych. Quizy i recenzje bez wypełnienia opcjonalnego imienia (maks. 40 znaków) są anonimowe; jeśli je wpiszesz, pojawi się tylko przy danym zgłoszeniu lub recenzji. Ulubione kursy i ustawienia wyglądu zostają wyłącznie w Twojej przeglądarce.</p>
      <p><strong>Prowadzący:</strong> login, data rejestracji, chronione hasło oraz dobrowolne informacje podane w profilu (imię, tekst „o mnie”, ewentualne zdjęcie). Portal nie wymaga e-maila ani numeru telefonu.</p>`],
      ['Czy korzystanie z portalu jest bezpieczne?',
        `<p>Tak. Hasła prowadzących nie są zapisywane w czytelnej postaci, wpisy i recenzje są chronione przed szkodliwą treścią, a edytować lub usuwać kurs może zawsze tylko zalogowany autor tego kursu.</p>
      <p>Mimo to zalecamy nie udostępniać w recenzjach ani wpisach prywatnych danych kontaktowych i zachować ostrożność przy linkach zewnętrznych prowadzących poza portal.</p>`],
      ['Dlaczego czasem zmiany się nie zapisały albo kurs zniknął?',
        `<p>Najczęstsze przyczyny są dwie: zamknięty kurs jest automatycznie usuwany <strong>30 dni</strong> po dacie zamknięcia albo doszło do konserwacji lub restartu portalu, po którym mogą zostać przywrócone domyślne kursy przykładowe. W razie wątpliwości odśwież stronę lub zapytaj prowadzącego.</p>`],
      ['Znalazłem/am błąd albo mam pomysł na ulepszenie. Komu to zgłosić?',
        `<p>Ucieszy nas każda opinia. Napisz do zespołu <strong>Jesterky</strong> albo do prowadzącego dany kurs. Zgłaszając błąd, podaj proszę, na której stronie się pojawił i co wtedy robiłeś/aś, abyśmy mogli szybko go naprawić.</p>`],
    ]
  },
});
