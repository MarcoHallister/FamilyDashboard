# Verlässlichkeit schlägt Funktionen: Designskript fürs Familien-Dashboard

> **Status: Vorschlag, noch nicht beschlossen.** Stand 01.01.2027, bezogen auf Version 2.0. Beschlossen ist nur, was in
> [`PROJEKT.md`](PROJEKT.md) unter „Entscheidungen“ steht. Bei Widersprüchen gilt `PROJEKT.md`.
> Version 2.1 setzt einen Teil davon um und weicht bei den Terminen bewusst ab (heller Ton ohne Farbstreifen).
>
> **Ziel:** ein privates Familienprojekt mit hohem Reifegrad und verlässlicher Qualität. Es soll nicht verkauft werden.
> Andere Produkte dienen nur als Maßstab und Ideengeber.

**Das Wichtigste zuerst:** Version 2.0 hat die richtige Grundform. Kalender in der Mitte, eine Farbe je Person und Woche/Monat als Umschalter findest du auch bei den bekannten Geräten. Reifer wird die App nicht durch mehr Funktionen, sondern durch einen ruhigen Kalender, der jeden Tag stimmt und auch auf einem sehr alten iPad zuverlässig läuft. Genau bei der Verlässlichkeit hat 2.0 noch Lücken. Wird der Kalender morgens um 7 Uhr geöffnet und nicht berührt, ist die aktuelle Uhrzeit um 19 Uhr aus dem Bild gerutscht. Ein Blick auf nächste Woche bleibt bis Mitternacht stehen. Graue Schrift ist stellenweise zu blass, und die Abhak-Felder sind bei drei Kindern nur 40 Pixel breit. Meine Empfehlung lautet deshalb: zuerst Verlässlichkeit und Lesbarkeit, dann größere Felder für die Kinder, erst danach Nachtansicht und Sparziele. Für die größeren Felder gibt es eine Lösung, die deine Wochenansicht behält: Die Spalte „heute“ wird breiter, die anderen werden schmaler.

> **Wie belastbar ist das?** Fast alle Produktangaben stammen aus **Auszügen von Suchmaschinen**. Die Seiten der Hersteller, Shops und Bewertungsportale waren bei der Recherche gesperrt. Niemand hat die Geräte benutzt oder Bilder davon ausgewertet. Preise und Details musst du vor einer Entscheidung nachprüfen.
>
> Kennzeichen im Text: **[G]** Seite direkt gelesen (GitHub, offizielle Standards, Apple-Richtlinien). **[H]** Auszug einer Herstellerangabe. **[T]** Auszug aus Test oder Presse. **[S]** schwache Quelle, etwa Konkurrenz- oder Werbeblog. **[U]** mein Designurteil, nicht belegt.
>
> Aussagen über Version 2.0 habe ich im Code geprüft und in einem Chromium-Browser mit Beispieldaten nachgemessen. **Auf einem echten iPad wurde nichts getestet.**

## Andere Wandkalender ähneln sich stark, auch in ihren Schwächen

### Vergleich der wichtigsten Produkte

