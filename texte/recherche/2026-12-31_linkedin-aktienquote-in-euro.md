# Recherche LinkedIn 31.12.2026: Aktienquote in Euro denken

Thema (§4d): Depot-Struktur / Entscheidungen unter Unsicherheit. Typ: Zahlenrechnung plus Checkliste (Di 29.12. war Studie/Checkliste).
Nicht in den letzten 8 Wochen: Klumpenrisiko (01.12.) behandelte Konzentration im MSCI World, Rückgänge (15.12.) unterjährige S&P-500-Rückgänge – hier geht es um die Aktienquote.

## Historische Rückgänge weltweiter Aktien (MSCI World, Euro)
- Curvo Backtest MSCI World (in EUR): größter Rückgang −55,7 %, August 2000 bis Februar 2014 („13 Jahre und 6 Monate“). Kalenderjahr 2008 −37,3 %. https://curvo.eu/backtest/de/markt-index/msci-world (abgerufen 31.12.2026)
- biallo.de (MSCI World netto, Euro): Dotcom-Blase und Finanzkrise ab 2000 größter Verlust 60 %, „fast 14 Jahre“ bis zum Ausgangsniveau; Corona 2020 −34 %. https://www.biallo.de/geldanlage/news/msci-world-crash-erholung-2025/ (Artikel 09.04.2025)
- Stiftung Warentest: „Bis zu 60 Prozent konnten Anleger zeitweise selbst mit einer breit gestreuten Anlage wie dem MSCI World verlieren“; „im schlimmsten Fall mindestens 13 Jahre investiert bleiben“, um eine positive Rendite zu erzielen. https://www.test.de/MSCI-World-Index-5886867-5886872/
- aktienrenterechner.de: Corona 2020 rund −35 % in 33 Tagen; Finanzkrise Oktober 2007 bis März 2009 rund −55 %. https://aktienrenterechner.de/ratgeber/historische-boersencrashs
→ Verwendet: „mehr als die Hälfte“ (3 Quellen), „−55,7 %“ als genauer Curvo-Wert (Größenordnung durch biallo 60 % und test.de bis 60 % bestätigt), „rund ein Drittel“ Corona (biallo −34 %, aktienrenterechner −35 %), „rund 13 Jahre“ (Curvo 13,5, test.de mindestens 13, biallo fast 14).
- Unterschiedliche Methoden (Startpunkt, netto/Kurs) – Werte gerundet und vorsichtig formuliert.

## Rechnungen (Python nachgerechnet)
Rückgang: Depot 100.000 €, Aktien −50 %, sicherer Teil unverändert → Verlust = Quote × 50.000 €: 100 % −50.000 €, 80 % −40.000 €, 60 % −30.000 €, 40 % −20.000 €.
Wachstum 20 Jahre, Aktien 6 %, sicherer Teil 2 %, jährlich zurückgesetzt, konstante Renditen, ohne Kosten/Steuern: Rendite = q·6 % + (1−q)·2 %
- 100 %: 6,0 % → 320.714 € (≈ 321.000 €)
- 80 %: 5,2 % → 275.623 € (≈ 276.000 €)
- 60 %: 4,4 % → 236.597 € (≈ 237.000 €)
- 40 %: 3,6 % → 202.859 € (≈ 203.000 €)

## depiq (§4e)
Streuung/Aufteilung sehen; Rebalancing nur mit „Tarif Pro“.
