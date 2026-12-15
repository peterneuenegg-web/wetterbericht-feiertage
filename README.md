# wetterbericht-feiertage

Täglich automatisch aktualisierter Wetterbericht für die Festtage (Schweiz, Regionen Norden/Süden/Westen) auf Deutsch, Französisch und Italienisch.

- `wetterbericht.json`: aktueller Text in `de`, `fr`, `it`. Wird jeden Morgen von einer geplanten Aufgabe überschrieben.
- `wetterbericht-feiertage.js`: Einbettungs-Script für wetteralarm.ch, alarmemeteo.ch und allarmemeteo.ch.
- `beispiel.html`: Testseite.

## Einbau

```html
<div id="wetterbericht-festtage"></div>
<script src="https://peterneuenegg-web.github.io/wetterbericht-feiertage/wetterbericht-feiertage.js" defer></script>
```

Die Sprache folgt `<html lang>` der Seite (`de`, `fr`, `it`). Fest setzen mit `data-lang="fr"`.
`data-style="none"` lässt das eigene CSS weg, damit das Seiten-CSS greift.

## JSON-Format

```json
{
  "updated": "YYYY-MM-DD",
  "de": { "title": "…", "regions": [ { "name": "Norden", "text": "…" } ], "note": "Prognosestand: …" },
  "fr": { … },
  "it": { … }
}
```
