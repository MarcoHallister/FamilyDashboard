# Projektstand, Absprachen und Plan

Gemeinsames Dokument für alle Beteiligten und KI-Werkzeuge. Regeln zur Zusammenarbeit: [`AGENTS.md`](../AGENTS.md).

## Ziel
Ein Familien-Dashboard für ein Wandtablet. Es zeigt den Familienkalender. Kinder haken Aufgaben ab und füllen damit
ihr Sparschwein. Eltern verwalten alles per PIN.

## Aktueller Stand
- **Live:** Version 1.14 auf `main`, https://marcohallister.github.io/FamilyDashboard/
- **Geräte:** iPad 4 (iOS 10.3.3) mit Geführtem Zugriff, Fire HD 8 mit Fully Kiosk, iPhone
- **Kalender:** Der Worker (`worker/worker.mjs`) ist bei Cloudflare angelegt und erreicht iCloud, hat aber zuletzt keinen
  Kalender erkannt. Nächster Schritt: aktuelle Fassung einspielen und die Diagnosemeldung auswerten.

## Woran gerade gearbeitet wird
| Aufgabe | Branch | Dateien | Seit |
|---|---|---|---|
| Neues Design als getrennte Vorschau | `apt/zen-faraday-w9l6k1` | `design/index.html`, `tests/design.test.js` | 01.01.2027 |

**Stand der Vorschau (Entwurf 5):** zum Ausprobieren unter https://marcohallister.github.io/FamilyDashboard/design/, wartet auf Rückmeldung vom iPad 4.
- Start mit der Kalenderwoche, umschaltbar auf Monat. Ohne verbundenen Kalender startet die App mit den Aufgaben.
- Menü: Kalender, Aufgaben, Sparen (mit Auszahlung), Optionen. Auf dem Handy unten.
- Aufgaben: Wochenraster. Werden die Felder schmaler als 36 px, zeigt dasselbe Raster nur einen Tag. Symbol antippen zeigt Details.
- Handy: Tagesleiste und ein Kreis je Aufgabe, direkt antippen hakt ab.
- Personenleiste mit erledigten und fälligen Aufgaben. Antippen zeigt nur diese Person. Pins entfallen.
- Steht der Name eines Kindes im Termintitel, bekommt der Termin dessen Farbe, sonst neutral grau.
- Profilfotos unter Optionen, verkleinert und nur lokal gespeichert, in Backups enthalten.
- Eigener Speicher `haushaltsplaner.design.*`, beim ersten Start eine Kopie der echten Daten.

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
| 01.01.2027 | Profilfotos gewünscht. Kein Wetter, Essensplan vorerst nicht |

## Plan
1. Design-Vorschau abstimmen (eigener Ordner, eigener Datenspeicher, die Live-App bleibt unverändert)
2. Nach Freigabe in `index.html` übernehmen und `design/` entfernen
3. iCloud-Kalender fertig verbinden

## Offen zum neuen Design
- Bei der Übernahme in `index.html` die Speicherschlüssel wieder auf `haushaltsplaner.*` stellen und die Tests anpassen
- Auf dem echten iPad 4 prüfen

## Offene Ideen, noch nicht beschlossen
- Abgleich zwischen Geräten und Zugriff von unterwegs. Denkbar über den vorhandenen Worker mit Datenbank.
  Zu klären: gleichzeitige Änderungen, Datenschutz, Kosten

## Verlauf
| Version | Inhalt |
|---|---|
| 1.14 | Tagesansicht, wenn die Woche nicht neben den Kalender passt |
| 1.13 | Kalender auch bei drei angepinnten Profilen sichtbar |
| 1.12 | Sparschweine auf dem iPad sichtbar, Tablet-Betrieb stabilisiert |
| 1.10 | Sparschweine bleiben bei vielen Aufgaben im Bild |
| 1.9 | Kompatibilität mit iPad 4 |
| 1.6–1.8 | Kalender mit Wochen- und Monatsansicht, Worker, Verbindungshilfen |