| Produkt | Aufbau | Aufgaben und Belohnung | Preis und Abo | Was wir daraus lernen |
|---|---|---|---|---|
| **Skylight Calendar 2**, 15 Zoll | Seitenmenü mit Startseite, Kalender, Aufgaben und mehr ([T](https://www.techbetweenthelines.com/skylight-calendar-2-review-a-genuinely-useful-device-that-cant-quite-get-out-of-its-own-way/)); Ansichten Terminplan, Tag, Woche, Monat ([H](https://skylight.zendesk.com/hc/en-us/articles/36625171368987-The-Calendar-Tab)) | Spalte je Person; die Aufgabenwoche zeigt **nur eine Person** ([H](https://skylight.zendesk.com/hc/en-us/articles/48832338430363--Feature-Week-View-for-Tasks)) | rund 300 bis 320 USD, Plus 79 USD/Jahr; Belohnungen und Fotos nur mit Plus ([S](https://the-calendar.net/reviews/skylight-calendar-review/)) | Eine Aufgabenwoche für mehrere Kinder ist schwer. Dein Raster ist eine Besonderheit. |
| **Hearth Display**, 27 Zoll | Tagesansicht mit Spalte je Person, dazu Woche und Monat ([H](https://hearth.zendesk.com/hc/en-us/articles/36247489113747-Calendar-Views-on-the-Hearth-Companion-App)) | Routinen Schritt für Schritt oder als Liste ([H](https://hearth.zendesk.com/hc/en-us/articles/34857506974483-Intro-to-Routines)); Kind fragt Belohnung an, Eltern geben frei ([H](https://hearth.zendesk.com/hc/en-us/articles/41327082604819-How-do-Stars-and-Rewards-Work)) | 699 USD, Mitgliedschaft 9 USD/Monat ([S](https://wetried.it/skylight-vs-hearth-display/)) | Kinder handeln frei, Eltern geben frei. |
| **Cozyla**, 15 bis 32 Zoll | Calendar+ 2: frei belegbare Kacheln ([H](https://www.cozyla.com/pages/all-in-one-smart-family-hub)); das neuere Neo: schlichter Start ohne Kacheln ([H](https://www.morningstar.com/news/accesswire/1198049msn/cozyla-debuts-the-first-voice-controlled-smart-family-system-with-calendar-plus-3-calendar-neo-and-routie-powered-by-voice-agent)) | Punkte, auch wechselnde Zuständigkeit ([H](https://apps.apple.com/us/app/cozyla/id6504553395)) | 15,6 Zoll im EU-Shop 299,99 EUR ([H](https://eu.cozyla.com/en-eu/products/digital-calendar-15-inch)); Abo-Angaben widersprechen sich | Auch ein Kachel-Anbieter baut inzwischen schlicht. |
| **Echo Show 16**, nur USA | Gerät bekommt eine Hauptrolle, etwa Familienkalender ([T](https://techbriefly.com/2026/12/17/amazon-begins-shipping-alexa-powered-echo-show-16/)) | Aufgaben über die Alexa-App; kein Belohnungssystem gefunden ([S](https://www.techgeartalk.com/echo-show-16-features/)) | Liste 499,99 USD ([T](https://computing.net/amazon-starts-shipping-echo-show-16-at-374-99-as-it-targets-family-organizers/)) | Eine klare Hauptaufgabe je Bildschirm. |
| **Dæly**, 15,6 Zoll, Graz | Woche und Monat, Farbe je Person ([T](https://www.trendingtopics.eu/daley-startup-calendar/)) | Münzen; eine einzelne Kundenstimme vermisst die automatische Gutschrift ([H](https://daely-shop.com/pages/reviews)) | 299 EUR ([H](https://daely-shop.com/products/daely-calendar-familienkalender-familienplaner-15-6)); Grundfunktionen laut Werbung ohne Abo | Sofortige Gutschrift ist eine Stärke von dir. |
| **Tabwee P15** | Tag, Woche, Monat; Test bemängelt Menüführung und deutsche Übersetzung ([T](https://www.techreviewer.de/tabwee-p15-im-test-digitaler-familienplaner-mit-kalender-aufgaben-und-fotodiashow/)) | Bonussterne mit Schwelle je Belohnung ([T](https://www.china-gadgets.de/tabwee-p15-display-kalender/)) | ab 188,95 EUR ([S](https://betterpick.de/digitaler-familienkalender/)) | Gutes Deutsch fällt auf. |
| **DAKboard**, Software | Baukasten für eigene Bildschirme ([H](https://dakboard.com/c/use-cases/digital-family-calendar/)) | Aufgaben nur in bezahlten Plänen ([H](https://dakboard.com/c/use-cases/tablet-calendar-for-wall/)) | kostenlos mit 2 Kalendern, bezahlt ab 5 USD/Monat ([H](https://dakboard.com/pricing)) | Baukästen verlangen Arbeit von den Eltern [U]. |
| **MyNestPlan**, deutsch | „Flur-Modus“, PIN zum Verlassen ([H](https://mynestplan.de/hilfe)) | Aufgaben auf einem Bildschirm mit Uhr und Terminen ([H](https://mynestplan.de/)) | 19,99 EUR einmalig ([H](https://mynestplan.de/)) | Deutsch und ohne Abo geht auch anderswo. |
| **Kindo**, Selbstbau | Spalte je Person; Kinderansicht mit großen Bildkarten; Fotorahmen bei Ruhe ([G](https://github.com/MacNite/kindo)) | Abhaken ohne PIN, Freigaben mit PIN; Sterne oder Taschengeld | Open Source | Deiner Rollenverteilung am nächsten. |
| **family-hub**, Selbstbau | **Fernansicht** mit größerer Schrift; abends nur noch Offenes ([G](https://github.com/drench44/family-hub)) | Kreis antippen, Guthaben je Kind, Auszahlung | Quelltext öffentlich | Ein Wandgerät braucht zwei Abstände: Lesen und Tippen. |
| **KNAX-Taschengeld-App** | App für Kinder, kein Wandkalender | virtuelles Konto, Sparziele, Eltern-PIN für Geld ([H](https://www.knax.de/spk-ro-aib/knax-klub/knax-taschengeld-app-infos-fuer-eltern.html)) | kostenlos | Dein Modell „Eltern zahlen bar, App führt Buch“ ist erprobt. |

Drei Muster ziehen sich durch. **Farbe je Person** ist Standard, oft ergänzt um einen Filter nach Person. **Das Kind tippt frei, Erwachsene schützen Geld und Einstellungen.** Und **bei Ruhe** zeigen mehrere Selbstbau-Projekte ein Foto oder eine Uhr, etwa [Prism](https://github.com/sandydargoport/prism) und [Beacon](https://github.com/asachs01/beacon) [G].

### Was Nutzer loben und kritisieren

Gelobt werden vor allem der gemeinsame Überblick und Routinen, die Kinder selbst abhaken. Die Belege sind aber meist Blogs, oft womöglich mit Werbeinteresse. Eine Familie berichtet nach über einem Jahr, dass die Eltern das Gerät täglich nutzen, die Kinder nur zeitweise ([S](https://www.blesserhouse.com/our-family-tried-the-skylight-calendar-heres-what-we-loved-didnt/)). Das ist eine Einzelstimme. Sie passt aber zu deiner Entscheidung, den Kalender zur Hauptansicht zu machen.

Für Kritik fand sich nur eine Zählung, und **sie stammt von einem Konkurrenten**: RemindHer verkauft selbst eine Familien-App und hat das Gerät nach eigener Aussage nicht getestet. Ausgewertet wurden 146 App-Store-Bewertungen zu Skylight mit nur einem oder zwei Sternen. Genannt werden Softwarefehler (48 %), Abo (21 %), Kalenderabgleich (18 %) und Preis (11 %) ([S](https://remindher.app/skylight-vs-cozyla/)). Das sind Anteile **an schlechten Bewertungen**, nicht an allen Besitzern. Als Hinweis taugt die Reihenfolge, als Statistik nicht.

Unabhängig davon taucht der Abgleich mehrfach auf. Skylight hat einen eigenen Hilfeartikel für iCloud-Kalender, die nicht mehr abgleichen ([H](https://skylight.zendesk.com/hc/en-us/articles/5368773834395-Did-your-iCloud-Calendar-stop-syncing-with-your-Skylight-despite-following-all-the-syncing-instructions)). Nutzer können eine normale Verzögerung kaum von einem Fehler unterscheiden. Daraus folgt eine zentrale Regel: **Der Kalender sagt immer, wie alt er ist.**

Bei Kindern kann der Reiz von Belohnungstafeln schnell nachlassen ([Raising Children Network, Auszug](https://raisingchildren.net.au/articles/reward_charts.html)). Wie schnell, ist nicht belegt. Zur Lesbarkeit aus der Entfernung und zur Zahl der nötigen Berührungen fand sich gar nichts. Das musst du zu Hause selbst prüfen.

### Was deine App anders macht

> **Der ruhige Familienkalender für ein Tablet, das du schon hast: auf Deutsch, ohne Abo, mit einem echten Sparschwein statt Sternen.**

Was dafür spricht: Bei Skylight und Hearth gehören Belohnungen zum bezahlten Teil ([S](https://the-calendar.net/reviews/skylight-calendar-review/), [H](https://hearthdisplay.com/products/hearth-display)). Alte Tablets fallen zunehmend heraus: Home Assistant verlangt seit November 2026 mindestens iPadOS 15.4 ([H](https://www.home-assistant.io/blog/2026/11/04/release-202611/)). Kein geprüftes Produkt dokumentiert Unterstützung für iOS 10. Das beweist nicht, dass es keines gibt. Dasselbe gilt für das Sparschwein: In der Stichprobe kam keines vor.

Was dagegen spricht: Bei anderen kann man Termine direkt am Gerät eintragen und vom Handy aus Aufgaben pflegen. Deine App liest den Kalender nur, und die Geräte gleichen sich nicht ab. Beides ist so entschieden, sollte aber niemanden überraschen. Außerdem gilt „Daten bleiben lokal“ streng genommen für Aufgaben, Geld und Fotos. Termine aus iCloud laufen über deinen eigenen kleinen Zwischendienst bei Cloudflare.

## Das Designskript: sechs Prinzipien und alle Bildschirme

### Sechs Prinzipien

1. **Der Kalender gehört nach vorn.** Alles andere ist ein kurzer Ausflug. Danach kehrt das Gerät von selbst zurück.
2. **Heute ist am stärksten.** Vergangenes und Zukünftiges tritt zurück.
3. **Farbe heißt Person, sonst nichts.** Der Rest bleibt weiß, grau und ein Blau für „jetzt“ und „ausgewählt“.
4. **Kinder tippen groß, Eltern tippen sicher.**
5. **Die App sagt, was sie weiß und was nicht.** Kein leerer Kalender ohne Erklärung.
6. **Kein Wettbewerb unter Geschwistern.** Feste Reihenfolge, kein Ranking, nichts Rotes für Verpasstes. Diese Regel ist aus Studien mit anderen Gruppen übertragen ([Auszug](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916940)), nicht an Familien zu Hause belegt.

### Drei Leseabstände

Flüssiges Lesen braucht eine Mindestgröße im Blickwinkel ([Legge & Bigelow, Auszug](https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Legge%20Bigelow%202011%20Does%20size%20matter%20for%20reading%3F%20A%20review%20of%20findings%20from%20vision%20science%20and%20typography.pdf)). Auf ein 9,7-Zoll-iPad umgerechnet sind das **rund 35 Pixel Schrifthöhe je Meter Abstand**. Eine Wochenspalte ist dort nur etwa 127 Pixel breit. Die Woche kann aus zwei Metern also gar nicht lesbar sein, egal wie gut sie gestaltet ist. Aus der Ferne wirken nur Farbe und Position.

| Abstand | Was lesbar sein soll | Schriftgröße |
|---|---|---|
| bis 0,5 m, beim Tippen | Termine, Aufgaben, Optionen | 14 bis 18 px |
| etwa 1 m | nächster Termin (Nachtansicht) | ab 36 px |
| 2 bis 3 m | Uhrzeit (Nachtansicht) | 104 px und mehr |

### Kalender: Woche

```
┌─────────┬──────────────────────────────────────────────────────────────┐
│Kalender │ Fr, 1. Januar 18:29    ◀ Heute ▶    KW 53    Woche | Monat   │
│Aufgaben │ [A Kind A   2/4]  [B Kind B   1/3]  [C Kind C     ✓]         │
│Sparen   │ ──────────────────────────────────────────────────────────── │
│         │         │Mo 28 │Di 29 │Mi 30 │Do 31 │Fr 1 HEUTE   │Sa 2 │So 3│
│         │ Ganztag │      │      │      │      │Tonne        │     │    │
│         │ 15:00   │      │      │      │      │▌Zahnarzt    │     │    │
│         │ 16:00   │      │      │      │      │▌15:30–16:30 │     │    │
│         │ 17:00   │      │▌Trai.│      │▌Trai.│             │     │    │
│         │ 18:00   │      │▌     │      │▌     │●━━ jetzt ━━ │     │    │
│Optionen │                                                  Stand 18:20 │
└─────────┴──────────────────────────────────────────────────────────────┘
```

Der Aufbau bleibt, wie du ihn freigegeben hast. Diese Regeln kommen dazu:

- **Jetzt bleibt sichtbar.** Nach fünf Minuten ohne Berührung rückt die Woche so, dass die Jetzt-Linie im oberen Drittel steht. Wer gerade scrollt, wird nicht gestört.
- **Terminblock:** Pastellfläche, links ein 4 Pixel breiter Streifen in der Personenfarbe, darin Titel und Uhrzeit in dunkler Schrift. Der Name im Titel bleibt die zweite Kennzeichnung neben der Farbe.
- **Kurze Termine** unter 44 Pixel Höhe zeigen nur den Titel. Die Uhrzeit ergibt sich aus der Position.
- **Gleichzeitige Termine:** zwei nebeneinander. Ab drei zeigt der Block den ersten Termin und „+2“, Antippen öffnet die Tagesliste.
- **Mehrere Kinder:** neutral graue Fläche, ein Streifen je Kind und die kleinen Profilbilder.
- **Vorbei:** heutige Termine werden durch eine hellere Fläche zurückgenommen, nicht durch blasse Schrift.
- **Stand:** unten rechts klein und immer sichtbar „Stand 18:20“.

**Person antippen** führt heute aus dem Kalender in die Aufgaben. Andere Produkte filtern an dieser Stelle den Kalender, etwa [FamilyWall](https://apps.apple.com/us/app/familywall-family-organizer/id496889629) [H]. Ich empfehle das auch: Termine der Person und neutrale Familientermine bleiben, der Rest verschwindet. Auch [ha-family-planner](https://github.com/LKrisKue/ha-family-planner) [G] hält die Familientermine beim Filtern sichtbar. **→ Frage 1 an dich**, weil es das freigegebene Verhalten ändert.

### Kalender: Monat

Höchstens drei Termine je Tag, in Monaten mit sechs Wochen zwei, dann „+ n weitere“. Das ist schon so gebaut. Antippen öffnet die Tagesliste. Dort stehen die Termine groß, mit Ort. Auf dem Handy erscheinen statt neutraler blauer Punkte Punkte in den Personenfarben.

### Aufgaben auf dem Tablet

Deine Wochenansicht bleibt. Geändert wird nur die **Verteilung der Breite**. Kinder dürfen nur heute abhaken, Vergangenes brauchen Eltern selten, Zukunft ist gesperrt. Trotzdem ist heute jede Spalte gleich schmal.

| Bei 1024 px Breite und 3 Kindern | Heute (2.0) | Vorschlag |
|---|---|---|
| Feld „heute“ | 40 px, etwa 7,7 mm | **rund 77 px, etwa 15 mm** |
| Felder der anderen Tage | 40 px | 34 px, nur mit Eltern-PIN nutzbar |
| Umschalten auf einen Tag | unter 252 px je Kind | unverändert: 6 × 32 + 60 = 252 px |

Zum Vergleich: Apple nennt 44 Punkte als Standard und 28 als Minimum ([G](https://developer.apple.com/design/human-interface-guidelines/accessibility)). Für kleine Kinder empfiehlt die Nielsen Norman Group 2 × 2 cm ([Auszug](https://www.nngroup.com/articles/children-ux-physical-development/)). Auch der Vorschlag erreicht das nicht ganz, verdoppelt aber fast die Breite, **ohne dass die Woche früher verschwindet**. Das ist der wichtigste Einzelvorschlag für die Kinder.

Weitere Regeln:

- Die Spaltenköpfe zeigen nur „Mo“ und „28“, damit sie in 32 Pixel passen.
- Vergangene offene Tage werden zu einem kleinen grauen Punkt, Zukunft bleibt leer. So sinkt die Zahl der Kreise deutlich und „heute“ sticht hervor [U]. **→ Frage 7**, zusammen mit den helleren Terminflächen.
- Die Namen stehen in dunkler Schrift, die Farbe trägt das Profilbild.
- **Symbol antippen** öffnet ein kleines Fenster mit Symbol, Name, Tagen und Betrag. „Bearbeiten“ führt zur PIN. Heute öffnet sich sofort das große Formular.
- Jedes Symbol kommt nur einmal vor. Die App warnt, wenn es schon vergeben ist.

### Sparen

Das Sparschwein bleibt die Hauptfigur, und der Betrag steht groß daneben. Drei Ergänzungen:

- **Auszahlung korrigieren.** Eine gebuchte Auszahlung lässt sich in 2.0 in der App nicht zurücknehmen. Neu: „Letzte Auszahlung zurücknehmen“, mit PIN.
- **Sparziel je Kind** mit Name, optionalem Foto und dem Satz „noch 4,20 €“. PocketJr zeigt zum Beispiel ein Foto des Wunsches mit einem Balken, der näher rückt ([H](https://www.pocketjr.com/learn/teaching-kids-savings-goals)). **→ Frage 4**
- **Beträge verbergen**, bis man das Sparschwein antippt. An der Wand liest jeder Besuch mit. **→ Frage 5**

Ob Geld die Freude am Helfen mindert, ist in der Forschung umstritten ([Deci u. a., Auszug](https://pubmed.ncbi.nlm.nih.gov/10589297/), Gegenposition [Cameron u. a., Auszug](https://pmc.ncbi.nlm.nih.gov/articles/PMC2731358)). Vorsichtig gestaltet heißt: Die Rückmeldung nennt die Tat, nicht den Betrag. Nichts wird abgezogen, keine Serie geht „kaputt“.

### Optionen

Aus der langen Liste wird eine Übersicht mit sieben Zeilen: Kalender, Personen, Aufgaben, Sparen, PIN, Sicherung, Gerät. Jede Zeile zeigt ihren Zustand, zum Beispiel „Kalender: verbunden, Stand 18:20“. Die Farbe wählst du künftig aus einer Reihe, belegte Farben sind markiert. In 2.0 schaltet jeder Tipp zur nächsten Farbe, und zwei Kinder können dieselbe bekommen.

### Ruhe und Nacht

**Am Tag** bleibt der Kalender stehen, wie du es willst. Nach fünf Minuten ohne Berührung kehrt die App zur aktuellen Woche und zu allen Personen zurück und schließt reine Anzeigefenster. Offene Formulare fasst sie nicht an. Ob sie auch von den Aufgaben zum Kalender zurückspringen soll, ist **→ Frage 2**.

**In der Nacht**, etwa von 21 bis 6 Uhr, schlage ich eine dunkle Ansicht vor: Uhrzeit in 120 Pixel, darunter der erste Termin von morgen in 36 Pixel. Keine Bewegung, keine Beträge. Antippen zeigt für zwei Minuten die normale Ansicht. **→ Frage 3**, weil dann nachts nicht der Kalender zu sehen ist.

Wichtig dabei: Eine Webseite kann die Hintergrundbeleuchtung nicht herunterregeln. Das müssen das iPad selbst oder Fully Kiosk tun.

### Handy

Die Kreise mit 68 Pixeln sind gut. Zwei Dinge fehlen. Die Terminliste beginnt immer am Montag, auch wenn Freitag ist; sie soll bei „heute“ starten. Und den Namen einer Aufgabe siehst du nur über „Aufgaben verwalten“. Die Rückmeldung nach dem Abhaken soll ihn nennen.

### Vier Abläufe, die immer klappen müssen

| Ablauf | Schritte | Ziel |
|---|---|---|
| Kind hakt ab | Kreis antippen → Haken sofort → Meldung „Zähne putzen erledigt · Rückgängig“ | 1 Berührung, keine PIN |
| Versehentlich getippt | „Rückgängig“ oder Kreis noch einmal antippen | 1 Berührung |
| Gestern nachtragen | Punkt antippen → PIN → Haken | 1 Berührung plus PIN |
| Auszahlen | Sparen → Auszahlen → PIN → Betrag bestätigen | 3 Berührungen plus PIN |

Auf dem Tablet gilt der erste Ablauf ab der Aufgabenansicht. Vom Kalender aus kommt ein Tipp ins Menü dazu.

## Die Maße: Farben, Schrift, Abstände und Zustände

### Farben

Der Kontrast sagt, wie stark sich Schrift vom Hintergrund abhebt. Der Standard WCAG verlangt für normale Schrift mindestens 4,5 und für wichtige Formen mindestens 3 ([G](https://www.w3.org/TR/WCAG22/#contrast-minimum)). Alle Werte sind neu berechnet und abgerundet.

| Zweck | Farbe | Kontrast | Ersetzt |
|---|---|---|---|
| Hintergrund | `#FFFFFF` | | |
| Ruhige Fläche | `#F3F4F8` | | |
| Hauptschrift | `#20232E` | 15,65 auf Weiß | bleibt |
| Zweite Schrift, auch auf Pastell | `#4B5563` | 7,55 auf Weiß, mindestens 5,52 auf den Pastelltönen unten | halb durchsichtige Schrift |
| Leise Schrift, nur auf Weiß oder ruhiger Fläche | `#5F6577` | 5,81 und 5,28 | `#7A7F90` mit 3,98 |
| Blau für „jetzt“ und „ausgewählt“ | `#3F5BE0` | 5,54 auf Weiß | bleibt |
| Grauer Punkt, wichtige Umrisse | `#8A90A2` | 3,18 auf Weiß | `#CFD3DE` mit 1,49 |
| Trennlinie, reine Zierde | `#ECEEF3` | 1,16 | bleibt |
| Fehler | `#B3261E` auf `#FDECEB` | 5,71 | nie ohne Text |
| Hinweis | `#7A4D00` auf `#FFF4D6` | 6,63 | |
| Nacht: Schrift | `#E5E7EB` auf `#111827` | 14,32 | neu |
| Nacht: zweite Schrift | `#9CA3AF` auf `#111827` | 6,98 | neu |

**Personenfarben.** Die Töne sind etwas dunkler als heute, damit weiße Buchstaben darauf lesbar sind. Die Pastellfläche mischt 20 % Farbe mit Weiß (heute 34 %). Das wirkt ruhiger, und der Streifen hält die Person erkennbar.

| Person | Kräftig | Weiß darauf | Pastell | Hauptschrift auf Pastell | Streifen gegen Pastell |
|---|---|---|---|---|---|
| Koralle | `#C8431F` | 4,90 | `#F4D9D2` | 11,70 | 3,67 |
| Blau | `#2F6FDE` | 4,71 | `#D5E2F8` | 11,97 | 3,61 |
| Grün | `#1F7F45` | 5,02 | `#D2E5DA` | 11,89 | 3,81 |
| Violett | `#8A43D0` | 5,53 | `#E8D9F6` | 11,69 | 4,13 |
| Ocker | `#A86200` | 4,75 | `#EEE0CC` | 12,05 | 3,66 |
| Beere | `#C42A77` | 5,32 | `#F3D4E4` | 11,44 | 3,89 |
| Petrol | `#0F7D8C` | 4,84 | `#CFE5E8` | 11,94 | 3,69 |
| *Neutral, keine Person* | `#6B7690` | 4,54 | `#E1E4E9` | 12,28 | 3,56 |

Grau entfällt als Personenfarbe, weil es mit neutralen Terminen verwechselt wird. Die App rechnet alte Farben nur bei der Anzeige um. **Gespeicherte Daten und alte Sicherungen bleiben unverändert.** Eine Simulation für Farbfehlsichtigkeit steht noch aus. Deshalb steht neben der Farbe immer ein Name, Bild oder Buchstabe.

### Schrift, Abstand und Größe

Es bleibt bei der Systemschrift des Geräts. Das ist schnell und braucht kein Nachladen.

| Baustein | Maß |
|---|---|
| Kleinste Schrift | 13 px (Uhrzeiten, Spaltenköpfe, Stand) |
| Termintitel | 14 px, halbfett, höchstens 2 Zeilen |
| Fließtext, Namen, Knöpfe | 16 px |
| Datum und Uhrzeit oben | 20 px |
| Fenstertitel und Beträge | 20 und 26 px |
| Nacht: Termin und Uhr | 36 und 120 px, gleich breite Ziffern |
| Abstände | 4, 8, 12, 16, 24 px |
| Ecken | 8 px Termin, 12 px Knopf, 20 px Fenster |
| Schatten | keiner, außer bei Fenstern |
| Bedienelemente für Eltern | mindestens 52 px, Untergrenze 44 px |
| Heute-Feld für Kinder | mindestens 60 px breit und hoch |
| Personenleiste | 56 px hoch (heute 44) |
| Abstand zwischen Knöpfen | mindestens 8 px |

### Symbole und Bewegung

Im Menü stehen immer Symbol **und** Wort, wie heute. Aufgaben bleiben reine Symbole. Nimm konkrete Dinge wie Zahnbürste oder Bett. Emojis sehen je nach Gerät anders aus. Für das Menü empfehle ich deshalb später einfache, fest eingebaute Liniensymbole, für Aufgaben reichen Emojis.

| Anlass | Bewegung |
|---|---|
| Antippen | Reaktion in höchstens 100 ms |
| Haken | 200 ms |
| Fenster | 250 ms auf, 200 ms zu |
| Münze und Sparschwein | zusammen höchstens 1,5 s, nur beim Abhaken |
| Alles für heute erledigt | Zähler wird zum Haken, kein Feuerwerk |
| Ruhezustand | keine Bewegung |

Die Animationen verschieben und überblenden nur, weil das alte Geräte am wenigsten belastet ([MDN, G](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)). Ist in iOS „Bewegung reduzieren“ an, entfallen sie. Das iPad 4 mit iOS 10.3 versteht diese Einstellung ([G](https://github.com/mdn/browser-compat-data)).

### Zustände und Texte

| Zustand | So sieht es aus | Text |
|---|---|---|
| Aktuell | kleine graue Zeile | „Stand 18:20“ |
| Lädt zum ersten Mal | ruhige Fläche, kein Kreisel | „Termine werden geladen …“ |
| Nichts geplant | leeres Raster, kein Warnzeichen | „Diese Woche ist nichts eingetragen.“ |
| Offline | letzte Termine bleiben, Zeile gelb | „Keine Verbindung. Termine von 16:10 Uhr.“ |
| Veraltet, älter als 2 Stunden | wie oben, mit Datum | „Termine von gestern, 18:20 Uhr. Bitte WLAN prüfen.“ |
| Zugang abgelehnt | Zeile rot mit Symbol | „Der Kalender braucht eine neue Anmeldung. Optionen öffnen.“ |
| Zeitraum nicht geladen | Hinweis mit Knopf | „Diese Woche ist noch nicht geladen. Erneut versuchen.“ |
| Keine Aufgaben | Zeile je Person | „Heute ist nichts zu tun.“ |
| Zukunft | Feld leer, Antippen erklärt | „Das geht erst am Samstag.“ |
| Vergangenheit | PIN-Fenster | „Gestern ändern: bitte Eltern-PIN.“ |
| Speicher voll oder gesperrt | roter Streifen oben | „Daten werden gerade nicht gespeichert. Bitte Sicherung anlegen.“ |

Die Grenze von zwei Stunden ist ein Vorschlag [U]. Technische Wörter wie „Worker“ oder „CORS“ gehören nur in die Optionen, unter „Details“.

### Barrierefreiheit und Montage

- **Nie nur Farbe:** Erledigt ist ein Haken, Person ein Name oder Bild. Das ist eine Grundanforderung des Standards ([G](https://www.w3.org/TR/WCAG22/#use-of-color)).
- **Nie nur Wischen:** Für jede Wischgeste gibt es einen Knopf ([G](https://www.w3.org/TR/WCAG22/#dragging-movements)). Das erfüllt 2.0 beim Tageswechsel auf dem Handy.
- **Tastatur und Vorlesen:** sichtbarer Rahmen um das gewählte Element, Fenster mit Namen, Termine auch per Eingabetaste.
- **Höhe an der Wand:** US-Empfehlungen nennen für 5- bis 8-Jährige höchstens etwa 102 cm Reichhöhe ([Auszug](https://www.access-board.gov/ada/guides/chapter-3-operable-parts/)). Hänge das Tablet so, dass der untere Teil darunter liegt.
- **Akku:** Dauerhaft geladene Tablets mit aufgeblähtem Akku werden in Foren mehrfach geschildert ([unter anderem hier, Auszug](https://discussions.apple.com/thread/254073060)). Nimm eine lösbare Halterung und prüfe regelmäßig, ob sich das Display wölbt. Ein gewölbtes Gerät nicht weiter benutzen ([iFixit, Auszug](https://www.ifixit.com/Wiki/What_to_do_with_a_swollen_battery)).

## Version 2.0 erfüllt das Grundkonzept, aber noch nicht den Dauerbetrieb

Viel passt schon: Letzte Termine bleiben bei einem Ausfall stehen, Verpasstes wird nicht rot, das Sparschwein bewegt sich nur beim Abhaken, und der Kalender lädt alle zehn Minuten neu. Diese Lücken habe ich im Code gefunden, die mit „gemessen“ zusätzlich im Browser.

| Regel | Befund in 2.0 | Gewicht |
|---|---|---|
| Jetzt bleibt sichtbar | Um 7 Uhr geöffnet und nicht berührt, liegt die Linie um 19 Uhr unter dem Bildrand (gemessen) | **hoch** |
| Rückkehr zu heute | Andere Woche, Personenfilter und Aufgabenansicht bleiben stehen; der Kalender springt erst um Mitternacht zurück | **hoch** |
| Alter der Termine sichtbar | Im Kalender nur bei Fehlern; sonst steht es nur in den Optionen | **hoch** |
| Verständliche Fehler | Jeder Fehler heißt „Offline“, dazu Text wie „vom Browser blockiert (CORS)“ (gemessen) | **hoch** |
| Lesbare Schrift, 4,5 | Leise Schrift 3,98 auf Weiß; Uhrzeit im Termin je nach Farbe 3,98 bis 4,36; vergangene Termine in Listen rund 2,5; Namen im Raster in Grün 3,53 und Koralle 3,68 | **hoch** |
| Heute-Feld 60 px | 40 px bei 1024 px Breite und 3 Kindern, 37 px bei 962 px, 60 px bei 2 Kindern (gemessen) | **hoch** |
| Handy startet bei heute | Liste beginnt am Montag | mittel |
| Höchstens zwei Termine nebeneinander | Keine Grenze; vier gleichzeitige Termine sind je 29 px breit und unlesbar (gemessen) | mittel |
| Saubere kurze Termine | Bei 45 Minuten ist die Uhrzeit unten abgeschnitten (gemessen) | mittel |
| Person filtert den Kalender | Antippen wechselt zu den Aufgaben (gemessen) | mittel, Frage 1 |
| Name der Aufgabe beim Abhaken | Keine Meldung. Rückgängig geht durch erneutes Antippen, wird aber nicht erklärt | mittel |
| Auszahlung korrigierbar | Nicht möglich | mittel |
| Formular geht nicht verloren | Die PIN läuft nach 2 Minuten ab, auch während du tippst. Ungespeicherte Änderungen an einer Aufgabe sind dann weg | mittel, Frage 6 |
| Kleinste Schrift 13 px | „ganztägig“ 10 px; Uhrzeiten, Spaltenköpfe und Monatstermine 12 px | mittel |
| Weniger Bewegung | „Bewegung reduzieren“ wird nicht beachtet | mittel |
| Nachtansicht | Nicht vorhanden | niedrig, Frage 3 |
| Tastatur und Vorlesen | Auswahlrahmen abgeschaltet, Fenster ohne Namen, Termine nicht per Eingabetaste | niedrig an der Wand |

Ein Punkt zur Beobachtung: Die App baut den Kalender jede Minute komplett neu auf. Ob das iPad 4 dabei ruckelt, kann nur ein Versuch am Gerät zeigen.

## Fahrplan: erst vertrauenswürdig, dann kindgerecht, dann schöner

Vorab stehen die beiden Punkte, die schon im Projektplan sind: **2.0 auf dem echten iPad ansehen** und **den iCloud-Kalender fertig verbinden**. Ohne echte Termine lässt sich das Design nicht beurteilen.

| Stufe | Aufgabe | Fertig, wenn … (prüfbar) |
|---|---|---|
| **1: Vertrauen** (2.1) | Jetzt bleibt im Bild | Start 7:00, Uhr auf 19:00 gestellt, keine Berührung: Linie ist sichtbar. Berührung vor weniger als 5 Minuten: Position bleibt. |
| | Rückkehr nach Ruhe | Nach 5 Minuten: aktuelle Woche, alle Personen. Offenes Formular bleibt offen. |
| | Stand und Fehlertexte | „Stand HH:MM“ ist immer sichtbar. Bei Ausfall bleiben Termine stehen, der Text enthält weder „Worker“ noch „CORS“. |
| | Lesbarkeit | Ein Test berechnet die Farbpaare: Schrift mindestens 4,5, wichtige Formen mindestens 3. Keine Schrift unter 13 px. |
| | Handy startet heute | Am Freitag steht „heute“ ohne Scrollen im Bild. |
| | Weniger Bewegung | Mit der Einstellung läuft keine Animation, der Betrag stimmt sofort. |
| **2: Kinder** (2.2) | Breite Heute-Spalte, falls Ja zu Frage 7 | 1024 px und 3 Kinder: Heute-Feld mindestens 60 × 60 px und 21 Tagesspalten sichtbar. 4 Kinder: weiterhin ein Tag. |
| | Rückmeldung mit Rückgängig | Meldung nennt die Aufgabe. „Rückgängig“ stellt Haken und Betrag genau wieder her. |
| | Aufgabendetails | Symbol öffnet kleines Fenster mit Name, Tagen, Betrag, ohne Eingabefelder. |
| | Volle und kurze Termine | Vier gleichzeitige Termine: höchstens zwei Spalten, „+n“ öffnet alle. Keine abgeschnittene Zeile bei 30, 45, 60 Minuten. |
| | Neue Farben und Streifen, falls Ja zu Frage 7 | Alte Sicherung lädt unverändert. Gespeicherte Farbwerte bleiben gleich. |
| | Kalenderfilter, falls Ja zu Frage 1 | Person antippen: nur ihre und neutrale Termine, Ansicht bleibt Kalender. |
| **3: Ausbau** (2.3 und später) | Optionen als Übersicht | Jeder Bereich ist mit einem Tipp erreichbar. Doppelte Farben sind nicht wählbar. |
| | Auszahlung zurücknehmen | Mit PIN. Guthaben und Verlauf stimmen danach. |
| | Nachtansicht, falls Ja | Zur eingestellten Zeit dunkel, Uhr mindestens 104 px, Tippen zeigt 2 Minuten die normale Ansicht. |
| | Sparziel, falls Ja | „Noch X €“ stimmt nach Abhaken und Auszahlen. Ziel ist in der Sicherung enthalten. |
| | Beruflicher Kalender | Wie geplant. Empfehlung: an der Wand nur „Beschäftigt“, kein Titel. |

Jede Stufe gehört auf einen eigenen Branch, mit Tests, neuer Versionsnummer und deinem Ja vor der Veröffentlichung.

**Der wichtigste Test kostet nichts:** Lass jedes Kind eine Aufgabe abhaken, ohne zu helfen. Fotografiere den Bildschirm aus 1, 2 und 3 Metern. Schau eine Woche lang abends, ob das Gerät den richtigen Tag zeigt.

## Diese Fragen kannst nur du beantworten

| # | Frage | Meine Empfehlung | Berührt deine Entscheidung |
|---|---|---|---|
| 1 | Soll ein Tipp auf eine Person im Kalender den **Kalender filtern** statt zu den Aufgaben zu springen? | Ja | Personenleiste in 2.0 |
| 2 | Soll die App nach 5 Minuten auch **von den Aufgaben zum Kalender** zurückkehren? | Ja | Kalender als Hauptansicht, hier gestärkt |
| 3 | Möchtest du nachts eine **dunkle Uhr mit dem ersten Termin** von morgen? | Ja, abschaltbar | Kalender als Hauptansicht |
| 4 | Soll jedes Kind ein **Sparziel** mit Foto haben? | Ja, freiwillig | neue Funktion |
| 5 | Sollen **Sparbeträge** an der Wand verborgen sein, bis man tippt? | Abhängig von eurem Besuch | Sparschwein-Leiste in 2.0 |
| 6 | Darf die PIN-Zeit beim Tippen **neu beginnen**, also 2 Minuten ab der letzten Eingabe? | Ja | „Entsperrung 2 Minuten“ |
| 7 | Gefallen dir **hellere Terminflächen mit farbigem Streifen** und im Aufgabenraster die **breite Heute-Spalte mit Punkten** statt Kreisen an vergangenen Tagen? | Erst als Vorschau ansehen | freigegebenes Design |
| 8 | Wie alt sind die Kinder, und wie hoch hängt das Tablet? | | bestimmt die Mindestgröße |

## Was diese Recherche nicht leisten kann

Die Produktangaben sind Momentaufnahmen vom 1. Januar 2027, überwiegend aus Suchauszügen. **Widersprüche** gibt es unter anderem bei den Abo-Kosten von Cozyla und Hearth und bei der Frage, welche Skylight-Funktionen das Abo brauchen. Zu Schriftgrößen, Farben und Knopfgrößen der Konkurrenz fand sich nichts. Ein optischer Vergleich ist deshalb nicht möglich.

Nutzerstimmen kommen meist aus den USA. Deutsche Stimmen fehlen fast ganz. Studien zu Familien-Wandkalendern wurden nicht gefunden, die Forschung zu Lesbarkeit, Belohnung und Vergleich stammt aus anderen Situationen. Die Millimeterangaben gehen von 264 Bildpunkten je Zoll beim iPad 4 aus und gelten nicht für das Fire-Tablet.

Meine Messungen liefen in einem aktuellen Chromium mit Beispieldaten. Sie zeigen Layout und Logik, nicht Tempo, Schriftbild oder Bedienung unter iOS 10. Die Maße in diesem Skript sind gut begründete Startwerte. Endgültig werden sie erst, wenn eure Kinder damit getippt haben.

## Fazit

Die Recherche verschiebt den Schwerpunkt. Aussehen und Funktionen sind bei dir näher an fertigen Produkten, als man bei einem Eigenbau erwarten würde. Der Unterschied liegt in den Stunden, in denen niemand das Gerät berührt. Ein Wandkalender wird selten bedient, aber ständig angeschaut, und genau dafür ist 2.0 noch nicht fertig.

Deine Grenzen helfen dabei. Das alte iPad verbietet aufwendige Effekte, die Ruhe verbietet Kacheln und Punktestände, das reine Lesen des Kalenders vermeidet Konflikte beim Abgleich. Wer diese Grenzen ernst nimmt, baut nicht den kleineren Skylight, sondern ein eigenes, leiseres Produkt.
