# Aktie im Check: automatischer Ablauf (ab 05.11.2026, von Jürgen freigegeben)

Geplante Aufgabe „depiq Aktie im Check“ läuft Mo–Fr gegen 14:30 Uhr. Regeln für Inhalt und Aufbau: RICHTLINIEN.md §4i.

## Auswahl
- Unternehmen: Börsenwert über 50 Mrd. US-Dollar UND Privatanlegern in Deutschland, Österreich, Schweiz bekannt (Marke, die man im Alltag kennt), dazu jede DAX-Firma.
- Anlass: Quartals- oder Jahreszahlen seit dem letzten Lauf (US-Zahlen vom Vorabend nach Börsenschluss und vom heutigen Tag vor Börsenstart, Europa und Asien von heute früh).
- Höchstens 1 Beitrag pro Tag. Bei mehreren Kandidaten die wichtigste Meldung: 1) Bekanntheit in DACH, 2) Kursreaktion, 3) Überraschung gegenüber den Erwartungen.
- Kein Beitrag, wenn nichts Passendes kam oder sich die Zahlen nicht aus zwei Quellen belegen lassen. Dann keine Nachricht an Jürgen.
- Dieselbe Firma höchstens einmal pro Quartal (siehe Liste unten).

## Offenlegung
Pflicht in jedem Beitrag. Grundlage ist `offenlegung.md`. Steht die Firma nicht dort: „Offenlegung: Ich halte die Aktie nicht.“ und in der Nachricht an Jürgen deutlich „Offenlegung bitte prüfen“ schreiben.

## Veröffentlichung
Ab 11.11.2026 (Test-Strategie): Montag bis Freitag. TikTok-Fotostrecke (JPEG, ohne Musik), YouTube Short (Musik ruhig), Instagram- und Facebook-Reel (Bilder-Video mit depiq-Sound, `_Ton.mp4`) um 16:00 Uhr als Entwurf in Metricool. Jürgen gibt frei und postet X selbst (Bild 1–4).
Dienstags und donnerstags zusätzlich ein Sprechtext für Jürgen in `selbst/JJJJ-MM-TT_sprechtext-<firma>.md` (rund 30 Sekunden, 70–80 Wörter, Ich-Form, Haken im ersten Satz, keine Empfehlung, keine Prognose, Offenlegung am Ende).

**Ab 01.12.2026 (Strategiewechsel, RICHTLINIEN.md oben; Stand-Werte unter „Aktueller Stand (Autopilot)“; gilt vor dem Text der geplanten Aufgabe, solange dieser noch „Mo–Fr“ nennt):**
- Beitrag nur noch **Montag, Mittwoch, Freitag 16:00**, ohne Entwurf (draft false). Nächster Termin im Text: Mo → „Mittwoch“, Mi → „Freitag“, Fr → „Montag“.
- **Dienstag und Donnerstag: kein Beitrag, nur Sprechtext** für Jürgens Video (Aktie vom Vortag oder ein Gefühls-Thema aus §4g). **Freitags zusätzlich ein zweiter Sprechtext für Samstag.** Jeder Sprechtext 20–40 Sekunden, Haken in den ersten 1–2 Sekunden (Gefühl oder Widerspruch, kein „Hallo“), dann Aussage, Auflösung, Frage; je Datei 3 Haken-Varianten zur Auswahl.
- **Bild 1 = Tweet-Karte** (`vorlage/varianten/tweetkarte.html`, `node vorlage/varianten/render-tweetkarte.js <json> <ziel>`, Muster `vorlage/varianten/beispiel_tweetkarte.json`), Seiten 2–5 wie bisher aus der Karussell-Vorlage (hell). Bewertet 14.12.: bleibt, ab 16.12. im Wechsel mit der Gefühlskarte (Test C).
- **Design-Test C (Autopilot, 16.–30.12.): Bild 1 = Gefühlskarte** an **Mi 16.12., Mo 21.12., Mi 30.12.**; an Fr 18.12., Mi 23.12., Mo 28.12. (und an Feiertagen) Tweet-Karte. Gefühlskarte: `node vorlage/varianten/render-gefuehlskarte.js <json> karussell/…<firma>_1` (erzeugt `_1.png/.jpg` und `_1_Story.png/.jpg` wie die Tweet-Karte), Muster `vorlage/varianten/beispiel_gefuehlskarte.json`, Felder im Kopf von `gefuehlskarte.html`:
  - `gefuehl` = `schreck` (Aktie fällt), `freude` (Aktie steigt nach schwerer Zeit) oder `verwirrt` (Nachricht und Kurs passen nicht zusammen); `linie` = `runter`, `hoch` oder `zickzack`; `zahl` = Kernzahl (z. B. „−8 %“, höchstens 8 Zeichen).
  - `blase` = das Gefühl des Lesers in höchstens rund 18 Zeichen („Rekord – und Rot?!“, „Hä? Wieso das?“, „Endlich Grün!“). **Nie eine Handlung** (kein „Verkaufen?!“, „Kaufen!“, „Ich bleib dabei“: das wäre eine Empfehlung).
  - `titel` = Schmerz-/Widerspruchs-Haken in höchstens 6 Wörtern, Schlüsselwort in `<em>`; `satz` = ein Satz mit Firma und Zahl (höchstens rund 90 Zeichen).
  - Bei „ÜBERLAUF“ kürzen. Bild ansehen (Read): Gesicht, Blase, Zahl und Logo sichtbar. In „Bereits behandelt“ „Test C: Gefühlskarte“ bzw. „Tweet-Karte“ notieren.
