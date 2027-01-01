# Projektstand, Absprachen und Plan

Gemeinsames Dokument für alle Beteiligten und KI-Werkzeuge. Regeln zur Zusammenarbeit: [`AGENTS.md`](../AGENTS.md).

## Ziel
Ein Familien-Dashboard für ein Wandtablet. Es zeigt den Familienkalender. Kinder haken Aufgaben ab und füllen damit
ihr Sparschwein. Eltern verwalten alles per PIN.

Es ist ein privates Familienprojekt und soll **nicht kommerziell** werden. Angestrebt sind ein hoher Reifegrad und ein
fester Qualitätsstandard: im Dauerbetrieb zuverlässig, gut lesbar, für Kinder leicht bedienbar, jede Änderung getestet.

## Aktueller Stand
- **Live:** Version 2.0 auf `main`, neues Design, https://marcohallister.github.io/FamilyDashboard/
- **Geräte:** iPad 4 (iOS 10.3.3) mit Geführtem Zugriff, Fire HD 8 mit Fully Kiosk, iPhone
- **Kalender:** Der Worker (`worker/worker.mjs`) ist bei Cloudflare angelegt und erreicht iCloud, hat aber zuletzt keinen
  Kalender erkannt. Nächster Schritt: aktuelle Fassung einspielen und die Diagnosemeldung auswerten.

## Woran gerade gearbeitet wird
| Aufgabe | Branch | Dateien | Seit |
|---|---|---|---|
| Überarbeitetes Design, Entwurf wartet auf Rückmeldung, App noch unverändert | `apt/zen-faraday-w9l6k1` | später `index.html` | 01.01.2027 |

## So ist die App aufgebaut (ab 2.0)
- Start mit der Kalenderwoche, umschaltbar auf Monat. Ohne verbundenen Kalender startet die App mit den Aufgaben.
- Menü: Kalender, Aufgaben, Sparen (mit Auszahlung), Optionen. Auf dem Handy unten.
- Aufgaben: Wochenraster. Werden die Felder schmaler als 36 px, zeigt dasselbe Raster nur einen Tag. Symbol antippen zeigt Details.
- Handy: Tagesleiste und ein Kreis je Aufgabe, direkt antippen hakt ab. Details unter „Aufgaben verwalten“.
- Personenleiste mit erledigten und fälligen Aufgaben. Antippen zeigt nur diese Person. Pins gibt es nicht mehr.
- Steht der Name eines Kindes im Termintitel, bekommt der Termin dessen Farbe, sonst neutral grau.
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
| 01.01.2027 | Beruflicher Microsoft-365-Kalender soll als persönlicher Kalender dazukommen |

## Plan
1. Version 2.0 auf dem echten iPad 4 prüfen
2. iCloud-Kalender fertig verbinden (aktuellen Worker einspielen, Diagnose auswerten)
3. Zweiten Kalender ergänzen: beruflicher Microsoft-365-Kalender als persönlicher Kalender

Vorgeschlagen, **noch nicht freigegeben** (Details und Kriterien in `DESIGN.md`):
- 2.1 Verlässlichkeit und Lesbarkeit: aktuelle Uhrzeit bleibt im Bild, Rückkehr zur aktuellen Woche, Stand der Termine, Kontraste
- 2.2 Bedienung durch Kinder: breitere Heute-Spalte, „Rückgängig“, Aufgabendetails, dichte und kurze Termine
- ab 2.3: Nachtansicht, Sparziele, Auszahlung zurücknehmen, Optionen als Übersicht

## Designentwurf vom 01.01.2027 (gewünscht: professioneller und ästhetischer, noch nicht freigegeben)
- Farbe steht nur für Personen. Auswahl, Menü und aktuelle Uhrzeit sind dunkel statt blau
- Terminblöcke in hellem Pastell mit dunkler Schrift im selben Farbton, ohne Streifen (weicht von `DESIGN.md` ab)
- Einheitliche Liniensymbole statt Emojis, auch für Aufgaben
- Personenleiste mit Fortschrittsring, in den Aufgaben zugleich Spaltenkopf
- Heute-Spalte breiter, vergangene Tage nur als Haken oder Punkt, „Rückgängig“ nach dem Abhaken
- Sparen als eigene Seite statt Fenster, Handy-Kalender beginnt bei heute

## Offene Entscheidungen des Eigentümers
1. Person antippen: Kalender filtern statt zu den Aufgaben wechseln?
2. Nach 5 Minuten Ruhe auch von den Aufgaben zum Kalender zurückkehren?
3. Nachts eine dunkle Uhr mit dem ersten Termin von morgen?
4. Sparziel je Kind, auf Wunsch mit Foto?
5. Sparbeträge verbergen, bis man tippt?
6. PIN-Zeit bei jeder Eingabe neu beginnen lassen?
7. Hellere Terminflächen mit Farbstreifen, breite Heute-Spalte und Punkte für vergangene Tage?
8. Alter der Kinder (ungefähr, ohne Namen) und Höhe des Tablets an der Wand?

## Wartet auf den Eigentümer (am Rechner)
- [ ] **Worker bei Cloudflare aktualisieren:** Inhalt von `worker/worker.mjs` (main) unter „Edit code“ einfügen, **Deploy**.
      Danach in der App Optionen → Kalender → iCloud (Worker) → „Speichern und verbinden“ und die Meldung weitergeben.
- [ ] **Beruflichen Kalender veröffentlichen:** Das Teilen-Fenster bietet nur Personen an. Im Browser prüfen:
      outlook.office.com → Zahnrad → Kalender → Freigegebene Kalender → „Kalender veröffentlichen“, nur Verfügbarkeit, ICS-Link.
      Fehlt der Abschnitt, ist es vermutlich von der Firma gesperrt: IT um Freigabe bitten.
      Den Link nie in Chat oder Repo schreiben, nur als Secret im Worker.
- [ ] **Version 2.0 auf dem iPad 4 ansehen**, Profilfotos unter Optionen neu hinzufügen.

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
| 2.0 | Neues Design: Kalender als Hauptansicht, Menü, Personenleiste, Profilfotos |
| 1.14 | Tagesansicht, wenn die Woche nicht neben den Kalender passt |
| 1.13 | Kalender auch bei drei angepinnten Profilen sichtbar |
| 1.12 | Sparschweine auf dem iPad sichtbar, Tablet-Betrieb stabilisiert |
| 1.10 | Sparschweine bleiben bei vielen Aufgaben im Bild |
| 1.9 | Kompatibilität mit iPad 4 |
| 1.6–1.8 | Kalender mit Wochen- und Monatsansicht, Worker, Verbindungshilfen |
