# Projektstand, Absprachen und Plan

Gemeinsames Dokument für alle Beteiligten und KI-Werkzeuge. Regeln zur Zusammenarbeit: [`AGENTS.md`](../AGENTS.md).

## Ziel
Ein Familien-Dashboard für ein Wandtablet. Es zeigt den Familienkalender. Kinder haken Aufgaben ab und füllen damit
ihr Sparschwein. Eltern verwalten alles per PIN.

Es ist ein privates Familienprojekt und soll **nicht kommerziell** werden. Angestrebt sind ein hoher Reifegrad und ein
fester Qualitätsstandard: im Dauerbetrieb zuverlässig, gut lesbar, für Kinder leicht bedienbar, jede Änderung getestet.

## Aktueller Stand
- **Live:** Version 2.1 auf `main`, überarbeitetes Design, https://marcohallister.github.io/FamilyDashboard/
- **Geräte:** iPad 4 (iOS 10.3.3) mit Geführtem Zugriff, Fire HD 8 mit Fully Kiosk, iPhone
- **Kalender:** Der Worker (`worker/worker.mjs`) ist bei Cloudflare angelegt und erreicht iCloud, hat aber zuletzt keinen
  Kalender erkannt. Nächster Schritt: aktuelle Fassung einspielen und die Diagnosemeldung auswerten.

## Woran gerade gearbeitet wird
| Aufgabe | Branch | Dateien | Seit |
|---|---|---|---|
| 2.2: Farbe für allgemeine Termine, heute deutlicher, wartet auf Freigabe für `main` | `apt/zen-faraday-w9l6k1` | `index.html`, `tests/views.test.js` | 02.01.2027 |

## So ist die App aufgebaut (ab 2.0)
- Start mit der Kalenderwoche, umschaltbar auf Monat. Ohne verbundenen Kalender startet die App mit den Aufgaben.
- Menü: Kalender, Aufgaben, Sparen (mit Auszahlung), Optionen. Auf dem Handy unten.
- Aufgaben: Wochenraster mit breiter Heute-Spalte. Vergangene Tage zeigen Haken oder Punkt, die Zukunft ist leer. Hat eine Person
  weniger als 252 px Breite, zeigt dasselbe Raster nur einen Tag. Symbol antippen zeigt Details.
- Nach dem Abhaken von heute erscheint 6 Sekunden „Rückgängig“ im Kopf, nicht über den Aufgaben.
- Sparen ist eine eigene Seite: Guthaben, Summe dieser Woche, letzte Auszahlung, Auszahlen mit PIN.
- Der Kalender folgt der Uhrzeit, solange niemand selbst geschoben hat. Im Kopf steht immer der Stand der Termine.
  Auf dem Handy beginnt die Liste bei heute und reicht sieben Tage voraus.
- Farben: `SHADES` und `shades()` leiten aus der gespeicherten Profilfarbe einen kräftigen, einen hellen und einen dunklen Ton ab.
- Symbole: gespeichert bleibt das Emoji, `TASK_ICONS` zeigt dazu ein Liniensymbol (meist Lucide, ISC-Lizenz). Eigene Zeichen bleiben unverändert.
- Handy: Tagesleiste und ein Kreis je Aufgabe, direkt antippen hakt ab. Details unter „Aufgaben verwalten“.
- Personenleiste mit Fortschrittsring und Zahl, in den Aufgaben zugleich Spaltenkopf. Antippen zeigt nur diese Person. Pins gibt es nicht mehr.
- Steht der Name eines Kindes im Termintitel, bekommt der Termin dessen Farbe, sonst die Farbe für allgemeine Termine
  (ab 2.2 unter Optionen → Kalender, Vorgabe Grau, in Backups enthalten).
- Profilfotos unter Optionen, verkleinert und nur lokal gespeichert, in Backups enthalten.
- Tests: `app` (Regeln, PIN, Sparen), `calendar` (Termine), `views` (Ansichten, Fotos), `worker`.

## Designkonzept
[`DESIGN.md`](DESIGN.md) enthält den Vergleich mit anderen Wandkalendern, UX- und UI-Vorgaben, die Lücken von Version 2.0 und
einen Fahrplan mit prüfbaren Kriterien. **Es ist ein Vorschlag.** Verbindlich wird ein Punkt erst, wenn er hier unter „Entscheidungen“ steht.