- **Hinweis am Ende** statt der depiq-Zeile: „📘 Mein E-Book „Depot-IQ“ ist da: kostenlos holen, Link im Profil. Auch als Buch bei Amazon.“
- **Haken:** ab 16.12. immer Schmerz-/Widerspruchs-Haken (Test A mit Geschichten-Haken „Beispiel: <Vorname> …“ am 14.12. zurückgenommen, zwei Wochen schwächer).
- **YouTube-Titel-Test (Test B):** bis 06.12. und 14.–20.12. „Gefühl zuerst“, 07.–13.12. wie bisher. In „Bereits behandelt“ notieren.

## Design: immer hell (ab 17.11.2026, Jürgen: „wir haben definiert, alles im hell-modus umzustellen“)
Jede Folge im hellen Design: in der JSON `"design": "hell"` setzen (gleiches Rendern mit `render-karussell.js`). Kein Wechsel hell/dunkel mehr; der Test 16.11.–27.11. ist beendet. Die dunkle Grundvorlage bleibt nur als Rückfall erhalten.

## Bereits behandelt
| Datum | Firma | Anlass |
|---|---|---|
| 04.11.2026 | Novo Nordisk | Zahlen 3. Quartal 2026 |
| 04.11.2026 | McDonald's | Zahlen 3. Quartal 2026 |
| 05.11.2026 | Rheinmetall | Zahlen 3. Quartal 2026, Prognose gesenkt |
| 06.11.2026 | Daimler Truck | Zahlen 3. Quartal 2026, Bestellungen unter Erwartung |
| 09.11.2026 | UniCredit | Zahlen 3. Quartal 2026, Plan zur Commerzbank-Kontrolle |
| 11.11.2026 | Siemens Energy | Zahlen Geschäftsjahr 2025/26, Rekordjahr, Aktie +9 % (kein Haken-Test aktiv, Standard-Vorlage) |
| 12.11.2026 | Siemens | Zahlen Geschäftsjahr 2025/26, Rekordaufträge 108 Mrd. €, Aktie rund +4 % nahe Rekordhoch (dunkel, kein Haken-Test aktiv, Sprechtext Do) |
| 13.11.2026 | Richemont | Halbjahreszahlen 2026/27, Gewinn +39 %, Aktie zeitweise rund −7 %, am Nachmittag rund −4,5 % (dunkel, kein Haken-Test aktiv) |
| 16.11.2026 | AMD | Kursbewegung: rund +30 % in vier Tagen nach Nvidia-Chefrücktritt, dann Fr −8,75 %, Mo vorbörslich erneut Minus (keine Zahlen im Zeitraum; hell, kein Haken-Test aktiv) |
| 17.11.2026 | Walt Disney | Zahlen 4. Quartal und Geschäftsjahr 2025/26, Gewinn je Aktie bereinigt +59 % über Erwartung, Dividende +33 %, Aktie vorbörslich erst rund +2 %, dann im Minus (hell, nachträglich von dunkel umgestellt, kein Haken-Test aktiv, Sprechtext Di) |
| 18.11.2026 | Nvidia | Zahlen 3. Quartal GJ 2027 (erste ohne Jensen Huang), Umsatz +103 % auf 115,8 Mrd. $ über Erwartung, Aktie seit Chef-Rücktritt rund −10 %, Mi vorbörslich rund +3 % (hell, kein Haken-Test aktiv) |
| 19.11.2026 | Walmart | Zahlen 3. Quartal GJ 2027, Umsatz +5,2 % auf 188,8 Mrd. $ leicht über Erwartung, Prognose zum 3. Mal angehoben (aber unter Erwartung), Aktie vorbörslich knapp im Plus, KGV rund 44 (hell, kein Haken-Test aktiv, Sprechtext Do) |
| 20.11.2026 | Anthropic | Börsengang Do 19.11. (größter bisher, 81,3 Mrd. $): Ausgabepreis 83 $, erster Kurs 111,50 $, Schluss 97,17 $ (+17,1 %), Fr vorbörslich über −6 %; keine Quartalszahlen, Zahlen aus Prospekt (hell, kein Haken-Test aktiv, Vorschaubild neu) |
| 23.11.2026 | CrowdStrike | Zahlen 3. Quartal GJ 2027 (vorgezogen) plus Übernahme Zscaler für 43,9 Mrd. $ in Aktien: Umsatz +28 % auf 1,58 Mrd. $ über Erwartung, Gewinn je Aktie bereinigt +42 %, Prognose angehoben, Aktie vorbörslich rund −8 % (hell, Widerspruch-Haken laut Wochenauswertung 23.11., kein Haken-Test aktiv) |
| 24.11.2026 | Xiaomi | Zahlen 3. Quartal 2026: Gewinn bereinigt −56,8 % auf 4,9 Mrd. Yuan unter Erwartung, Umsatz −5,2 % etwa wie erwartet, teure Speicherchips, Auto-Sparte mit Verlust, Aktie Hongkong rund −4 % (hell, Marken-Gefühls-Haken, kein Haken-Test aktiv, Sprechtext Di) |
| 25.11.2026 | Dell Technologies | Zahlen 3. Quartal GJ 2027: Umsatz +103 % auf 54,9 Mrd. $ über Erwartung (49,3), Gewinn je Aktie bereinigt 9,45 $ (+265 %), Jahresziel auf 202 Mrd. $ angehoben, Server-Marge soll sinken; Aktie Di −11,8 % (vor den Zahlen), Mi vorbörslich erneut im Minus (hell, Widerspruch-Haken laut Wochenauswertung 23.11., kein Haken-Test aktiv) |
| 26.11.2026 | Infineon | Kursbewegung ohne Firmennachricht: Di −9,7 %, Mi −6,5 % (zusammen rund −15 %, größter DAX-Verlierer, KI-Zweifel bei Chip-Aktien), Do mittags rund +4,5 %; Rekordquartal vom 10.11. als Widerspruch (hell, Widerspruch-Haken laut Wochenauswertung 23.11., kein Haken-Test aktiv, Sprechtext Do) |
| 27.11.2026 | SAP | Nachricht: Bloomberg-Bericht Do abends, SAP erwägt Abbau von mindestens 10.000 Stellen (fast jede 10., KI-Umbau), SAP: nichts entschieden; dazu Sicherheitsvorfall ohne Hinweis auf Kundendaten; Aktie Fr morgens rund −0,5 %, mittags leicht im Plus; keine Zahlen im Zeitraum (hell, Gefühls-Haken „Schlagzeile“, kein Haken-Test aktiv) |
| 30.11.2026 | MTU Aero Engines | Kapitalmarkttag: Ziele 2030 nur bestätigt (Umsatz 13–14 Mrd. €, Marge 14,5–15,5 %), freier Cashflow 2030 1,3–1,5 Mrd. € (2026: 550–600 Mio.), Ausschüttung künftig 40 %; Aktie zeitweise fast −7 %, mittags rund −3,5 % (größter DAX-Verlierer); keine Zahlen im Zeitraum (hell, Widerspruch-Haken, kein Haken-Test aktiv, nächster Check Mittwoch wegen Strategiewechsel 01.12.; Sprechtext Di 01.12. zur Aktie vom Vortag, kein eigener Beitrag) |
| 02.12.2026 | Marvell Technology | Zahlen 3. Quartal GJ 2027: Umsatz +52 % auf 3,16 Mrd. $ (Erwartung 3,15), Gewinn je Aktie bereinigt 1,11 $ (Erwartung 1,10), Ausblick Q4 3,9 Mrd. $ über Erwartung (rund 3,74), Lumentum-Kauf rund 115 Mrd. $ in Aktien; Aktie Di +6,0 %, Mi vorbörslich rund −8 %, rund −57 % unter Rekordhoch (hell, Bild 1 Tweet-Karte; Test A: Geschichten-Haken „Beispiel: Lena …“; Test B: YouTube-Titel „Gefühl zuerst“; Sprechtext Do 03.12. zur Aktie vom Vortag: vorbörslich rund −8 %, Schluss Mi +0,16 %, kein eigener Beitrag) |
| 04.12.2026 | SoftBank Group | Nachricht: WSJ-Bericht Do 03.12., OpenAI rund 20 % unter dem internen Umsatzziel (rund 50 Mrd. $ hochgerechnet, kaum mehr als vor 2 Monaten); SoftBank hält rund 13 %, rund 65 Mrd. $ zugesagt; Aktie Tokio Fr erst bis rund +15 %, Schluss 3.169 ¥ (−7,04 %); keine Zahlen im Zeitraum (hell, Bild 1 Tweet-Karte; Test A: Schmerz-Haken „Erst Freude. Dann Schreck.“; Test B: YouTube-Titel „Gefühl zuerst“; Sprechtext für Sa 05.12. abgelegt) |
| 07.12.2026 | Mercedes-Benz | Nachricht: Einigung mit Betriebsrat und IG Metall Sa 05.12. (2,5 Std. pro Woche mehr ohne Lohnausgleich bis längstens Ende 2031, alle deutschen Werke bleiben, über 7 Mrd. € Investitionen, Gremien müssen zustimmen); Aktie Mo vorbörslich rund +3 %, mittags rund +1 bis +2 %, rund −39 % unter Jahreshoch, China-Absatz Q3 −31 %; keine Zahlen im Zeitraum (hell, Bild 1 Tweet-Karte; Test A: Geschichten-Haken „Beispiel: Stefan sieht Grün.“; Test B: YouTube-Titel wie bisher, KW 50; Sprechtext Di 08.12. zur Aktie vom Vortag: Mo vorbörslich rund +3 %, Schluss knapp im Plus, Di mittags rund −0,4 %, kein eigener Beitrag) |
| 09.12.2026 | Volkswagen | Nachricht: Prognose 2026 Di 08.12. abends erneut angepasst: Umsatz rund 310 statt 315 Mrd. € (2025: 321,9), operative Marge rund 1 % (bereinigt rund 3,5 statt 4,0 %), Netto-Cashflow Automobile 10–12 statt 3–6 Mrd. € (Everllence-Verkauf), Stellenabbau rund 7.500, Kosten rund 3,5 Mrd. €; Vz. Mi mittags rund +1,5 %, seit Januar rund −40 %; keine Quartalszahlen im Zeitraum (hell, Bild 1 Tweet-Karte; Test A: Schmerz-Haken „Schlechte Nachricht. Und die Aktie steigt.“; Test B: YouTube-Titel wie bisher, KW 50; Sprechtext Do 10.12. zur Aktie vom Vortag: Mi Schluss rund +1,6 %, Do mittags rund −2 %, kein eigener Beitrag) |
| 11.12.2026 | Costco | Zahlen 1. Quartal GJ 2027 (Do 10.12. nach US-Schluss): Umsatz +12,7 % auf 74,4 Mrd. $ (gesamt 75,8 Mrd. $), Gewinn je Aktie 5,66 $ (+26 %, Erwartung rund 4,95 $), davon 0,73 $ Sondereffekte (Zoll-Erstattungen, Steuern), ohne sie rund +14 %; letzte Zoll-Erstattungen laut Finanzchef; Aktie nachbörslich unter +1 %, Fr vorbörslich +0,3 %; KGV rund 47 (hell, Bild 1 Tweet-Karte; Test A: Geschichten-Haken „Beispiel: Julia wartet auf Jubel.“; Test B: YouTube-Titel wie bisher, KW 50; Sprechtext für Sa 12.12. abgelegt) |
| 14.12.2026 | Bayer | Nachricht beim Konkurrenten: Bristol Myers Squibb/J&J-Mittel Milvexian verfehlt Hauptziel der Phase-3-Studie LIBREXIA Stroke (Mo vor US-Start, BMS vorbörslich rund −8 %); Bayers Asundexian (Sunharbo) für dieselben Patienten seit 10.11. in den USA zugelassen; Bayer zeitweise rund +10 %, 14:04 Uhr +5,77 % auf 56,44 €; keine eigenen Bayer-Daten; KGV bereinigt rund 11–12, Dividende 0,11 € (≈ 0,2 %), Verlust 2025 3,6 Mrd. € (hell, Bild 1 Tweet-Karte; Schmerz-/Widerspruchs-Haken „Nichts Neues. Aktie springt.“; Test B: YouTube-Titel „Gefühl zuerst“, KW 51; Sprechtext Di 15.12. zur Aktie vom Vortag: Mo Tageshoch fast +10 %, Schluss +4,84 %, Di mittags kaum verändert, kein eigener Beitrag) |
| 16.12.2026 | Oracle | Zahlen 2. Quartal GJ 2027 (Mo 14.12. nach US-Schluss): Umsatz +38 % auf 22,1 Mrd. $ über Erwartung (21,3), Cloud +80 %, Gewinn je Aktie bereinigt 2,04 $ (Erwartung 1,89; −10 %, ohne Verkaufsgewinn im Vorjahr +33 %), freier Mittelfluss −24,4 Mrd. $; Aktie Di +9,86 % auf 108,32 $, rund −57 % unter Jahreshoch; KGV rund 13 (erwartet) (hell, Test C: Gefühlskarte „freude“; Schmerz-/Widerspruchs-Haken „Große Freude. Und trotzdem weit unten?“; Test B: YouTube-Titel „Gefühl zuerst“, KW 51; Sprechtext Do 17.12. zur Aktie vom Vortag: Mi Schluss +3,79 % auf 112,42 $, rund +14 % in zwei Tagen, kein eigener Beitrag) |

## Baustein „Kurs gegen Gewinn“ (Entwurf 06.11.2026, noch nicht freigegeben)
Ein Bild mit Kurs und einfacher Wertlinie (Gewinn je Aktie × Ø-KGV), passend als Seite 3 „Kennzahlen einfach erklärt“.
`node vorlage/render-wertlinie.js <daten.json> <ziel>`; Beispiel: `aktie-im-check/vorlage-beispiel/wertlinie_beispiel.json`.
Regeln: Jahresschlusskurse und Gewinne je Aktie aus zwei Quellen, Stand nennen, Linie endet beim letzten echten Jahr (keine Prognose), nie „Kauflimit“, „kaufenswert“, „Schnäppchen“, „Renditepotenzial“.
