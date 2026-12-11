# Staging-Checkliste – vor jedem Production-Deploy

Vor dem Freigeben eines Production-Deploys („Approve and deploy" in GitHub)
die Staging-URL durchtesten:
**https://alten-testament-quiz-staging.olaflindenau.workers.dev**

Am besten auf dem Handy **und** am PC im Browser testen.

## Grundsätzliches

- [ ] Seite lädt ohne Fehler (weiße Seite / Konsolen-Fehler? Hard-Refresh mit Strg+F5)
- [ ] Aktuelle Versionsnummer unten im Footer stimmt mit dem erwarteten Stand überein

## Quiz-Ablauf

- [ ] Quiz startet und zeigt die erste Karte
- [ ] Karte antippen → nächster Hinweis wird aufgedeckt (1 → 4)
- [ ] Nach dem 4. Hinweis dreht der nächste Klick die Karte um (Lösung sichtbar)
- [ ] Lösungseite vollständig: Name, Beschreibung, Schriftstelle, Stufe

## Fragen / Antworten

- [ ] Eine Antwort eintippen und „Raten" – richtige Antwort wird erkannt (auch mit Tippfehler, z. B. „Josef" statt Langform)
- [ ] Falsche Antwort → Karte „wackelt", Fehlermeldung erscheint, Punkte bleiben unverändert
- [ ] Punktevergabe passt: 100 / 75 / 50 / 25 je nach Zahl der aufgedeckten Hinweise
- [ ] ✓ Gewusst / ✗ Nicht gewusst funktionieren nach dem Umdrehen
- [ ] Stufen-Filter (Alle / Stufe 1–3) wechselt den Kartenstapel korrekt
- [ ] „Neu mischen" erzeugt eine neue Reihenfolge
- [ ] Vor/Zurück-Navigation zwischen den Karten funktioniert

## Highscore / Speichern

- [ ] Punkte, Serie und Beste Serie erscheinen oben in der Leiste
- [ ] Nach Reload der Seite (F5) sind Punkte/Statistik **erhalten** (localStorage)
- [ ] 📊 Statistik-Overlay öffnet sich und zeigt plausible Zahlen
- [ ] „Zurücksetzen" leert die Statistik und das Overlay aktualisiert sich

## Darstellung mobil (Smartphone)

- [ ] Karte füllt den Bildschirm sinnvoll, kein seitliches Scrollen
- [ ] Hinweistext unter „Wer bin ich?" läuft **nicht** über den Kartenrand
- [ ] Alle Buttons sind gut antippbar (nicht abgeschnitten, nicht übereinander)
- [ ] Dunkles Design (🌙) sieht auch mobil sauber aus

## PWA (falls installiert)

- [ ] Installation als App möglich / installierte App öffnet sich
- [ ] Offline-Start funktioniert (Flugmodus testen)

---

Wenn alles abgehakt ist: In GitHub unter dem laufenden „Deploy"-Workflow
(Reiter **Actions**) auf **Review deployments** → **production** abhaken →
**Approve and deploy** klicken.
