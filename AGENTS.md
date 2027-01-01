# Arbeitsregeln für alle KI-Werkzeuge

An diesem Projekt wird parallel mit mehreren KI-Werkzeugen entwickelt. Der gemeinsame Stand liegt **nur hier im Repo**,
nicht in den Chats. Absprachen, Plan und offene Punkte stehen in [`docs/PROJEKT.md`](docs/PROJEKT.md).

## Vor jeder Arbeit
1. `git fetch` und vom neuesten `main` ausgehen. `main` kann sich seit der letzten Sitzung geändert haben.
2. `docs/PROJEKT.md` lesen, vor allem „Woran gerade gearbeitet wird“.
3. Die eigene Aufgabe dort eintragen, bevor du Dateien änderst, die auch jemand anderes bearbeiten könnte.

## Beim Arbeiten
- Auf einem eigenen Branch arbeiten. `main` wird sofort live veröffentlicht (GitHub Pages).
- Nach `main` nur mit ausdrücklichem Ja des Eigentümers.
- Fremde Änderungen nicht überschreiben, kein Force-Push. Bei Konflikten beide Absichten erhalten oder nachfragen.
- Alle Tests müssen bestehen: `npm install && npx playwright install chromium && npm test`
- Zu jeder Verhaltensänderung gehört ein Test.
- Bei jeder Änderung an der App `APP_VERSION` in `index.html` erhöhen.

## Zum Abschluss
`docs/PROJEKT.md` im selben Commit aktualisieren: Stand, neue Entscheidungen, Plan, Verlauf.
Entscheidungen und Absprachen aus dem Chat immer dort festhalten, auch wenn sich am Code nichts ändert.
Vorschläge klar von Beschlüssen trennen: Beschlossen ist nur, was der Eigentümer bestätigt hat.
Das Designkonzept steht in `docs/DESIGN.md`. Es ist ein Vorschlag, bis der jeweilige Punkt unter „Entscheidungen“ steht.

## Nie ins Repo
Das Repo ist öffentlich. Keine Zugangscodes, Passwörter, Apple-IDs, Worker-Adressen, Fotos, Backups oder Namen der Familie.
Commit-Texte sachlich aus Sicht des Entwicklers schreiben, ohne Hinweis auf ein KI-Werkzeug.

## Technische Leitplanken
- Eine einzige `index.html` mit HTML, CSS und JavaScript. Kein Framework, kein Build, kein CDN.
- Muss auf dem iPad 4 laufen (iOS 10.3, Safari 10): kein `?.`, kein `??`, kein Flex-`gap`,
  `<button>` nicht als Flex-Container voraussetzen, `env()` nur mit Ersatzwert, keine Emojis ab 2018 ohne Ersatz.
- Daten bleiben lokal auf dem Gerät. Das Datenformat muss alte Backups weiter lesen können.
