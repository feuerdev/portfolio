import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';

const source = (await readFile(new URL('../public/js/analytics.js', import.meta.url), 'utf8'))
  .replace(/^export /gm, '');
const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');

function page({ url = 'https://feuer.dev/?private=secret&utm_source=secret#secret', navigator = {}, windowDNT, referrer = 'https://example.org/private?secret=1#secret' } = {}) {
  const scripts = [];
  const events = [];
  const links = [...html.matchAll(/<a[^>]+data-analytics-link="([^"]+)"/g)].map(([, name]) => {
    const link = new EventTarget();
    link.dataset = { analyticsLink: name };
    return link;
  });
  const document = {
    head: { append: script => scripts.push(script) },
    createElement: () => ({}),
    querySelectorAll: () => links,
  };
  const context = vm.createContext({ document, navigator, location: new URL(url), URL });
  context.window = context;
  context.doNotTrack = windowDNT;
  vm.runInContext(source, context);
  function load() {
    let config;
    const capture = (event, properties) => {
      const result = config.before_send({ event, properties: { ...properties, $current_url: url, $pathname: '/', $referrer: referrer, $referring_domain: 'private', ph_keyword: 'secret' } });
      if (result) events.push(result);
    };
    context.posthog = {
      init: (_key, options) => { config = options; capture('$pageview', {}); },
      capture,
    };
    scripts[0].onload();
    return config;
  }
  return { context, scripts, events, links, load };
}

test('DNT and GPC prevent even the tracker download', () => {
  for (const navigator of [{ doNotTrack: '1' }, { doNotTrack: 'yes' }, { globalPrivacyControl: true }]) {
    assert.equal(page({ navigator }).scripts.length, 0);
  }
  assert.equal(page({ windowDNT: '1' }).scripts.length, 0);
  assert.equal(page({ navigator: { doNotTrack: '0' }, windowDNT: '1' }).scripts.length, 0);
});

test('only the production homepage loads the hosted tracker', () => {
  for (const url of ['http://127.0.0.1:5001/', 'https://feuerdev.github.io/portfolio/', 'https://preview.example/', 'https://feuer.dev/privacy-policy.html', 'http://feuer.dev/']) {
    assert.equal(page({ url }).scripts.length, 0, url);
  }
  for (const url of ['https://feuer.dev/', 'https://feuer.dev/index.html']) {
    const { scripts } = page({ url });
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://eu-assets.i.posthog.com/static/array.js');
    assert.equal(scripts[0].async, true);
    assert.equal(scripts[0].referrerPolicy, 'no-referrer');
  }
});

test('the tracker stores nothing in the browser and captures no clicks or campaigns by itself', () => {
  const config = page().load();
  assert.equal(config.cookieless_mode, 'always');
  assert.equal(config.autocapture, false);
  assert.equal(config.save_campaign_params, false);
});

test('visits strip queries, fragments and referring paths before transmission', () => {
  const current = page();
  current.load();
  assert.equal(current.events.length, 1);
  assert.equal(current.events[0].properties.$current_url, 'https://feuer.dev/');
  assert.equal(current.events[0].properties.$referrer, 'https://example.org');
  assert.equal(current.events[0].properties.$referring_domain, 'example.org');
  assert.doesNotMatch(JSON.stringify(current.events[0]), /secret|private|utm_/);
  for (const referrer of ['$direct', 'not a URL', 'file:///private', 'https://example.org:8443/private']) {
    const other = page({ referrer });
    other.load();
    assert.equal(other.events[0].properties.$referrer, referrer.startsWith('https:') ? 'https://example.org:8443' : '$direct');
    assert.equal(other.events[0].properties.$referring_domain, referrer.startsWith('https:') ? 'example.org:8443' : '$direct');
  }
});

test('every project/contact activation sends its stable name and leaves navigation alone', () => {
  const current = page();
  current.load();
  for (const link of current.links) {
    assert.equal(link.dispatchEvent(new Event('click', { cancelable: true })), true);
    const { event, properties } = current.events.at(-1);
    assert.equal(event, 'link_click');
    assert.equal(properties.link, link.dataset.analyticsLink);
  }
  const count = current.events.length;
  assert.equal(count, current.links.length + 1);
  current.links[0].dispatchEvent(Object.assign(new Event('auxclick'), { button: 2 }));
  assert.equal(current.events.length, count, 'Right-click is not link activation');
  current.links[0].dispatchEvent(Object.assign(new Event('auxclick'), { button: 1 }));
  assert.equal(current.events.length, count + 1, 'Middle-click activates a native link');
});

test('tracker errors never block navigation', () => {
  const current = page();
  current.load();
  current.context.posthog.capture = () => { throw new Error('blocked'); };
  assert.equal(current.links[0].dispatchEvent(new Event('click', { cancelable: true })), true);
});

test('privacy preferences are rechecked if they change during or after loading', () => {
  const during = page();
  during.context.navigator.globalPrivacyControl = true;
  during.load();
  assert.equal(during.events.length, 0);
  const after = page();
  after.load();
  after.context.navigator.doNotTrack = '1';
  after.links[0].dispatchEvent(new Event('click'));
  assert.equal(after.events.length, 1);
});
