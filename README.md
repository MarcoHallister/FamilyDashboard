# FamilyDashboard – Haushaltsplaner mit Sparschwein

Wand-Dashboard für den Haushalt: Aufgaben je Kind abhaken, Sparschwein füllen, Taschengeld auszahlen.
Umsetzung des Grobkonzepts v3 als **eine einzige Datei** [`index.html`](index.html): HTML, CSS und JavaScript inline,
ohne Build-Schritt, ohne Frameworks, ohne CDN, komplett offline.

Zielgerät: Amazon Fire HD 8 im Querformat mit Fully Kiosk Browser.

**Mitarbeit:** Absprachen und Plan stehen in [`docs/PROJEKT.md`](docs/PROJEKT.md), die Arbeitsregeln in [`AGENTS.md`](AGENTS.md).

## Installation auf dem Tablet

1. `index.html` auf das Gerät kopieren, z. B. nach `/sdcard/Download/haushaltsplaner/index.html`.
2. Im Fully Kiosk Browser als Start-URL `file:///sdcard/Download/haushaltsplaner/index.html` eintragen.
3. Empfohlene Fully-Einstellungen:
   - *Web Content Settings → Enable File Uploads* an (für den Backup-Import per Datei)
   - *Web Content Settings → Enable Downloads* an (für den Export per Datei)
   - *Device Management → Keep Screen On* nach Bedarf
4. Beim ersten Start Eltern-PIN festlegen und Profile anlegen (optional mit Beispielaufgaben).
5. **Gleich danach testen, ob die Daten einen Neustart überleben** (Konzept Abschnitt 2):
   eine Aufgabe abhaken, Fully komplett beenden, Gerät neu starten, Haken prüfen.
   Unter *Optionen* → *Speicher* zeigt die App, ob `localStorage` und die IndexedDB-Zweitablage funktionieren.

## Ansichten

- **Breit (Tablet, Querformat, Rechner):** Wochenraster Mo–So mit gemeinsamer Aufgabenspalte, je Profil ein Block.
- **Schmal (Smartphone im Hochformat, unter 700 px):** Tagesleiste Mo–So oben (mit Anzahl offener Aufgaben je Tag),
  darunter eine Karte je Profil mit großen Aufgabenzeilen, Fortschrittsbalken und Sparschwein.
  Wischen nach links/rechts wechselt den Tag. „Alle Aufgaben“ öffnet die Aufgabenliste (auch für Aufgaben, die am gewählten Tag nicht fällig sind).
  Dialoge erscheinen als Bottom-Sheet.

## Aufbau ab Version 2.0

