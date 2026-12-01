# Recherche LinkedIn 01.12.2026: Klumpenrisiko im Welt-ETF (Checkliste)

Themenwahl: Klumpenrisiko (§4d), in den letzten 8 Wochen auf LinkedIn nicht verwendet (bisher: Kosten 10.11., Rebalancing 12.11., wenige Gewinner 19.11., Dispositionseffekt 24.11., Reihenfolge der Renditen 26.11.). Dokument-Typ: Checkliste (vorher Zahlenrechnung 26.11., Studie 24.11.).

## Zahlen und Quellen
| Zahl | Primärquelle (Stand) | Zweite Quelle |
|---|---|---|
| USA-Anteil 72,77 % → „≈ 73 %“ | MSCI World Index Factsheet, 30.10.2026: https://www.msci.com/documents/10199/255599/msci-world-index-gbp-net.pdf | Börse Stuttgart, Okt. 2026 „rund 72 %“: https://www.boerse-stuttgart.de/de-de/blog/msci-world-was-72-prozent-us-anteil-fuer-anleger-bedeuten/ ; cash-online „rund 73 %“ (Juni 2026): https://www.cash-online.de/a/die-versteckte-konzentration-globaler-portfolios-725506/ |
| Top 10 = 26,58 % → „≈ 27 %“ | MSCI-Factsheet 30.10.2026 | Aktienwelt360 (28.08.2026) 26,4 %: https://www.aktienwelt360.de/2026/08/28/klumpenrisiko-im-msci-world-warum-die-rekordjagd-ploetzlich-gefaehrlich-werden-koennte/ ; cash-online (Juni 2026) 25,7–27,9 %: https://www.cash-online.de/a/nvidia-gewicht-im-msci-world-wie-gross-ist-das-klumpenrisiko-724757/ |
| Informationstechnologie 29,84 % → „≈ 30 %“ | MSCI-Factsheet 30.10.2026 | cash-online / Stiftung Warentest (30.06.2026) „knapp 30 %“ |
| Anzahl Unternehmen 1.248 → „rund 1.250“ | MSCI-Factsheet 30.10.2026 | cash-online 1.283, Aktienwelt360 „fast 1.300“ (ältere Stände) |
| Größte drei: Apple 5,65 %, NVIDIA 5,25 %, Microsoft 4,11 % = 15,01 % → „rund 15 %“ | MSCI-Factsheet 30.10.2026 | Aktienwelt360 (Aug. 2026): NVIDIA 5,2 %, Apple 4,1 %, Microsoft 3,7 %; cash-online (30.06.2026): NVIDIA 5,18 %, Apple 5,07 %. Gewichte schwanken mit dem Kurs, deshalb Stichtag genannt. |
| 23 Industrieländer | Börse Stuttgart | test.de MSCI World |

Nicht verwendet: aktienrenterechner.de (intern widersprüchlich).

## Rechnungen (Python geprüft)
- Depot 100.000 €: 80.000 € Welt-ETF + 20.000 € Einzelaktien der drei größten Werte.
- Anteil der drei über den ETF: 80.000 × 15,01 % = 12.008 €; gesamt 32.008 € = 32,0 % → „≈ 32 %“.
- USA gesamt: 80.000 × 72,77 % + 20.000 = 78.216 € → „≈ 78 %“.
- Annahme −40 % nur bei diesen drei: 20.000 × 0,4 = 8.000 €; 32.008 × 0,4 = 12.803 € → „rund 12.800 €“. Szenario, keine Prognose.
- Beispiel Schritt 2: 80.000 × 5,65 % = 4.520 €.
