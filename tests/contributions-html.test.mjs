import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_CLIENT = path.join(ROOT_DIR, 'dist', 'client');
const EN_HTML_PATH = path.join(
  DIST_CLIENT,
  'en',
  'contributions',
  'index.html',
);

const REQUIRED_SYMBOLS = [
  'icon-search',
  'icon-chevron-down',
  'icon-github',
  'icon-external-link',
  'icon-activity',
  'icon-git-pull-request',
];

function readBuiltHtml(lang = 'en') {
  const filePath = path.join(DIST_CLIENT, lang, 'contributions', 'index.html');
  assert.ok(
    fs.existsSync(filePath),
    `Expected built file at ${filePath}. Run "pnpm run build" before running tests.`,
  );
  return fs.readFileSync(filePath, 'utf8');
}

test('en/contributions static HTML stays under the 265 KB byte budget', () => {
  const html = readBuiltHtml('en');
  const bytes = Buffer.byteLength(html, 'utf8');
  const maxBytes = 265 * 1024;

  assert.ok(
    bytes < maxBytes,
    `Expected en/contributions HTML (${bytes} bytes / ${(bytes / 1024).toFixed(2)} KB) to be under ${maxBytes} bytes (265 KB)`,
  );
});

test('static HTML preserves all 129 contribution items with ISO datetime and removes data-search-text', () => {
  for (const lang of ['en', 'es', 'eu']) {
    const html = readBuiltHtml(lang);

    const contribItems = html.match(/class="contribution-item\b/g) || [];
    assert.equal(
      contribItems.length,
      129,
      `Expected 129 .contribution-item elements in ${lang}`,
    );

    const datetimeAttrs =
      html.match(
        /class="contribution-date"[^>]*datetime="\d{4}-\d{2}-\d{2}"/g,
      ) || [];
    assert.equal(
      datetimeAttrs.length,
      129,
      `Expected 129 .contribution-date elements with ISO datetime in ${lang}`,
    );

    const searchAttrs = html.match(/data-search-text=/g) || [];
    assert.equal(
      searchAttrs.length,
      0,
      `Expected 0 data-search-text attributes in ${lang}`,
    );

    const timelineItems = html.match(/class="timeline-item\b/g) || [];
    assert.equal(
      timelineItems.length,
      0,
      `Expected 0 pre-rendered .timeline-item elements in ${lang}`,
    );
  }
});

test('static HTML uses a single SVG symbol sprite and lightweight <use> references', () => {
  const html = readBuiltHtml('en');

  const spriteMatches = html.match(/<svg[^>]*class="icon-sprite"[^>]*>/g) || [];
  assert.equal(
    spriteMatches.length,
    1,
    'Expected exactly 1 hidden .icon-sprite SVG',
  );

  for (const symbolId of REQUIRED_SYMBOLS) {
    assert.ok(
      html.includes(`id="${symbolId}"`),
      `Expected sprite to define <symbol id="${symbolId}">`,
    );
  }

  const useRefs = html.match(/<use\s+href="#icon-[a-z-]+"/g) || [];
  assert.equal(
    useRefs.length,
    270,
    'Expected 270 <use href="#icon-..."> icon references',
  );

  const spriteBlock = html.match(
    /<svg[^>]*class="icon-sprite"[^>]*>[\s\S]*?<\/svg>/,
  );
  assert.ok(spriteBlock, 'Expected sprite SVG block');
  assert.ok(
    Buffer.byteLength(spriteBlock[0], 'utf8') < 5 * 1024,
    'Expected SVG symbol sprite definition to be under 5 KB',
  );
});

function findChromeBinary() {
  const candidates = [
    process.env.CHROME_BIN,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  return candidates.find((bin) => fs.existsSync(bin)) || null;
}

async function cdpSend(ws, id, method, params = {}) {
  return new Promise((resolve, reject) => {
    const onMessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === id) {
        ws.removeEventListener('message', onMessage);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    };
    ws.addEventListener('message', onMessage);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

test('client-side timeline renders on scroll, syncs with filters, and survives astro:after-swap', async (t) => {
  const chromeBin = findChromeBinary();
  if (!chromeBin || !fs.existsSync(EN_HTML_PATH)) {
    t.skip('Headless Chrome or built dist/server/entry.mjs not available');
    return;
  }

  const port = 4341;
  const debugPort = 9241;
  const server = spawn('node', [path.join(ROOT_DIR, 'dist/server/entry.mjs')], {
    env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  const chrome = spawn(
    chromeBin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      `--remote-debugging-port=${debugPort}`,
      '--window-size=1280,900',
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  );

  let ws;
  try {
    await new Promise((r) => setTimeout(r, 1500));

    let targets = [];
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${debugPort}/json`);
        targets = await res.json();
        if (targets.length > 0) break;
      } catch {
        // Wait for Chrome DevTools endpoint
      }
      await new Promise((r) => setTimeout(r, 200));
    }

    const pageTarget = targets.find((target) => target.type === 'page');
    assert.ok(pageTarget, 'Expected an open browser page target');

    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));

    let id = 1;
    const evalJs = async (expression) => {
      const result = await cdpSend(ws, id++, 'Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (result.exceptionDetails) {
        throw new Error(JSON.stringify(result.exceptionDetails));
      }
      return result.result.value;
    };

    await cdpSend(ws, id++, 'Page.enable');
    await cdpSend(ws, id++, 'Runtime.enable');
    await cdpSend(ws, id++, 'Page.navigate', {
      url: `http://127.0.0.1:${port}/en/contributions`,
    });
    await new Promise((r) => setTimeout(r, 1500));

    const initialTimelineCount = await evalJs(
      'document.querySelectorAll(".timeline-item").length',
    );
    assert.equal(
      initialTimelineCount,
      0,
      'Timeline should start empty before scrolling into view',
    );

    // Scroll to timeline section
    await evalJs(
      'document.querySelector(".timeline-section").scrollIntoView({ behavior: "instant", block: "start" })',
    );
    await new Promise((r) => setTimeout(r, 500));

    const timelineCheck = await evalJs(`(() => {
      const items = Array.from(document.querySelectorAll('.timeline-item'));
      const dates = items.map((el) => el.querySelector('.timeline-date')?.getAttribute('datetime') || '');
      const isNewestFirst = dates.every((d, i) => i === 0 || new Date(dates[i - 1]).getTime() >= new Date(d).getTime());
      const firstDateText = items[0]?.querySelector('.timeline-date')?.textContent?.trim() || '';
      const firstBadgeHref = items[0]?.querySelector('.project-badge')?.getAttribute('href') || '';
      const firstPrHref = items[0]?.querySelector('.timeline-link')?.getAttribute('href') || '';
      return { count: items.length, isNewestFirst, firstDateText, firstBadgeHref, firstPrHref };
    })()`);

    assert.equal(timelineCheck.count, 129);
    assert.equal(timelineCheck.isNewestFirst, true);
    assert.match(timelineCheck.firstDateText, /[A-Z][a-z]+ \d{1,2}, \d{4}/);
    assert.match(timelineCheck.firstBadgeHref, /^#[a-z0-9-]+$/);
    assert.match(timelineCheck.firstPrHref, /^https:\/\/github\.com\//);

    // Search, project filter, show-more, and astro:after-swap idempotency
    const interactionCheck = await evalJs(`(() => {
      const input = document.getElementById('contribution-search');
      input.value = 'if-x-x-y';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const searchVisibleContribs = document.querySelectorAll('.contribution-item:not(.hidden-contribution)').length;
      const searchVisibleTimeline = Array.from(document.querySelectorAll('.timeline-item')).filter((el) => el.style.display !== 'none').length;

      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('.select-option[data-value="calva"]').click();
      const calvaTimelineVisible = Array.from(document.querySelectorAll('.timeline-item')).filter((el) => el.style.display !== 'none').length;
      const calvaCardCount = document.querySelectorAll('.project-card[data-project="calva"] .contribution-item').length;

      document.querySelector('.select-option[data-value="all"]').click();
      const firstCard = document.querySelector('.project-card');
      const showMoreBtn = firstCard.querySelector('.show-more-btn');
      const beforeExpand = firstCard.querySelectorAll('.contribution-item:not(.hidden-contribution)').length;
      showMoreBtn.click();
      const afterExpand = firstCard.querySelectorAll('.contribution-item:not(.hidden-contribution)').length;

      document.dispatchEvent(new Event('astro:after-swap'));
      const timelineAfterSwap = document.querySelectorAll('.timeline-item').length;

      return {
        searchVisibleContribs,
        searchVisibleTimeline,
        calvaTimelineVisible,
        calvaCardCount,
        beforeExpand,
        afterExpand,
        timelineAfterSwap,
      };
    })()`);

    assert.equal(interactionCheck.searchVisibleContribs, 1);
    assert.equal(interactionCheck.searchVisibleTimeline, 1);
    assert.equal(
      interactionCheck.calvaTimelineVisible,
      interactionCheck.calvaCardCount,
    );
    assert.equal(interactionCheck.beforeExpand, 5);
    assert.ok(interactionCheck.afterExpand > 5);
    assert.equal(interactionCheck.timelineAfterSwap, 129);
  } finally {
    ws?.close();
    chrome.kill();
    server.kill();
  }
});
