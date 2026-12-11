# Wer bin ich? – Das Alte Testament

Ein interaktives Bibel-Ratespiel – ganz ohne Installation: Dateien aus `public/` herunterladen (oder das Repo klonen) und die HTML-Datei im Browser öffnen.

## Wer hat es erstellt?

Entwickelt von **Olaf Lindenau** mithilfe von **Mistral Le Chat / Vibe** (KI-unterstützte Programmierung). Version 2 entstand im Dezember 2026; **Version 3** (Dezember 2026) ergänzt Raten mit Eingabefeld, Punkte, Statistik und Lernmodus.

## Worum geht es?

Es ist ein **„Wer bin ich?"-Ratespiel über das Alte Testament**: Zu jeder Karte werden nach und nach Hinweise (Rätsel) eingeblendet – von vage bis eindeutig – und die Spielerin/der Spieler muss erraten, welche biblische Person oder welches biblische Thema gemeint ist. Die Rückseite jeder Karte löst das Rätsel auf.

## Neu in Version 3

- **Eingabefeld zum Raten:** Tipp eintippen und mit Enter oder dem „Raten"-Button prüfen. Groß-/Kleinschreibung und Umlaute sind egal („ae" statt „ä" funktioniert), kleine Tippfehler werden toleriert, Anfangsbuchstaben reichen.
- **Punktesystem:** Ohne Zusatzhinweis 100 Punkte, jeder aufgedeckte Hinweis kostet 25 (also 100 / 75 / 50 / 25).
- **Serie (Streak):** Richtige Antworten in Folge zählen hoch; „✗ Nicht gewusst" setzt sie zurück.
- **Statistik:** Über „📊 Statistik" – Gesamtpunkte, Serien, richtig geratene Karten und die kniffligsten Karten. Fortschritt wird im Browser (localStorage) dauerhaft gespeichert; über „Zurücksetzen" löschbar.
- **Lernmodus:** Karten, die oft falsch geraten wurden, kommen beim Mischen häufiger wieder; sicher gewusste seltener.
- **Tastatursteuerung:** ←/→ blättern · Leertaste auflösen · 1–4 deckt die Hinweise einzeln auf · Enter raten · M mischen.
- **Dark Mode:** Umschalter 🌙/☀️ oben rechts, Einstellung wird gemerkt.
- **Kartendaten getrennt:** Alle Karten liegen in `public/cards.js` – neue Karten ergänzen, ohne den Spielcode anzufassen.
- **Automatische Prüfung:** Eine GitHub-Action (`.github/workflows/validate-cards.yml`) prüft bei jedem Push das Kartenformat (`node scripts/validate-cards.js` – geht auch lokal).
- **PWA (installierbar, offline):** Manifest, Service Worker (`sw.js`, Offline-Cache) und Icons sind enthalten. Installation auf dem Handy erfordert Auslieferung über HTTPS – z. B. über GitHub Pages (siehe unten). Per Doppelklick (`file://`) funktioniert das Spiel weiterhin normal, nur ohne „Zum Homescreen hinzufügen".

## Als App auf dem Handy installieren (PWA)

1. Das Spiel muss über **HTTPS** erreichbar sein, z. B. über GitHub Pages:
   - Repo **öffentlich** stellen (Settings → General → Danger Zone → Change visibility) und dann Pages aktivieren: Settings → Pages → Source: „Deploy from a branch" → `main` / `/public`. Die Adresse ist dann `https://olindenau.github.io/wer-bin-ich-altes-testament/public/wer-bin-ich-altes-testament.html`.
   - Alternativ: GitHub Pro abschließen – dann geht Pages auch mit privatem Repo.
2. Auf dem Handy die Seiten-URL in Chrome (Android) bzw. Safari (iPhone) öffnen.
3. **Android (Chrome):** Menü ⋮ → „Zum Startbildschirm hinzufügen" / „App installieren".
4. **iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm".
5. Danach startet das Spiel wie eine App mit eigenem Icon – und läuft dank Service Worker auch offline.

### Spielinhalt

Das Spiel umfasst **116 Karten** in **6 Kategorien**:

| Kategorie | Anzahl | Beispiele |
|---|---|---|
| Propheten | 24 | Elia, Elisa, Jesaja, Jeremia, Daniel |
| Personen | 25 | Adam, Noah, Abraham, Mose, Hiob |
| Frauen | 18 | Eva, Sara, Debora, Rut, Esther |
| Könige | 18 | David, Salomo, Hiskia, Josia |
| Richter | 8 | Gideon, Simson, Debora, Jael |
| Themen | 23 | Die 10 Plagen, Die Arche Noah, Der Tempel Salomos, Zion |

### Aufbau einer Karte (in `cards.js`)

Jede Karte enthält:

