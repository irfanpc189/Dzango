import { chromium, devices } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:3001';
const output = process.argv[3] || '.cache/phase8d2r-diagnosis/run.json';
const only = process.argv[4] || 'all';
const profileOverride = process.argv[5] || '';
const logPath = output.replace(/\.json$/, '') + '.log';
fs.mkdirSync(output.slice(0, output.lastIndexOf('/')), { recursive: true });
fs.writeFileSync(logPath, '');
function log(message) {
  const line = new Date().toISOString() + ' ' + message;
  fs.appendFileSync(logPath, line + '\n');
  process.stderr.write(line + '\n');
}

const FINE = '(pointer: fine)';

function quantile(sorted, p) {
  if (!sorted.length) return null;
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1))))];
}

function summarizeFrames(frames, label) {
  const rows = frames.filter(frame => frame[1] === label);
  const gaps = [];
  for (let i = 1; i < rows.length; i++) gaps.push(rows[i][0] - rows[i - 1][0]);
  const sorted = [...gaps].sort((a, b) => a - b);
  const ys = rows.map(row => row[2]);
  return {
    samples: rows.length,
    spanMs: rows.length ? Math.round(rows.at(-1)[0] - rows[0][0]) : 0,
    scrollDelta: ys.length ? ys.at(-1) - ys[0] : 0,
    medianGap: quantile(sorted, 0.5),
    p95Gap: quantile(sorted, 0.95),
    maxGap: sorted.length ? sorted.at(-1) : null,
    gapsOver25: gaps.filter(gap => gap > 25).length,
    gapsOver50: gaps.filter(gap => gap > 50).length,
    framesPerSecond: rows.length && rows.at(-1)[0] > rows[0][0]
      ? Number((rows.length / ((rows.at(-1)[0] - rows[0][0]) / 1000)).toFixed(1))
      : 0,
    positions: ys.length > 24
      ? [ys[0], ys[Math.floor(ys.length / 4)], ys[Math.floor(ys.length / 2)], ys[Math.floor(ys.length * 3 / 4)], ys.at(-1)]
      : ys,
  };
}

function metricDelta(before, after, keys) {
  const out = {};
  for (const key of keys) {
    if (before[key] === undefined || after[key] === undefined) continue;
    const delta = after[key] - before[key];
    out[key] = Math.round(delta * 1000) / 1000;
  }
  return out;
}

const METRIC_KEYS = [
  'TaskDuration', 'ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration',
  'LayoutCount', 'RecalcStyleCount', 'JSHeapUsedSize', 'Nodes', 'Documents',
  'Frames', 'JSEventListeners',
];

async function metrics(cdp) {
  const { metrics: list } = await cdp.send('Performance.getMetrics');
  const map = {};
  for (const item of list) map[item.name] = item.value;
  return map;
}

async function domCounters(cdp) {
  try {
    return await cdp.send('Memory.getDOMCounters');
  } catch {
    return null;
  }
}

