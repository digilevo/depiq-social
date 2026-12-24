# Recherche LinkedIn 24.12.2026: Aktive Fonds gegen Index (Studien)

Typ: Studie mit Quelle (zuletzt 17.12. Studie, 22.12. Rechnung; Checkliste 10.12.). Thema §4d „Was Studien zeigen“ / Kosten im Depot. In den letzten 8 Wochen nicht auf LinkedIn (Kosten 10.11. war eine Kostenrechnung, kein Vergleich aktiv/passiv). Wissensseite depiq.io/de/wissen/ konnte heute nicht abgerufen werden (Freigabe für den Abruf nicht erteilt), Thema deshalb aus §4d gewählt.

## Studie 1: S&P Dow Jones Indices, SPIVA Europe Scorecard Mid-Year 2026
https://www.spglobal.com/spdji/en/documents/spiva/spiva-europe-mid-year-2026.pdf (Daten bis 30.06.2026)
- Alle Aktienfonds (alle Währungen, Abb. 1): hinter dem Vergleichsindex 1 J. 73 %, 3 J. 86 %, 5 J. 91 %, 10 J. 94 %. S. 2: „Underperformance rates rose to 94% for equities … over the 10-year period.“
- Fonds in Euro, 10 Jahre (Report 1a, S. 10): Global Equity 97,65 %, Europe Equity 96,55 %, Eurozone Equity 97,01 %, U.S. Equity 97,02 %.
- Überleben: rund 59 % der Aktienfonds überstanden die 10 Jahre (S. 2). Global Equity EUR 63,45 % (S. 17).

## Studie 2 (unabhängig): Morningstar, European Active/Passive Barometer Midyear 2026
https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt93c2c26ba30fb525/6a735b0dbe3378457edabea2/APB_Europe_H1_2026.pdf (Eugene Gorbatikov, Jose Garcia-Zarate; Daten bis 30.06.2026; rund 32.000 in Europa angebotene Fonds)
- Erfolgsquote aktiver Aktienfonds (überlebt UND besser als der Durchschnitt passiver Fonds derselben Kategorie): 1 J. 28,4 %, 3 J. 20,3 %, 5 J. 15,2 %, 10 J. 11,9 % → Misserfolg 71,6 / 79,7 / 84,8 / 88,1 %.
- 10 Jahre je Kategorie: Global Large-Cap Blend 4,0 %, Europe Large-Cap Blend 5,6 %, Eurozone Large-Cap 4,3 %, US Large-Cap Blend 6,3 % → Misserfolg ≈ 96 / 94 / 96 / 94 %.
- Überleben 10 Jahre (Abb. 4): aktiv 56,2 %, passiv 67,3 % → verschwunden ≈ 44 % / 33 %.
- Erfolg nach Kosten-Fünftel, 10 Jahre (Abb. 5): 18,8 / 13,9 / 13,4 / 8,8 / 4,3 %. Hinweis: Tabellenkopf nennt „Quartile“, Titel „Quintile“ mit fünf Zeilen; als Fünftel dargestellt.

## Gegenprobe
- Morningstar-Barometer Gesamtjahr 2025 (Bericht Paperjam): 10 Jahre Erfolgsquote 11,4 %, US Large-Cap Blend 5,1 %; günstigste Fünftel „materially higher long-term success rates“ als teuerste. https://en.paperjam.lu/article/where-active-still-has-a-fighting-chance-and-where-it-doesnt
- Kernaussage „rund 9 von 10“: SPIVA 94 % und Morningstar 88,1 % unabhängig voneinander.
- Kosten-Fünftel-Zahlen nur in einer Quelle (Morningstar), im Bild mit Quelle genannt; die Richtung bestätigt der Paperjam-Bericht.

## Einschränkungen
- Messweise verschieden: SPIVA gegen Vergleichsindex (ohne Kosten des Index), Morningstar gegen tatsächliche passive Fonds nach Kosten. Auf Seite 2/3 genannt.
- SPIVA Abb. 1 = alle Währungen; Region-Tabelle = nur Euro-Fonds. Morningstar-Regionen = Kategorien „Large-Cap Blend“ (große Unternehmen, gemischter Stil).
- Vergangenheit, keine Prognose. Keine Empfehlung zum Verkauf eigener Fonds (Steuern, Ziele).

## Eigene Rechnung (Python)
- 100 − 28,4 = 71,6; 100 − 20,3 = 79,7; 100 − 15,2 = 84,8; 100 − 11,9 = 88,1.
- 100 − 59 = 41; 100 − 56,2 = 43,8 ≈ 44; 100 − 67,3 = 32,7 ≈ 33.
- 100 / 18,8 = 5,3 → „rund jeder 5.“; 100 / 4,3 = 23,3 → „rund jeder 23.“