- **Name** (die Lösung)
- **Kategorie** (`person`, `frau`, `prophet`, `richter`, `koenig`, `thema`)
- **Level** (Schwierigkeitsstufe 1–3; im Spiel sind 70 Karten auf Stufe 1, 26 auf Stufe 2 und 20 auf Stufe 3)
- **Rolle/Titel** (z. B. „Der erste Mensch", „Der Baumeister der Arche")
- **4 Hinweise** in aufsteigender Schwierigkeit des Erratens
- **Bibelstellen-Referenz** als Quellenangabe (z. B. „1. Mose 2:7, 19-22; 3:23-24")

### Funktionsweise

- **Raten statt nur Klicken:** Tipp eingeben → bei richtiger Lösung dreht sich die Karte automatisch um und zeigt die Punkte; bei Fehlversuch wackelt die Karte.
- **Karten-Umdrehen (Flip-Effekt):** Vorderseite zeigt die Hinweise, Rückseite die Lösung.
- **Level/Stufen:** Die Karten sind nach Schwierigkeit gestaffelt, mit Fortschrittsanzeige und Filter.
- **Offlinefähig:** HTML, CSS und JavaScript stecken in zwei lokalen Dateien – keine externen Abhängigkeiten.

## Neue Karten ergänzen

1. `public/cards.js` öffnen und einen neuen Eintrag in das `cards`-Array schreiben (Format siehe oben – 4 Hinweise, Kategorie, Stufe, Bibelstelle).
2. Format prüfen: `node scripts/validate-cards.js` – oder einfach pushen, die GitHub-Action prüft automatisch.
3. Fertig – das Spiel lädt die Karten beim nächsten Öffnen.

## Verwendung

1. Repo klonen:
   ```bash
   gh repo clone olindenau/wer-bin-ich-altes-testament
   ```
   (oder die Dateien aus dem Ordner `public/` herunterladen und in denselben Ordner legen)
2. `wer-bin-ich-altes-testament.html` per Doppelklick im Browser öffnen (Chrome, Firefox, Edge …).
3. Rätseln!

## Lizenz / Nutzung

Privates Projekt zur persönlichen Nutzung, z. B. für Bibelunterricht, Konfirmandenarbeit, Hauskreise oder Familienspiele.

## Deployment

Das Deployment läuft über **GitHub Actions** (`.github/workflows/deploy.yml`) mit zwei Umgebungen:

| Umgebung | Branch | Worker | URL | Freigabe |
|---|---|---|---|---|
| **Staging** | `staging` | `alten-testament-quiz-staging` | https://alten-testament-quiz-staging.olaflindenau.workers.dev | automatisch |
| **Production** | `main` | `wer-bin-ich-altes-testament` | https://wer-bin-ich-altes-testament.olaflindenau.workers.dev | **manuell** (GitHub Environment „production", Required Reviewers) |

### Ablauf für eine Änderung

1. Änderungen auf den Branch `staging` pushen → Actions deployt automatisch auf Staging.
2. Staging-URL testen – Checkliste dafür: [STAGING-CHECKLISTE.md](STAGING-CHECKLISTE.md).
3. `staging` in `main` mergen (Pull Request oder lokal: `git checkout main && git merge staging && git push`).
4. In GitHub: Reiter **Actions** → laufenden/namensten „Deploy"-Workflow öffnen → **Review deployments** → **production** anhaken → **Approve and deploy**.
5. Production-URL kontrollieren.

### Einmalige Einrichtung

1. **Cloudflare API-Token erstellen:** dash.cloudflare.com → Profilbild → *My Profile* → *API Tokens* → *Create Token* → Vorlage **„Edit Cloudflare Workers"** → Account-Ressourcen auf den eigenen Account begrenzen → Token kopieren.
2. **GitHub Secret anlegen:** Repo → *Settings* → *Secrets and variables* → *Actions* → *New repository secret* → Name: `CLOUDFLARE_API_TOKEN`, Wert: das Token.
3. **GitHub Environment anlegen:** Repo → *Settings* → *Environments* → *New environment* → Name genau **`production`** → unter *Deployment protection rules* **Required reviewers** hinzufügen (eigenen Account) → speichern. Der `production`-Job im Workflow wartet dann vor jedem Deploy auf die Freigabe.
4. **Staging-Branch anlegen** (falls noch nicht vorhanden):
   ```bash
   git branch staging
   git push -u origin staging
   ```
   Der erste Staging-Deploy erzeugt den Staging-Worker `alten-testament-quiz-staging` automatisch in Cloudflare.
5. **Cloudflare Workers Builds deaktivieren:** Das Repo war ursprünglich über *Workers Builds* (Cloudflare-seitiger Git-Build) verbunden – dieser würde jetzt **doppelt** deployen. In Cloudflare: *Workers & Pages* → `wer-bin-ich-altes-testament` → *Settings* → *Build* → Build-Verbindung pausieren bzw. trennen. Danach deployt ausschließlich GitHub Actions.

### Hinweise

- Das Projekt hat keine `package.json` (rein statische Seite) – der Workflow nutzt daher fix **Node 20** (wie der bestehende `validate-cards`-Workflow). Wird später eine `package.json` ergänzt, die Node-Version dort pflegen und im Workflow anpassen.
- Wer manuell außerhalb der Pipeline deployen will: `npx wrangler deploy` (Production) bzw. `npx wrangler deploy --env staging` (Staging) aus dem Repo-Ordner – vorausgesetzt, man ist per `wrangler login` angemeldet.
