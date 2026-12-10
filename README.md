# Wer bin ich? – Das Alte Testament

Ein interaktives Bibel-Ratespiel als einzelne HTML-Datei – ganz ohne Installation: Einfach `wer-bin-ich-altes-testament.html` im Browser öffnen und losspielen.

## Wer hat es erstellt?

Entwickelt von **Olaf Lindenau** mithilfe von **Mistral Le Chat / Vibe** (KI-unterstützte Programmierung). Diese Version 2 des Spiels entstand im Dezember 2026.

## Worum geht es?

Es ist ein **„Wer bin ich?"-Ratespiel über das Alte Testament**: Zu jeder Karte werden nach und nach Hinweise (Rätsel) eingeblendet – von vage bis eindeutig – und die Spielerin/der Spieler muss erraten, welche biblische Person oder welches biblische Thema gemeint ist. Die Rückseite jeder Karte löst das Rätsel auf.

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

### Aufbau einer Karte

Jede Karte enthält:

- **Name** (die Lösung)
- **Kategorie** (`person`, `frau`, `prophet`, `richter`, `koenig`, `thema`)
- **Level** (Schwierigkeitsstufe 1–3; im Spiel sind 70 Karten auf Stufe 1, 26 auf Stufe 2 und 20 auf Stufe 3)
- **Rolle/Titel** (z. B. „Der erste Mensch", „Der Baumeister der Arche")
- **4 Hinweise** in aufsteigender Schwierigkeit des Erratens
- **Bibelstellen-Referenz** als Quellenangabe (z. B. „1. Mose 2:7, 19-22; 3:23-24")

### Funktionsweise

- **Karten-Umdrehen (Flip-Effekt):** Vorderseite zeigt die Hinweise, Rückseite die Lösung.
- **Level/Stufen:** Die Karten sind nach Schwierigkeit gestaffelt, mit Fortschrittsanzeige.
- **Alles in einer Datei:** HTML, CSS (Schriftrollen-/Pergament-Design in warmen Erdfarben) und JavaScript stecken in einer einzigen Datei – keine externen Abhängigkeiten, funktioniert offline.

## Verwendung

1. Datei herunterladen oder das Repo klonen:
   ```bash
   gh repo clone olindenau/wer-bin-ich-altes-testament
   ```
2. `wer-bin-ich-altes-testament.html` per Doppelklick im Browser öffnen (Chrome, Firefox, Edge …).
3. Rätseln!

## Lizenz / Nutzung

Privates Projekt zur persönlichen Nutzung, z. B. für Bibelunterricht, Konfirmandenarbeit, Hauskreise oder Familienspiele.