const initScript = () => {
  const state = window.__perf = {
    frames: [],
    longtasks: [],
    loaf: [],
    shifts: 0,
    lcp: 0,
    lcpElement: '',
    label: 'boot',
    marks: [],
    vts: [],
    anchorRuns: [],
    heroSamples: [],
    wheelEvents: [],
    errors: [],
  };
  const path = location.pathname === '/' ? 'home' : location.pathname.replace(/^\//, '').replace(/\//g, '-');
  state.label = 'load:' + path;

  const tick = time => {
    state.frames.push([time, state.label, Math.round(window.scrollY)]);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      state.lcp = entry.startTime;
      state.lcpElement = entry.element?.tagName || '';
    }
  }).observe({ type: 'largest-contentful-paint', buffered: true });

  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) state.shifts += entry.value;
    }
  }).observe({ type: 'layout-shift', buffered: true });

  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      state.longtasks.push({ t: entry.startTime, d: entry.duration, label: state.label });
    }
  }).observe({ type: 'longtask', buffered: true });

  try {
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        state.loaf.push({
          t: entry.startTime,
          d: entry.duration,
          blocking: entry.blockingDuration || 0,
          render: entry.renderStart || 0,
          layout: entry.styleAndLayoutStart || 0,
          label: state.label,
          scripts: (entry.scripts || []).slice(0, 4).map(script => ({
            url: script.sourceURL || '',
            fn: script.functionName || '',
            d: script.duration || 0,
          })),
          sources: (entry.sources || []).slice(0, 4).map(source => ({
            type: source.nodeName || source.type || '',
            url: source.sourceURL || '',
            fn: source.functionName || '',
          })),
        });
      }
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch {
    /* LoAF is Chromium-only. */
  }

  if (document.startViewTransition) {
    const original = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const row = { start: performance.now(), ready: null, finished: null, types: [] };
      const transition = original(...args);
      row.types = Array.from(transition.types || []);
      state.vts.push(row);
      transition.ready.then(() => { row.ready = performance.now() - row.start; }, () => { row.skipped = true; });
      transition.finished.then(() => { row.finished = performance.now() - row.start; }, () => {});
      return transition;
    };
  }

  window.__perfBegin = label => {
    state.label = label;
    state.marks.push({ label, kind: 'begin', t: performance.now(), y: window.scrollY });
  };
  window.__perfEnd = () => {
    state.marks.push({ label: state.label, kind: 'end', t: performance.now(), y: window.scrollY });
    state.label = 'idle';
  };
  // Continuous scroll-motion sampler: captures smooth-scroll tween shape and stalls.
  let depthEl = null;
  let handheldEl = null;
  window.__perfHero = false;
  window.addEventListener('wheel', event => {
    if (window.__perfHero) state.wheelEvents.push([Math.round(event.timeStamp), Math.round(event.deltaY)]);
  }, { passive: true });
  let lastY = window.scrollY;
  let run = null;
  let lastChange = 0;
  const sampleScroll = now => {
    const y = Math.round(window.scrollY);
    if (window.__perfHero && state.heroSamples.length < 6000) {
      // addInitScript runs before <body> exists, so resolve the layers lazily.
      if (!depthEl || !depthEl.isConnected) depthEl = document.querySelector('.hero-depth-layer');
      if (!handheldEl || !handheldEl.isConnected) handheldEl = document.querySelector('.hero-handheld-track');
      state.heroSamples.push([
        Math.round(now), y,
        depthEl?.style.transform || '',
        handheldEl?.style.transform || '',
      ]);
    }
    if (y !== lastY) {
      if (!run) run = { label: state.label, startY: lastY, t0: now, samples: [], stalls: 0 };
      if (now - lastChange > 34) run.stalls += 1;
      run.samples.push([Math.round(now - run.t0), y]);
      run.endY = y;
      lastY = y;
      lastChange = now;
    } else if (run && now - lastChange > 300) {
      run.duration = Math.round(lastChange - run.t0);
      run.samples = run.samples.filter((_, index) => index % 2 === 0 || index === run.samples.length - 1);
      state.anchorRuns.push(run);
      run = null;
    }
    requestAnimationFrame(sampleScroll);
  };
  requestAnimationFrame(sampleScroll);
  window.addEventListener('error', event => state.errors.push(String(event.message)));
};

async function resourceStats(page, since, kinds) {
  return page.evaluate(({ since, kinds }) => {
    const entries = performance.getEntriesByType('resource').filter(entry => entry.startTime >= since);
    const rows = entries.map(entry => ({
      url: entry.name.replace(/^https?:\/\/[^/]+/, '').slice(0, 120),
      kind: entry.initiatorType,
      start: Math.round(entry.startTime),
      end: Math.round(entry.responseEnd),
      ms: Math.round(entry.duration),
      encoded: entry.encodedBodySize,
      transferred: entry.transferSize,
      decoded: entry.decodedBodySize,
    }));
    const relevant = kinds ? rows.filter(row => kinds.includes(row.kind)) : rows;
    const byKind = {};
    for (const row of relevant) {
      byKind[row.kind] ??= { count: 0, encoded: 0, ms: 0 };
      byKind[row.kind].count++;
      byKind[row.kind].encoded += row.encoded;
      byKind[row.kind].ms += row.ms;
    }
    return {
      count: relevant.length,
      encoded: relevant.reduce((sum, row) => sum + row.encoded, 0),
      byKind,
      images: relevant.filter(row => row.kind === 'img' || row.url.includes('_next/image')).slice(-12),
      rsc: relevant.filter(row => row.url.includes('_rsc')).slice(-6),
      slowest: relevant.sort((a, b) => b.ms - a.ms).slice(0, 6),
    };
  }, { since, kinds });
}