Startansicht ist die Kalenderwoche, links liegt das Menü (Kalender, Aufgaben, Sparen, Optionen), oben die Personenleiste.
Die Aufgaben stehen als Wochenraster. Passt die Woche bei vielen Profilen nicht in die Breite, zeigt das Raster nur einen Tag.
Seit 2.1 ist die Heute-Spalte breiter, Sparen hat eine eigene Seite und Farbe steht nur für Personen.
Die meisten Liniensymbole stammen aus [Lucide](https://lucide.dev) (ISC-Lizenz, Hinweis in `index.html`).
Ältere Beschreibungen in diesem Dokument können davon abweichen, maßgeblich ist `docs/PROJEKT.md`.

## Ältere iPads

Dieselbe Datei und dieselbe Adresse gelten für alle Geräte. Ab iOS 10.3 (z. B. iPad 4) ist das Layout dafür ausgelegt;
Aufgabensymbole sind gezeichnet und hängen nicht von den Emojis des Geräts ab (gespeichert bleibt das Emoji). Nur eigene Zeichen zeigt das Gerät selbst an.
Die Einschränkungen von Safari 10 sind in den Tests nachgestellt, auf echter Hardware ist das nicht automatisiert geprüft.
iOS 9 (iPad 2, 3, mini 1) wird nicht unterstützt.

## Nutzung auf dem iPhone

1. Die Seite über eine https-Adresse (z. B. GitHub Pages) in Safari öffnen.
2. Teilen → **Zum Home-Bildschirm**. Das Symbol kommt aus `apple-touch-icon.png`.
3. Die App von dort starten, damit Safari die Daten zuverlässig behält. Regelmäßig ein Backup exportieren.

## Familienkalender

Optional zeigt das Dashboard den iCloud-Familienkalender: heutige Termine rechts am Bildschirm, per Vergrößern-Knopf
ein großer Kalender mit Monats- und Wochenansicht. Ein kleiner Worker (`worker/worker.mjs`, Cloudflare, kostenlos)
liest iCloud nur lesend. Einrichtung und Fehlersuche: [`docs/KALENDER.md`](docs/KALENDER.md).
Ohne Einrichtung bleibt alles wie bisher, im Modus **Demo** lassen sich Beispieltermine ansehen.

## Standardaufgaben

Aufgaben werden nur als Symbol angezeigt, Name und Details stehen in der Aufgabenmaske (Symbol antippen).
Beim Einrichten (oder über ⚙️ → *Standardaufgaben ergänzen*, fehlende werden ergänzt, vorhandene bleiben unverändert):
🧼 Spülmaschine · 🌀 Staubsaugen · 🧺 Waschmaschine · ♨️ Trockner · 🧹 Zimmer aufräumen · 🐰 Hase füttern ·
🦷 Zähne putzen · 💇 Haare kämmen · 📚 Hausaufgaben · 🎒 Schultasche packen · 🍽️ Tisch decken · 🧽 Tisch abwischen.
Zeitpläne und Beträge sind Vorschläge und lassen sich je Aufgabe und Profil ändern.

## Funktionsumfang

| Konzept | Umsetzung |
|---|---|
| 3 Profile, Aufgaben, Zuordnungen | getrennte Listen im Datenmodell (`profiles`, `tasks`, `assignments`, `completions`) |
| 3.1 Zeitpläne | feste Wochentage (Mo–So) oder „alle N Tage ab Startdatum“; Tagesdifferenz in UTC-Mitternacht, daher sommerzeitfest; Wochentag wird neben dem Startdatum angezeigt |
| 3.2 Wert | Standardwert je Aufgabe, optional abweichender Wert je Zuordnung; beim Abhaken als Momentaufnahme gespeichert |
| 3.3 Symbol | Emoji-Palette plus Freitext; ohne Symbol runder Kreis mit zwei Initialen und stabiler Farbe aus dem Namen |
| 4.1 Tabs & Pinnen | gepinnte Profile werden gleichzeitig nebeneinander angezeigt, Breite gleichmäßig geteilt |
| 4.2 Wochenraster | Mo–So, Heute hervorgehoben, Navigation ◀ ▶ Heute, Kalenderwoche |
| 4.3 Swimlanes | eine Aufgabenspalte, gemeinsame Aufgaben zuerst und nur einmal; profilspezifische Zeilen sind bei anderen Profilen schraffiert und nicht bedienbar |
| 4.4 Zellzustände | nicht fällig / offen / erledigt / gesperrt (Zukunft gestrichelt, Vergangenheit mit Schloss); erledigte Zellen bleiben auch nach Zeitplanänderung sichtbar |
| 4.5 Sparschwein | SVG, Münze fällt in den Schlitz, Schwein wackelt, Betrag zählt hoch, Füllhöhe wächst |
| 4.6 Auszahlung | PIN-geschützt, Teilbetrag möglich, Historie mit Datum und Betrag |
| 4.7 PIN | Nummernfeld, gespeichert nur als gesalzener SHA-256-Hash, Entsperrung 2 Minuten (verlängert sich bei Aktivität in geschützten Dialogen), Sperre nach 5 Fehlversuchen für 30 s |
| 4.8 Aufgabenmaske | öffnet im Lesemodus; „Bearbeiten“ fragt den PIN ab; fällt nach Ablauf der Entsperrung in den Lesemodus zurück |
| 5 Verwaltung | Profile (Name, Farbe, Avatar, Reihenfolge, Löschen), Aufgabenreihenfolge, PIN ändern, Füllhöhe des Sparschweins, Backup |
| Backup | Export als JSON-Datei oder als Text zum Kopieren; Import per Datei oder eingefügtem Text |
| Speicherung | `localStorage` (Schlüssel `haushaltsplaner.v2`), zusätzlich gespiegelt in IndexedDB; beim Start gewinnt der neuere Stand. Warnbanner, wenn beides nicht funktioniert |

## Tests

Die Abnahmetests (`tests/app.test.js`, `tests/calendar.test.js`, `tests/worker.test.js`) halten die Anforderungen aus dem Konzept fest und laufen in beiden Layouts
(Smartphone-Hochformat und Tablet-Raster) mit eingefrorener Uhr (Mittwoch, 18.11.2026):

- Sperre: heute frei, Vortage nur mit PIN (auch Zurücknehmen), Zukunft immer gesperrt, 2-Minuten-Entsperrung läuft ab
  (auch nach Einstellungen, Maske, Auszahlung, Löschen), keine Entsperrung nach Neuladen, Sperre nach 5 Fehlversuchen
- Zeitpläne (Wochentage, Intervall ab Startdatum, Sommerzeit), Zellzustände, Zuordnung je Profil
- Aufgabenmaske (Lesemodus, Bearbeiten nur mit PIN, Validierung, Löschen), Auszahlung, Einstellungen, Backup
- Beträge als Momentaufnahme, Saldo, nur Symbole statt Namen, Fallback-Icon, Pinnen, Wochennavigation
- Kalender: ICS-Auswertung mit Zeitzonen und Wiederholungen, Heute-Liste, Monats-/Wochenansicht, Offline-Zwischenspeicher, Einstellungen
- Worker: Zugangscode, CORS, iCloud-Ablauf gegen einen nachgebauten Server, Fehlermeldungen

```bash
npm install
npx playwright install chromium
npm test
```

Mit `APP_URL=https://… npm test` lässt sich auch die veröffentlichte Seite prüfen. Bei jedem Push läuft die Suite
zusätzlich über GitHub Actions (`.github/workflows/test.yml`).

## Annahmen (aus Konzept Abschnitt 8 übernommen bzw. ergänzt)

- Zukünftige Tage sind nicht abhakbar; ein gemeinsamer Eltern-PIN für alle Profile.
- Die Aufgabenmaske ist ohne PIN im Lesemodus einsehbar.
- Tippen auf einen nicht gepinnten Tab, während andere Tabs gepinnt sind, zeigt einen Hinweis; die Ansicht folgt den gepinnten Profilen.
- Aufgaben ohne jede Zuordnung erscheinen am Ende der Liste, damit sie über die Maske erreichbar bleiben.
- Profil löschen entfernt auch dessen Erledigungen und Auszahlungen (mit Rückfrage).
- Datumsangaben für Auszahlungen werden als lokale Zeit `YYYY-MM-DDTHH:MM:SS` gespeichert.

## Technische Hinweise

- Bewusst konservatives JavaScript (ES5/ES6 ohne `?.`, `??`, Flexbox-`gap`) für ältere Android-WebViews.
- `crypto.subtle` steht unter `file://` oft nicht zur Verfügung, deshalb eine eingebaute SHA-256-Implementierung.
- Zum lokalen Testen am Rechner genügt es, `index.html` im Browser zu öffnen.
