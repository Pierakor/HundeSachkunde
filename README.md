# Sachkundenachweis Hund – Prüfungssimulator

Interaktiver Lern- und Prüfungssimulator für den **Sachkundenachweis Hund** gemäß Hundegesetz Sachsen-Anhalt (HundeG LSA).

**Live:** https://pierakor.github.io/HundeSachkunde/

## Features

- **Prüfungsmodus** — 35 zufällig ausgewählte Fragen, 60 Minuten Zeitlimit, Bestehensgrenze 80 % (≥ 28/35)
- **Lernmodus** — gewichtete Zufallsauswahl basierend auf bisherigen Fehlern, unbegrenzte Zeit
- **Fortschrittsanzeige** — Übersicht aller 101 Fragen mit individuellen Richtig-/Falsch-Statistiken
- **Offline-fähig** — keine Abhängigkeiten, kein Build-Schritt, läuft direkt im Browser
- **Persistenz** — Lernfortschritt wird im `localStorage` gespeichert

## Fragenkatalog

101 Fragen aus 7 Themenbereichen:

| # | Thema |
|---|-------|
| 1 | Sozialverhalten & Kommunikation |
| 2 | Angst & Aggression |
| 3 | Haltung & Pflege |
| 4 | Ernährung & Gesundheit |
| 5 | Gefahrensituationen |
| 6 | Lerntheorie & Erziehung |
| 7 | Hund & Recht |

Grundlage: *Fragenkatalog gemäß MBl. LSA 38-2009 (Bekanntmachung zum HundeG LSA)*

## Lokale Nutzung

```
# Repository klonen
git clone https://github.com/Pierakor/HundeSachkunde.git

# index.html im Browser öffnen – fertig
```

Kein Node, kein npm, kein Server erforderlich.
