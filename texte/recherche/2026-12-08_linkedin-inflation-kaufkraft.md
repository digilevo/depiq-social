# Recherche LinkedIn 08.12.2026: Inflation und Kaufkraft in der Altersvorsorge

Typ: Zahlenrechnung (zuletzt Studie 03.12., Checkliste/Rechnung 01.12.). Thema „Altersvorsorge mit Depot“ (§4d), passend zum Wissensartikel https://depiq.io/de/wissen/inflation/. In linkedin/ der letzten 8 Wochen nicht verwendet.

## Inflationsraten Deutschland (Verbraucherpreisindex, Jahresdurchschnitt)
2021: 3,1 % · 2022: 6,9 % · 2023: 5,9 % · 2024: 2,2 % · 2025: 2,2 %
- Destatis, Pressemitteilung Nr. 019 vom 16.01.2026: https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/01/PD26_019_611.html („2023 hatte die Jahresdurchschnittsrate bei +5,9 % gelegen, 2022 bei +6,9 % und 2021 bei +3,1 %.“; 2024 und 2025 je +2,2 %)
- IHK Hannover (Quelle Destatis): https://www.ihk.de/hannover/hauptnavigation/standort/konjunktur-statistik/aktuell/inflationsrate-2025-stabil-bei-2-2-prozent-6940438 – Index 2020 = 100: 2025 = 121,9
- smart-rechner.de, Inflationsraten Deutschland: https://www.smart-rechner.de/inflation/ratgeber/inflationsraten_deutschland.php (2021 3,100 %, 2022 6,887 %, 2023 5,898 %, 2024 2,228 %, 2025 2,179 %)
- Nachgerechnet: 1,031 × 1,069 × 1,059 × 1,022 × 1,022 = 1,219 → „rund 122 €“ (passt zu Index 121,9).

## 2 % als Annahme
- EZB, Strategieerklärung 2025: https://www.ecb.europa.eu/mopo/strategy/strategy-review/ecb.strategyreview202506_strategy_statement.de.html (mittelfristig 2 % Inflation)
- Deutsche Bundesbank: https://www.bundesbank.de/de/aufgaben/themen/europaeische-zentralbank-aktualisiert-geldpolitische-strategie-974468 („Ziel …, eine Inflationsrate von 2 Prozent mittelfristig anzustreben“)
- Langfristiger Schnitt Deutschland rund 2 % (smart-rechner.de: 1992–2026 2,0 %, 30 Jahre etwa 1,9 %) – nur Hintergrund, nicht im Dokument.
- Hinweis: Die Sätze bei EZB und Bundesbank kamen aus einer Zusammenfassung des Abrufs, nicht wörtlich geprüft; der 2-%-Zielwert ist allgemein bekannt und von beiden genannt.

## Rechnungen (Python, 08.12.2026)
- Kaufkraft 1.000 € nach 25 Jahren: 2 % → 609,53 €; 3 % → 477,61 €
- Halbierung bei 2 %: ln 2 / ln 1,02 = 35,0 Jahre
- Gleiche Kaufkraft nach 25 Jahren: 1.000 × 1,02^25 = 1.640,61 €/Monat
- Entnahmen 25 Jahre, 12.000 € im 1. Jahr, +2 %/Jahr: 384.363,60 € statt 300.000 € → +84.363,60 €
- 100.000 € × 1,06^25 = 429.187 €; ÷ 1,02^25 = 261.603 € (heutige Kaufkraft)
- Real: 1,06 ÷ 1,02 − 1 = 3,92 %; 1,02 ÷ 1,02 − 1 = 0 %
Annahmen: gleichmäßige Raten, ohne Kosten und Steuern, keine Prognose. 6 % = Obergrenze laut Aufgabe.
