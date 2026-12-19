// Run with Node and Playwright. No server or network connection is needed.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const playwright = require('playwright');

const pageUrl = pathToFileURL(resolve(__dirname, '../index.html')).href;
const browsers = process.env.BROWSER ? [process.env.BROWSER] : ['chromium', 'firefox', 'webkit'];

async function geometry(page) {
  return page.evaluate(() => {
    const selectors = ['.stage', '.save', '.share', '.flip', '.theme'];
    return selectors.map(selector => {
      const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect();
      return [x, y, width, height];
    });
  });
}

for (const name of browsers) {
  test(name, async t => {
    const browser = await playwright[name].launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', request => errors.push(request.url()));
    page.setDefaultTimeout(5000);
    await page.goto(pageUrl, { waitUntil: 'networkidle' });
    const flip = page.locator('.flip');
    const theme = page.locator('.theme');
    const activeTheme = () => page.locator('html').getAttribute('data-theme');

    await t.test('both faces share a frame at every width', async () => {
      for (const [width, height] of [[320, 568], [360, 720], [390, 810], [430, 932],
        [583, 750], [584, 740], [768, 1024], [844, 390], [896, 560], [1366, 768], [1920, 1080]]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => window.scrollTo(0, 0));
        const initial = await geometry(page);
        if (width === 390) assert.deepEqual(initial[0].slice(2), [320, 480]);
        if (width === 896) assert.deepEqual(initial[0].slice(2), [640, 356]);
        for (const side of ['back', 'front']) {
          // Avoid scrolling the controls into view on short screens during comparison.
          await flip.evaluate(button => button.click());
          assert.equal(await page.locator('.' + side).isVisible(), true);
          assert.deepEqual(await geometry(page), initial, 'Layout shifted at ' + width);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
      }
    });

    await t.test('theme persists and motion preferences are respected', async () => {
      const floor = () => page.locator('.profile').evaluate(el => getComputedStyle(el, '::before').backgroundImage);
      const lightFloor = await floor();
      assert.match(lightFloor, /radial-gradient/);
      assert.equal(await activeTheme(), 'light');
      await theme.click();
      assert.equal(await page.locator('.reveal').count(), 0);
      await page.reload();
      assert.equal(await activeTheme(), 'dark');
      assert.notEqual(await floor(), lightFloor);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await theme.click();
      await page.locator('.reveal').waitFor({ state: 'detached' });
      assert.equal(await activeTheme(), 'light');
      assert.equal(await floor(), lightFloor);
    });

    await t.test('mouse drag rotates before release and short drags spring back', async () => {
      const bounds = await page.locator('.stage').boundingBox();
      const x = bounds.x + bounds.width / 2;
      const y = bounds.y + bounds.height / 3;
      for (const distance of [22, 180]) {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + distance, y, { steps: 6 });
        assert.match(await page.locator('.card').evaluate(element => element.style.transform), /rotateY\(/);
        await page.waitForTimeout(110); // Release without flick velocity.
        await page.mouse.up();
        await page.waitForFunction(() => document.querySelector('.card').getAnimations().length === 0);
        assert.equal(await page.locator('.back').isVisible(), distance === 180);
        await page.waitForTimeout(360); // Let the synthetic-click suppression window expire.
      }
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => document.querySelector('.card').getAnimations().length === 0);
    });

    await t.test('flip, copy, fallback, Escape and contact download', async () => {
      await page.locator('.front h1').click();
      await page.locator('.copy').waitFor();
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
        configurable: true, value: { writeText: async value => { window.lastCopy = value; } }
      }));
      await page.locator('.copy').click();
      assert.equal(await page.evaluate(() => window.lastCopy), await page.locator('.email').textContent());
      assert.equal(await page.getByRole('status').textContent(), 'Email copied');
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      await page.locator('.copy').click();
      assert.equal(await page.evaluate(() => getSelection().toString()), await page.locator('.email').textContent());
      await page.keyboard.press('Escape');
      await page.locator('.front').waitFor();
      assert.equal(await flip.innerText(), 'Click card to flip');
      const [file] = await Promise.all([page.waitForEvent('download'), page.locator('.save').click()]);
      assert.equal(file.suggestedFilename(), 'Rahul-Sinha.vcf');
      assert.deepEqual(await readFile(await file.path()), await readFile(resolve(__dirname, '../assets/Rahul-Sinha.vcf')));
    });
    await t.test('availability, résumé viewer and local share fallbacks', async () => {
      assert.equal(await page.locator('.availability').innerText(), 'Open to work');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.availability').evaluate(el => getComputedStyle(el, '::before').animationName), 'none');
      await flip.click();
      const resume = page.locator('.resume');
      assert.ok(await resume.isVisible());
      assert.equal(await resume.getAttribute('href'), 'https://drive.google.com/file/d/1N6t7C8JMf5TqM7xHaF4P8Uj1PrKsqVXF/view?usp=sharing');
      assert.equal(await resume.getAttribute('target'), '_blank');
      assert.equal(await resume.getAttribute('download'), null);
      assert.ok(!(await page.content()).includes('data:application/pdf'));
      const share = page.getByRole('button', { name: 'Share card' });
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'share', { configurable: true, value: async data => { window.payload = data; } });
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async value => { window.copied = value; } } });
      });
      await share.click();
      const payload = await page.evaluate(() => window.payload);
      assert.match(payload.text, /xyzrahulsinha@gmail.com/);
      assert.doesNotMatch(payload.text, /file:|undefined/);
      await page.evaluate(() => Object.defineProperty(navigator, 'share', {
        value: async () => { throw new DOMException('Cancelled', 'AbortError'); }
      }));
      await share.click();
      assert.equal(await page.evaluate(() => window.copied), undefined);
      await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined }));
      await share.click();
      assert.equal(await page.evaluate(() => window.copied), payload.text);
      await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      await share.click();
      assert.equal(await page.locator('dialog textarea').inputValue(), payload.text);
      await page.keyboard.press('Escape');
      await page.locator('dialog').waitFor({state:'hidden'});
      assert.ok(await page.locator('.back').isVisible());
    });

    await t.test('hosted share copies the card URL without query or fragment', async () => {
      const url = 'https://card.example/profile/';
      await page.route('https://card.example/**', route => route.request().isNavigationRequest()
        ? route.fulfill({path: resolve(__dirname, '../index.html'), contentType: 'text/html'})
        : route.fulfill({path: resolve(__dirname, '..', new URL(route.request().url()).pathname.slice('/profile/'.length))}));
      await page.goto(url + '?campaign=demo#profile');
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'share', {value: undefined});
        Object.defineProperty(navigator, 'clipboard', {value: {writeText: async value => { window.result = value; }}});
      });
      await page.locator('.share').click();
      assert.equal(await page.evaluate(() => window.result), url);
    });
    assert.deepEqual(errors, []);
  });
}
