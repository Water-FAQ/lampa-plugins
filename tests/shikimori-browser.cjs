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
        Reguest: function () {},
        Scroll: function () {
          const viewport = $('<div class="test-catalog-scroll"></div>');
          this.append = child => viewport.append(child);
          this.render = () => viewport;
          this.minus = () => {};
          this.update = () => {};
          window.catalogScroll = this;
        },
        Controller: {
          add: (name, ctrl) => {window.contentController = ctrl;},
          toggle: () => contentController.toggle(),
          own: component => contentController.link === component,
          collectionSet: viewport => {window.navigationNodes = viewport.find('.selector').toArray();},
          collectionAppend: nodes => navigationNodes.push(...nodes),
          collectionFocus() {}
        },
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
    await page.setViewportSize({width: 393, height: 852});
    await page.route('https://waterfaq-shikimori.tw1.ru/v1/catalog?*', route => {
      const pageNumber = Number(new URL(route.request().url()).searchParams.get('page'));
      const animes = Array.from({length: 12}, (_, index) => {
        const id = (pageNumber - 1) * 12 + index + 1;
        return {id, name: `Anime ${id}`, kind: 'tv', status: 'released'};
      });
      return route.fulfill({json: {data: {animes}}, headers: {'Access-Control-Allow-Origin': '*'}});
    });
    await page.addStyleTag({content: '.test-catalog-scroll {height:400px;overflow:auto} .test-catalog-scroll .LMEShikimori.card {min-height:200px}'});
    await page.evaluate(async () => {
      const catalog = new Catalog({page: 1, sort: 'popularity'});
      document.body.appendChild(catalog.render(true)[0]);
      window.catalogToggles = 0;
      await new Promise(resolve => {
        catalog.activity = window.catalogActivity = {
          loader() {}, toggle() {window.catalogToggles++; catalog.start(); resolve();}
        };
        catalog.create();
      });
      window.catalogViewport = catalog.render(true).find('.test-catalog-scroll')[0];
      window.firstCatalogCard = catalogViewport.querySelector('.LMEShikimori.card');
      catalogViewport.scrollTop = 300;
      window.catalogScrollTop = catalogViewport.scrollTop;
      catalogScroll.onEnd();
    });
    await page.waitForFunction(() => catalogViewport.querySelectorAll('.LMEShikimori.card').length === 24);
    const pagination = await page.evaluate(() => ({
      before: catalogScrollTop,
      after: catalogViewport.scrollTop,
      sameFirstCard: catalogViewport.querySelector('.LMEShikimori.card') === firstCatalogCard,
      newCardsNavigable: Array.from(catalogViewport.querySelectorAll('.LMEShikimori.card')).slice(12).every(card => navigationNodes.includes(card)),
      toggles: catalogToggles
    }));
    assert.ok(pagination.before > 0);
    assert.equal(pagination.after, pagination.before);
    assert.equal(pagination.sameFirstCard, true);
    assert.equal(pagination.newCardsNavigable, true);
    assert.equal(pagination.toggles, 1);
    await page.route('https://waterfaq-shikimori.tw1.ru/v1/catalog?*', r => r.abort());
    await page.route('https://waterfaq-shikimori.tw1.ru/health', r => r.fulfill({json: {service: 'waterfaq-shikimori'}, headers: {'Access-Control-Allow-Origin': '*'}}));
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
    console.log(JSON.stringify({result, pageErrors: errors, workerRequests: requests.filter(u => u.includes('waterfaq-shikimori.tw1.ru')).length}));
  } finally { await browser.close(); }
})().catch(error => {console.error(error); process.exitCode = 1;});
