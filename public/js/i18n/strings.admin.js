/* ══════════════════════════════════════════
   i18n/strings.admin.js – správa lektora, hlášky serveru,
   automatické události kanálu a ukázková data
   Formát řádku:  česky ¦ English ¦ Deutsch ¦ Slovenčina ¦ Polski
   ══════════════════════════════════════════ */
I18N.load(`

# ── Dashboard: kurzy ──
Dashboard – správa kurzů ¦ Dashboard – course management ¦ Dashboard – Kursverwaltung ¦ Dashboard – správa kurzov ¦ Panel – zarządzanie kursami
Přihlášen jako lektor ¦ Logged in as lecturer ¦ Angemeldet als Kursleitung ¦ Prihlásený ako lektor ¦ Zalogowano jako prowadzący
. Můžete spravovat a upravovat pouze kurzy, které jste sami vytvořili. ¦ . You can manage and edit only the courses you created yourself. ¦ . Sie können nur Kurse verwalten und bearbeiten, die Sie selbst erstellt haben. ¦ . Môžete spravovať a upravovať iba kurzy, ktoré ste sami vytvorili. ¦ . Możesz zarządzać i edytować tylko kursy, które sam utworzyłeś.
Přidat nový kurz ¦ Add a new course ¦ Neuen Kurs hinzufügen ¦ Pridať nový kurz ¦ Dodaj nowy kurs
Lektor: ¦ Lecturer: ¦ Kursleitung: ¦ Lektor: ¦ Prowadzący:
Název kurzu * ¦ Course name * ¦ Kursname * ¦ Názov kurzu * ¦ Nazwa kursu *
Krátký popisek kurzu * ¦ Short course description * ¦ Kurze Kursbeschreibung * ¦ Krátky popis kurzu * ¦ Krótki opis kursu *
Předmět (Informatika, Matematika…) * ¦ Subject (Computer science, Mathematics…) * ¦ Fach (Informatik, Mathematik …) * ¦ Predmet (Informatika, Matematika…) * ¦ Przedmiot (Informatyka, Matematyka…) *
Zvolte obtížnost kurzu * ¦ Choose the course difficulty * ¦ Schwierigkeitsgrad des Kurses wählen * ¦ Zvoľte obtiažnosť kurzu * ¦ Wybierz poziom trudności kursu *
Jazyk kurzu * ¦ Course language * ¦ Kurssprache * ¦ Jazyk kurzu * ¦ Język kursu *
Zvolte jazyk kurzu * ¦ Choose the course language * ¦ Kurssprache wählen * ¦ Zvoľte jazyk kurzu * ¦ Wybierz język kursu *
Datum uzavření kurzu * ¦ Course closing date * ¦ Abschlussdatum des Kurses * ¦ Dátum uzavretia kurzu * ¦ Data zamknięcia kursu *
dd. mm. rrrr ¦ dd/mm/yyyy ¦ TT.MM.JJJJ ¦ dd. mm. rrrr ¦ dd.mm.rrrr
Vybrat datum ¦ Select date ¦ Datum wählen ¦ Vybrať dátum ¦ Wybierz datę
Zadejte prosím platné datum uzavření kurzu. ¦ Please enter a valid course closing date. ¦ Bitte geben Sie ein gültiges Abschlussdatum des Kurses ein. ¦ Zadajte, prosím, platný dátum uzavretia kurzu. ¦ Podaj prawidłową datę zamknięcia kursu.
Po 30 dnech od uzavření bude kurz automaticky smazán z databáze. ¦ The course will be automatically deleted from the database 30 days after closing. ¦ 30 Tage nach dem Abschluss wird der Kurs automatisch aus der Datenbank gelöscht. ¦ Po 30 dňoch od uzavretia bude kurz automaticky zmazaný z databázy. ¦ Po 30 dniach od zamknięcia kurs zostanie automatycznie usunięty z bazy danych.
Náhledový obrázek kurzu (nepovinné) ¦ Course preview image (optional) ¦ Vorschaubild des Kurses (optional) ¦ Náhľadový obrázok kurzu (nepovinné) ¦ Obraz podglądu kursu (opcjonalnie)
Nebo vložte URL adresu obrázku ¦ Or paste the image URL ¦ Oder fügen Sie die URL des Bildes ein ¦ Alebo vložte URL adresu obrázka ¦ Lub wklej adres URL obrazu
Náhled ¦ Preview ¦ Vorschau ¦ Náhľad ¦ Podgląd
Náhled obrázku ¦ Image preview ¦ Bildvorschau ¦ Náhľad obrázka ¦ Podgląd obrazu
Odebrat ¦ Remove ¦ Entfernen ¦ Odstrániť ¦ Usuń
Přidat kurz ¦ Add course ¦ Kurs hinzufügen ¦ Pridať kurz ¦ Dodaj kurs
Zrušit úpravu ¦ Cancel editing ¦ Bearbeitung abbrechen ¦ Zrušiť úpravu ¦ Anuluj edycję
Načítám náhled… ¦ Loading preview… ¦ Vorschau wird geladen… ¦ Načítavam náhľad… ¦ Wczytywanie podglądu…
Obrázek z URL adresy ¦ Image from URL ¦ Bild von der URL ¦ Obrázok z URL adresy ¦ Obraz z adresu URL
Obrázek z této URL se nepodařilo načíst (zkontrolujte odkaz) ¦ The image from this URL could not be loaded (check the link) ¦ Das Bild von dieser URL konnte nicht geladen werden (Link prüfen) ¦ Obrázok z tejto URL sa nepodarilo načítať (skontrolujte odkaz) ¦ Nie udało się wczytać obrazu z tego adresu URL (sprawdź link)
Aktuální náhled kurzu ¦ Current course preview ¦ Aktuelle Kursvorschau ¦ Aktuálny náhľad kurzu ¦ Aktualny podgląd kursu
Vybrán soubor: {0} ¦ Selected file: {0} ¦ Ausgewählte Datei: {0} ¦ Vybraný súbor: {0} ¦ Wybrany plik: {0}
Vybrat soubor ¦ Choose file ¦ Datei auswählen ¦ Vybrať súbor ¦ Wybierz plik
Žádný soubor nevybrán ¦ No file chosen ¦ Keine Datei ausgewählt ¦ Nie je vybratý žiadny súbor ¦ Nie wybrano pliku
Materiály a kvízy ¦ Materials and quizzes ¦ Materialien und Quizze ¦ Materiály a kvízy ¦ Materiały i quizy
Zobrazit detail ¦ Show details ¦ Details anzeigen ¦ Zobraziť detail ¦ Pokaż szczegóły
Kurz jiného lektora ¦ Another lecturer's course ¦ Kurs einer anderen Kursleitung ¦ Kurz iného lektora ¦ Kurs innego prowadzącego
Zatím žádné kurzy. ¦ No courses yet. ¦ Noch keine Kurse. ¦ Zatiaľ žiadne kurzy. ¦ Na razie brak kursów.
Upravit kurz ¦ Edit course ¦ Kurs bearbeiten ¦ Upraviť kurz ¦ Edytuj kurs
Opravdu smazat kurz "{0}"? ¦ Really delete the course "{0}"? ¦ Den Kurs „{0}“ wirklich löschen? ¦ Naozaj zmazať kurz „{0}“? ¦ Na pewno usunąć kurs „{0}”?
Nemáte oprávnění smazat tento kurz. ¦ You do not have permission to delete this course. ¦ Sie haben keine Berechtigung, diesen Kurs zu löschen. ¦ Nemáte oprávnenie zmazať tento kurz. ¦ Nie masz uprawnień do usunięcia tego kursu.
Nemáte oprávnění upravovat tento kurz. ¦ You do not have permission to edit this course. ¦ Sie haben keine Berechtigung, diesen Kurs zu bearbeiten. ¦ Nemáte oprávnenie upravovať tento kurz. ¦ Nie masz uprawnień do edycji tego kursu.
Vyplňte prosím všechna povinná pole: název, popisek, předmět, obtížnost, jazyk a datum uzavření. ¦ Please fill in all required fields: name, description, subject, difficulty, language and closing date. ¦ Bitte füllen Sie alle Pflichtfelder aus: Name, Beschreibung, Fach, Schwierigkeitsgrad, Sprache und Abschlussdatum. ¦ Vyplňte, prosím, všetky povinné polia: názov, popis, predmet, obtiažnosť, jazyk a dátum uzavretia. ¦ Wypełnij proszę wszystkie wymagane pola: nazwę, opis, przedmiot, poziom trudności, język i datę zamknięcia.
Ukládám… ¦ Saving… ¦ Wird gespeichert… ¦ Ukladám… ¦ Zapisywanie…
Uložení se nezdařilo. ¦ Saving failed. ¦ Das Speichern ist fehlgeschlagen. ¦ Uloženie sa nepodarilo. ¦ Zapis się nie powiódł.
Chyba spojení se serverem. ¦ Connection error with the server. ¦ Verbindungsfehler zum Server. ¦ Chyba spojenia so serverom. ¦ Błąd połączenia z serwerem.

# ── Dashboard: materiály jednoho kurzu ──
Zpět na správu kurzů ¦ Back to course management ¦ Zurück zur Kursverwaltung ¦ Späť na správu kurzov ¦ Wróć do zarządzania kursami
{0} – materiály a kvízy ¦ {0} – materials and quizzes ¦ {0} – Materialien und Quizze ¦ {0} – materiály a kvízy ¦ {0} – materiały i quizy
Přidávejte soubory, odkazy a kvízy, upravujte je nebo mažte. Studenti je uvidí v detailu kurzu (nejnovější nahoře). ¦ Add files, links and quizzes, edit or delete them. Students will see them on the course page (newest first). ¦ Fügen Sie Dateien, Links und Quizze hinzu, bearbeiten oder löschen Sie sie. Lernende sehen sie auf der Kursseite (neueste zuerst). ¦ Pridávajte súbory, odkazy a kvízy, upravujte ich alebo mažte. Študenti ich uvidia v detaile kurzu (najnovšie hore). ¦ Dodawaj pliki, linki i quizy, edytuj je lub usuwaj. Uczniowie zobaczą je na stronie kursu (najnowsze na górze).
Prohlížení materiálů a kvízů kurzu. Studenti je uvidí v detailu kurzu (nejnovější nahoře). ¦ Browsing the course materials and quizzes. Students will see them on the course page (newest first). ¦ Ansicht der Materialien und Quizze des Kurses. Lernende sehen sie auf der Kursseite (neueste zuerst). ¦ Prehliadanie materiálov a kvízov kurzu. Študenti ich uvidia v detaile kurzu (najnovšie hore). ¦ Przeglądanie materiałów i quizów kursu. Uczniowie zobaczą je na stronie kursu (najnowsze na górze).
Tento kurz vytvořil lektor {0}. ¦ This course was created by lecturer {0}. ¦ Dieser Kurs wurde von der Kursleitung {0} erstellt. ¦ Tento kurz vytvoril lektor {0}. ¦ Ten kurs utworzył prowadzący {0}.
jiný lektor ¦ another lecturer ¦ eine andere Kursleitung ¦ iný lektor ¦ inny prowadzący
Materiály, kvízy a příspěvky může přidávat, upravovat a mazat pouze autor kurzu. ¦ Only the author of the course can add, edit and delete materials, quizzes and posts. ¦ Materialien, Quizze und Beiträge können nur vom Autor des Kurses hinzugefügt, bearbeitet und gelöscht werden. ¦ Materiály, kvízy a príspevky môže pridávať, upravovať a mazať iba autor kurzu. ¦ Materiały, quizy i wpisy może dodawać, edytować i usuwać tylko autor kursu.
Přidat materiál ¦ Add material ¦ Material hinzufügen ¦ Pridať materiál ¦ Dodaj materiał
Název ¦ Name ¦ Name ¦ Názov ¦ Nazwa
Krátký popis ¦ Short description ¦ Kurze Beschreibung ¦ Krátky popis ¦ Krótki opis
Povolené: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB). ¦ Allowed: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB). ¦ Erlaubt: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB). ¦ Povolené: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB). ¦ Dozwolone: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (maks. 30 MB).
Informační kanál kurzu ¦ Course news feed ¦ Infokanal des Kurses ¦ Informačný kanál kurzu ¦ Kanał informacyjny kursu
Příspěvky vidí účastníci okamžitě. Nový materiál a kvíz se do kanálu přidají automaticky. ¦ Participants see posts immediately. New materials and quizzes are added to the feed automatically. ¦ Die Teilnehmer sehen Beiträge sofort. Neue Materialien und Quizze werden automatisch im Kanal ergänzt. ¦ Príspevky vidia účastníci okamžite. Nový materiál a kvíz sa do kanála pridajú automaticky. ¦ Uczestnicy widzą wpisy natychmiast. Nowy materiał i quiz są dodawane do kanału automatycznie.
Zatím žádné materiály. ¦ No materials yet. ¦ Noch keine Materialien. ¦ Zatiaľ žiadne materiály. ¦ Na razie brak materiałów.
Upravit materiál ¦ Edit material ¦ Material bearbeiten ¦ Upraviť materiál ¦ Edytuj materiał
Aktuální soubor: {0}. Vyberte nový jen pokud ho chcete nahradit. ¦ Current file: {0}. Select a new one only if you want to replace it. ¦ Aktuelle Datei: {0}. Wählen Sie nur dann eine neue, wenn Sie sie ersetzen möchten. ¦ Aktuálny súbor: {0}. Vyberte nový, len ak ho chcete nahradiť. ¦ Bieżący plik: {0}. Wybierz nowy tylko wtedy, gdy chcesz go zastąpić.
Opravdu smazat materiál? ¦ Really delete the material? ¦ Material wirklich löschen? ¦ Naozaj zmazať materiál? ¦ Na pewno usunąć materiał?
Název je povinný. ¦ The name is required. ¦ Der Name ist erforderlich. ¦ Názov je povinný. ¦ Nazwa jest wymagana.
Krátký popis je povinný. ¦ A short description is required. ¦ Eine kurze Beschreibung ist erforderlich. ¦ Krátky popis je povinný. ¦ Krótki opis jest wymagany.
Vyberte soubor k nahrání. ¦ Select a file to upload. ¦ Wählen Sie eine Datei zum Hochladen aus. ¦ Vyberte súbor na nahranie. ¦ Wybierz plik do przesłania.
Nepodporovaný formát souboru. ¦ Unsupported file format. ¦ Nicht unterstütztes Dateiformat. ¦ Nepodporovaný formát súboru. ¦ Nieobsługiwany format pliku.
Soubor je příliš velký (max. 30 MB). ¦ The file is too large (max. 30 MB). ¦ Die Datei ist zu groß (max. 30 MB). ¦ Súbor je príliš veľký (max. 30 MB). ¦ Plik jest za duży (maks. 30 MB).
Soubor je prázdný. ¦ The file is empty. ¦ Die Datei ist leer. ¦ Súbor je prázdny. ¦ Plik jest pusty.
Adresa (URL) je povinná. ¦ The address (URL) is required. ¦ Die Adresse (URL) ist erforderlich. ¦ Adresa (URL) je povinná. ¦ Adres (URL) jest wymagany.
Zadejte platnou adresu začínající http:// nebo https://. ¦ Enter a valid address starting with http:// or https://. ¦ Geben Sie eine gültige Adresse ein, die mit http:// oder https:// beginnt. ¦ Zadajte platnú adresu začínajúcu http:// alebo https://. ¦ Podaj prawidłowy adres zaczynający się od http:// lub https://.
Nemáte oprávnění spravovat materiály tohoto kurzu. ¦ You do not have permission to manage the materials of this course. ¦ Sie haben keine Berechtigung, die Materialien dieses Kurses zu verwalten. ¦ Nemáte oprávnenie spravovať materiály tohto kurzu. ¦ Nie masz uprawnień do zarządzania materiałami tego kursu.

# ── Dashboard: editor kvízů ──
Nový kvíz ¦ New quiz ¦ Neues Quiz ¦ Nový kvíz ¦ Nowy quiz
Upravit kvíz ¦ Edit quiz ¦ Quiz bearbeiten ¦ Upraviť kvíz ¦ Edytuj quiz
Název kvízu ¦ Quiz title ¦ Titel des Quiz ¦ Názov kvízu ¦ Tytuł quizu
Otázka {0} ¦ Question {0} ¦ Frage {0} ¦ Otázka {0} ¦ Pytanie {0}
Typ otázky ¦ Question type ¦ Fragetyp ¦ Typ otázky ¦ Typ pytania
Jedna správná odpověď ¦ One correct answer ¦ Eine richtige Antwort ¦ Jedna správna odpoveď ¦ Jedna poprawna odpowiedź
Více správných odpovědí ¦ Several correct answers ¦ Mehrere richtige Antworten ¦ Viac správnych odpovedí ¦ Kilka poprawnych odpowiedzi
Odebrat otázku ¦ Remove question ¦ Frage entfernen ¦ Odstrániť otázku ¦ Usuń pytanie
Text otázky ¦ Question text ¦ Fragetext ¦ Text otázky ¦ Treść pytania
Zaškrtněte všechny správné možnosti. ¦ Tick all the correct options. ¦ Haken Sie alle richtigen Optionen an. ¦ Zaškrtnite všetky správne možnosti. ¦ Zaznacz wszystkie poprawne opcje.
Označte jednu správnou možnost. ¦ Mark one correct option. ¦ Markieren Sie eine richtige Option. ¦ Označte jednu správnu možnosť. ¦ Zaznacz jedną poprawną opcję.
Možnost {0} ¦ Option {0} ¦ Option {0} ¦ Možnosť {0} ¦ Opcja {0}
Odebrat možnost ¦ Remove option ¦ Option entfernen ¦ Odstrániť možnosť ¦ Usuń opcję
Přidat možnost ¦ Add option ¦ Option hinzufügen ¦ Pridať možnosť ¦ Dodaj opcję
Přidat otázku ¦ Add question ¦ Frage hinzufügen ¦ Pridať otázku ¦ Dodaj pytanie
Uložit kvíz ¦ Save quiz ¦ Quiz speichern ¦ Uložiť kvíz ¦ Zapisz quiz
Název kvízu je povinný. ¦ The quiz title is required. ¦ Der Titel des Quiz ist erforderlich. ¦ Názov kvízu je povinný. ¦ Tytuł quizu jest wymagany.
Přidejte alespoň jednu otázku. ¦ Add at least one question. ¦ Fügen Sie mindestens eine Frage hinzu. ¦ Pridajte aspoň jednu otázku. ¦ Dodaj co najmniej jedno pytanie.
Otázka {0}: {1} ¦ Question {0}: {1} ¦ Frage {0}: {1} ¦ Otázka {0}: {1} ¦ Pytanie {0}: {1}
vyplňte text otázky. ¦ fill in the question text. ¦ füllen Sie den Fragetext aus. ¦ vyplňte text otázky. ¦ wypełnij treść pytania.
vyplňte všechny možnosti (nebo prázdné odeberte). ¦ fill in all options (or remove the empty ones). ¦ füllen Sie alle Optionen aus (oder entfernen Sie leere). ¦ vyplňte všetky možnosti (alebo prázdne odstráňte). ¦ wypełnij wszystkie opcje (lub usuń puste).
označte správnou odpověď. ¦ mark the correct answer. ¦ markieren Sie die richtige Antwort. ¦ označte správnu odpoveď. ¦ zaznacz poprawną odpowiedź.
Opravdu odebrat tuto otázku? ¦ Really remove this question? ¦ Diese Frage wirklich entfernen? ¦ Naozaj odstrániť túto otázku? ¦ Na pewno usunąć to pytanie?
Opravdu smazat kvíz? Smažou se i všechny jeho výsledky. ¦ Really delete the quiz? All its results will be deleted too. ¦ Quiz wirklich löschen? Alle Ergebnisse werden ebenfalls gelöscht. ¦ Naozaj zmazať kvíz? Zmažú sa aj všetky jeho výsledky. ¦ Na pewno usunąć quiz? Usunięte zostaną również wszystkie jego wyniki.

# ── Dashboard: seznam kvízů a výsledky ──
Kvízy se studentům zobrazují v detailu kurzu, nejnovější nahoře. Kvíz obsahuje otázky s jednou nebo více správnými odpověďmi. ¦ Quizzes are shown to students on the course page, newest first. A quiz contains questions with one or more correct answers. ¦ Quizze werden den Lernenden auf der Kursseite angezeigt, die neuesten zuerst. Ein Quiz enthält Fragen mit einer oder mehreren richtigen Antworten. ¦ Kvízy sa študentom zobrazujú v detaile kurzu, najnovšie hore. Kvíz obsahuje otázky s jednou alebo viacerými správnymi odpoveďami. ¦ Quizy są wyświetlane uczniom na stronie kursu, najnowsze na górze. Quiz zawiera pytania z jedną lub kilkoma poprawnymi odpowiedziami.
Nový kvíz ¦ New quiz ¦ Neues Quiz ¦ Nový kvíz ¦ Nowy quiz
Výsledky ¦ Results ¦ Ergebnisse ¦ Výsledky ¦ Wyniki
Skrýt výsledky ¦ Hide results ¦ Ergebnisse ausblenden ¦ Skryť výsledky ¦ Ukryj wyniki
Načítám výsledky… ¦ Loading results… ¦ Ergebnisse werden geladen… ¦ Načítavam výsledky… ¦ Wczytywanie wyników…
Výsledky se nepodařilo načíst. ¦ The results could not be loaded. ¦ Die Ergebnisse konnten nicht geladen werden. ¦ Výsledky sa nepodarilo načítať. ¦ Nie udało się wczytać wyników.
Kvíz zatím nikdo nevyplnil. ¦ Nobody has completed this quiz yet. ¦ Dieses Quiz hat noch niemand ausgefüllt. ¦ Kvíz zatiaľ nikto nevyplnil. ¦ Nikt jeszcze nie wypełnił tego quizu.
· průměrná úspěšnost {0} % ¦ · average success rate {0}% ¦ · durchschnittliche Erfolgsquote {0} % ¦ · priemerná úspešnosť {0} % ¦ · średnia skuteczność {0}%
Jméno se zobrazuje jen tehdy, pokud jej uživatel při odevzdání vyplnil. ¦ The name is shown only if the user entered it on submission. ¦ Der Name wird nur angezeigt, wenn die Person ihn bei der Abgabe angegeben hat. ¦ Meno sa zobrazuje len vtedy, ak ho používateľ pri odovzdaní vyplnil. ¦ Imię jest wyświetlane tylko wtedy, gdy użytkownik podał je przy przesyłaniu.
Úspěšnost otázek ¦ Success rate per question ¦ Erfolgsquote pro Frage ¦ Úspešnosť otázok ¦ Skuteczność pytań
Otázka ¦ Question ¦ Frage ¦ Otázka ¦ Pytanie
Jednotlivá odevzdání (od nejnovějšího) ¦ Individual submissions (newest first) ¦ Einzelne Abgaben (neueste zuerst) ¦ Jednotlivé odovzdania (od najnovšieho) ¦ Poszczególne przesłania (od najnowszego)
Odevzdáno ¦ Submitted ¦ Abgegeben ¦ Odovzdané ¦ Przesłano
Skóre ¦ Score ¦ Punktzahl ¦ Skóre ¦ Wynik

# ── Hlášky ze serveru (API zůstává česky, překládá se při zobrazení) ──
Špatné přihlašovací údaje ¦ Incorrect login details ¦ Falsche Anmeldedaten ¦ Nesprávne prihlasovacie údaje ¦ Nieprawidłowe dane logowania
Přihlašovací jméno: ¦ Login name: ¦ Anmeldename: ¦ Prihlasovacie meno: ¦ Nazwa logowania:
Zadejte přihlašovací jméno a heslo ¦ Enter a login name and password ¦ Geben Sie Anmeldename und Passwort ein ¦ Zadajte prihlasovacie meno a heslo ¦ Podaj nazwę logowania i hasło
Přihlašovací jméno musí mít {0} až {1} znaků ¦ The login name must be {0} to {1} characters long ¦ Der Anmeldename muss {0} bis {1} Zeichen lang sein ¦ Prihlasovacie meno musí mať {0} až {1} znakov ¦ Nazwa logowania musi mieć od {0} do {1} znaków
Přihlašovací jméno smí obsahovat jen písmena bez diakritiky, číslice, tečku, podtržítko a pomlčku ¦ The login name may only contain letters without diacritics, digits, dot, underscore and hyphen ¦ Der Anmeldename darf nur Buchstaben ohne Akzente, Ziffern, Punkt, Unterstrich und Bindestrich enthalten ¦ Prihlasovacie meno môže obsahovať len písmená bez diakritiky, číslice, bodku, podčiarkovník a pomlčku ¦ Nazwa logowania może zawierać tylko litery bez znaków diakrytycznych, cyfry, kropkę, podkreślenie i myślnik
Heslo musí mít {0} až {1} znaků ¦ The password must be {0} to {1} characters long ¦ Das Passwort muss {0} bis {1} Zeichen lang sein ¦ Heslo musí mať {0} až {1} znakov ¦ Hasło musi mieć od {0} do {1} znaków
Heslo nesmí být stejné jako přihlašovací jméno ¦ The password must not be the same as the login name ¦ Das Passwort darf nicht mit dem Anmeldenamen identisch sein ¦ Heslo nesmie byť rovnaké ako prihlasovacie meno ¦ Hasło nie może być takie samo jak nazwa logowania
Toto přihlašovací jméno je již obsazené ¦ This login name is already taken ¦ Dieser Anmeldename ist bereits vergeben ¦ Toto prihlasovacie meno je už obsadené ¦ Ta nazwa logowania jest już zajęta
Registrace je vypnutá ¦ Registration is switched off ¦ Die Registrierung ist deaktiviert ¦ Registrácia je vypnutá ¦ Rejestracja jest wyłączona
Příliš mnoho pokusů o registraci, zkuste to později ¦ Too many registration attempts, please try again later ¦ Zu viele Registrierungsversuche, bitte versuchen Sie es später erneut ¦ Príliš veľa pokusov o registráciu, skúste to neskôr ¦ Zbyt wiele prób rejestracji, spróbuj później
Příliš mnoho pokusů, zkuste to za chvíli ¦ Too many attempts, please try again in a moment ¦ Zu viele Versuche, bitte versuchen Sie es gleich noch einmal ¦ Príliš veľa pokusov, skúste to o chvíľu ¦ Zbyt wiele prób, spróbuj za chwilę
Příliš mnoho recenzí, zkuste to za chvíli ¦ Too many reviews, please try again in a moment ¦ Zu viele Bewertungen, bitte versuchen Sie es gleich noch einmal ¦ Príliš veľa recenzií, skúste to o chvíľu ¦ Zbyt wiele recenzji, spróbuj za chwilę
Interní chyba serveru ¦ Internal server error ¦ Interner Serverfehler ¦ Interná chyba servera ¦ Wewnętrzny błąd serwera
Požadavek je příliš velký ¦ The request is too large ¦ Die Anfrage ist zu groß ¦ Požiadavka je príliš veľká ¦ Żądanie jest zbyt duże
Neplatný JSON ¦ Invalid JSON ¦ Ungültiges JSON ¦ Neplatný JSON ¦ Nieprawidłowy JSON
Neplatné tělo požadavku ¦ Invalid request body ¦ Ungültiger Anfrageinhalt ¦ Neplatné telo požiadavky ¦ Nieprawidłowa treść żądania
Musíte být přihlášen ¦ You must be logged in ¦ Sie müssen angemeldet sein ¦ Musíte byť prihlásený ¦ Musisz być zalogowany
Lektor nenalezen ¦ Lecturer not found ¦ Kursleitung nicht gefunden ¦ Lektor nenájdený ¦ Nie znaleziono prowadzącego
Kurz nenalezen ¦ Course not found ¦ Kurs nicht gefunden ¦ Kurz sa nenašiel ¦ Nie znaleziono kursu
Materiál nenalezen ¦ Material not found ¦ Material nicht gefunden ¦ Materiál sa nenašiel ¦ Nie znaleziono materiału
Kvíz nenalezen ¦ Quiz not found ¦ Quiz nicht gefunden ¦ Kvíz sa nenašiel ¦ Nie znaleziono quizu
Otázka nenalezena ¦ Question not found ¦ Frage nicht gefunden ¦ Otázka sa nenašla ¦ Nie znaleziono pytania
Soubor nenalezen ¦ File not found ¦ Datei nicht gefunden ¦ Súbor sa nenašiel ¦ Nie znaleziono pliku
Obrázek nenalezen ¦ Image not found ¦ Bild nicht gefunden ¦ Obrázok sa nenašiel ¦ Nie znaleziono obrazu
Příspěvek nenalezen ¦ Post not found ¦ Beitrag nicht gefunden ¦ Príspevok sa nenašiel ¦ Nie znaleziono wpisu
Recenze nenalezena ¦ Review not found ¦ Bewertung nicht gefunden ¦ Recenzia sa nenašla ¦ Nie znaleziono recenzji
Pro vytvoření kurzu musíte být přihlášen ¦ You must be logged in to create a course ¦ Zum Erstellen eines Kurses müssen Sie angemeldet sein ¦ Na vytvorenie kurzu musíte byť prihlásený ¦ Aby utworzyć kurs, musisz być zalogowany
Pro úpravu kurzu musíte být přihlášen ¦ You must be logged in to edit a course ¦ Zum Bearbeiten eines Kurses müssen Sie angemeldet sein ¦ Na úpravu kurzu musíte byť prihlásený ¦ Aby edytować kurs, musisz być zalogowany
Pro smazání kurzu musíte být přihlášen ¦ You must be logged in to delete a course ¦ Zum Löschen eines Kurses müssen Sie angemeldet sein ¦ Na zmazanie kurzu musíte byť prihlásený ¦ Aby usunąć kurs, musisz być zalogowany
Tento kurz může upravit pouze lektor, který jej vytvořil ¦ Only the lecturer who created this course can edit it ¦ Dieser Kurs kann nur von der Kursleitung bearbeitet werden, die ihn erstellt hat ¦ Tento kurz môže upraviť iba lektor, ktorý ho vytvoril ¦ Ten kurs może edytować tylko prowadzący, który go utworzył
Tento kurz může smazat pouze lektor, který jej vytvořil ¦ Only the lecturer who created this course can delete it ¦ Dieser Kurs kann nur von der Kursleitung gelöscht werden, die ihn erstellt hat ¦ Tento kurz môže zmazať iba lektor, ktorý ho vytvoril ¦ Ten kurs może usunąć tylko prowadzący, który go utworzył
Kurz je již uzavřen, kvízy nelze vypracovávat ani odevzdávat. ¦ The course is closed; quizzes can no longer be taken or submitted. ¦ Der Kurs ist geschlossen, Quizze können weder bearbeitet noch abgegeben werden. ¦ Kurz je už uzavretý, kvízy sa nedajú vypracovávať ani odovzdávať. ¦ Kurs jest już zamknięty, quizów nie można wypełniać ani przesyłać.
Kurz je již uzavřen, studijní materiály nelze stahovat. ¦ The course is closed; study materials can no longer be downloaded. ¦ Der Kurs ist geschlossen, Lernmaterialien können nicht heruntergeladen werden. ¦ Kurz je už uzavretý, študijné materiály sa nedajú sťahovať. ¦ Kurs jest już zamknięty, materiałów do nauki nie można pobierać.
Název kurzu je povinný ¦ The course name is required ¦ Der Kursname ist erforderlich ¦ Názov kurzu je povinný ¦ Nazwa kursu jest wymagana
Název může mít nejvýše {0} znaků ¦ The name can have at most {0} characters ¦ Der Name darf höchstens {0} Zeichen lang sein ¦ Názov môže mať najviac {0} znakov ¦ Nazwa może mieć co najwyżej {0} znaków
Krátký popisek kurzu je povinný ¦ A short course description is required ¦ Eine kurze Kursbeschreibung ist erforderlich ¦ Krátky popis kurzu je povinný ¦ Krótki opis kursu jest wymagany
Popisek může mít nejvýše {0} znaků ¦ The description can have at most {0} characters ¦ Die Beschreibung darf höchstens {0} Zeichen lang sein ¦ Popis môže mať najviac {0} znakov ¦ Opis może mieć co najwyżej {0} znaków
Předmět kurzu je povinný ¦ The course subject is required ¦ Das Fach des Kurses ist erforderlich ¦ Predmet kurzu je povinný ¦ Przedmiot kursu jest wymagany
Předmět může mít nejvýše {0} znaků ¦ The subject can have at most {0} characters ¦ Das Fach darf höchstens {0} Zeichen lang sein ¦ Predmet môže mať najviac {0} znakov ¦ Przedmiot może mieć co najwyżej {0} znaków
Obtížnost je povinná (povolené: {0}) ¦ The difficulty is required (allowed: {0}) ¦ Der Schwierigkeitsgrad ist erforderlich (erlaubt: {0}) ¦ Obtiažnosť je povinná (povolené: {0}) ¦ Poziom trudności jest wymagany (dozwolone: {0})
Jazyk kurzu musí být jeden z povolených: {0} ¦ Course language must be one of the allowed ones: {0} ¦ Kurssprache muss eine der erlaubten sein: {0} ¦ Jazyk kurzu musí byť jeden z povolených: {0} ¦ Język kursu musi być jednym z dozwolonych: {0}
Datum uzavření je povinné ve formátu RRRR-MM-DD ¦ The closing date is required in the format YYYY-MM-DD ¦ Das Abschlussdatum ist im Format JJJJ-MM-TT erforderlich ¦ Dátum uzavretia je povinný vo formáte RRRR-MM-DD ¦ Data zamknięcia jest wymagana w formacie RRRR-MM-DD
Pole imageUrl musí být text ¦ The imageUrl field must be text ¦ Das Feld imageUrl muss Text sein ¦ Pole imageUrl musí byť text ¦ Pole imageUrl musi być tekstem
Cesta k obrázku je příliš dlouhá ¦ The image path is too long ¦ Der Bildpfad ist zu lang ¦ Cesta k obrázku je príliš dlhá ¦ Ścieżka do obrazu jest zbyt długa
Obrázek je příliš velký (max. 5 MB) ¦ The image is too large (max. 5 MB) ¦ Das Bild ist zu groß (max. 5 MB) ¦ Obrázok je príliš veľký (max. 5 MB) ¦ Obraz jest zbyt duży (maks. 5 MB)
Nepodporovaný formát obrázku. Povolené: {0} ¦ Unsupported image format. Allowed: {0} ¦ Nicht unterstütztes Bildformat. Erlaubt: {0} ¦ Nepodporovaný formát obrázka. Povolené: {0} ¦ Nieobsługiwany format obrazu. Dozwolone: {0}
Chyba při čtení dat ¦ Error while reading the data ¦ Fehler beim Lesen der Daten ¦ Chyba pri čítaní údajov ¦ Błąd podczas odczytu danych
Chybí boundary v multipart požadavku ¦ The multipart request is missing a boundary ¦ Im Multipart-Request fehlt die Boundary ¦ V multipart požiadavke chýba boundary ¦ W żądaniu multipart brakuje boundary
Neplatný multipart požadavek ¦ Invalid multipart request ¦ Ungültiger Multipart-Request ¦ Neplatná multipart požiadavka ¦ Nieprawidłowe żądanie multipart
Nahrávání bylo přerušeno ¦ The upload was interrupted ¦ Der Upload wurde unterbrochen ¦ Nahrávanie bolo prerušené ¦ Przesyłanie zostało przerwane
Lze nahrát jen jeden soubor ¦ Only one file can be uploaded ¦ Es kann nur eine Datei hochgeladen werden ¦ Nahrať sa dá len jeden súbor ¦ Można przesłać tylko jeden plik
Pole {0} je příliš dlouhé ¦ The {0} field is too long ¦ Das Feld {0} ist zu lang ¦ Pole {0} je príliš dlhé ¦ Pole {0} jest zbyt długie
Soubor je příliš velký (max. {0} MB) ¦ The file is too large (max. {0} MB) ¦ Die Datei ist zu groß (max. {0} MB) ¦ Súbor je príliš veľký (max. {0} MB) ¦ Plik jest zbyt duży (maks. {0} MB)
Soubor je prázdný ¦ The file is empty ¦ Die Datei ist leer ¦ Súbor je prázdny ¦ Plik jest pusty
Nepodporovaný formát souboru. Povolené: {0} ¦ Unsupported file format. Allowed: {0} ¦ Nicht unterstütztes Dateiformat. Erlaubt: {0} ¦ Nepodporovaný formát súboru. Povolené: {0} ¦ Nieobsługiwany format pliku. Dozwolone: {0}
Pro správu materiálů musíte být přihlášen ¦ You must be logged in to manage materials ¦ Zur Verwaltung von Materialien müssen Sie angemeldet sein ¦ Na správu materiálov musíte byť prihlásený ¦ Aby zarządzać materiałami, musisz być zalogowany
Materiály tohoto kurzu může spravovat pouze lektor, který jej vytvořil ¦ Only the lecturer who created this course can manage its materials ¦ Die Materialien dieses Kurses kann nur die Kursleitung verwalten, die ihn erstellt hat ¦ Materiály tohto kurzu môže spravovať iba lektor, ktorý ho vytvoril ¦ Materiałami tego kursu może zarządzać tylko prowadzący, który go utworzył
Pole name je povinné ¦ The name field is required ¦ Das Feld name ist erforderlich ¦ Pole name je povinné ¦ Pole name jest wymagane
Pole description musí být text ¦ The description field must be text ¦ Das Feld description muss Text sein ¦ Pole description musí byť text ¦ Pole description musi być tekstem
Pole url je povinné ¦ The url field is required ¦ Das Feld url ist erforderlich ¦ Pole url je povinné ¦ Pole url jest wymagane
Neplatná URL adresa ¦ Invalid URL ¦ Ungültige URL ¦ Neplatná URL adresa ¦ Nieprawidłowy adres URL
Neplatná URL ¦ Invalid URL ¦ Ungültige URL ¦ Neplatná URL ¦ Nieprawidłowy adres URL
URL musí začínat http:// nebo https:// ¦ The URL must start with http:// or https:// ¦ Die URL muss mit http:// oder https:// beginnen ¦ URL musí začínať http:// alebo https:// ¦ Adres URL musi zaczynać się od http:// lub https://
URL adresa je příliš dlouhá ¦ The URL is too long ¦ Die URL ist zu lang ¦ URL adresa je príliš dlhá ¦ Adres URL jest zbyt długi
Adresa není povolená ¦ The address is not allowed ¦ Die Adresse ist nicht zulässig ¦ Adresa nie je povolená ¦ Adres jest niedozwolony
Nepovolený protokol ¦ Protocol not allowed ¦ Protokoll nicht zulässig ¦ Nepovolený protokol ¦ Niedozwolony protokół
Pole type musí být "file" nebo "url" ¦ The type field must be "file" or "url" ¦ Das Feld type muss „file“ oder „url“ sein ¦ Pole type musí byť „file“ alebo „url“ ¦ Pole type musi mieć wartość „file” lub „url”
Chybí soubor (pole file) ¦ The file is missing (field file) ¦ Die Datei fehlt (Feld file) ¦ Chýba súbor (pole file) ¦ Brak pliku (pole file)
K odkazu nelze nahrát soubor ¦ A file cannot be uploaded to a link ¦ Zu einem Link kann keine Datei hochgeladen werden ¦ K odkazu sa nedá nahrať súbor ¦ Do linku nie można przesłać pliku
Typ materiálu nelze změnit ¦ The material type cannot be changed ¦ Der Materialtyp kann nicht geändert werden ¦ Typ materiálu sa nedá zmeniť ¦ Typu materiału nie można zmienić
Pro správu kvízů musíte být přihlášen ¦ You must be logged in to manage quizzes ¦ Zur Verwaltung von Quizzen müssen Sie angemeldet sein ¦ Na správu kvízov musíte byť prihlásený ¦ Aby zarządzać quizami, musisz być zalogowany
Kvízy tohoto kurzu může spravovat pouze lektor, který kurz vytvořil ¦ Only the lecturer who created the course can manage its quizzes ¦ Die Quizze dieses Kurses kann nur die Kursleitung verwalten, die den Kurs erstellt hat ¦ Kvízy tohto kurzu môže spravovať iba lektor, ktorý kurz vytvoril ¦ Quizami tego kursu może zarządzać tylko prowadzący, który utworzył kurs
Pole title je povinné ¦ The title field is required ¦ Das Feld title ist erforderlich ¦ Pole title je povinné ¦ Pole title jest wymagane
Název kvízu může mít nejvýše {0} znaků ¦ The quiz title can have at most {0} characters ¦ Der Titel des Quiz darf höchstens {0} Zeichen lang sein ¦ Názov kvízu môže mať najviac {0} znakov ¦ Tytuł quizu może mieć co najwyżej {0} znaków
Pole questions musí být pole ¦ The questions field must be an array ¦ Das Feld questions muss ein Array sein ¦ Pole questions musí byť pole ¦ Pole questions musi być tablicą
Kvíz může mít nejvýše {0} otázek ¦ A quiz can have at most {0} questions ¦ Ein Quiz darf höchstens {0} Fragen enthalten ¦ Kvíz môže mať najviac {0} otázok ¦ Quiz może mieć co najwyżej {0} pytań
Kvíz nemá žádné otázky ¦ The quiz has no questions ¦ Das Quiz hat keine Fragen ¦ Kvíz nemá žiadne otázky ¦ Quiz nie ma pytań
Pole answers musí být pole ¦ The answers field must be an array ¦ Das Feld answers muss ein Array sein ¦ Pole answers musí byť pole ¦ Pole answers musi być tablicą
Na jednu otázku lze odpovědět jen jednou ¦ A question can be answered only once ¦ Jede Frage kann nur einmal beantwortet werden ¦ Na jednu otázku sa dá odpovedať iba raz ¦ Na jedno pytanie można odpowiedzieć tylko raz
Odpověď odkazuje na neexistující otázku ¦ An answer refers to a question that does not exist ¦ Eine Antwort verweist auf eine nicht vorhandene Frage ¦ Odpoveď odkazuje na neexistujúcu otázku ¦ Odpowiedź odnosi się do nieistniejącego pytania
Neplatný výběr možností ¦ Invalid selection of options ¦ Ungültige Auswahl der Optionen ¦ Neplatný výber možností ¦ Nieprawidłowy wybór opcji
U otázky s jednou správnou odpovědí lze vybrat jen jednu možnost ¦ Only one option can be selected for a single-answer question ¦ Bei einer Frage mit einer richtigen Antwort kann nur eine Option gewählt werden ¦ Pri otázke s jednou správnou odpoveďou sa dá vybrať len jedna možnosť ¦ W pytaniu z jedną poprawną odpowiedzią można wybrać tylko jedną opcję
Otázky mají duplicitní uuid ¦ The questions have duplicate uuids ¦ Die Fragen haben doppelte UUIDs ¦ Otázky majú duplicitné uuid ¦ Pytania mają zduplikowane uuid
neplatný formát ¦ invalid format ¦ ungültiges Format ¦ neplatný formát ¦ nieprawidłowy format
neplatné uuid ¦ invalid uuid ¦ ungültige UUID ¦ neplatné uuid ¦ nieprawidłowe uuid
pole type musí být "singleChoice" nebo "multipleChoice" ¦ the type field must be "singleChoice" or "multipleChoice" ¦ das Feld type muss „singleChoice“ oder „multipleChoice“ sein ¦ pole type musí byť „singleChoice“ alebo „multipleChoice“ ¦ pole type musi mieć wartość „singleChoice” lub „multipleChoice”
text otázky je povinný ¦ the question text is required ¦ der Fragetext ist erforderlich ¦ text otázky je povinný ¦ treść pytania jest wymagana
text otázky může mít nejvýše {0} znaků ¦ the question text can have at most {0} characters ¦ der Fragetext darf höchstens {0} Zeichen lang sein ¦ text otázky môže mať najviac {0} znakov ¦ treść pytania może mieć co najwyżej {0} znaków
možnosti nesmí být prázdné ¦ options must not be empty ¦ Optionen dürfen nicht leer sein ¦ možnosti nesmú byť prázdne ¦ opcje nie mogą być puste
možnost může mít nejvýše {0} znaků ¦ an option can have at most {0} characters ¦ eine Option darf höchstens {0} Zeichen lang sein ¦ možnosť môže mať najviac {0} znakov ¦ opcja może mieć co najwyżej {0} znaków
počet možností musí být {0} až {1} ¦ the number of options must be {0} to {1} ¦ die Anzahl der Optionen muss {0} bis {1} betragen ¦ počet možností musí byť {0} až {1} ¦ liczba opcji musi wynosić od {0} do {1}
chybí správná odpověď ¦ the correct answer is missing ¦ die richtige Antwort fehlt ¦ chýba správna odpoveď ¦ brakuje poprawnej odpowiedzi
správná odpověď musí odkazovat na existující možnost ¦ the correct answer must refer to an existing option ¦ die richtige Antwort muss auf eine vorhandene Option verweisen ¦ správna odpoveď musí odkazovať na existujúcu možnosť ¦ poprawna odpowiedź musi odnosić się do istniejącej opcji
správné odpovědi se opakují ¦ the correct answers are repeated ¦ die richtigen Antworten wiederholen sich ¦ správne odpovede sa opakujú ¦ poprawne odpowiedzi się powtarzają
singleChoice musí mít právě jednu správnou odpověď ¦ singleChoice must have exactly one correct answer ¦ singleChoice muss genau eine richtige Antwort haben ¦ singleChoice musí mať práve jednu správnu odpoveď ¦ singleChoice musi mieć dokładnie jedną poprawną odpowiedź
Hodnocení musí být celé číslo od 1 do 5 ¦ The rating must be a whole number from 1 to 5 ¦ Die Bewertung muss eine ganze Zahl von 1 bis 5 sein ¦ Hodnotenie musí byť celé číslo od 1 do 5 ¦ Ocena musi być liczbą całkowitą od 1 do 5
Jméno a text recenze musí být text ¦ The name and the review text must be text ¦ Name und Bewertungstext müssen Text sein ¦ Meno a text recenzie musia byť text ¦ Imię i treść recenzji muszą być tekstem
Jméno musí být text ¦ The name must be text ¦ Der Name muss Text sein ¦ Meno musí byť text ¦ Imię musi być tekstem
Jméno může mít nejvýše {0} znaků ¦ The name can have at most {0} characters ¦ Der Name darf höchstens {0} Zeichen lang sein ¦ Meno môže mať najviac {0} znakov ¦ Imię może mieć co najwyżej {0} znaków
Text recenze může mít nejvýše {0} znaků ¦ The review text can have at most {0} characters ¦ Der Bewertungstext darf höchstens {0} Zeichen lang sein ¦ Text recenzie môže mať najviac {0} znakov ¦ Treść recenzji może mieć co najwyżej {0} znaków
Recenze v tomto kurzu může mazat pouze autor kurzu ¦ Only the author of the course can delete reviews in this course ¦ Bewertungen in diesem Kurs kann nur der Autor des Kurses löschen ¦ Recenzie v tomto kurze môže mazať iba autor kurzu ¦ Recenzje w tym kursie może usuwać tylko autor kursu
Pole message je povinné ¦ The message field is required ¦ Das Feld message ist erforderlich ¦ Pole message je povinné ¦ Pole message jest wymagane
Příspěvek může mít nejvýše {0} znaků ¦ A post can have at most {0} characters ¦ Ein Beitrag darf höchstens {0} Zeichen lang sein ¦ Príspevok môže mať najviac {0} znakov ¦ Wpis może mieć co najwyżej {0} znaków
Automatické události nelze upravovat ¦ Automatic events cannot be edited ¦ Automatische Ereignisse können nicht bearbeitet werden ¦ Automatické udalosti sa nedajú upravovať ¦ Zdarzeń automatycznych nie można edytować
Příspěvky v tomto kurzu může spravovat pouze autor kurzu ¦ Only the author of the course can manage posts in this course ¦ Beiträge in diesem Kurs kann nur der Autor des Kurses verwalten ¦ Príspevky v tomto kurze môže spravovať iba autor kurzu ¦ Wpisami w tym kursie może zarządzać tylko autor kursu

# ── Automatické události v informačním kanálu (text vzniká na serveru) ──
Byl vytvořen nový kurz: {0} ¦ A new course was created: {0} ¦ Ein neuer Kurs wurde erstellt: {0} ¦ Bol vytvorený nový kurz: {0} ¦ Utworzono nowy kurs: {0}
Byl změněn název kurzu: "{0}" ➔ "{1}" ¦ The course name was changed: "{0}" ➔ "{1}" ¦ Der Kursname wurde geändert: „{0}“ ➔ „{1}“ ¦ Bol zmenený názov kurzu: „{0}“ ➔ „{1}“ ¦ Zmieniono nazwę kursu: „{0}” ➔ „{1}”
Byl upraven popisek kurzu. ¦ The course description was edited. ¦ Die Kursbeschreibung wurde bearbeitet. ¦ Bol upravený popis kurzu. ¦ Zmieniono opis kursu.
Byl změněn předmět kurzu: "{0}" ➔ "{1}" ¦ The course subject was changed: "{0}" ➔ "{1}" ¦ Das Fach des Kurses wurde geändert: „{0}“ ➔ „{1}“ ¦ Bol zmenený predmet kurzu: „{0}“ ➔ „{1}“ ¦ Zmieniono przedmiot kursu: „{0}” ➔ „{1}”
Byla změněna obtížnost kurzu: {0} ➔ {1} ¦ The course difficulty was changed: {0} ➔ {1} ¦ Der Schwierigkeitsgrad des Kurses wurde geändert: {0} ➔ {1} ¦ Bola zmenená obtiažnosť kurzu: {0} ➔ {1} ¦ Zmieniono poziom trudności kursu: {0} ➔ {1}
Byl změněn jazyk kurzu: {0} ➔ {1} ¦ The course language was changed: {0} ➔ {1} ¦ Die Kurssprache wurde geändert: {0} ➔ {1} ¦ Bol zmenený jazyk kurzu: {0} ➔ {1} ¦ Zmieniono język kursu: {0} ➔ {1}
Byl změněn termín uzavření kurzu: {0} ➔ {1} ¦ The course closing date was changed: {0} ➔ {1} ¦ Das Abschlussdatum des Kurses wurde geändert: {0} ➔ {1} ¦ Bol zmenený termín uzavretia kurzu: {0} ➔ {1} ¦ Zmieniono termin zamknięcia kursu: {0} ➔ {1}
Byl aktualizován náhledový obrázek kurzu. ¦ The course preview image was updated. ¦ Das Vorschaubild des Kurses wurde aktualisiert. ¦ Bol aktualizovaný náhľadový obrázok kurzu. ¦ Zaktualizowano obraz podglądu kursu.
Byl přidán nový studijní materiál: {0} ¦ A new study material was added: {0} ¦ Ein neues Lernmaterial wurde hinzugefügt: {0} ¦ Bol pridaný nový študijný materiál: {0} ¦ Dodano nowy materiał do nauki: {0}
Byl upraven studijní materiál: {0} ¦ A study material was edited: {0} ¦ Ein Lernmaterial wurde bearbeitet: {0} ¦ Bol upravený študijný materiál: {0} ¦ Zmieniono materiał do nauki: {0}
Byl odebrán studijní materiál: {0} ¦ A study material was removed: {0} ¦ Ein Lernmaterial wurde entfernt: {0} ¦ Bol odstránený študijný materiál: {0} ¦ Usunięto materiał do nauki: {0}
Byl přidán nový kvíz: {0} ¦ A new quiz was added: {0} ¦ Ein neues Quiz wurde hinzugefügt: {0} ¦ Bol pridaný nový kvíz: {0} ¦ Dodano nowy quiz: {0}
Byl upraven kvíz: {0} ¦ A quiz was edited: {0} ¦ Ein Quiz wurde bearbeitet: {0} ¦ Bol upravený kvíz: {0} ¦ Zmieniono quiz: {0}
Byl odebrán kvíz: {0} ¦ A quiz was removed: {0} ¦ Ein Quiz wurde entfernt: {0} ¦ Bol odstránený kvíz: {0} ¦ Usunięto quiz: {0}
neuveden ¦ not set ¦ nicht angegeben ¦ neuvedený ¦ nie podano
neuvedena ¦ not set ¦ nicht angegeben ¦ neuvedená ¦ nie podano

# ── Profil lektora ──
Můj profil ¦ My profile ¦ Mein Profil ¦ Môj profil ¦ Mój profil
Upravit profil ¦ Edit profile ¦ Profil bearbeiten ¦ Upraviť profil ¦ Edytuj profil
Uložit profil ¦ Save profile ¦ Profil speichern ¦ Uložiť profil ¦ Zapisz profil
Profil byl uložen. ¦ Profile saved. ¦ Profil gespeichert. ¦ Profil bol uložený. ¦ Profil został zapisany.
Zatím jste o sobě nic nenapsali. ¦ You haven't written anything about yourself yet. ¦ Sie haben noch nichts über sich geschrieben. ¦ Zatiaľ ste o sebe nič nenapísali. ¦ Nic jeszcze o sobie nie napisałeś.
Profilová fotka (nepovinné) ¦ Profile photo (optional) ¦ Profilfoto (optional) ¦ Profilová fotka (nepovinné) ¦ Zdjęcie profilowe (opcjonalnie)
PNG, JPG, GIF nebo WebP, max. 5 MB. ¦ PNG, JPG, GIF or WebP, max. 5 MB. ¦ PNG, JPG, GIF oder WebP, max. 5 MB. ¦ PNG, JPG, GIF alebo WebP, max. 5 MB. ¦ PNG, JPG, GIF lub WebP, maks. 5 MB.
Odebrat současnou fotku ¦ Remove current photo ¦ Aktuelles Foto entfernen ¦ Odstrániť súčasnú fotku ¦ Usuń obecne zdjęcie
O mně ¦ About me ¦ Über mich ¦ O mne ¦ O mnie
Napište pár vět o sobě, svém oboru a výuce… ¦ Write a few sentences about yourself, your field and your teaching… ¦ Schreiben Sie ein paar Sätze über sich, Ihr Fachgebiet und Ihre Lehre … ¦ Napíšte pár viet o sebe, svojom odbore a výučbe… ¦ Napisz kilka zdań o sobie, swojej dziedzinie i nauczaniu…
Soubor musí být obrázek PNG, JPG, GIF nebo WebP. ¦ The file must be a PNG, JPG, GIF or WebP image. ¦ Die Datei muss ein PNG-, JPG-, GIF- oder WebP-Bild sein. ¦ Súbor musí byť obrázok PNG, JPG, GIF alebo WebP. ¦ Plik musi być obrazem PNG, JPG, GIF lub WebP.
Fotka je příliš velká (max. {0} MB) ¦ The photo is too large (max. {0} MB) ¦ Das Foto ist zu groß (max. {0} MB) ¦ Fotka je príliš veľká (max. {0} MB) ¦ Zdjęcie jest zbyt duże (maks. {0} MB)
Fotka je příliš velká (max. {0} MB). ¦ The photo is too large (max. {0} MB). ¦ Das Foto ist zu groß (max. {0} MB). ¦ Fotka je príliš veľká (max. {0} MB). ¦ Zdjęcie jest zbyt duże (maks. {0} MB).
Neplatné jméno ¦ Invalid name ¦ Ungültiger Name ¦ Neplatné meno ¦ Nieprawidłowa nazwa
Jméno může mít nejvýše {0} znaků ¦ The name can have at most {0} characters ¦ Der Name darf höchstens {0} Zeichen haben ¦ Meno môže mať najviac {0} znakov ¦ Nazwa może mieć co najwyżej {0} znaków
Neplatný popis ¦ Invalid description ¦ Ungültige Beschreibung ¦ Neplatný popis ¦ Nieprawidłowy opis
Popis může mít nejvýše {0} znaků ¦ The description can have at most {0} characters ¦ Die Beschreibung darf höchstens {0} Zeichen haben ¦ Popis môže mať najviac {0} znakov ¦ Opis może mieć co najwyżej {0} znaków
Nepodporovaný formát fotky. Povolené: {0} ¦ Unsupported photo format. Allowed: {0} ¦ Nicht unterstütztes Fotoformat. Erlaubt: {0} ¦ Nepodporovaný formát fotky. Povolené: {0} ¦ Nieobsługiwany format zdjęcia. Dozwolone: {0}
Soubor není platný obrázek ¦ The file is not a valid image ¦ Die Datei ist kein gültiges Bild ¦ Súbor nie je platný obrázok ¦ Plik nie jest prawidłowym obrazem

# ── Okénko o lektorovi ──
O lektorovi ¦ About the lecturer ¦ Über die Kursleitung ¦ O lektorovi ¦ O prowadzącym
Lektor zatím o sobě nic nenapsal. ¦ The lecturer hasn't written anything about themselves yet. ¦ Die Kursleitung hat noch nichts über sich geschrieben. ¦ Lektor zatiaľ o sebe nič nenapísal. ¦ Prowadzący nic jeszcze o sobie nie napisał.

# ── Dashboard: přehled a stránka kurzu ──
Údaje o kurzu ¦ Course details ¦ Kursdetails ¦ Údaje o kurze ¦ Dane kursu
Po vytvoření kurzu do něj můžete přidat materiály a kvízy. ¦ After you create the course, you can add materials and quizzes to it. ¦ Nach dem Erstellen des Kurses können Sie Materialien und Quizze hinzufügen. ¦ Po vytvorení kurzu do neho môžete pridať materiály a kvízy. ¦ Po utworzeniu kursu możesz dodać do niego materiały i quizy.
Změny byly uloženy. ¦ Changes saved. ¦ Änderungen gespeichert. ¦ Zmeny boli uložené. ¦ Zmiany zostały zapisane.

# ── Okno úprav kurzu ──
Materiály ¦ Materials ¦ Materialien ¦ Materiály ¦ Materiały
Informační kanál ¦ Information feed ¦ Infokanal ¦ Informačný kanál ¦ Kanał informacyjny
Údaje o kurzu může upravovat jen jeho autor. ¦ Only the author can edit the course details. ¦ Die Kursdaten kann nur der Autor bearbeiten. ¦ Údaje o kurze môže upravovať iba jeho autor. ¦ Dane kursu może edytować tylko jego autor.

Zatím nemáte žádné vlastní kurzy. ¦ You don't have any courses of your own yet. ¦ Sie haben noch keine eigenen Kurse. ¦ Zatiaľ nemáte žiadne vlastné kurzy. ¦ Nie masz jeszcze własnych kursów.

# ── Obecné vzory ──
{0}. {1} ¦ {0}. {1} ¦ {0}. {1} ¦ {0}. {1} ¦ {0}. {1}

`);