async function createPage(browser, profile) {
  const mobile = profile === 'mobile-slow';
  const hidpi = profile.startsWith('desktop-hidpi');
  const slowCpu = profile !== 'desktop' && profile !== 'desktop-hidpi';
  const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const context = await browser.newContext({
    ...(mobile ? devices['Pixel 7'] : {}),
    viewport,
    ...(hidpi ? { deviceScaleFactor: 2 } : {}),
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Performance.enable');
  if (mobile) {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 125, downloadThroughput: 200000, uploadThroughput: 93750,
    });
  }
  if (slowCpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(initScript);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text().slice(0, 240)); });
  page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
  return { context, page, cdp, errors };
}

async function waitForHero(page) {
  log('    hero locator start');
  await page.locator('.hero-image img, .destination-hero img, .explore-page h1, .living-atlas h1, main h1').first().waitFor({ state: 'attached', timeout: 60000 });
  log('    hero locator ok');
  await page.evaluate(async () => {
    const images = [...document.querySelectorAll('img')].filter(img => {
      const box = img.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && box.top < innerHeight && box.bottom > 0;
    }).slice(0, 4);
    await Promise.race([
      Promise.allSettled(images.map(img => img.decode())),
      new Promise(resolve => setTimeout(resolve, 10000)),
    ]);
    await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 8000))]);
  });
  log('    hero decode ok');
}

async function bootPage(page, route, wait = 1200) {
  log('  boot ' + route + ' start');
  await page.goto(base + route, { waitUntil: 'commit', timeout: 60000 });
  log('  boot ' + route + ' committed');
  await Promise.race([
    waitForHero(page),
    new Promise((_, reject) => setTimeout(() => reject(new Error('waitForHero timeout: ' + route)), 30000)),
  ]);
  log('  boot ' + route + ' hero ready');
  await page.waitForTimeout(wait);
  log('  boot ' + route + ' settled');
}

async function scenario(page, cdp, name, action, settle = 1100) {
  const label = name + '#' + Math.round(Math.random() * 1e6);
  log('  begin ' + name);
  const before = await metrics(cdp);
  const domBefore = await domCounters(cdp);
  const started = await page.evaluate(() => performance.now());
  await page.evaluate(l => window.__perfBegin(l), label);
  const wallStart = Date.now();
  let error = null;
  try {
    await action();
  } catch (caught) {
    error = caught.message;
  }
  const actionMs = Date.now() - wallStart;
  await page.waitForTimeout(settle);
  await page.evaluate(() => window.__perfEnd());
  const after = await metrics(cdp);
  const domAfter = await domCounters(cdp);
  const state = await page.evaluate(l => ({
    frames: window.__perf.frames,
    longtasks: window.__perf.longtasks,
    loaf: window.__perf.loaf,
    marks: window.__perf.marks,
    vts: window.__perf.vts,
    lcp: window.__perf.lcp,
    lcpElement: window.__perf.lcpElement,
    shifts: window.__perf.shifts,
    anchorRuns: window.__perf.anchorRuns.filter(run => run.label === l),
    heroSamples: window.__perf.heroSamples,
    wheelEvents: window.__perf.wheelEvents,
    bootLongtasks: window.__perf.longtasks.slice(0, 40),
    lenis: Boolean(window.__lenis),
    motion: document.documentElement.dataset.motion || null,
    y: Math.round(window.scrollY),
    hash: location.hash,
    path: location.pathname,
    height: document.documentElement.scrollHeight,
  }), label);
  // Trim per-scenario arrays so repeated runs stay small.
  await page.evaluate(() => {
    window.__perf.frames = window.__perf.frames.slice(-4000);
    window.__perf.longtasks = window.__perf.longtasks.slice(-300);
    window.__perf.loaf = window.__perf.loaf.slice(-120);
    window.__perf.marks = window.__perf.marks.slice(-40);
  });
  return {
    name,
    label,
    actionMs,
    error,
    frames: summarizeFrames(state.frames, label),
    longtasks: state.longtasks.filter(task => task.label === label),
    loaf: state.loaf.filter(entry => entry.label === label),
    marks: state.marks.filter(mark => mark.label === label),
    anchor: state.anchorRuns.filter(run => run.label === label).at(-1) || null,
    hero: state.heroSamples.length ? { samples: state.heroSamples, wheels: state.wheelEvents } : null,
    bootLongtasks: state.bootLongtasks,
    vts: state.vts.slice(-4),
    resources: await resourceStats(page, started),
    cpu: metricDelta(before, after, METRIC_KEYS),
    dom: { before: domBefore, after: domAfter },
    state: { ...state, frames: undefined, longtasks: undefined, loaf: undefined, marks: undefined, vts: undefined, anchorRuns: undefined, heroSamples: undefined, wheelEvents: undefined, bootLongtasks: undefined },
  };
}