## Entscheidungen
| Datum | Entscheidung |
|---|---|
| 11/2026 | Eine `index.html` ohne Framework, Daten nur lokal auf dem Gerät |
| 11/2026 | Aufgaben nur als Symbol, Details nach Antippen |
| 11/2026 | Heute ohne PIN, vergangene Tage nur mit PIN, Zukunft gesperrt. Entsperrung 2 Minuten, manuell sperrbar |
| 11/2026 | Beträge gelten zum Zeitpunkt des Abhakens, spätere Änderungen wirken nicht zurück |
| 11/2026 | Sparschwein-Animation nur beim Abhaken, nie beim Wechsel von Tag, Woche oder Person |
| 11/2026 | Kalender nur lesend. Ohne verbundenen Kalender wird er nicht angezeigt |
| 01.01.2027 | Eine gemeinsame Version für alle Geräte, kein zweites Repo |
| 01.01.2027 | Passt die Woche nicht neben den Kalender, zeigt das Raster nur den aktuellen Tag |
| 01.01.2027 | Neues Design: **Der Kalender ist die Hauptansicht.** Ruhig, viel Weiß, Menü links, Personenleiste oben, Termine als Pastellblöcke. Nicht bunt, nicht überladen |
| 01.01.2027 | Neues Design: keine eigene Tagesansicht für Aufgaben, sie war zu unruhig. Die Woche bleibt und reduziert sich nur bei zu vielen Profilen auf einen Tag |
| 01.01.2027 | Neues Design freigegeben und als Version 2.0 übernommen, der Vorschau-Ordner ist entfernt |
| 01.01.2027 | Profilfotos gewünscht. Kein Wetter, Essensplan vorerst nicht |
| 01.01.2027 | Nicht kommerziell. Maßstab sind Reifegrad und Qualität, nicht der Wettbewerb |
| 01.01.2027 | Ergebnisse, Entscheidungen und Absprachen werden immer im Repo dokumentiert, damit alle Werkzeuge denselben Stand haben |
| 01.01.2027 | Überarbeitetes Design freigegeben (2.1): Farbe steht nur für Personen, Auswahl und Uhrzeit dunkel, Termine hell ohne Streifen |
| 01.01.2027 | 2.1: Liniensymbole statt Emojis, breite Heute-Spalte, Punkte für vergangene Tage, „Rückgängig“, Sparen als eigene Seite |
| 01.01.2027 | Beruflicher Microsoft-365-Kalender soll als persönlicher Kalender dazukommen |
| 02.01.2027 | Gewünscht: Farbe für allgemeine Termine wählbar, heutiger Tag im Kalender deutlicher als mit Grau (Umsetzung 2.2: dunkler Kopf und Rahmen) |

## Plan
1. Version 2.1 auf dem echten iPad 4 prüfen
2. iCloud-Kalender fertig verbinden (aktuellen Worker einspielen, Diagnose auswerten)
3. Zweiten Kalender ergänzen: beruflicher Microsoft-365-Kalender als persönlicher Kalender

Vorgeschlagen, **noch nicht freigegeben** (Details und Kriterien in `DESIGN.md`):
- Verlässlichkeit: automatische Rückkehr zur aktuellen Woche, genauere Fehlermeldungen statt „Offline“
- Bedienung: Details dichter und kurzer Termine
- später: Nachtansicht, Sparziele, Auszahlung zurücknehmen, Optionen als Übersicht

## Offene Entscheidungen des Eigentümers
1. Person antippen: Kalender filtern statt zu den Aufgaben wechseln?
2. Nach 5 Minuten Ruhe auch von den Aufgaben zum Kalender zurückkehren?
3. Nachts eine dunkle Uhr mit dem ersten Termin von morgen?
4. Sparziel je Kind, auf Wunsch mit Foto?
5. Sparbeträge verbergen, bis man tippt?
6. PIN-Zeit bei jeder Eingabe neu beginnen lassen?
7. Alter der Kinder (ungefähr, ohne Namen) und Höhe des Tablets an der Wand?

## Wartet auf den Eigentümer (am Rechner)
- [ ] **Worker bei Cloudflare aktualisieren:** Inhalt von `worker/worker.mjs` (main) unter „Edit code“ einfügen, **Deploy**.
      Danach in der App Optionen → Kalender → iCloud (Worker) → „Speichern und verbinden“ und die Meldung weitergeben.
- [ ] **Beruflichen Kalender veröffentlichen:** Das Teilen-Fenster bietet nur Personen an. Im Browser prüfen:
      outlook.office.com → Zahnrad → Kalender → Freigegebene Kalender → „Kalender veröffentlichen“, nur Verfügbarkeit, ICS-Link.
      Fehlt der Abschnitt, ist es vermutlich von der Firma gesperrt: IT um Freigabe bitten.
      Den Link nie in Chat oder Repo schreiben, nur als Secret im Worker.
- [ ] **Version 2.1 auf dem iPad 4 ansehen**, Profilfotos unter Optionen neu hinzufügen.

## Zum beruflichen Kalender (gewünscht, noch nicht gebaut)
- Weg: in Outlook als ICS-Link veröffentlichen, der Worker ruft ihn zusätzlich zu iCloud ab. Der Link gehört nur als Secret in den Worker.
- Der Worker kann bisher entweder iCloud oder eine ICS-Adresse, noch nicht beides zusammen.
- Outlook nutzt Windows-Zeitzonennamen („W. Europe Standard Time“). Die App kennt sie nicht und nimmt die Gerätezeit, dafür braucht es eine Zuordnung.
- Zu klären: Erlaubt die Firma das Veröffentlichen? Voller Titel oder nur „Beschäftigt“? Welche Person und Farbe?

## Offene Ideen, noch nicht beschlossen
- Abgleich zwischen Geräten und Zugriff von unterwegs. Denkbar über den vorhandenen Worker mit Datenbank.
  Zu klären: gleichzeitige Änderungen, Datenschutz, Kosten

## Verlauf
| Version | Inhalt |
|---|---|
| 2.2 | Farbe für allgemeine Termine wählbar, heute im Kalender dunkel gerahmt (noch nicht live) |
| 2.1 | Überarbeitetes Design: Farbe nur für Personen, Liniensymbole, breite Heute-Spalte, „Rückgängig“, Sparen als Seite |
| 2.0 | Neues Design: Kalender als Hauptansicht, Menü, Personenleiste, Profilfotos |
| 1.14 | Tagesansicht, wenn die Woche nicht neben den Kalender passt |
| 1.13 | Kalender auch bei drei angepinnten Profilen sichtbar |
| 1.12 | Sparschweine auf dem iPad sichtbar, Tablet-Betrieb stabilisiert |
| 1.10 | Sparschweine bleiben bei vielen Aufgaben im Bild |
| 1.9 | Kompatibilität mit iPad 4 |
| 1.6–1.8 | Kalender mit Wochen- und Monatsansicht, Worker, Verbindungshilfen |
