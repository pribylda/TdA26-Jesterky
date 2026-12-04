/* i18n/faq.de.js – FAQ auf Deutsch (gleiche Reihenfolge wie FAQ in views/faq.js) */
I18N.addFaq('de', {
  zaciname: { title: 'Erste Schritte', items: [
    ['Was ist die Think different Academy und wofür dient diese Website?',
     `<p>Die Think different Academy ist eine gemeinnützige Organisation, die kritisches und kreatives Denken fördert. Diese Website ist ihr Lernportal: An einem Ort finden Sie <strong>Kurse</strong>, <strong>Lernmaterialien</strong>, <strong>Quizze</strong>, einen <strong>Infokanal</strong> mit aktuellen Nachrichten der Kursleitung sowie <strong>Bewertungen und Rezensionen</strong>.</p>
      <p>Das Ziel ist modernes, interaktives Lernen ohne mühsames Durcharbeiten langer Fachtexte.</p>`],
    ['Muss ich mich registrieren oder anmelden, um zu lernen?',
     `<p><strong>Nein.</strong> Kurse, Materialien, Quizze und der Infokanal sind für alle ohne Anmeldung und ohne Konto zugänglich. Sie geben nirgends E-Mail-Adresse oder Passwort ein.</p>
      <p>Die Anmeldung ist nur für <strong>Kursleitungen</strong> gedacht, die Kurse erstellen und verwalten. Wenn Sie Kurse erstellen möchten, können Sie sich <a href="/register" data-link>als Kursleitung registrieren</a>.</p>`],
    ['Kostet die Nutzung etwas?',
     `<p>Die Anwendung enthält keine Zahlungen, Abonnements oder Werbung. Die Think different Academy ist eine gemeinnützige Organisation und das Portal ist als frei zugänglich gedacht.</p>`],
    ['Wie beginne ich mit meinem ersten Kurs?',
     `<ol>
        <li>Klicken Sie in der oberen Leiste auf <strong>Kurse</strong> (oder auf der Startseite auf <em>Kurse entdecken</em> bzw. auf eine beliebige Fach- oder Stufenkachel).</li>
        <li>Wählen Sie einen Kurs, der Sie interessiert. Vorschau, Name, Beschreibung, Fach, Bewertung und Schwierigkeitsstufe helfen Ihnen dabei.</li>
        <li>Auf der Kursseite finden Sie eine Übersicht der wichtigsten Angaben (Name der Kursleitung, Fach, Schwierigkeit, Sprache, Abschlussdatum und Status), Schaltflächen für die Schnellnavigation sowie die <strong>Lernmaterialien</strong>, <strong>Quizze</strong>, das Feld <strong>Über die Kursleitung</strong>, <strong>Neuigkeiten im Kurs</strong> und <strong>Kursbewertungen</strong>.</li>
      </ol>
      <p>Wenn Sie sich bei Ihrem Niveau nicht sicher sind, beginnen Sie mit einem Kurs der Stufe <em>Anfänger</em> oder <em>Leicht</em>.</p>`],
    ['Auf welchen Geräten und in welchen Browsern funktioniert die Website?',
     `<p>Die Website ist responsiv und wurde in Chrome auf dem Smartphone (375 px Breite), dem Tablet (768 px) und dem Computer (1366 px) getestet. Auf schmalen Bildschirmen (bis 768 px) wird die Navigation zu einer <strong>Menü-Schaltfläche (☰)</strong>, die die Links unter der Leiste aufklappt, die Filter auf der Kursseite erscheinen über der Liste und in den Kursdetails wandern die Bewertungen ganz nach unten, sodass Sie nicht seitwärts scrollen müssen.</p>
      <p>Es wird modernes JavaScript ohne Zusatzprogramme verwendet, deshalb empfehlen wir eine aktuelle Version von Chrome, Edge, Firefox oder Safari.</p>`],
    ['Wie wechsle ich die Sprache der Website oder zwischen hellem und dunklem Modus?',
     `<p>Im rechten Teil der oberen Leiste (auf dem Smartphone im aufklappbaren <strong>Menü ☰</strong>) befinden sich zwei Umschalter:</p>
      <ul>
        <li><strong>Sprache (CZ / EN / DE / SK / PL)</strong> – übersetzt die gesamte Oberfläche, Filter, Fachnamen, Datumsformate und die FAQ. Von Nutzern eingegebene Titel, Beschreibungen, Materialien, Quizze, Beiträge und Bewertungen bleiben in der Originalsprache des Kurses.</li>
        <li><strong>Heller / dunkler Modus</strong> – die Schaltfläche mit Mond- oder Sonnensymbol schaltet das Farbdesign der gesamten Website sowie das Logo in der Leiste um.</li>
      </ul>
      <p>Beide Einstellungen werden im Browser (localStorage) gespeichert und bleiben beim nächsten Besuch erhalten.</p>`],
  ]},
  kurzy: { title: 'Kurse und Suche', items: [
    ['Wie finde ich einen bestimmten Kurs?',
     `<p>Auf der Seite <a href="/courses" data-link>Kurse</a> finden Sie links das Panel <strong>Filter</strong> (auf dem Smartphone über der Liste):</p>
      <ul>
        <li><strong>Nur offene Kurse</strong> und <strong>Nur Favoriten</strong> – zwei schnelle Kontrollkästchen ganz oben.</li>
        <li><strong>Suche</strong> nach dem Kursnamen.</li>
        <li><strong>Fach</strong> – Informatik, Mathematik, Physik, Chemie, Biologie, Design, Sprachen, Geschichte, Geografie, Wirtschaft oder Sonstiges. Die Auswahl ist fest vorgegeben und daher in allen Sprachen der Website gleich.</li>
        <li><strong>Schwierigkeit</strong> – von Anfänger bis Extrem.</li>
        <li><strong>Sprache</strong> des Kurses.</li>
        <li><strong>Lehrkraft</strong> – zeigt nur die Kurse der gewählten Kursleitung.</li>
      </ul>
      <p>In jeder Gruppe können Sie <strong>mehrere Optionen gleichzeitig</strong> ankreuzen (zum Beispiel Informatik und Design). Optionen derselben Gruppe werden addiert („oder“), verschiedene Gruppen werden kombiniert („und gleichzeitig“). Die Zahl neben einer Option zeigt, wie viele Kurse sie enthält.</p>
      <p>Über der Liste sehen Sie die Zahl der gefundenen Kurse, die <strong>Sortierung</strong> (Neueste, Älteste, Bestbewertet, Abschlussdatum) und den Umschalter zwischen Raster und Liste. Aktive Filter erscheinen als Etiketten unter <em>Aktive Filter</em> und werden auch in die URL übernommen, sodass Sie den Link speichern oder teilen können. Jeder Filter lässt sich mit einem Klick entfernen und <strong>Alle zurücksetzen</strong> entfernt alle. Die Ergebnisse aktualisieren sich sofort.</p>`],
    ['Was bedeuten die Schwierigkeitsstufen?',
     `<p>Jeder Kurs kann eine von fünf Schwierigkeitsstufen haben, gekennzeichnet durch ein Symbol und einen Namen:</p>
      <ul>
        <li><strong>Anfänger</strong> – erfordert keine Vorkenntnisse.</li>
        <li><strong>Leicht</strong> – geeignet für alle, die die Grundlagen des Themas schon kennen.</li>
        <li><strong>Mittel</strong> – setzt gewisse Praxis und selbstständiges Arbeiten voraus.</li>
        <li><strong>Schwer</strong> – anspruchsvollerer Stoff für Fortgeschrittene.</li>
        <li><strong>Extrem</strong> – die höchste Stufe für alle, die eine echte Herausforderung suchen.</li>
      </ul>
      <p>Den Schwierigkeitsgrad legt die Kursleitung beim Erstellen des Kurses fest. Es handelt sich also um ihre Einschätzung, nicht um eine feste Norm.</p>`],
    ['Was bedeutet es, dass ein Kurs „geschlossen“ ist?',
     `<p>Jeder Kurs hat ein <strong>Abschlussdatum</strong>. Nach dessen Ablauf wird der Kurs als geschlossen gekennzeichnet und sein Vorschaubild schwarz-weiß angezeigt.</p>
      <p>Bei einem geschlossenen Kurs gilt:</p>
      <ul>
        <li>Kurs, Beschreibung, Materialliste, Quizze, Infokanal und Bewertungen können Sie weiterhin <strong>ansehen</strong>,</li>
        <li>normale Besucher <strong>können keine Dateien herunterladen</strong>,</li>
        <li>normale Besucher <strong>können keine Quizze bearbeiten</strong> (beim Quiz erscheint statt der Schaltfläche „Quiz geschlossen“),</li>
        <li>der Autor des Kurses behält den Zugriff und kann den Kurs durch Ändern des Datums verlängern.</li>
      </ul>
      <p>Nach Ablauf von <strong>30 Tagen</strong> ab dem Abschlussdatum wird der geschlossene Kurs automatisch aus der Datenbank gelöscht (einschließlich hochgeladener Dateien, Quizze, Neuigkeiten und Bewertungen).</p>`],
    ['Kann ich wieder in einen geschlossenen Kurs gelangen?',
     `<p>Einen Kurs kann nur sein Autor wieder öffnen, indem er das <strong>Abschlussdatum</strong> auf ein späteres Datum ändert (sofern noch keine 30 Tage vergangen sind und der Kurs nicht gelöscht wurde). Wenn Sie Materialien aus einem geschlossenen Kurs brauchen, bitten Sie die Kursleitung darum, deren Name bei den Kursinfos und im Feld <em>Über die Kursleitung</em> steht.</p>`],
    ['Warum sehe ich auf der Startseite nur einige Kurse?',
     `<p>Die Startseite dient als Übersicht: Sie bietet eine Suche, einen rotierenden <strong>Empfohlenen Kurs</strong>, Portalstatistiken, die Anleitung <em>So funktioniert's</em>, bis zu <strong>6 neueste Kurse</strong> mit schnellem Fachfilter, Kacheln für Stufen und Fächer sowie das horizontale Band <em>Schließen bald</em>. Das vollständige Angebot samt allen Filtern finden Sie im Bereich <a href="/courses" data-link>Kurse</a>.</p>`],
    ['Was, wenn ich den gesuchten Kurs nicht sehe?',
     `<p>Sehen Sie sich die Zeile <strong>Aktive Filter</strong> über der Liste an – vielleicht ist einer der Filter eingeschaltet (Fach, Sprache, Schwierigkeit, Lehrkraft, „Nur offene Kurse“ oder „Nur Favoriten“). Entfernen Sie ihn per Klick auf das Etikett oder nutzen Sie <strong>Alle zurücksetzen</strong> oben im Filterpanel. Fehlt der Kurs weiterhin, hat die Kursleitung ihn vielleicht noch nicht veröffentlicht, gelöscht oder es sind bereits 30 Tage seit der Schließung vergangen.</p>`],
  ]},
  materialy: { title: 'Lernmaterialien', items: [
    ['Welche Arten von Lernmaterialien finde ich in den Kursen?',
     `<p>Materialien gibt es in zwei Arten:</p>
      <ul>
        <li><strong>Dateien</strong> – zum Herunterladen direkt aus dem Kurs.</li>
        <li><strong>Links</strong> zu externen Seiten; bei einem Link wird das Symbol (Favicon) der Zielseite angezeigt, damit Sie erkennen, wohin er führt.</li>
      </ul>
      <p>Jedes Material hat einen Namen und kann eine kurze Beschreibung haben, die erklärt, wozu es dient.</p>`],
    ['Welche Dateiformate und wie große Dateien können hochgeladen werden?',
     `<p>Die Kursleitung kann einem Material Dateien dieser Typen beifügen: <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 und MP3</strong>. Eine Datei darf höchstens <strong>30 MB</strong> groß sein.</p>
      <p>Andere Endungen lehnt der Server ab. Den Dateityp bestimmt der Server selbst anhand der Endung, nicht der Browser, damit er sich nicht umgehen lässt.</p>`],
    ['Warum kann ich eine Datei nicht herunterladen?',
     `<p>Die häufigsten Gründe:</p>
      <ul>
        <li><strong>Der Kurs ist geschlossen.</strong> Bei geschlossenen Kursen darf nur der Autor Dateien herunterladen.</li>
        <li><strong>Die Datei wurde von der Kursleitung entfernt</strong> oder der ganze Kurs wurde gelöscht.</li>
        <li><strong>Ein Verbindungsproblem.</strong> Bei größeren Dateien (Videos bis 30 MB) versuchen Sie den Download erneut.</li>
      </ul>`],
    ['Ist es sicher, Links aus den Materialien zu öffnen?',
     `<p>Die Links fügt die Kursleitung hinzu und sie führen zu externen Websites, für deren Inhalt das Portal nicht verantwortlich ist. Wir empfehlen übliche Vorsicht: Geben Sie auf unbekannten Seiten keine Passwörter oder persönlichen Daten ein. Wenn Ihnen ein Link verdächtig vorkommt, informieren Sie die Kursleitung.</p>`],
    ['Wer darf Materialien hinzufügen, bearbeiten und löschen?',
     `<p>Nur der <strong>Autor des Kurses</strong> nach der Anmeldung. Eine andere Kursleitung kann die Materialien eines fremden Kurses nicht ändern. Jede solche Änderung erscheint außerdem automatisch im Infokanal des Kurses, sodass die Lernenden wissen, dass etwas Neues hinzugekommen ist.</p>`],
  ]},
  kvizy: { title: 'Quizze', items: [
    ['Wie funktioniert ein Quiz?',
     `<ol>
        <li>Klicken Sie auf der Kursseite beim gewählten Quiz auf <strong>Quiz starten</strong>.</li>
        <li>Optional können Sie Ihren <strong>Namen</strong> eingeben (sonst wird der Versuch anonym gespeichert) und beantworten Sie die Fragen. Bei manchen wählen Sie <em>eine richtige Antwort</em> (runde Auswahlfelder), bei anderen <em>alle richtigen Antworten</em> (Kontrollkästchen). Der Fragetyp steht immer unter dem Text der Frage.</li>
        <li>Klicken Sie auf <strong>Quiz abschicken</strong>.</li>
        <li>Sofort erscheinen Ihre Punktzahl und bei jeder Frage Ihre Antwort sowie die richtige Antwort. Richtige Antworten sind nicht nur farblich, sondern auch durch Text gekennzeichnet; mit <strong>Erneut versuchen</strong> können Sie das Quiz erneut starten.</li>
      </ol>`],
    ['Wie werden Punkte berechnet?',
     `<p>Jede Frage ist <strong>1 Punkt</strong> wert.</p>
      <ul>
        <li><strong>Frage mit einer richtigen Antwort:</strong> Den Punkt erhalten Sie, wenn Sie die richtige Option wählen.</li>
        <li><strong>Frage mit mehreren richtigen Antworten:</strong> Den Punkt erhalten Sie nur, wenn Sie <strong>genau alle richtigen Optionen und keine falsche</strong> wählen. Eine teilweise richtige Antwort zählt nicht.</li>
        <li><strong>Eine unbeantwortete Frage</strong> bedeutet 0 Punkte.</li>
      </ul>
      <p>Die Gesamtpunktzahl sehen Sie als Punkte und in Prozent.</p>`],
    ['Kann ich ein Quiz wiederholen?',
     `<p>Ja. Die Zahl der Versuche ist nicht begrenzt, jede Abgabe wird einzeln ausgewertet. Bei jedem Quiz sehen Sie, wie oft es schon ausgefüllt wurde (zum Beispiel „12-mal ausgefüllt“). Wiederholen ist eine großartige Möglichkeit, den Stoff zu üben.</p>`],
    ['Werden meine Ergebnisse gespeichert? Sieht sie die Kursleitung?',
     `<p>Zum Abschicken eines Quiz müssen Sie sich nicht anmelden, und es werden weder Benutzer-ID, IP-Adresse noch Cookies gespeichert. Beim Starten können Sie freiwillig einen <strong>Namen</strong> (max. 40 Zeichen) angeben – lassen Sie das Feld leer, wird das Ergebnis <strong>anonym</strong> gespeichert.</p>
      <p>Der angemeldete Kursautor sieht unter <strong>Ergebnisse</strong> die Anzahl der Teilnahmen, die durchschnittliche Erfolgsquote, die Erfolgsquote je Frage sowie die Liste der Abgaben (Zeitpunkt, Punktzahl und ggf. den eingegebenen Namen, sonst einen Gedankenstrich).</p>`],
    ['Warum kann ich das Quiz nicht starten?',
     `<ul>
        <li><strong>Das Quiz hat noch keine Fragen</strong> – die Schaltfläche ist inaktiv und die Kursleitung muss sie erst ergänzen.</li>
        <li><strong>Der Kurs ist geschlossen</strong> – bei geschlossenen Kursen steht statt der Schaltfläche das Etikett „Quiz geschlossen“.</li>
        <li><strong>Die Seite wurde nicht vollständig geladen</strong> – versuchen Sie, sie neu zu laden.</li>
      </ul>`],
    ['Was passiert, wenn ich die Quizseite versehentlich schließe?',
     `<p>Angefangene Antworten werden nicht gespeichert, bis Sie das Quiz abschicken. Nach dem Schließen oder Neuladen der Seite beginnen Sie von vorn. Ein nicht abgeschicktes Quiz zählt nicht in die Statistik, es kostet Sie also nichts.</p>`],
    ['Wie groß darf ein Quiz sein, das die Kursleitung erstellt?',
     `<p>Ein Quiz kann bis zu <strong>100 Fragen</strong> haben, jede mit <strong>2 bis 10 Optionen</strong>. Ein Fragetext darf höchstens 500 Zeichen lang sein und eine Option höchstens 200 Zeichen. Der Fragetyp ist entweder eine richtige Antwort oder mehrere richtige.</p>`],
  ]},
  kanal: { title: 'Infokanal', items: [
    ['Was ist der Infokanal eines Kurses?',
     `<p>Er ist eine Pinnwand direkt auf der Kursseite. Die Kursleitung veröffentlicht dort <strong>eigene Beiträge</strong> (Ankündigungen, Terminänderungen, Tipps) und das System trägt automatisch <strong>Ereignisse</strong> zum Kurs ein. So haben Sie immer einen Überblick, was neu ist.</p>`],
    ['Welche Ereignisse werden automatisch im Kanal eingetragen?',
     `<ul>
        <li>die Erstellung des Kurses,</li>
        <li>die Änderung von Name, Beschreibung, Fach, Schwierigkeitsgrad, Kurssprache, Abschlussdatum oder Vorschaubild,</li>
        <li>das Hinzufügen, Bearbeiten und Entfernen eines Lernmaterials,</li>
        <li>das Hinzufügen, Bearbeiten und Entfernen eines Quiz.</li>
      </ul>
      <p>Bei Änderungen wird angezeigt, was sich geändert hat, zum Beispiel das alte und das neue Abschlussdatum.</p>`],
    ['Muss ich die Seite neu laden, um neue Beiträge zu sehen?',
     `<p><strong>Nein.</strong> Der Kanal aktualisiert sich in Echtzeit mit der Technologie Server-Sent Events (SSE). Ein neuer Beitrag erscheint von selbst und wird kurz hervorgehoben. Es genügt, die Kursseite geöffnet zu haben.</p>
      <p>Die Verbindung wird geschlossen, sobald Sie die Seite verlassen, und wieder geöffnet, wenn Sie zurückkehren.</p>`],
    ['Was bedeutet das Etikett „bearbeitet“ bei einem Beitrag?',
     `<p>Die Kursleitung kann ihren Beitrag nachträglich korrigieren. Ein bearbeiteter Beitrag ist mit dem Etikett <em>bearbeitet</em> samt Datum und Uhrzeit der letzten Änderung gekennzeichnet, sodass Sie erkennen, dass der Text nicht der ursprüngliche ist.</p>`],
    ['Kann ich als Lernender auch in den Kanal schreiben?',
     `<p>Nein, Beiträge veröffentlicht nur die Kursleitung, die Autor des Kurses ist. Lernende lesen den Infokanal. Wenn Sie eine Frage zum Stoff haben, wenden Sie sich direkt an die Kursleitung.</p>`],
  ]},
  oblibene: { title: 'Lieblingskurse und Bewertungen', items: [
    ['Wie füge ich einen Kurs zu meinen Favoriten hinzu?',
     `<p>Klicken Sie auf das Herz <strong>♡</strong>. Sie finden es in der linken oberen Ecke der Vorschau jedes Kurses (auf der Startseite und im Katalog) sowie auf der Kursseite unter dem Namen, wo es die Beschriftung „Zu Favoriten hinzufügen“ trägt. Nach dem Klick füllt sich das Herz (<strong>♥</strong>) und der Kurs ist gespeichert. Mit einem weiteren Klick entfernen Sie ihn wieder aus den Favoriten.</p>
      <p>Auch einen geschlossenen Kurs können Sie zu den Favoriten hinzufügen und dafür müssen Sie sich nicht anmelden.</p>`],
    ['Wo finde ich meine Lieblingskurse?',
     `<p>Auf der Seite <a href="/courses" data-link>Kurse</a> kreuzen Sie ganz oben im Filterpanel <strong>Nur Favoriten</strong> an. Es werden nur die Kurse angezeigt, die Sie markiert haben. Die Option lässt sich mit anderen Filtern kombinieren, zum Beispiel können Sie nur unter Ihren Lieblingskursen mit der Schwierigkeit Leicht suchen. Mit einem weiteren Klick kehren Sie zu allen Kursen zurück.</p>
      <p>Wenn Sie in diesem Modus einen Kurs aus den Favoriten entfernen, verschwindet er sofort aus der Liste.</p>`],
    ['Warum werden meine Favoriten auf einem anderen Gerät oder in einem anderen Browser nicht angezeigt?',
     `<p>Das Portal hat keine Benutzerkonten, daher werden Lieblingskurse <strong>direkt in Ihrem Browser</strong> (im Speicher localStorage) abgelegt und nicht an den Server gesendet. Die Folgen:</p>
      <ul>
        <li>auf einem anderen Gerät oder in einem anderen Browser beginnen Sie mit einer leeren Liste,</li>
        <li>nach dem Löschen der Browserdaten oder in einem privaten Fenster verschwinden die Favoriten,</li>
        <li>niemand sonst sieht Ihre Favoriten, auch die Kursleitung nicht.</li>
      </ul>
      <p>Ist das Speichern im Browser deaktiviert, bleiben die Favoriten nur bis zum Schließen der Seite erhalten.</p>`],
    ['Was passiert, wenn die Kursleitung einen Lieblingskurs löscht?',
     `<p>Der Kurs verschwindet aus dem Katalog und erscheint daher nicht in der Liste der Favoriten. Seine Kennung bleibt ungenutzt im Browser, schadet Ihnen aber nicht.</p>`],
    ['Wie schreibe ich eine Kursbewertung?',
     `<ol>
        <li>Öffnen Sie die Kursseite und wechseln Sie zum Abschnitt <strong>Kursbewertungen</strong> (über die Schnellnavigation, durch Klick auf die Bewertung im Kurskopf oder auf dem Smartphone ganz unten auf der Seite).</li>
        <li>Wählen Sie die Anzahl der Sterne von <strong>1 bis 5</strong>. Die Bewertung ist das einzige Pflichtfeld.</li>
        <li>Optional geben Sie einen Namen (sonst wird „Anonym“ angezeigt, höchstens 40 Zeichen) und Ihre Erfahrung (höchstens 1000 Zeichen) ein.</li>
        <li>Klicken Sie auf <strong>Bewertung abschicken</strong>. Die Bewertung erscheint sofort in der Liste und fließt in die Durchschnittsbewertung ein.</li>
      </ol>
      <p>Für eine Bewertung müssen Sie sich nicht anmelden. Auch ein geschlossener Kurs kann bewertet werden, etwa nach seinem Abschluss.</p>`],
    ['Wer sieht meine Bewertung und wie wird die Durchschnittsbewertung berechnet?',
     `<p>Eine Bewertung ist <strong>öffentlich</strong>, jeder Besucher des Kurses sieht sie. Schreiben Sie daher nur, was Sie veröffentlichen möchten, und geben Sie keine persönlichen Daten an (Telefon, Adresse, E-Mail).</p>
      <p>Der Durchschnitt ist das gewöhnliche arithmetische Mittel aller Sterne, auf eine Dezimalstelle gerundet. Auf der Kurskarte sehen Sie ihn als Abzeichen ★ 4,5 mit der Anzahl der Bewertungen in Klammern, auf der Kursseite zusätzlich als Aufschlüsselung nach Sternen.</p>`],
    ['Kann ich einen Kurs mehrmals bewerten? Kann ich meine Bewertung bearbeiten oder löschen?',
     `<p>Nach dem Abschicken einer Bewertung wird das Formular in diesem Browser durch einen Dank ersetzt, damit dieselbe Person nicht wiederholt bewertet. Das ist jedoch nur eine Sperre im Browser, keine strenge Regel.</p>
      <p>Da Bewertungen anonym sind, <strong>lassen sie sich nach dem Abschicken weder bearbeiten noch selbst löschen</strong>. Löschen kann sie nur die Kursleitung, die Autor des Kurses ist. Wenn Ihnen ein Tippfehler unterlaufen ist oder Sie eine Bewertung zurückziehen möchten, bitten Sie die Kursleitung darum.</p>`],
    ['Warum lässt sich die Bewertung nicht abschicken?',
     `<ul>
        <li><strong>Sie haben keine Sterne gewählt</strong> – die Bewertung ist Pflicht.</li>
        <li><strong>Der Text ist zu lang</strong> – der Name darf höchstens 40 Zeichen haben, der Text höchstens 1000.</li>
        <li><strong>Zu viele Bewertungen auf einmal</strong> – zum Schutz vor Spam können von einer Adresse höchstens 5 Bewertungen pro Minute abgeschickt werden. Warten Sie einen Moment.</li>
        <li><strong>Die Kursleitung hat den Kurs inzwischen gelöscht</strong> oder die Verbindung ist abgebrochen.</li>
      </ul>`],
    ['Welche Bewertungen entfernt die Kursleitung?',
     `<p>Die Kursleitung kann aus ihrem Kurs eine Bewertung löschen, die beleidigend ist, Werbung oder persönliche Daten enthält oder offensichtlich nichts mit dem Kurs zu tun hat. Kritik am Kurs ist kein Löschgrund. Ehrliches negatives Feedback hilft, den Kurs zu verbessern.</p>`],
    ['Kann ich einen Kurs über die API bewerten oder zu Favoriten hinzufügen?',
     `<p>Ja. Bewertungen haben eine öffentliche REST-Schnittstelle <code>/api/courses/:uuid/reviews</code> (Lesen und Hinzufügen) und das Löschen <code>DELETE /api/courses/:uuid/reviews/:reviewUuid</code> für den Autor des Kurses. Favoriten werden nur im Browser gespeichert, daher gibt es dafür keine API. Mehr in der <code>README.md</code>.</p>`],
  ]},
  lektori: { title: 'Für die Kursleitung', items: [
    ['Wie melde ich mich als Kursleitung an?',
     `<p>Klicken Sie in der oberen Leiste auf <a href="/login" data-link>Als Kursleitung anmelden</a> und geben Sie Anmeldename und Passwort eines Kursleitungskontos ein. Nach der Anmeldung erscheinen in der Leiste der Link <strong>Dashboard</strong>, die Schaltfläche <strong>Abmelden</strong> und ganz rechts ein rundes <strong>Profilbild</strong>, das zu Ihrem Profil führt.</p>
      <p>Noch kein Konto? <a href="/register" data-link>Registrieren Sie sich</a>. Das Standardkonto der Testinstallation finden Sie in der Datei <code>README.md</code> des Projekts.</p>`],
    ['Wie bearbeite ich mein Profil?',
     `<p>Klicken Sie rechts in der Leiste auf Ihr rundes <strong>Profilbild</strong> (haben Sie keines, werden stattdessen Buchstaben angezeigt). Es öffnet sich die Seite <a href="/profile" data-link>Mein Profil</a> und mit der Schaltfläche <strong>Profil bearbeiten</strong> können Sie ändern:</p>
      <ul>
        <li>den <strong>Namen</strong> (höchstens 80 Zeichen),</li>
        <li>die kurze Vorstellung <strong>„Über mich“</strong> (höchstens 1000 Zeichen),</li>
        <li>das <strong>Profilbild</strong> (PNG, JPG, GIF oder WebP, höchstens 5 MB); das Bild lässt sich auch entfernen.</li>
      </ul>
      <p>Bild, Name und Vorstellung werden öffentlich im Feld <em>Über die Kursleitung</em> angezeigt und Ihr Name erscheint auch bei den Angaben Ihrer Kurse (ohne Ausfüllen wird Ihr Anmeldename verwendet). Ihr Anmeldename ändert sich dadurch nicht.</p>`],
    ['Wie registriere ich mich als Kursleitung?',
     `<ol>
        <li>Klicken Sie auf der Seite <a href="/login" data-link>Anmeldung</a> auf <strong>Registrieren Sie sich</strong> (oder öffnen Sie direkt die <a href="/register" data-link>Registrierung</a>).</li>
        <li>Wählen Sie einen <strong>Anmeldenamen</strong> und ein <strong>Passwort</strong> und geben Sie das Passwort zur Kontrolle ein zweites Mal ein.</li>
        <li>Klicken Sie auf <strong>Registrieren</strong>. Sie sind sofort angemeldet und Ihr Dashboard öffnet sich, in dem Sie den ersten Kurs anlegen können.</li>
      </ol>
      <p>Sie brauchen weder E-Mail noch weitere Angaben. Lernende müssen sich nicht registrieren, die Registrierung ist nur für Kursleitungen.</p>`],
    ['Wie müssen Anmeldename und Passwort beschaffen sein?',
     `<ul>
        <li><strong>Anmeldename:</strong> 3 bis 30 Zeichen; erlaubt sind Buchstaben ohne Akzente (a–z), Ziffern, Punkt, Unterstrich und Bindestrich. Er dient zur Anmeldung; Ihren öffentlichen Namen können Sie im Profil ändern. Bei der Prüfung, ob ein Name vergeben ist, wird die Groß- und Kleinschreibung nicht unterschieden, „Anna“ und „anna“ sind für das Portal also derselbe Name.</li>
        <li><strong>Passwort:</strong> 8 bis 128 Zeichen und es darf nicht mit dem Anmeldenamen identisch sein. Wir empfehlen ein längeres Passwort (12 und mehr Zeichen), idealerweise ein einzigartiges, das Sie sonst nirgends verwenden. Die Stärkeanzeige unter dem Feld ist nur ein Richtwert.</li>
      </ul>`],
    ['Warum gelingt mir die Registrierung nicht?',
     `<ul>
        <li><strong>„Dieser Anmeldename ist bereits vergeben“</strong> – wählen Sie einen anderen.</li>
        <li><strong>Die Passwörter stimmen nicht überein</strong> oder das Passwort ist kürzer als 8 Zeichen.</li>
        <li><strong>Der Name enthält ein unzulässiges Zeichen</strong>, zum Beispiel einen Akzent, ein Komma oder ein Leerzeichen.</li>
        <li><strong>Zu viele Versuche</strong> – aus Sicherheitsgründen sind von einer Adresse 10 Registrierungsversuche pro Stunde erlaubt.</li>
        <li><strong>Die Registrierung ist deaktiviert</strong> – der Portaladministrator kann sie verbieten. Wenden Sie sich dann an ihn.</li>
      </ul>`],
    ['Kann sich jeder registrieren? Was darf ich als neue Kursleitung tun?',
     `<p>Ja, die Registrierung steht jedem offen, der Kurse erstellen möchte, sofern der Portaladministrator sie nicht deaktiviert hat. Eine neue Kursleitung kann <strong>eigene Kurse</strong> anlegen und deren Materialien, Quizze, Beiträge und Bewertungen verwalten. In fremde Kurse eingreifen kann sie nicht.</p>`],
    ['Wie erstelle ich einen neuen Kurs?',
     `<ol>
        <li>Melden Sie sich an, öffnen Sie das <strong>Dashboard</strong> und klicken Sie auf <strong>+ Kurs hinzufügen</strong>.</li>
        <li>Füllen Sie alle Pflichtfelder aus: <strong>Name</strong> (max. 120 Zeichen), <strong>Beschreibung</strong> (max. 1000 Zeichen), <strong>Fach</strong> (Auswahl aus einer festen Liste: Informatik, Mathematik, Physik, Chemie, Biologie, Design, Sprachen, Geschichte, Geografie, Wirtschaft oder Sonstiges), <strong>Schwierigkeit</strong>, <strong>Kurssprache</strong> (CZ, EN, DE, SK oder PL) und <strong>Schlusstermin</strong> (30 Tage danach wird der Kurs automatisch gelöscht).</li>
        <li>Optional laden Sie ein <strong>Vorschaubild</strong> (PNG, JPG/JPEG, GIF, WEBP oder SVG bis 5 MB) hoch oder fügen eine Bild-URL ein. Wählen Sie keines, wird das Standardmotiv mit dem Logo der Think different Academy verwendet.</li>
        <li>Speichern. Der Kurs erscheint im Katalog und im Infokanal entsteht das erste Ereignis.</li>
      </ol>
      <p>Ihr Konto wird als Autor zugeordnet und den Besuchern wird Ihr Profilname angezeigt (falls leer, der Anmeldename).</p>`],
    ['Wie bearbeite ich einen Kurs und verwalte Materialien, Quizze oder Neuigkeiten?',
     `<p>Klicken Sie im <strong>Dashboard</strong> bei Ihrem Kurs auf <strong>Bearbeiten</strong>. Es öffnet sich ein Verwaltungsfenster mit vier Reitern:</p>
      <ul>
        <li><strong>Kursdetails</strong> – Name, Beschreibung, Fach, Schwierigkeit, Sprache, Abschlussdatum und Vorschaubild anpassen,</li>
        <li><strong>Materialien</strong> – Dateien hochladen oder Links hinzufügen, bearbeiten und löschen,</li>
        <li><strong>Quizze</strong> – Quizze anlegen und bearbeiten sowie über <strong>Ergebnisse</strong> die Erfolgsquoten und einzelnen Abgaben einsehen,</li>
        <li><strong>Infokanal</strong> – Beiträge für Lernende schreiben, bearbeiten und löschen.</li>
      </ul>
      <p>Auf allen Reitern befindet sich unten die Schaltfläche <strong>Änderungen speichern</strong>, die das Bearbeitungsfenster anschließend schließt.</p>`],
    ['Kann ich Kurse anderer Kursleitungen bearbeiten oder löschen?',
     `<p>Nein. Jede Kursleitung verwaltet <strong>nur ihre eigenen Kurse</strong> einschließlich deren Materialien, Quizze und Beiträge. Einen fremden Kurs kann sie wie jeder Besucher ansehen.</p>`],
    ['Was passiert mit Materialien und Quizzen, wenn ich einen Kurs lösche?',
     `<p>Mit dem Löschen eines Kurses wird auch alles entfernt, was dazugehört: <strong>Materialien, Quizze samt Ergebnissen und Beiträge im Kanal</strong>. Diese Aktion lässt sich nicht rückgängig machen, gehen Sie damit also überlegt um. Wenn Sie einen Kurs nur beenden möchten, setzen Sie lieber das Abschlussdatum.</p>`],
    ['Wie erstelle ich ein Quiz?',
     `<p>Öffnen Sie in der Verwaltung Ihren Kurs, gehen Sie zum Bereich der Quizze und fügen Sie ein neues Quiz mit einem Titel hinzu (max. 120 Zeichen). Wählen Sie bei jeder Frage den Typ (eine richtige Antwort oder mehrere richtige), schreiben Sie den Text, geben Sie mindestens zwei Optionen ein und markieren Sie die richtigen. Bei einer Frage mit einer richtigen Antwort muss genau eine Option richtig sein.</p>`],
    ['Wie lange bleibe ich angemeldet?',
     `<p>Die Anmeldung gilt <strong>8 Stunden</strong>, danach müssen Sie sich erneut anmelden. Zur Erhöhung der Sicherheit ist die Zahl der Anmeldeversuche auf <strong>10 pro Minute</strong> von einer Adresse begrenzt. Bei Überschreitung des Limits warten Sie einen Moment.</p>`],
    ['Ich habe mein Passwort vergessen. Was soll ich tun?',
     `<p>Die Wiederherstellung des Passworts ist in der Anwendung noch nicht verfügbar. Wenden Sie sich an den Portaladministrator, der das Passwort des Kontos der Kursleitung festgelegt hat.</p>`],
  ]},
  technika: { title: 'Datenschutz, Sicherheit und Technik', items: [
    ['Verwendet die Website Cookies?',
     `<p>Nur ein einziges technisches Cookie <code>sid</code>, und zwar ausschließlich nach der <strong>Anmeldung der Kursleitung</strong>. Es dient dazu, die Anmeldung aufrechtzuerhalten, ist als <em>HttpOnly</em> gekennzeichnet (Skripte auf der Seite können es nicht lesen) und läuft nach 8 Stunden ab. Normale Besucher erhalten keine Cookies und werden nicht verfolgt.</p>
      <p>Für Oberflächeneinstellungen (Sprache, heller/dunkler Modus, Katalogansicht, Lieblingskurse und Übersicht bereits bewerteter Kurse) nutzt der Browser nur den lokalen Speicher <code>localStorage</code>, der nicht an den Server gesendet wird.</p>`],
    ['Welche persönlichen Daten speichert das Portal über mich?',
     `<p><strong>Lernende:</strong> Sie brauchen kein Konto. Quizze und Bewertungen sind ohne freiwillige Namensangabe (max. 40 Zeichen) anonym; wenn Sie einen Namen angeben, wird er nur bei der jeweiligen Abgabe oder Bewertung gespeichert. Lieblingskurse, Sprache und Farbschema bleiben nur in Ihrem Browser.</p>
      <p><strong>Kursleitungen:</strong> Anmeldename, Registrierungsdatum, Passwort als Hash und optionale Profildaten (Name, Text „Über mich“ und ggf. Profilbild). E-Mail oder andere Kontaktdaten werden nicht erhoben.</p>`],
    ['Wie sind Daten und Passwörter geschützt?',
     `<ul>
        <li>Die Passwörter der Kursleitungen werden nicht in lesbarer Form, sondern als Hash gespeichert (Algorithmus scrypt).</li>
        <li>Jeder Text aus der Datenbank wird auf der Seite maskiert (escaped), was das Einschleusen schädlichen Codes (XSS) verhindert.</li>
        <li>Datenbankabfragen sind parametrisiert, wodurch SQL-Injection vermieden wird.</li>
        <li>Die Seiten haben eine strenge CSP-Richtlinie (keine Inline-Skripte) und Datenänderungen werden nur von der eigenen Seite des Portals akzeptiert.</li>
      </ul>`],
    ['Warum haben sich die Daten nach einem Neustart des Servers geändert?',
     `<p>Die Anwendung läuft auf einer SQLite-Datenbank, die <strong>im Arbeitsspeicher</strong> liegt. Bei jedem Start des Servers wird sie daher neu erstellt und mit Beispielkursen gefüllt. Das ist Absicht: Es muss nichts installiert oder migriert werden und die Bereitstellung dauert nur wenige Sekunden. Was Sie während des Betriebs in die Anwendung eingeben, verschwindet nach einem Neustart (und geschlossene Kurse werden auch im laufenden Betrieb 30 Tage nach dem Abschlussdatum automatisch gelöscht).</p>`],
    ['Hat die Anwendung eine öffentliche API?',
     `<p>Ja. Kurse, Materialien, Quizze und der Kanal sind über eine REST-API (JSON) unter der Adresse <code>/api</code> verfügbar. Laut Aufgabenstellung ist die API öffentlich. Schreiben ist ohne Anmeldung möglich, sofern der Administrator nicht die Option <code>API_WRITE_AUTH=1</code> einschaltet. Einzelheiten finden Sie in der Dokumentation in der Datei <code>README.md</code>.</p>`],
    ['Was sind die Mindestanforderungen zum Starten der Anwendung?',
     `<p>Es genügt <strong>Node.js 22.5 oder neuer</strong>. Weder Docker noch eine externe Datenbank sind nötig. Start:</p>
      <pre><code>npm install
npm start</code></pre>
      <p>Die Anwendung läuft danach unter <code>http://localhost:3000</code> (den Port ändern Sie mit der Variable <code>PORT</code>).</p>`],
    ['Ich habe einen Fehler gefunden oder eine Idee zur Verbesserung. Wem sage ich das?',
     `<p>Fehler und Ideen helfen uns, die Anwendung zu verbessern. Schreiben Sie den Autoren des Projekts, dem Team <strong>Jesterky</strong>, oder der Kursleitung, die Ihnen den Zugang zum Portal verschafft hat. Geben Sie bei einem Fehler an, auf welcher Seite er auftrat, was Sie getan haben und in welchem Browser.</p>`],
  ]},
});