async function top(page) {
  await page.evaluate(() => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForFunction(() => window.scrollY <= 2, null, { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(420);
}

async function wheel(page, cdp, distance = 2400, speed = 1600) {
  const size = page.viewportSize();
  await cdp.send('Input.synthesizeScrollGesture', {
    x: Math.round(size.width / 2), y: Math.round(size.height / 2),
    xDistance: 0, yDistance: -distance, speed, gestureSourceType: 'mouse',
  });
}

async function clickAnchor(page, hash, settle = 1500) {
  await top(page);
  const handle = await page.$(`a[href="${hash}"]`);
  if (!handle) throw new Error('missing anchor ' + hash);
  await handle.click({ force: true });
  await page.waitForFunction(expected => location.hash === expected, hash, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(settle);
}

async function openRoute(page, href) {
  const direct = page.locator(`nav.nav a[href="${href}"]`).first();
  if (await direct.isVisible().catch(() => false)) {
    await direct.click({ force: true });
    return;
  }
  await page.locator('button[aria-label="Open menu"]').first().click({ force: true });
  const menuLink = page.locator(`#site-menu-overlay a[href="${href}"]`).first();
  await menuLink.waitFor({ state: 'visible', timeout: 10000 });
  await menuLink.click();
}

async function runProfile(browser, profile, state, save) {
  const { context, page, cdp, errors } = await createPage(browser, profile);
  state.errors = errors;
  page.setDefaultTimeout(45000);
  const record = async (name, action, settle) => {
    let timer = null;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('scenario timeout after 150s: ' + name)), 150000);
    });
    let row;
    try {
      row = await Promise.race([scenario(page, cdp, name, action, settle), timeout]);
    } finally {
      clearTimeout(timer);
    }
    state.results.push(row);
    log(`  ${profile} ${name} wall=${row.actionMs}ms frames=${row.frames.samples} p95=${row.frames.p95Gap} max=${row.frames.maxGap} long=${row.longtasks.length}${row.error ? ' ERROR=' + row.error : ''}`);
    save();
    return row;
  };

  try {
    if (only === 'all' || only === 'load') {
      await bootPage(page, '/', 1400);
      await record('home-idle', async () => { await page.waitForTimeout(900); }, 0);
      await record('home-wheel', () => wheel(page, cdp, 2400, 1600), 1400);
      for (const hash of ['#explore', '#treasures-heading', '#atlas-heading']) {
        await record('home-anchor-' + hash.slice(1), () => clickAnchor(page, hash), 700);
      }
    }

    if (only === 'all' || only === 'nav') {
      if (only !== 'all') await bootPage(page, '/', 1400);
      await top(page);
      await record('nav-home-explore', async () => {
        await openRoute(page, '/explore');
        await page.waitForURL('**/explore', { timeout: 60000 });
        await page.locator('.explore-page h1').waitFor({ timeout: 60000 });
      }, 900);
      await page.waitForTimeout(900);
      await record('explore-idle', async () => { await page.waitForTimeout(900); }, 0);
      await record('explore-wheel', () => wheel(page, cdp, 2600, 1500), 1200);
      await top(page);
      await record('explore-preview', async () => {
        const buttons = page.locator('.discovery-index button');
        await buttons.nth(1).click({ force: true });
      }, 900);
      await record('explore-search', async () => {
        await page.getByRole('searchbox').fill('ladakh');
        await page.getByText('1 destination', { exact: true }).waitFor({ timeout: 20000 });
      }, 500);
      const card = page.locator('main .explore-card[href="/destinations/ladakh"]');
      await card.waitFor({ timeout: 30000 });
      await card.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await record('explore-destination', async () => {
        await card.click();
        await page.locator('.destination-hero h1').waitFor({ timeout: 60000 });
      }, 1300);
      await page.waitForTimeout(600);
      await record('destination-idle', async () => { await page.waitForTimeout(800); }, 0);
    }

    if (only === 'all' || only === 'dest') {
      await bootPage(page, '/destinations/ladakh', 900);
      await record('ladakh-load', async () => { await page.waitForTimeout(900); }, 0);
      await record('ladakh-wheel', () => wheel(page, cdp, 4200, 1700), 1500);
      await record('ladakh-anchor-plates', () => clickAnchor(page, '#ladakh-plates'), 700);
      await top(page);
      await record('ladakh-gallery', async () => {
        await page.locator('.gallery-trigger').first().click({ force: true });
        await page.locator('.gallery-lightbox').waitFor({ timeout: 15000 });
      }, 700);
    }

    if (only === 'all' || only === 'atlas') {
      await bootPage(page, '/living-atlas', 900);
      await record('atlas-load', async () => { await page.waitForTimeout(800); }, 0);
      await record('atlas-wheel', () => wheel(page, cdp, 2200, 1500), 1100);
      await top(page);
      await record('atlas-lens', async () => {
        await page.getByRole('link', { name: 'Find a place' }).click({ force: true });
        await page.waitForTimeout(600);
      }, 600);
    }

    if (only === 'all' || only === 'hero' || only === 'hero-slow' || only === 'hero-hidpi' || only === 'hero-hidpi-slow' || only === 'hero-mobile') {
      await bootPage(page, '/', 1500);
      const inject = css => page.evaluate(value => {
        let style = document.getElementById('perf-style');
        if (!style) { style = document.createElement('style'); style.id = 'perf-style'; document.head.append(style); }
        style.textContent = value;
      }, css);
      const flick = async (delta, count) => {
        for (let index = 0; index < count; index++) {
          await page.mouse.wheel(0, delta);
          await page.waitForTimeout(16);
        }
      };
      const heroSequence = async () => {
        await page.evaluate(() => {
          window.__perf.heroSamples = [];
          window.__perf.wheelEvents = [];
          window.__perfHero = true;
        });
        await flick(30, 22);            // forward through the zoom range
        await page.waitForTimeout(260); // hold at full depth
        await flick(-30, 10);           // reverse to mid-zoom
        for (let index = 0; index < 3; index++) {
          await flick(20, 4);           // direction-change pairs inside the zoom
          await flick(-20, 4);
        }
        await flick(-30, 12);           // return to the top
        await page.waitForTimeout(420);
        await page.evaluate(() => { window.__perfHero = false; });
      };
      const heroRun = async (name, css) => {
        await inject(css || '');
        await top(page);
        await page.waitForTimeout(320);
        await record('hero-' + name, heroSequence, 250);
      };
      await heroRun('zoom-baseline');
      await heroRun('zoom-willchange', '.hero-depth-layer, .hero-entry-layer, .hero-handheld-track { will-change: transform; }');
      await heroRun('zoom-image-hidden', '.hero-image img { visibility: hidden; }');
      await inject('');
      await bootPage(page, '/credits', 500);
      await top(page);
      await record('hero-scroll-control', heroSequence, 250);
    }

    if (only === 'all' || only === 'cinematic') {
      await bootPage(page, '/', 1000);
      await page.evaluate(() => {
        const heading = document.getElementById('treasures-heading');
        heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
        window.scrollBy(0, -80);
      });
      await page.waitForTimeout(700);
      const tabs = page.locator('.treasure-list [role="tab"]');
      const count = await tabs.count();
      for (let index = 1; index < Math.min(count, 5); index++) {
        await record('treasure-tab-' + index, async () => {
          await tabs.nth(index).evaluate(element => element.click());
          await page.waitForTimeout(500);
        }, 300);
      }
    }

    if (only === 'all' || only === 'lifecycle') {
      if (only !== 'all') await bootPage(page, '/', 1400);
      await top(page);
      const trips = [];
      for (let index = 1; index <= 10; index++) {
        await openRoute(page, '/explore');
        await page.waitForURL('**/explore', { timeout: 60000 });
        await page.locator('.explore-page h1').waitFor({ timeout: 60000 });
        await page.waitForTimeout(250);
        await openRoute(page, '/');
        await page.waitForURL(url => url.pathname === '/', { timeout: 60000 });
        await page.locator('.hero-image img').first().waitFor({ timeout: 60000 });
        await page.waitForTimeout(250);
        const counters = await domCounters(cdp);
        const heap = (await metrics(cdp)).JSHeapUsedSize;
        trips.push({ trip: index, ...counters, heap: Math.round(heap) });
      }
      let lenisInstances = null;
      try {
        const { result } = await cdp.send('Runtime.evaluate', { expression: 'window.__lenis && window.__lenis.constructor.prototype' });
        if (result.objectId) {
          const { objects } = await cdp.send('Runtime.queryObjects', { prototypeObjectId: result.objectId });
          const counted = await cdp.send('Runtime.callFunctionOn', {
            objectId: objects.objectId,
            functionDeclaration: 'function(){ return this.length }',
            returnByValue: true,
          });
          lenisInstances = counted.result.value;
        }
      } catch (error) {
        lenisInstances = 'error: ' + error.message;
      }
      state.results.push({ name: 'lifecycle', trips, lenisInstances });
      log(`  ${profile} lifecycle lenis=${lenisInstances} trips=${JSON.stringify(trips.map(t => [t.nodes, t.jsEventListeners, t.heap]))}`);
      save();
    }
  } finally {
    await Promise.race([context.close().catch(() => {}), new Promise(resolve => setTimeout(resolve, 8000))]);
  }

  return state;
}

