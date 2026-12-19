/* Weights re-balance verification probe. Usage:
   node probe.js <file-path> <prefix> <page-kind>
   page-kind: allpass | mixed | short | nonlocal
   Runs: on-load state, stubbed-Microlink synthetic live audit, strip/score/
   area rows, per-check badges, word-count group check, JSON-LD copy,
   scrollWidth 1440+390, screenshots. Writes <prefix>-results.json + PNGs.
*/
const puppeteer = require('/home/hatch/workspace/goals/first-1-from-seo-saas/hidden_files/build2-recheck/driver/node_modules/puppeteer-core');
const fs = require('fs');
const crypto = require('crypto');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FILE = process.argv[2];
const PREFIX = process.argv[3] || 'run';
const KIND = process.argv[4] || 'allpass';
const OUT = '/home/hatch/workspace/goals/first-1-from-seo-saas/hidden_files/weights-verify';

// ---------- synthetic pages ----------
function para(sentences, n) { // repeat sentence pool to reach ~n words
  let out = [];
  for (let i = 0; i < n; i++) out.push(sentences[i % sentences.length]);
  return out.join(' ');
}
// All-pass local: topic "birthday cakes austin" (slug), title 50-60 chars,
// meta 120-160, h1 match, 2 h2, >=600 words, short sentences, CTA, trust,
// 2 imgs with alt, 3+ internal links, city, phone, hours.
const TITLE_AP = 'Best birthday cakes in Austin, baked fresh daily for you'; // 56 chars
const META_AP = 'Order the best birthday cakes in Austin, baked fresh every morning with cream, chocolate and fruit fillings. Call today to book your cake.';
const S_AP = [
  'Our birthday cakes in Austin are baked fresh every morning.',
  'Every birthday cake in Austin leaves our kitchen the same day.',
  'Choose chocolate, vanilla, fruit or cream for your birthday cake.',
  'Austin families order birthday cakes from us every week.',
  'Call us today to order your birthday cake in Austin.',
];
const S_MIX = [
  'Our birthday cakes in Austin are baked fresh every morning.',
  'Every birthday cake in Austin leaves our kitchen the same day.',
  'Choose chocolate, vanilla, fruit or cream for your birthday cake.',
  'Austin families order birthday cakes from us every week.',
];
function pageInner(kind) {
  const head = (title, meta, extra) =>
    '<head><title>' + title + '</title>'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<meta name="description" content="' + meta + '">'
    + '<meta property="og:site_name" content="Austin Cake Co">'
    + '<meta property="og:title" content="' + title + '">'
    + '<link rel="canonical" href="https://austincakeco.example/birthday-cakes-austin">'
    + '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Bakery","name":"Austin Cake Co","address":{"@type":"PostalAddress","addressLocality":"Austin"}}<\/script>'
    + (extra || '') + '</head>';
  const schema = head; // schema included via head() for local pages
  if (kind === 'allpass') {
    const body = '<body><h1>Best birthday cakes in Austin</h1><h2>Fresh every morning</h2><h2>Order for your party</h2>'
      + '<p>' + para(S_AP, 62) + '</p>'
      + '<p>Our reviews say it best. We have served Austin since 2015, and customers trust our cakes for birthdays.</p>'
      + '<p>Call us on 512-555-0148, open Monday to Saturday 7am to 6pm. Order your birthday cake today.</p>'
      + '<img src="/cake1.jpg" alt="Birthday cake in Austin with candles"><img src="/cake2.jpg" alt="Chocolate birthday cake in Austin">'
      + '<a href="/birthday-cakes-austin">Birthday cakes</a> <a href="/wedding-cakes">Wedding cakes</a> <a href="/contact">Contact us</a>'
      + '</body>';
    return { html: schema(TITLE_AP, META_AP) + body, url: 'https://austincakeco.example/birthday-cakes-austin', origin: 'https://austincakeco.example' };
  }
  if (kind === 'mixed') {
    // No meta. Title too short (23 chars). 1 h2. ~450 words. No CTA words,
    // no trust words, no images, 1 internal link. City + phone present.
    const body = '<body><h1>Birthday cakes in Austin</h1><h2>Fresh every morning</h2>'
      + '<p>' + para(S_MIX, 44).replace(/Call us today to order your birthday cake in Austin\./g, 'Austin families love our birthday cakes.') + '</p>'
      + '<p>512-555-0148, Monday to Saturday 7am to 6pm. Austin cake shop on Maple Street.</p>'
      + '<a href="/birthday-cakes-austin">Birthday cakes</a>'
      + '</body>';
    const h = '<head><title>Birthday cakes in Austin</title>'
      + '<meta name="viewport" content="width=device-width, initial-scale=1">'
      + '<meta property="og:site_name" content="Austin Cake Co">'
      + '<meta property="og:title" content="Birthday cakes in Austin">'
      + '<link rel="canonical" href="https://austincakeco.example/birthday-cakes-austin">'
      + '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Bakery","name":"Austin Cake Co","address":{"@type":"PostalAddress","addressLocality":"Austin"}}<\/script></head>';
    return { html: h + body, url: 'https://austincakeco.example/birthday-cakes-austin', origin: 'https://austincakeco.example' };
  }
  if (kind === 'short') {
    // Same as all-pass but ~170 words of body -> "Short page" fail.
    const body = '<body><h1>Best birthday cakes in Austin</h1><h2>Fresh every morning</h2><h2>Order for your party</h2>'
      + '<p>' + para(S_AP, 12) + '</p>'
      + '<p>Our reviews say it best. We have served Austin since 2015, and customers trust our cakes for birthdays.</p>'
      + '<p>Call us on 512-555-0148, open Monday to Saturday 7am to 6pm. Order your birthday cake today.</p>'
      + '<img src="/cake1.jpg" alt="Birthday cake in Austin with candles"><img src="/cake2.jpg" alt="Chocolate birthday cake in Austin">'
      + '<a href="/birthday-cakes-austin">Birthday cakes</a> <a href="/wedding-cakes">Wedding cakes</a> <a href="/contact">Contact us</a>'
      + '</body>';
    return { html: schema(TITLE_AP, META_AP) + body, url: 'https://austincakeco.example/birthday-cakes-austin', origin: 'https://austincakeco.example' };
  }
  if (kind === 'nonlocal') {
    // No schema, no city, no phone, no hours words. Topic from slug: "prune roses guide".
    const title = 'Prune roses: a beginner guide to healthy roses now'; // len checked at runtime
    const meta = 'Learn how to prune roses the right way, with clean cuts, the best timing and simple aftercare. Healthy roses start with one good pruning session.';
    const S_NL = [
      'Prune roses in late winter, before the new growth starts.',
      'Cut each stem just above a bud that faces outward.',
      'Remove dead wood first, then crossing stems that rub.',
      'Clean cuts heal fast and keep roses healthy all season.',
      'Buy sharp secateurs and keep the blades clean between cuts.',
    ];
    const body = '<body><h1>Prune roses: a beginner guide</h1><h2>When to prune roses</h2><h2>How to cut each stem</h2>'
      + '<p>' + para(S_NL, 62) + '</p>'
      + '<p>Gardeners trust this method. Our guide is rated by readers who prune roses every year.</p>'
      + '<img src="/roses1.jpg" alt="Pruning roses with secateurs"><img src="/roses2.jpg" alt="Healthy roses after pruning">'
      + '<a href="/prune-roses-guide">Prune roses guide</a> <a href="/rose-care">Rose care</a> <a href="/garden-tools">Garden tools</a>'
      + '</body>';
    const h = '<head><title>' + title + '</title>'
      + '<meta name="viewport" content="width=device-width, initial-scale=1">'
      + '<meta name="description" content="' + meta + '">'
      + '<meta property="og:site_name" content="Rose Guide">'
      + '<meta property="og:title" content="' + title + '">'
      + '<link rel="canonical" href="https://roseguide.example/prune-roses-guide">'
      + '</head>';
    return { html: h + body, url: 'https://roseguide.example/prune-roses-guide', origin: 'https://roseguide.example' };
  }
  throw new Error('unknown kind ' + kind);
}

