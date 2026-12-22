# Recherche LinkedIn 22.12.2026: Sparrate mitwachsen lassen (Dynamik)

Themenwelt/Reihe: Altersvorsorge mit Depot (§4d). Dokument-Typ: Zahlenrechnung (zuletzt Studie 17.12., Daten 15.12., Checkliste 10.12.). Bezug Wissensartikel: depiq.io/de/wissen/etf-sparplan/ und /zinseszins/.
Nicht in den letzten 8 Wochen auf LinkedIn: kosten, rebalancing, wenige-gewinner, verkaufen-oder-halten, reihenfolge-der-renditen, klumpenrisiko, rendite-luecke, inflation-kaufkraft, depot-check-jahresende, rueckgaenge-sind-normal, einmalanlage-oder-raten.

## Fakten mit Quellen
- **Nominallöhne Deutschland 2025: +4,2 %** (Verbraucherpreise +2,2 %, Reallöhne +1,9 %)
  - Statistisches Bundesamt, Pressemitteilung Nr. 068 vom 27.02.2026: https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/02/PD26_068_62321.html („Die Nominallöhne in Deutschland waren im Jahr 2025 um 4,2 % höher als im Vorjahr.“)
  - dpa via t-online, 27.02.2026: https://www.t-online.de/finanzen/aktuelles/id_101147070/realloehne-im-jahr-2025-weiter-gestiegen.html („stiegen die Bruttolöhne im Jahr 2025 nominal um 4,2 Prozent“)
  - dpa via ihre-vorsorge.de: https://www.ihre-vorsorge.de/finanzen/nachrichten/realloehne-im-jahr-2025-weiter-gestiegen
  - Zusatz (nicht verwendet, nur eine Quelle sicher): 2024 +5,4 % nominal (Destatis PD25_072).
- **Inflationsziel 2 % (Europäische Zentralbank)**
  - EZB, Strategie-Erklärung 2025: https://www.ecb.europa.eu/mopo/strategy/strategy-review/ecb.strategyreview202506_strategy_statement.de.html
  - Deutsche Bundesbank: https://www.bundesbank.de/de/aufgaben/themen/europaeische-zentralbank-aktualisiert-geldpolitische-strategie-974468
- **Automatische Dynamik im Sparplan wird angeboten** (deshalb „manche Banken“, kein Anbieter genannt)
  - Berliner Sparkasse / Deka-FondsSparplan: „die Sparrate wird jährlich automatisch um einen von Ihnen frei wählbaren Prozentsatz oder Betrag erhöht“ https://www.berliner-sparkasse.de/de/home/privatkunden/deka-investments/deka-fondssparplan.html
  - Börse Online 23.09.2024 (finanzen.net zero, Dynamik 3–10 %): https://www.boerse-online.de/nachrichten/geldundvorsorge/kunden-von-beliebtem-neobroker-muessen-jetzt-nicht-mehr-auf-diese-funktion-bei-sparplaenen-verzichten-20366757.html
  - FNZ Bank Partner-News 28.11.2025: https://www.bca.de/wp-content/uploads/2025/12/Partner-News_28_11_2025_Sparplan-Dynamik.pdf

## Beispielrechnung (Python nachgerechnet)
Annahmen: 500 € pro Monat, Einzahlung am Monatsanfang, 25 Jahre, 5 % pro Jahr (monatlich 1,05^(1/12) − 1), ohne Kosten und Steuern. Plan B: Rate steigt jedes Jahr um 3 % (Jahr 1: 500 €, Jahr 25: 500 × 1,03^24 = 1.016,40 €). 3 % bewusst unter der Lohnsteigerung 2025 (4,2 %), 5 % unter der Obergrenze 6 %.

| | Gleiche Rate | Rate + 3 % |
|---|---|---|
| Eingezahlt | 150.000 € | 218.755,59 € (≈ 218.800 €) |
| Depotwert nach 25 J. | 294.060,44 € (≈ 294.100 €) | 398.197,01 € (≈ 398.200 €) |

- Unterschied: 104.136,57 € (≈ 104.000 €); davon mehr eingezahlt 68.755,59 € (≈ 68.800 €), zusätzlicher Zuwachs 35.380,98 € (≈ 35.400 €).
- Nach 5 Jahren: 34.045 € gegen 36.046 € → rund 2.000 € Abstand. Nach 10 J.: 77.496 / 87.792; 15 J.: 132.952 / 160.489; 20 J.: 203.729 / 260.988.
- Kaufkraft im 25. Jahr bei 2 % Inflation: 500 / 1,02^24 = 310,86 € (≈ 311 €); mitwachsende Rate 1.016,40 / 1,02^24 = 631,92 € (≈ 632 €).
- Zeitaufwand großzügig: rund 1 Stunde im Jahr.

Skript: Berechnung im Generator (scratchpad gen.py), Formel oben reproduzierbar.
