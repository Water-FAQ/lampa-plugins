const browserType = require('playwright')[process.env.SHIKI_BROWSER || 'chromium'];
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await browserType.launch({headless: true});
  try {
    const page = await browser.newPage();
    const errors = [], requests = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('request', r => requests.push(r.url()));
    await page.route('http://shiki-test.local/', r => r.fulfill({contentType: 'text/html', body: '<html><body><div class="menu"><div class="menu__list"></div></div><div id="full"><div class="full-start-new__rate-line"></div><div class="full-descr__details"></div></div><div id="cards"></div></body></html>'}));
    await page.route('https://shikimori.io/**', r => r.abort());
    await page.goto('http://shiki-test.local/');
    await page.addScriptTag({path: require.resolve('jquery/dist/jquery.min.js')});
    await page.evaluate(() => {
      window.appready = true; window.followers = {}; window.settings = []; window.templates = {}; window.saved = {};
      window.Lampa = {
        Storage: {field: () => 'ru', get: (k, f) => k in saved ? saved[k] : f, set: (k, v) => saved[k] = v},
        SettingsApi: {addComponent: item => {window.settingsIcon = item.icon;}, addParam: p => settings.push(p)}, Manifest: {},
        Listener: {follow: (n, fn) => (followers[n] || (followers[n] = [])).push(fn)},
        Component: {add: (name, ctor) => {window.Catalog = ctor;}},
        Activity: {push: params => {window.reopened = params;}, active: () => ({activity: window.catalogActivity})},
        Reguest: function () {}, Scroll: function () {},
        Controller: {add: (name, ctrl) => {window.contentController = ctrl;}, toggle: () => contentController.toggle(), collectionSet() {}, collectionFocus() {}},
        Empty: function (params) {
          this.emit = () => {};
          this.html = $('<div class="empty"><div class="empty__descr"></div><div class="empty__footer"><button class="selector">Обновить</button></div></div>');
          this.html.find('.empty__descr').text(params.descr);
          this.html.find('button').on('hover:enter', () => {window.refreshed = true;});
          this.render = () => this.html;
          this.start = function () { this.emit('start'); };
        },

        Template: {add: (n, v) => templates[n] = v, get: (n, data, raw) => {
          let t = templates[n] || ''; for (const k in data) t = t.split('{' + k + '}').join(data[k]); return raw ? t : $(t);
        }}
      };
    });
    const source = fs.readFileSync(path.join(__dirname, '../shikimori.js'), 'utf8').replace('  if (!window.plugin_shikimori_ready) startPlugin();', '  window.testApi = {main: main, request: shikimoriAjax, Card: Card};\n  if (!window.plugin_shikimori_ready) startPlugin();');
    await page.addScriptTag({content: source});
    const result = await page.evaluate(async () => {
      const catalog = await new Promise((resolve, reject) => testApi.main({page: 1, sort: 'popularity'}, resolve, reject));
      if (catalog.length !== 12) throw Error('Expected 12 catalog cards');
      const card = new testApi.Card(catalog[0], 'ru'); $('#cards').append(card.render());
      await new Promise((resolve, reject) => {
        const img = $('#cards img')[0]; if (img.complete && img.naturalWidth) return resolve();
        img.onload = resolve; img.onerror = () => reject(Error('Poster did not load'));
      });
      // movie skips the long series traversal; rating/studio REST enrichment is identical.
      followers.full[0]({type: 'complite', object: {id: 999999, method: 'movie', movie: {shikimori_id: catalog[0].id}, activity: {render: () => $('#full')}}});
      for (let i = 0; i < 150; i++) {
        if ($('.shikimori-studios').length && Number($('.rate--shikimori>div').first().text())) break;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      const rating = $('.rate--shikimori>div').first().text(), studios = $('.shikimori-studios .full-descr__info-body').text();
      if (!Number(rating) || !studios) throw Error('Missing full-card rating/studios');
      const genres = await testApi.request({url: '/genres'});
      saved.wf_shikimori_connection = 'direct';
      let directBlocked = false;
      try { await testApi.request({url: '/animes/1', timeout: 1500}); } catch { directBlocked = true; }
      saved.wf_shikimori_connection = 'worker';
      return {version: Lampa.Manifest.plugins.version, count: catalog.length, posterWidth: $('#cards img')[0].naturalWidth, rating, studios, genres: genres.length, directBlocked, setting: settings[0].param.default};
    });
    await page.route('https://shikimori.waterfaq.workers.dev/v1/catalog?*', r => r.abort());
    await page.route('https://shikimori.waterfaq.workers.dev/health', r => r.fulfill({json: {service: 'waterfaq-shikimori'}, headers: {'Access-Control-Allow-Origin': '*'}}));
    const directGraphql = 'https://shikimori.io/api/graphql';
    await page.route(directGraphql, route => route.fulfill({
      json: {data: {animes: [{id: 'fallback'}]}},
      headers: {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type'}
    }));
    const fallback = await page.evaluate(() => new Promise((resolve, reject) => testApi.main({page: 1}, resolve, reject)));
    assert.equal(fallback[0].id, 'fallback');
    await page.unroute(directGraphql);
    await page.evaluate(() => settings[0].onChange());
    const backupResult = await page.evaluate(() => new Promise((resolve, reject) => {
      testApi.main({page: 1}, (items, date) => {
        const card = new testApi.Card(items[0], 'ru'); $('#cards').append(card.render());
        const image = $('#cards img').last()[0];
        const done = () => resolve({count: items.length, date, width: image.naturalWidth});
        if (image.complete) done();
        else {image.onload = done; image.onerror = reject;}
      }, reject);
    }));
    assert.equal(backupResult.count, 36);
    assert.ok(backupResult.date && backupResult.width > 0);

    const failure = await page.evaluate(async () => {
      // Lampa Glass applies the inversion to the icon container.
      $('<style>body.glass--style .settings-folder.focus .settings-folder__icon{filter:invert(1)}</style>').appendTo('head');
      $('body').addClass('glass--style');
      const row = $('<div class="settings-folder"><div class="settings-folder__icon"></div></div>').css('color', 'black').appendTo('body');
      const icon = row.find('.settings-folder__icon').html(settingsIcon)[0];
      const fill = getComputedStyle(icon.querySelector('path')).fill;
      const idle = getComputedStyle(icon).filter;
      row.addClass('focus');
      const focused = getComputedStyle(icon).filter;
      const catalog = new Catalog({page: 1, kind: 'tv', sort: 'ranked'});
      document.body.appendChild(catalog.render(true)[0]);
      await new Promise(resolve => {
        catalog.activity = window.catalogActivity = {loader() {}, toggle() {catalog.start(); resolve();}};
        catalog.create();
      });
      const button = catalog.render(true).find('.empty__footer .selector');
      button.trigger('hover:enter');
      return {idle, focused, fill, button: button.text(), refreshed: window.refreshed};
    });
    await page.waitForFunction(() => $('.empty__descr').text().includes('Worker доступен'));
    assert.equal(failure.fill, 'rgb(255, 255, 255)');
    assert.equal(failure.idle, 'none');
    assert.equal(failure.focused, 'invert(1)');
    assert.equal(failure.button, 'Обновить');
    assert.equal(failure.refreshed, true);
    assert.deepEqual(errors, []);
    assert.equal(result.directBlocked, true);
    assert.equal(result.setting, 'worker');
    assert.ok(result.posterWidth > 0);
    console.log(JSON.stringify({result, pageErrors: errors, workerRequests: requests.filter(u => u.includes('workers.dev')).length}));
  } finally { await browser.close(); }
})().catch(error => {console.error(error); process.exitCode = 1;});
