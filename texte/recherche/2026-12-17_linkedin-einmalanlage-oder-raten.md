# Recherche LinkedIn 17.12.2026: Einmalanlage oder Raten (Studien)

Typ: Studie mit Quelle (zuletzt 08.12. Rechnung, 10.12. Checkliste, 15.12. Daten). Thema §4d „Was Studien zeigen / Entscheidungen unter Unsicherheit“. Anlass: Bonus, Erbe, fälliges Festgeld zum Jahresende. In den letzten 8 Wochen nicht auf LinkedIn. Passende Wissensartikel online (geprüft 17.12.): /de/wissen/etf-sparplan/, /de/wissen/kurssturz/.

## Studie 1: Vanguard, Februar 2023 (Megan Finlay, Josef Zorn)
https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf
- MSCI World 1976–2022, 3 Monatsraten, Vergleich nach 1 Jahr: Einmalanlage in 68 % vorn (Abb. 2; Abb. 6: 67,7 %, in Euro ab 1998 66,4 %).
- 100.000 $ nach 1 Jahr, 100 % Aktien, Einmalanlage / Raten (Abb. 3): 5. Perzentil 82.947 / 85.906 · Median 111.940 / 109.580 · 95. Perzentil 139.453 / 131.012.
- Raten besser für Anleger mit starker Verlustabneigung; wenn Raten, dann kurz, etwa drei Monate.
- Bestätigt durch Berichte (gleiche Studie): https://smartasset.com/investing/lump-sum-investing-research · https://moneyweek.com/260692/should-you-invest-a-lump-sum-or-drip-your-money-in-over-time

## Studie 2 (unabhängig): PWL Capital, Juni 2020 (Benjamin Felix)
https://pwlcapital.com/wp-content/uploads/2024/08/Dollar-Cost-Averaging-vs-Lump-Sum-Investing.pdf
- 12 Monatsraten, Vergleich nach 10 Jahren, in Dollar, Daten bis 03/2020 (USA ab 1926, Kanada ab 1956, Australien, Deutschland, Japan, Großbritannien ab 1970).
- Einmalanlage vorn: Durchschnitt 64,89 %, Deutschland 64,95 % (Spanne 57,5 % Japan bis 70,6 % USA).
- Start nach Rückgang von mindestens 20 %: Durchschnitt 53,66 % (Deutschland 50 %).

## Einschränkungen
- Zahlen je Studie nicht direkt vergleichbar (Raten, Horizont); im Bild genannt. Beide Anbieter verdienen an angelegtem Geld; auf Seite 2 offengelegt.
- Die 54 % nach starken Rückgängen und die Dollar-Ergebnisse in schwachen Jahren stehen jeweils nur in einer Studie (im Bild mit Quelle genannt).

## Eigene Rechnung (Python)
- 50.000 € × 1,06 = 53.000 €. 12 Raten am Monatsanfang, wartendes Geld 0 %: Summe 50.000/12 × 1,06^((12−i)/12), i = 0…11 = 51.610,53 €. Unterschied 1.389,47 €. Mittlere Wartezeit (0+…+11)/12 = 5,5 Monate.
