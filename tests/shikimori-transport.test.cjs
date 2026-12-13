const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const code = fs.readFileSync(require('node:path').join(__dirname, '../shikimori.js'), 'utf8');
function setup() {
  const calls = [], settings = [], values = {};
  const document = {};
  const $ = item => ({ready: fn => fn()});
  $.ajax = options => { calls.push(options); return {done() {return this;}, fail() {return this;}, abort() {}}; };
  $.Deferred = () => {
    const done = [], fail = [];
    return {
      promise(request) {
        request.done = fn => {done.push(fn); return request;};
        request.fail = fn => {fail.push(fn); return request;};
        return request;
      },
      resolve(...args) {done.forEach(fn => fn(...args));},
      reject(...args) {fail.forEach(fn => fn(...args));}
    };
  };
  class XMLHttpRequest {
    open(method, url) {this.method = method; this.url = url;}
    send() {calls.push(this);}
    abort() {this.onabort();}
    respond(data) {this.status = 200; this.responseText = JSON.stringify(data); this.onload();}
  }
  const ctx = {XMLHttpRequest, setTimeout: () => 1, clearTimeout() {}, window: {plugin_shikimori_ready: true}, document, $, console,
    Lampa: {Storage: {get: (key, fallback) => key in values ? values[key] : fallback}, SettingsApi: {addComponent() {}, addParam: p => settings.push(p)}}};
  const instrumented = code.replace('  if (!window.plugin_shikimori_ready) startPlugin();', '  window.testApi = {main: main, request: shikimoriAjax, poster: shikimoriPoster, settings: shikimoriSettings};');
  vm.runInNewContext(instrumented, ctx);
  return {api: ctx.window.testApi, calls, settings, values};
}
test('catalog, rating, genres, search and related use shared Worker by default', () => {
  const {api, calls} = setup();
  api.main({page: 2, kind: 'tv', status: 'ongoing', genre: '1', seasons: 'fall_2026', sort: 'ranked'}, () => {}, () => {});
  const catalog = new URL(calls[0].url);
  assert.equal(catalog.origin + catalog.pathname, 'https://shikimori.waterfaq.workers.dev/v1/catalog');
  assert.equal(calls[0].method, 'GET');
  assert.equal(catalog.searchParams.get('page'), '2');
  assert.equal(catalog.searchParams.get('season'), 'fall_2026');
  for (const path of ['/genres', '/animes/1', '/animes/1/related', '/animes?limit=10&search=Cowboy%20Bebop']) {
    api.request({url: path, method: 'GET', timeout: 5000});
    assert.equal(calls.at(-1).url, 'https://shikimori.waterfaq.workers.dev/v1' + path);
    assert.equal(calls.at(-1).timeout, 15000);
  }
});
test('posters follow connection choice and preserve query encoding', () => {
  const {api, values} = setup();
  const raw = 'https://shikimori.io/uploads/poster/animes/1/a.jpeg';
  assert.equal(api.poster(raw), 'https://shikimori.waterfaq.workers.dev/v1/poster?url=' + encodeURIComponent(raw));
  assert.equal(api.poster(''), '');
  values.wf_shikimori_connection = 'direct';
  assert.equal(api.poster(raw), raw);
});
test('direct mode retains GraphQL and original REST contract', () => {
  const {api, calls, values} = setup();
  values.wf_shikimori_connection = 'direct';
  api.main({page: 1, kind: 'tv'}, () => {}, () => {});
  assert.equal(calls[0].url, 'https://shikimori.io/api/graphql');
  assert.equal(calls[0].method, 'POST');
  assert.match(JSON.parse(calls[0].data).query, /kind: "tv"/);
  api.request({url: '/animes/1', timeout: 7000});
  assert.equal(calls[1].url, 'https://shikimori.io/api/animes/1');
  assert.equal(calls[1].timeout, 7000);
});
test('settings default to Cloudflare and catalog callbacks preserve errors vs empty result', () => {
  const {api, calls, settings} = setup();
  api.settings();
  assert.equal(settings[0].param.default, 'worker');
  let success, error;
  api.main({page: 1, kind: 'tv'}, value => {success = value;}, value => {error = value;});
  calls[0].respond({data: {animes: []}});
  assert.equal(success.length, 0);
  const pending = api.main({page: 2}, value => {success = value;}, (...args) => {error = args;});
  calls[1].ontimeout();
  assert.equal(calls[2].url, 'https://shikimori.io/api/graphql');
  assert.match(JSON.parse(calls[2].data).query, /limit: 12.*page: 2/);
  calls[2].error({status: 0}, 'timeout');
  assert.equal(error.join(','), 'timeout,timeout');
  pending.abort();
});
test('a working direct fallback keeps subsequent requests and posters on the same route', () => {
  const {api, calls} = setup();
  let items;
  api.main({page: 1}, value => { items = value; }, assert.fail);
  calls[0].ontimeout();
  calls[1].success({data: {animes: [{id: 1}]}});
  assert.equal(items[0].id, 1);
  api.request({url: '/genres'});
  assert.equal(calls[2].url, 'https://shikimori.io/api/genres');
  assert.equal(api.poster('https://shikimori.io/example.jpeg'), 'https://shikimori.io/example.jpeg');
});

test('default catalog opens its dated snapshot when neither live route responds', () => {
  const {api, calls} = setup();
  let backup;
  api.main({page: 1}, (items, date) => {backup = {items, date};}, assert.fail);
  calls[0].ontimeout();
  calls[1].error({status: 0}, 'timeout');
  assert.equal(backup.items.length, 36);
  assert.equal(backup.date, '14.12.2026');
  assert.ok(backup.items.every(item => item.snapshotPoster.startsWith('data:image/jpeg;base64,')));
});