const PAGE = pageInner(KIND);
const ROBOTS = 'User-agent: *\nAllow: /\n\nSitemap: ' + PAGE.origin + '/sitemap.xml';
const SITEMAP_XML = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + PAGE.url + '</loc></url><url><loc>' + PAGE.origin + '/contact</loc></url><url><loc>' + PAGE.origin + '/about</loc></url></urlset>';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/opt/meta-chromium/chrome', headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
      '--hatch-webgl-allowed-domains-file=/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt',
      '--hatch-webgl-allowed-domains-sha256=8097045f0459c96c4cdc76e3a1af4e0f43f640b4b59c43d6db35e3641c0264c6',
      '--window-size=1440,900', '--user-data-dir=/tmp/weightsverify/profile-' + PREFIX],
  });
  const ctx = browser.defaultBrowserContext();
  try { await ctx.overridePermissions('file://', ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']); } catch (e) { console.log('perm override failed:', e.message); }
  const page = await browser.newPage();
  const errs = [], reqFails = [];
  page.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE-ERROR: ' + m.text().slice(0, 300)); });
  page.on('requestfailed', r => reqFails.push(r.url().slice(0, 120) + ' :: ' + (r.failure() || {}).errorText));

  await page.setRequestInterception(true);
  page.on('request', req => {
    const u = req.url();
    if (u.includes('api.microlink.io')) {
      const m = u.match(/url=([^&]+)/);
      const target = m ? decodeURIComponent(m[1]) : '';
      if (target.includes('robots.txt')) {
        req.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'success', data: { html: '<body><pre>' + ROBOTS.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</pre></body>' } }) });
        return;
      }
      if (target.includes('sitemap')) {
        req.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'success', data: { html: SITEMAP_XML } }) });
        return;
      }
      req.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ status: 'success', data: { html: PAGE.html } }) });
      return;
    }
    req.continue();
  });

  const evl = e => page.evaluate(e);
  const R = { kind: KIND, file: FILE, prefix: PREFIX };
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('file://' + FILE, { waitUntil: 'domcontentloaded' });
  await sleep(1800);

  // ---- on-load state ----
  R.load = await evl(`(()=>{
    const q=s=>document.querySelector(s);
    return {
      scoreNum:q('#scoreNum')?.textContent.trim(),
      scoreHowLine:q('#scoreHowLine')?.textContent.trim(),
      scoreHowListItems:q('#scoreHowList')?.querySelectorAll('li').length,
      geoScoreNum:q('#geoScoreNum')?.textContent.trim(),
      geoWord:q('#geoWord')?.textContent.trim(),
      resultsHidden:q('#results')?.hidden,
      siteUrlVisible:q('#siteUrl')?.offsetParent!==null,
      countingRule:document.body.textContent.includes('Counting the list: it shows 29 lines'),
      wordCountNote:document.body.textContent.includes('The word-count check is grouped by its result'),
      always26:document.body.textContent.includes('always 26'),
      sampleOnLoad:document.body.textContent.includes('Sunrise Bakery'),
      scrollWidth1440:document.documentElement.scrollWidth,
      orderCardText:q('#orderCard')?.textContent.trim() ?? null,
    }})()`);
  R.load.orderCardSha = R.load.orderCardText ? crypto.createHash('sha256').update(R.load.orderCardText).digest('hex') : null;

  // ---- synthetic audit ----
  await evl(`localStorage.clear()`);
  await evl(`document.getElementById('siteUrl').value='${PAGE.url}'`);
  await evl(`document.getElementById('btnAudit').click()`);
  let done = false;
  for (let i = 0; i < 60; i++) {
    done = await evl(`document.getElementById('scoreNum').textContent.trim() !== '\\u2013' || !!document.getElementById('formError').textContent.trim()`);
    if (done) break;
    await sleep(500);
  }
  await sleep(1500);
  R.audit = await evl(`(()=>{
    const t=s=>{const e=document.querySelector(s);return e?e.textContent.trim():null};
    const catRows=[...document.querySelectorAll('.cat-row')].map(r=>({
      area:r.querySelector('b')?.textContent.trim(),
      pct:r.querySelector('.pct')?.textContent.trim(),
      counts:r.querySelector('span[style*="muted"]')?.textContent.trim()
    }));
    const checks=[...document.querySelectorAll('#groups .check')].map(c=>({
      label:c.querySelector('.check-head b')?.textContent.trim(),
      badge:c.querySelector('.badge')?.className.replace('badge ','')
    }));
    return {
      score:t('#scoreNum'), grade:t('#gradeText'),
      scoreHowLine:t('#scoreHowLine'),
      scoreHowList:[...document.querySelectorAll('#scoreHowList li')].map(li=>li.textContent.trim()),
      countsPills:t('#counts'),
      catRows,
      totalCheckRows:checks.length,
      badgeCounts:{pass:checks.filter(c=>c.badge==='pass').length,fail:checks.filter(c=>c.badge==='fail').length,warn:checks.filter(c=>c.badge==='warn').length,notchecked:checks.filter(c=>c.badge==='notchecked').length},
      checks,
      contentRow:checks.find(c=>/content \\(|Short page/.test(c.label||'')),
      wordsOnPage:(document.body.textContent.match(/Words on the page[\\s\\S]{0,40}/)||[])[0]||null,
      geo:{num:t('#geoScoreNum'),word:t('#geoWord'),engines:t('#geoEngineCount'),
        cats:[...document.querySelectorAll('#geoCats li')].map(li=>li.textContent.trim())},
      jsonldLen:document.getElementById('jsonldCode')?.textContent.length ?? null,
      jsonldText:document.getElementById('jsonldCode')?.textContent ?? null,
      orderCardText:document.getElementById('orderCard')?.textContent.trim() ?? null,
      formError:t('#formError'),
      scrollWidth1440:document.documentElement.scrollWidth,
    }})()`);
  R.audit.jsonldSha = R.audit.jsonldText ? crypto.createHash('sha256').update(R.audit.jsonldText).digest('hex') : null;
  R.audit.orderCardSha = R.audit.orderCardText ? crypto.createHash('sha256').update(R.audit.orderCardText).digest('hex') : null;

  // ---- JSON-LD copy test ----
  const copyBtn = await page.$('[data-copy="jsonldCode"]');
  if (copyBtn) {
    await copyBtn.click();
    await sleep(700);
    R.copy = {
      btnTextAfterClick: await evl(`document.querySelector('[data-copy="jsonldCode"]').textContent`),
      clipboard: await evl(`navigator.clipboard.readText().then(t=>t).catch(e=>'READ-ERR: '+e.message)`),
    };
    R.copy.clipboardLen = typeof R.copy.clipboard === 'string' ? R.copy.clipboard.length : null;
    R.copy.clipboardSha = typeof R.copy.clipboard === 'string' ? crypto.createHash('sha256').update(R.copy.clipboard).digest('hex') : null;
    R.copy.byteEqual = R.copy.clipboard === R.audit.jsonldText;
    await sleep(1800);
    R.copy.btnTextAfter2s = await evl(`document.querySelector('[data-copy="jsonldCode"]').textContent`);
  } else { R.copy = { error: 'no jsonld copy button' }; }

  // ---- screenshots ----
  const shot = async (sel, name) => {
    const h = await page.$(sel);
    if (!h) return false;
    await evl(`(()=>{const e=document.querySelector('${sel}');const c=e.closest('.verdict-card,.geo-card,.suggest-item,.order-card,.copy-box')||e.parentElement.parentElement;const r=c.getBoundingClientRect();window.scrollTo(0,window.scrollY+r.top-80);return true})()`);
    await sleep(400);
    await page.screenshot({ path: `${OUT}/${PREFIX}-${name}.png` });
    return true;
  };
  // open the "How your score is worked out" details for the strip shot
  await evl(`(()=>{const d=document.querySelector('#scoreHowLine')?.closest('details');if(d)d.open=true;return true})()`);
  await sleep(300);
  R.shots = {
    checks1440: await (async () => { const el = await page.$('#checks'); if (!el) return false; await el.screenshot({ path: `${OUT}/${PREFIX}-checks-1440.png` }); return true; })(),
    strip: await shot('#scoreHowLine', 'strip-1440'),
    geo: await shot('#geoScoreNum', 'readiness-1440'),
    jsonld: await shot('#jsonldCode', 'jsonld-1440'),
  };

  // ---- 390px ----
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('file://' + FILE, { waitUntil: 'domcontentloaded' });
  await sleep(1500);
  R.mobile = await evl(`(()=>({
    scrollWidth390:document.documentElement.scrollWidth,
    innerWidth390:window.innerWidth,
    siteUrlVisible:document.querySelector('#siteUrl')?.offsetParent!==null,
    checksPresent:!!document.querySelector('#checks'),
  }))()`);
  const checksElM = await page.$('#checks');
  if (checksElM) await checksElM.screenshot({ path: `${OUT}/${PREFIX}-checks-390.png` });

  R.errors = errs;
  R.requestFailures = reqFails;
  fs.writeFileSync(`${OUT}/${PREFIX}-results.json`, JSON.stringify(R, null, 2));
  console.log(JSON.stringify({ prefix: PREFIX, kind: KIND, score: R.audit.score, grade: R.audit.grade, strip: R.audit.scoreHowLine, catRows: R.audit.catRows, badges: R.audit.badgeCounts, totalRows: R.audit.totalCheckRows, contentRow: R.audit.contentRow, geo: R.audit.geo.num + '/' + R.audit.geo.word, jsonldLen: R.audit.jsonldLen, copyByteEqual: R.copy.byteEqual, loadStrip: R.load.scoreHowLine, scroll1440: R.audit.scrollWidth1440, scroll390: R.mobile.scrollWidth390, errors: errs }, null, 2));
  await browser.close();
  process.exit(0);
})().catch(e => { console.error('FATAL', e); process.exit(1); });
