'use strict';
/* Tests für Ansichten, Menü, Personenleiste, Profilfotos und Terminfarben. */
const { test, describe, before, after, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const REAL = 'haushaltsplaner.v2', TODAY = '2026-11-18';
const SIZES = { ipadQuer: [1024, 748], ipadHoch: [768, 1004], fire: [962, 601], handy: [390, 780] };
let browser, ctx, errors;
before(async () => { browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}); });
after(() => browser.close());
afterEach(async () => { if (ctx) await ctx.close(); ctx = null; assert.deepEqual(errors || [], []); });

function seed(n, tasks) {
  const names = ['Anna', 'Ben', 'Leah', 'Max', 'Mia'].slice(0, n), ids = [...Array(tasks).keys()];
  return { version: 2, savedAt: 1,
    settings: { pinHash: crypto.createHash('sha256').update('s:1234').digest('hex'), pinSalt: 's', piggyFull: 20 },
    profiles: names.map((name, i) => ({ id: 'p' + i, name, color: ['#e4572e', '#2f6fde', '#2e9b57', '#9b51e0', '#f08a24'][i], pinned: true, payouts: [] })),
    tasks: ids.map((i) => ({ id: 't' + i, title: 'Aufgabe ' + i, icon: '📚', value: 0.2, order: i })),
    assignments: ids.flatMap((i) => names.map((_, k) => ({ id: 'a' + k + '-' + i, taskId: 't' + i, profileId: 'p' + k, schedule: { type: 'weekdays', days: [1, 2, 3, 4, 5, 6, 7] } }))),
    completions: [] };
}
async function open(size, { kids = 3, tasks = 12, cal = true, view = 'tasks' } = {}) {
  const [width, height] = SIZES[size];
  ctx = await browser.newContext({ viewport: { width, height }, timezoneId: 'Europe/Berlin', locale: 'de-DE' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install({ time: new Date(TODAY + 'T10:00:00+01:00') });
  await page.addInitScript(([k, v, c]) => {
    if (window.name) return; window.name = 'x';
    localStorage.setItem(k, v);
    if (c) localStorage.setItem('haushaltsplaner.cal', JSON.stringify({ mode: 'demo', view: 'month' }));
  }, [REAL, JSON.stringify(seed(kids, tasks)), cal]);
  await page.goto(url); await page.clock.resume();
  await page.waitForSelector(cal ? '.calbody > *' : TASK);
  if (cal && view === 'tasks') { await page.click('#navtasks'); await page.waitForSelector(TASK); }
  await page.waitForTimeout(150);
  return page;
}
const TASK = '#gbody [data-d]';
/* Feld eines Kindes am Tag: Raster (Tablet) oder Kreis (Handy) */
const field = (page, kid, day) => page.locator(`#gbody [data-t="t0"][data-p="p${kid}"][data-d="${day || TODAY}"]`);
const pin = async (page) => { for (const c of ['1', '2', '3', '4', 'OK']) await page.locator('.pad button', { hasText: new RegExp('^' + c + '$') }).click(); };

describe('Übernahme alter Stände', () => {
  test('Daten und Haken aus Version 1.x bleiben erhalten, der Kalender beginnt einmalig mit der Woche', async () => {
    const page = await open('ipadQuer', { view: 'cal' });       /* gespeichert ist noch die alte Monatswahl */
    assert.match(await page.locator('.caltitle2').innerText(), /^KW 47/);
    assert.equal(await page.evaluate(() => window.__hp.getData().tasks.length), 12);
  });
});
describe('Kalender als Hauptansicht', () => {
  for (const size of ['ipadQuer', 'ipadHoch', 'fire']) {
    test(`Start [${size}]: Woche mit Personenleiste, neben dem Menü, nichts läuft über`, async () => {
      const page = await open(size, { view: 'cal' });
      const r = await page.evaluate(() => {
        const b = (q) => document.querySelector(q).getBoundingClientRect(), top = b('#top'), body = b('.calbody'), side = b('#side');
        return { spalten: document.querySelectorAll('.wkcol').length, personen: document.querySelectorAll('.person').length,
          neben: body.left >= side.right, unter: body.top >= top.bottom - 1, bis: Math.abs(body.bottom - innerHeight) < 2, breite: body.right <= innerWidth + 1,
          kopf: [...document.querySelectorAll('#clock,.calbar,.person')].every((e) => { const c = e.getBoundingClientRect(); return c.left >= side.right && c.right <= innerWidth && c.bottom <= top.bottom; }) };
      });
      assert.deepEqual(r, { spalten: 7, personen: 3, neben: true, unter: true, bis: true, breite: true, kopf: true });
    });
  }
  test('Termin trägt die Farbe des Kindes aus dem Titel, sonst neutral', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    const c = await page.evaluate(() => [...document.querySelectorAll('.wev')].reduce((o, e) => { o[e.querySelector('b').textContent] = e.style.getPropertyValue('--pc'); return o; }, {}));
    assert.deepEqual(c, { 'Zahnarzt Leah': '#1f7a4d', 'Fußballtraining Ben': '#2f66c9', Elternabend: '#5f6577' });
  });
  test('Umschalten auf Monat, Blättern, Termin öffnen', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    await page.locator('.wev', { hasText: 'Zahnarzt' }).click();
    assert.match(await page.locator('.dialog.small').innerText(), /Praxis/);
    await page.locator('.dialog.small .dlg-foot button').click();
    await page.click('.segmonth'); await page.click('.calnext');
    assert.equal(await page.locator('.caltitle2').innerText(), 'Dezember 2026');
  });
  test('Aufgaben und zurück: nur eine Ansicht gleichzeitig, genau ein Kalender', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    await page.click('#navtasks');
    assert.equal(await page.locator('.calbody, .calbar').count(), 0);
    await page.click('#navcal'); await page.click('#navcal');
    assert.equal(await page.locator('.calbody').count(), 1); assert.equal(await page.locator('.calbar').count(), 1);
    assert.equal(await page.locator(TASK).count(), 0);
  });
  test('ohne Kalender startet die App mit den Aufgaben, der Menüpunkt fehlt', async () => {
    const page = await open('ipadQuer', { cal: false });
    assert.equal(await page.locator('#navcal').isVisible(), false);
    assert.equal(await page.locator('.dh').count(), 21);
  });
  test('Dauerbetrieb: Uhr läuft, nach dem Wochenwechsel zeigt der Kalender die neue Woche', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    assert.match(await page.locator('#clock').innerText(), /Mittwoch, 18\. November/);
    await page.clock.fastForward((120 * 3600 + 5) * 1000);
    await page.waitForFunction(() => /KW 48/.test(document.querySelector('.caltitle2').textContent) && /Montag, 23\. November/.test(document.querySelector('#clock').textContent), null, { timeout: 5000 });
  });
});
describe('Aufgaben', () => {
  test('Woche, solange sie passt, sonst nur heute: je nach Gerät und Zahl der Profile', async () => {
    for (const [size, kids, cols] of [['ipadQuer', 3, 21], ['ipadQuer', 4, 4], ['ipadHoch', 2, 14], ['ipadHoch', 3, 3], ['fire', 3, 21], ['fire', 5, 5]]) {
      if (ctx) await ctx.close();
      const page = await open(size, { kids });
      assert.equal(await page.locator('.dh').count(), cols, size + ' mit ' + kids);
      const r = await page.evaluate(() => ({ breit: [...document.querySelectorAll('.c')].every((e) => e.offsetWidth >= (e.classList.contains('today') ? 60 : 26)), rechts: document.querySelector('#gbody').getBoundingClientRect().right <= innerWidth,
        schwein: [...document.querySelectorAll('.pigrow .pig')].map((e) => { const b = e.getBoundingClientRect(); return b.width > 40 && b.bottom <= innerHeight; }) }));
      assert.deepEqual(r, { breit: true, rechts: true, schwein: Array(kids).fill(true) }, size + ' mit ' + kids);
      if (cols === kids) assert.equal(await page.locator('.dh.today').count(), kids);
    }
  });
  test('Person antippen: nur ihre Aufgaben, dann mit ganzer Woche, danach wieder alle', async () => {
    const page = await open('ipadQuer', { kids: 4, view: 'cal' });
    await page.locator('.person').nth(1).click();
    assert.equal(await page.locator('.dh').count(), 7); assert.equal(await field(page, 0).count(), 0);
    await page.locator('.person').nth(1).click();
    assert.equal(await page.locator('.dh').count(), 4);
  });
  test('Nur ein Tag sichtbar: Pfeile wechseln den Tag, sonst die Woche', async () => {
    let page = await open('ipadQuer', { kids: 4 });
    await page.click('#prevw'); assert.match(await page.locator('#weeklabel').innerText(), /Dienstag\s+17\.11\./);
    await ctx.close(); page = await open('ipadQuer');
    await page.click('#prevw'); assert.match(await page.locator('#weeklabel').innerText(), /KW 46/);
  });
  test('Symbol antippen zeigt die Details, Bearbeiten nur mit PIN', async () => {
    const page = await open('ipadQuer');
    await page.locator('[data-task="t0"]').click();
    assert.equal(await page.locator('.dialog input.inp').first().isDisabled(), true);
    await page.getByRole('button', { name: /Bearbeiten/ }).click();
    assert.equal(await page.locator('.pad').count(), 1);
  });
  test('ohne Flex auf Schaltflächen (Safari 10) bleiben die Kreise mittig', async () => {
    const page = await open('ipadQuer');
    await page.addStyleTag({ content: 'button{display:block !important}' });
    const r = await page.evaluate(() => [...document.querySelectorAll('.c .box')].map((e) => { const a = e.getBoundingClientRect(), c = e.parentNode.getBoundingClientRect(); return Math.max(Math.abs(a.left + a.width / 2 - c.left - c.width / 2), Math.abs(a.top + a.height / 2 - c.top - c.height / 2)); }));
    assert.ok(r.length > 0 && Math.max(...r) < 4, String(Math.max(...r)));
  });
});
describe('Version 2.1', () => {
  const at = (page, q) => page.evaluate((s) => [...document.querySelectorAll(s)].map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.right, b.top, b.bottom]; }), q);
  test('Personen und Tagesköpfe stehen genau über ihren Spalten', async () => {
    for (const [size, kids] of [['ipadQuer', 3], ['ipadQuer', 4], ['ipadHoch', 2], ['fire', 3]]) {
      if (ctx) await ctx.close();
      const page = await open(size, { kids }), person = await at(page, '.person'), head = await at(page, '.dh.today'), cell = await at(page, '.c.today[data-t="t0"]');
      assert.equal(cell.length, kids);
      for (let i = 0; i < kids; i++) {
        assert.ok(Math.abs(head[i][0] - cell[i][0]) < 2 && Math.abs(head[i][1] - cell[i][1]) < 2, size + ' Kopf ' + i);
        assert.ok(person[i][0] <= cell[i][0] + 3 && person[i][1] >= cell[i][1] - 3, size + ' Person ' + i);
      }
    }
  });
  for (const size of ['ipadQuer', 'handy']) test(`„Rückgängig“ nimmt den Haken zurück und verdeckt keine Aufgabe [${size}]`, async () => {
    const page = await open(size);
    await field(page, 0).click();
    assert.match(await page.locator('#toast').innerText(), /Anna: Aufgabe 0 erledigt/);
    const [t] = await at(page, '#toast'), [g] = await at(page, '#gscroll');
    assert.ok(t[3] <= g[2] && t[0] >= 0 && t[1] <= SIZES[size][0], 'Meldung liegt über dem Raster');
    await page.locator('#toast button').click();
    assert.equal(await page.evaluate(() => window.__hp.getData().completions.length), 0);
    assert.equal(await page.evaluate(() => window.__hp.balance('p0')), 0);
    assert.equal(await page.locator('.pig.wobble').count(), 0);
  });
  test('„Rückgängig“ verschwindet beim Wechsel der Ansicht', async () => {
    const page = await open('ipadQuer');
    await field(page, 0).click(); await page.click('#banks');
    assert.equal(await page.locator('#toast.show').count(), 0);
  });
  test('vergangene Tage zeigen einen Punkt oder Haken, die Zukunft ist leer', async () => {
    const page = await open('ipadQuer'), w = (d) => field(page, 0, d).locator('.box').evaluate((e) => [e.offsetWidth, getComputedStyle(e).visibility]);
    assert.deepEqual([await w('2026-11-17'), await w(TODAY), await w('2026-11-19')], [[7, 'visible'], [44, 'visible'], [7, 'hidden']]);
  });
  test('Sparen ist eine eigene Seite mit Wochensumme und letzter Auszahlung', async () => {
    for (const size of ['ipadQuer', 'handy']) {
      if (ctx) await ctx.close();
      const page = await open(size);
      await field(page, 0).click(); await page.click('#banks');
      assert.equal(await page.locator('.bank-card').count(), 3); assert.equal(await page.locator('.overlay').count(), 0);
      const card = page.locator('.bank-card').first();
      assert.match(await card.innerText(), /0,20 €[\s\S]*\+0,20 € diese Woche[\s\S]*Noch nichts/);
      await card.getByRole('button', { name: 'Auszahlen' }).click(); await pin(page);
      await page.locator('.dlg-foot').getByRole('button', { name: 'Auszahlen' }).click();
      assert.match(await card.innerText(), /0,00 €[\s\S]*\+0,20 € diese Woche[\s\S]*0,20 € am 18\.11\./);
      await page.click('#navtasks'); assert.equal(await page.locator('.bank-card').count(), 0);
    }
  });
  test('Handy: die Terminliste beginnt bei heute', async () => {
    const page = await open('handy', { view: 'cal' });
    await page.waitForSelector('.agenda .cev');
    await page.waitForFunction(() => Math.abs(document.querySelector('.agd.today').getBoundingClientRect().top - document.querySelector('.agenda').getBoundingClientRect().top) < 3, null, { timeout: 3000 });
  });
  test('Kalender folgt der Uhrzeit, eine selbst gewählte Position bleibt', async () => {
    const page = await open('ipadQuer', { view: 'cal' }), top = () => page.evaluate(() => document.querySelector('.wkscroll').scrollTop);
    assert.equal(await top(), 9 * 56);
    await page.clock.fastForward(2 * 3600 * 1000); await page.waitForTimeout(150);
    assert.equal(await top(), 11 * 56);
    await page.evaluate(() => { document.querySelector('.wkscroll').scrollTop = 100; });
    await page.clock.fastForward(61000); await page.waitForTimeout(150);
    assert.equal(await top(), 100);
  });
  test('Stand der Termine ist immer sichtbar', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    assert.equal(await page.locator('.calstamp').innerText(), 'Beispieltermine');
    await page.evaluate(() => { const c = window.__hp.cal.state; c.cfg.mode = 'ics'; c.fetchedAt = Date.now() - 86400000; c.views.forEach((f) => f()); });
    assert.match(await page.locator('.calstamp').innerText(), /^Stand 17\.11\. \d\d:\d\d$/);
  });
  test('Uhrzeit im Termin wird nie angeschnitten', async () => {
    const page = await open('ipadHoch', { view: 'cal' });
    await page.waitForSelector('.wev');
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('.wev .wt')].every((e) => !e.offsetHeight || e.getBoundingClientRect().bottom <= e.parentNode.getBoundingClientRect().bottom + 1)), true);
  });
  test('fünf Personen: Namen und Zahlen bleiben lesbar, am Handy lässt sich die Leiste schieben', async () => {
    let page = await open('ipadHoch', { kids: 5 });
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('.person')].every((e) => e.querySelector('.pname').clientWidth >= 36 && e.querySelector('.pcount').getBoundingClientRect().top >= e.querySelector('.pname').getBoundingClientRect().bottom - 1)));
    await ctx.close(); page = await open('handy', { kids: 5 });
    await page.locator('.person').nth(4).click();
    assert.equal(await page.locator('.mcard').count(), 1);
  });
  test('eigenes Zeichen bleibt erhalten, bekannte Symbole werden gezeichnet', async () => {
    const page = await open('ipadQuer');
    assert.equal(await page.locator('[data-task="t0"] svg').count(), 1);
    await page.evaluate(() => { window.__hp.getData().tasks[0].icon = '🦄'; }); await page.click('#navtasks');
    assert.equal(await page.locator('[data-task="t0"]').innerText(), '🦄');
  });
  test('Schrift ist auf jeder Personenfarbe lesbar, gespeicherte Farben bleiben', async () => {
    const page = await open('ipadQuer', { kids: 5 }), before = await page.evaluate(() => window.__hp.getData().profiles.map((p) => p.color));
    const low = await page.evaluate(() => {
      const lum = (c) => { const v = c.match(/\d+/g).slice(0, 3).map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const D = window.__hp.getData(); D.profiles[4].color = '#ffee00'; document.querySelector('#navtasks').click();
      return Math.min(...[...document.querySelectorAll('.person')].map((e) => Math.min(ratio(getComputedStyle(e).color, getComputedStyle(e).backgroundColor), ratio('rgb(255,255,255)', getComputedStyle(e.querySelector('.avatar')).backgroundColor))));
    });
    assert.ok(low >= 4.5, 'kleinster Kontrast ' + low);
    assert.deepEqual(before, ['#e4572e', '#2f6fde', '#2e9b57', '#9b51e0', '#f08a24']);
  });
});
describe('Version 2.2', () => {
  const general = (page) => page.locator('.wev', { hasText: 'Elternabend' }).evaluate((e) => e.style.getPropertyValue('--pc'));
  test('Farbe für allgemeine Termine: unter Optionen wählbar, sofort sichtbar, gespeichert, Termine der Kinder unverändert', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    await page.click('#gear'); await pin(page);
    assert.equal(await page.locator('.calcolors .colorbtn.on').getAttribute('aria-label'), 'Grau');
    await page.locator('.calcolors').getByRole('button', { name: 'Türkis' }).click();
    assert.equal(await page.locator('.calcolors .colorbtn.on').getAttribute('aria-label'), 'Türkis');
    await page.getByRole('button', { name: 'Fertig' }).click();
    assert.equal(await general(page), '#127887');
    assert.equal(await page.locator('.wev', { hasText: 'Zahnarzt Leah' }).evaluate((e) => e.style.getPropertyValue('--pc')), '#1f7a4d');
    await page.waitForTimeout(600); await page.reload(); await page.waitForSelector('.wev');
    assert.equal(await general(page), '#127887');
  });
  test('alte und ungültige Backups bekommen die neutrale Farbe', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    const c = (v) => page.evaluate((x) => { const d = JSON.parse(JSON.stringify(window.__hp.getData())); if (x === null) delete d.settings.calColor; else d.settings.calColor = x; return window.__hp.normalize(d).settings.calColor; }, v);
    assert.deepEqual([await c(null), await c('url(x)'), await c('#1597a8')], ['#6b7280', '#6b7280', '#1597a8']);
  });
  test('heute ist im Kalender dunkel gerahmt, Kopf und Spalte sind bündig', async () => {
    for (const size of ['ipadQuer', 'ipadHoch']) {
      if (ctx) await ctx.close();
      const page = await open(size, { view: 'cal' });
      const r = await page.evaluate(() => { const a = document.querySelector('.whd.today'), b = document.querySelector('.wkcol.today'), x = a.getBoundingClientRect(), y = b.getBoundingClientRect();
        return [getComputedStyle(a).backgroundColor, getComputedStyle(b).borderLeftColor, getComputedStyle(b).borderRightWidth, Math.abs(x.left - y.left) < 1.5 && Math.abs(x.right - y.right) < 1.5]; });
      assert.deepEqual(r, ['rgb(28, 33, 48)', 'rgb(28, 33, 48)', '2px', true], size);
      await page.click('.segmonth');
      assert.match(await page.locator('.cday.today').evaluate((e) => getComputedStyle(e).boxShadow), /rgb\(28, 33, 48\).*inset/);
    }
  });
});
describe('Handy', () => {
  test('Menü unten verdeckt nichts, alle vier Punkte sichtbar, Personen passen in die Breite', async () => {
    const page = await open('handy');
    const r = await page.evaluate(() => [document.querySelector('#app').getBoundingClientRect().bottom <= document.querySelector('#side').getBoundingClientRect().top + 1,
      [...document.querySelectorAll('#side button')].every((e) => e.offsetWidth > 60), document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('.person')].every((e) => e.getBoundingClientRect().right <= innerWidth)]);
    assert.deepEqual(r, [true, true, true, true]);
  });
  test('ein Kreis je Aufgabe, Antippen hakt ab, Details über „Aufgaben verwalten“', async () => {
    const page = await open('handy');
    assert.equal(await page.locator('.mgrid button').count(), 36);
    await field(page, 0).click();
    assert.equal(await page.locator('.mgrid .box').count(), 1);
    await page.click('.manage');
    assert.equal(await page.locator('.listbtn').count(), 12);
  });
  test('Dialoge liegen über dem Menü, ihre Schaltflächen sind erreichbar', async () => {
    const page = await open('handy');
    await page.click('#gear'); await pin(page);
    await page.getByRole('button', { name: 'Fertig' }).click({ timeout: 3000 });
    assert.equal(await page.locator('.dialog.wide').count(), 0);
  });
});
describe('Verhalten', () => {
  test('Zähler je Kind, Sparschwein und Sperre für gestern', async () => {
    const page = await open('ipadQuer');
    await field(page, 0).click();
    assert.equal(await page.locator('.pcount').first().innerText(), '1/12');
    assert.equal(await page.evaluate(() => window.__hp.balance('p0')), 20);
    await field(page, 0, '2026-11-17').click();
    assert.equal(await page.locator('.pad').count(), 1);
  });
  test('Sparen: auszahlen nur mit PIN', async () => {
    const page = await open('ipadQuer');
    await field(page, 0).click();
    await page.click('#banks');
    await page.locator('.bank-card').first().getByRole('button', { name: 'Auszahlen' }).click();
    assert.equal(await page.locator('.pad').count(), 1);
  });
  test('Um Mitternacht zeigt die Aufgabenansicht den neuen Tag', async () => {
    const page = await open('ipadQuer', { kids: 4 });
    await page.clock.fastForward('14:01:05');
    await page.waitForFunction(() => /19\.11\.2026/.test(document.querySelector('#weeklabel').textContent), null, { timeout: 5000 });
  });
});
describe('Profilfotos', () => {
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==', 'base64');
  test('nur mit PIN, wird verkleinert gespeichert, angezeigt, gedreht und entfernt', async () => {
    const page = await open('ipadQuer');
    await page.click('#gear'); assert.equal(await page.locator('.photobtn').count(), 0); await pin(page);
    await page.locator('.photobtn').first().click();
    await page.locator('.photofile').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: PNG });
    await page.waitForSelector('.photoview .photo');
    const photo = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).profiles[0].photo, REAL);
    const a = await photo();
    assert.ok(a.startsWith('data:image/jpeg;base64,') && a.length < 80000);
    assert.equal(await page.evaluate(() => window.__hp.normalize(JSON.parse(JSON.stringify(window.__hp.getData()))).profiles[0].photo.length), a.length, 'Backup behält das Foto');
    await page.click('.phototurn'); await page.waitForTimeout(150);
    assert.ok((await photo()).startsWith('data:image/jpeg'));
    await page.locator('.dialog.small').getByRole('button', { name: 'Fertig' }).click();
    await page.locator('.dialog.wide').getByRole('button', { name: 'Fertig' }).click();
    assert.equal(await page.locator('.person').first().locator('.avatar.photo').count(), 1);
  });
  test('defekte Datei ändert nichts, fremde Bildadressen aus Backups werden verworfen', async () => {
    const page = await open('ipadQuer');
    await page.click('#gear'); await pin(page);
    await page.locator('.photobtn').first().click();
    await page.locator('.photofile').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('kein Bild') });
    await page.waitForFunction(() => /konnte nicht gelesen/.test(document.querySelector('#toast').textContent));
    assert.equal(await page.evaluate(() => window.__hp.getData().profiles[0].photo), '');
    assert.equal(await page.evaluate(() => { const d = JSON.parse(JSON.stringify(window.__hp.getData())); d.profiles[0].photo = 'https://example.com/x.png'; return window.__hp.normalize(d).profiles[0].photo; }), '');
  });
});
