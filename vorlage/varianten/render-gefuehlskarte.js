// Aufruf: node vorlage/varianten/render-gefuehlskarte.js <daten.json> <ziel-ohne-endung>
// Rendert die Design-Variante „Gefühlskarte“ (gefuehlskarte.html) als Beitrag 1080 × 1350 (<ziel>.png/.jpg)
// und als Story/Reel-Bild 1080 × 1920 (<ziel>_Story.png/.jpg). Gleiche Ausgabe-Namen wie render-tweetkarte.js.
// Meldet „ÜBERLAUF“ (Exit-Code 2), wenn Überschrift/Satz das Bild zu klein drücken, Text über den Rand läuft
// oder die Sprechblase zu lang ist.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [daten, ziel] = process.argv.slice(2);
  const d = JSON.parse(fs.readFileSync(daten, 'utf8'));
  const b = await chromium.launch(); let fehler = 0;
  for (const format of ['feed', 'story']) {
    const p = await b.newPage({ viewport: { width: 1080, height: format === 'story' ? 1920 : 1350 } });
    await p.goto('file://' + path.join(__dirname, 'gefuehlskarte.html') + `?format=${format}`);
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(d => window.zeichne(d), d); await p.waitForTimeout(150);
    const ueber = await p.evaluate(() => { const r = [];
      const s = document.getElementById('seite'); if (s.scrollHeight > s.clientHeight + 1) r.push('Seite zu hoch');
      const bild = document.getElementById('bild'); if (bild.clientHeight < 560) r.push('Bild zu klein (Titel oder Satz kürzen)');
      const bt = document.getElementById('blasentext'); if (bt && bt.getBBox().width > 470) r.push('Sprechblase zu lang');
      ['titel', 'satz'].forEach(id => { const e = document.getElementById(id); if (e.scrollWidth > e.clientWidth + 1) r.push(id + ' zu breit'); });
      if (document.getElementById('titel').textContent.trim().split(/\s+/).length > 6) r.push('Überschrift über 6 Wörter');
      return r; });
    const datei = `${ziel}${format === 'story' ? '_Story' : ''}.png`;
    await p.screenshot({ path: datei });
    await p.screenshot({ path: datei.replace(/\.png$/, '.jpg'), type: 'jpeg', quality: 92 }); await p.close();
    console.log('Bild:', datei, ueber.length ? 'ÜBERLAUF: ' + ueber.join(', ') : '');
    if (ueber.length) fehler = 2;
  }
  await b.close(); process.exit(fehler);
})();
