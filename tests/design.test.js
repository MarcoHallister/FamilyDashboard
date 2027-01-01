'use strict';
/* Tests für die Design-Vorschau (design/index.html): getrennte Daten, Ansichten, Fotos, Terminfarben. */
const { test, describe, before, after, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const url = pathToFileURL(path.join(__dirname, '..', 'design', 'index.html')).href;
const REAL = 'haushaltsplaner.v2', MINE = 'haushaltsplaner.design.v2', TODAY = '2026-11-18';
const SIZES = { ipadQuer: [1024, 748], ipadHoch: [768, 1004], fire: [962, 601], handy: [390, 780] };
let browser, ctx, errors;
before(async () => { browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}); });
after(() => browser.close());
afterEach(async () => { if (ctx) await ctx.close(); ctx = null; assert.deepEqual(errors || [], []); });

function seed(n, tasks) {
  const names = ['Anna', 'Ben', 'Leah', 'Max'].slice(0, n), ids = [...Array(tasks).keys()];
  return { version: 2, savedAt: 1,
    settings: { pinHash: crypto.createHash('sha256').update('s:1234').digest('hex'), pinSalt: 's', piggyFull: 20 },
    profiles: names.map((name, i) => ({ id: 'p' + i, name, color: ['#e4572e', '#2f6fde', '#2e9b57', '#9b51e0'][i], pinned: true, payouts: [] })),
    tasks: ids.map((i) => ({ id: 't' + i, title: 'Aufgabe ' + i, icon: '📚', value: 0.2, order: i })),
    assignments: ids.flatMap((i) => names.map((_, k) => ({ id: 'a' + k + '-' + i, taskId: 't' + i, profileId: 'p' + k, schedule: { type: 'weekdays', days: [1, 2, 3, 4, 5, 6, 7] } }))),
    completions: [] };
}
async function open(size, { kids = 3, tasks = 12, cal = true, view = 'tasks' } = {}) {
  const [width, height] = SIZES[size];
  ctx = await browser.newContext({ viewport: { width, height }, timezoneId: 'Europe/Berlin', locale: 'de-DE' });
  const page = await ctx.newPage();
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install({ time: new Date(TODAY + 'T10:00:00+01:00') });
  await page.addInitScript(([k, v, c]) => {
    if (window.name) return; window.name = 'x';
    localStorage.setItem(k, v);
    if (c) localStorage.setItem('haushaltsplaner.cal', JSON.stringify({ mode: 'demo', view: 'month' }));
  }, [REAL, JSON.stringify(seed(kids, tasks)), cal]);
  await page.goto(url); await page.clock.resume();
  await page.waitForSelector(cal ? '.calbody > *' : '.mcard');
  if (cal && view === 'tasks') { await page.click('#navtasks'); await page.waitForSelector('.mcard'); }
  await page.waitForTimeout(150);
  return page;
}
const pin = async (page) => { for (const c of ['1', '2', '3', '4', 'OK']) await page.locator('.pad button', { hasText: new RegExp('^' + c + '$') }).click(); };