async function main() {
  const started = Date.now();
  const browser = await chromium.launch();
  const report = { base, startedAt: new Date().toISOString(), only, complete: false, profiles: [] };
  const save = () => {
    const json = JSON.stringify(report, null, 2);
    fs.writeFileSync(output + '.tmp', json);
    try { fs.renameSync(output + '.tmp', output); } catch { fs.writeFileSync(output, json); }
  };
  save();
  let heartbeat = null;
  let current = null;
  try {
    // Warm route compilation and image variants once.
    try {
      log('warmup start');
      const warm = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await warm.newPage();
      for (const route of ['/', '/explore', '/living-atlas', '/destinations/ladakh']) {
        await page.goto(base + route, { waitUntil: 'commit', timeout: 120000 }).catch(() => {});
        await page.waitForTimeout(1200);
      }
      await warm.close();
      log('warmup done');
    } catch (error) {
      report.warmError = error.message;
      log('warmup error ' + error.message);
    }

    const profiles = profileOverride
      ? profileOverride.split(',')
      : only === 'trace' || only === 'lifecycle' || only === 'hero'
        ? ['desktop']
        : only === 'hero-slow'
          ? ['desktop-slow']
          : only === 'hero-hidpi'
            ? ['desktop-hidpi']
            : only === 'hero-hidpi-slow'
              ? ['desktop-hidpi-slow']
              : only === 'hero-mobile'
                ? ['mobile-slow']
                : (only === 'all' ? ['desktop', 'mobile-slow'] : (only === 'throttled' ? ['desktop-slow'] : ['desktop']));

    heartbeat = setInterval(() => {
      const last = current?.results.at(-1)?.name || 'starting';
      log(`heartbeat profile=${current?.profile || '-'} done=${current?.results.length || 0} last=${last} elapsed=${Math.round((Date.now() - started) / 1000)}s`);
    }, 5000);

    for (const profile of profiles) {
      log('profile ' + profile + ' start');
      const state = { profile, errors: [], results: [] };
      report.profiles.push(state);
      current = state;
      save();
      await Promise.race([
        runProfile(browser, profile, state, save),
        new Promise((_, reject) => setTimeout(() => reject(new Error('profile watchdog fired: ' + profile)), 720000)),
      ]);
      log('profile ' + profile + ' done rows=' + state.results.length);
      save();
    }
    report.complete = true;
    save();
  } catch (error) {
    report.complete = 'aborted';
    report.abortError = String(error?.message || error);
    save();
    log('ABORT ' + report.abortError);
    if (heartbeat) clearInterval(heartbeat);
    process.exit(2);
  } finally {
    if (heartbeat) clearInterval(heartbeat);
  }
  await Promise.race([browser.close(), new Promise(resolve => setTimeout(resolve, 8000))]);
  log('wrote ' + output);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