describe('Getrennte Daten', () => {
  test('startet mit einer Kopie, echte Daten bleiben beim Abhaken unverändert', async () => {
    const page = await open('ipadQuer');
    const before = await page.evaluate((k) => localStorage.getItem(k), REAL);
    await page.locator('.mcheck').first().click();
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), REAL), before);
    assert.equal(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).completions.length, MINE), 1);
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
    assert.deepEqual(c, { 'Zahnarzt Leah': '#2e9b57', 'Fußballtraining Ben': '#2f6fde', Elternabend: '#7b86a8' });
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
    assert.equal(await page.locator('.mcard').count(), 0);
  });
  test('ohne Kalender startet die App mit den Aufgaben, der Menüpunkt fehlt', async () => {
    const page = await open('ipadQuer', { cal: false });
    assert.equal(await page.locator('#navcal').isVisible(), false);
    assert.equal(await page.locator('.mcard').count(), 3);
  });
  test('Dauerbetrieb: Uhr läuft, nach dem Wochenwechsel zeigt der Kalender die neue Woche', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    assert.match(await page.locator('#clock').innerText(), /Mi, 18\. November/);
    await page.clock.fastForward((120 * 3600 + 5) * 1000);
    await page.waitForFunction(() => /KW 48/.test(document.querySelector('.caltitle2').textContent) && /Mo, 23\. November/.test(document.querySelector('#clock').textContent), null, { timeout: 5000 });
  });
});
describe('Aufgaben', () => {
  for (const size of ['ipadQuer', 'ipadHoch', 'fire']) {
    test(`Tag [${size}]: je Kind eine Spalte, Sparschwein sichtbar, große Tippflächen`, async () => {
      const page = await open(size);
      const r = await page.evaluate(() => {
        const b = (e) => e.getBoundingClientRect(), cards = [...document.querySelectorAll('.mcard')];
        return { n: cards.length, row: cards.every((c) => b(c).top === b(cards[0]).top),
          inside: [...document.querySelectorAll('.pinfo,.mrow')].every((e) => { const c = b(e.closest('.mcard')); return b(e).left >= c.left && b(e).right <= c.right + 1; }),
          pig: [...document.querySelectorAll('.mcard .pig')].every((e) => b(e).width > 40 && b(e).bottom < innerHeight),
          tap: [...document.querySelectorAll('.mcheck')].every((e) => b(e).width >= 44 && b(e).height >= 44) };
      });
      assert.deepEqual(r, { n: 3, row: true, inside: true, pig: true, tap: true });
    });
  }
  test('iPad quer: zwölf Aufgaben je Kind passen ohne Scrollen ins Bild', async () => {
    const page = await open('ipadQuer');
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('.mrow')].every((e) => e.getBoundingClientRect().bottom <= innerHeight)));
  });
  test('Woche zeigt bei drei Kindern alle 21 Tage', async () => {
    const page = await open('ipadQuer');
    await page.click('#segwk'); assert.equal(await page.locator('.dh').count(), 21);
    await page.click('#segday'); assert.equal(await page.locator('.mcard').count(), 3);
  });
  test('Person antippen: erst nur ihre Aufgaben, dann wieder alle', async () => {
    const page = await open('ipadQuer', { view: 'cal' });
    await page.locator('.person').nth(1).click();
    assert.equal(await page.locator('.mcard').count(), 1); assert.equal(await page.locator('.mcheck').first().getAttribute('data-p'), 'p1');
    await page.locator('.person').nth(1).click();
    assert.equal(await page.locator('.mcard').count(), 3);
  });
  test('ohne Flex auf Schaltflächen (Safari 10) bleiben die Kreise mittig', async () => {
    const page = await open('ipadQuer');
    await page.addStyleTag({ content: 'button{display:block !important}' });
    const r = await page.evaluate(() => [...document.querySelectorAll('.mcheck .box')].map((e) => { const a = e.getBoundingClientRect(), c = e.parentNode.getBoundingClientRect(); return Math.abs(a.left + a.width / 2 - c.left - c.width / 2) + Math.abs(a.top + a.height / 2 - c.top - c.height / 2); }));
    assert.ok(Math.max(...r) < 4, String(Math.max(...r)));
  });
});
describe('Handy', () => {
  test('Menü unten verdeckt nichts, alle vier Punkte sichtbar, Personen passen in die Breite', async () => {
    const page = await open('handy');
    const r = await page.evaluate(() => [document.querySelector('#app').getBoundingClientRect().bottom <= document.querySelector('#side').getBoundingClientRect().top + 1,
      [...document.querySelectorAll('#side button')].every((e) => e.offsetWidth > 60), document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('.person')].every((e) => e.getBoundingClientRect().right <= innerWidth)]);
    assert.deepEqual(r, [true, true, true, true]);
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
    await page.locator('.mcheck').first().click();
    assert.equal(await page.locator('.pcount').first().innerText(), '1/12');
    assert.equal(await page.evaluate(() => window.__hp.balance('p0')), 20);
    await page.click('#prevw');
    assert.equal(await page.locator('.pcount').first().innerText(), '0/12');
    await page.locator('.mcheck').first().click();
    assert.equal(await page.locator('.pad').count(), 1);
  });
  test('Sparen: auszahlen nur mit PIN', async () => {
    const page = await open('ipadQuer');
    await page.locator('.mcheck').first().click();
    await page.click('#banks');
    await page.locator('.bank-card').first().getByRole('button', { name: 'Auszahlen' }).click();
    assert.equal(await page.locator('.pad').count(), 1);
  });
  test('Um Mitternacht zeigt die Aufgabenansicht den neuen Tag', async () => {
    const page = await open('ipadQuer');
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
    const photo = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).profiles[0].photo, MINE);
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
