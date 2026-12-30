/* Local Playwright smoke tests against the built site; no external service calls. */
const { chromium } = require('playwright')
const assert = require('node:assert/strict')

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_BIN || undefined,
    headless: true,
    args: ['--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      return url.hostname === '127.0.0.1' ? route.continue() : route.abort()
    })
    const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4361'
    await page.goto(base, { waitUntil: 'networkidle' })
    assert.match(await page.title(), /Ömer Karaman/)
    assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1)
    assert.equal(await page.locator('.project').count(), 5)
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Skip to main content')
    assert.equal(await page.locator('.portrait').evaluate(img => img.complete && img.naturalWidth > 0), true)
    await page.getByRole('button', { name: 'Full stack', exact: true }).click()
    assert.equal(await page.locator('.project').count(), 2)
    assert.equal(await page.getByRole('button', { name: 'Full stack', exact: true }).getAttribute('aria-pressed'), 'true')
    await page.getByRole('button', { name: 'Frontend', exact: true }).click()
    assert.equal(await page.locator('.project').count(), 3)
    await page.getByRole('button', { name: 'All projects', exact: true }).click()
    assert.equal(await page.locator('.project').count(), 5)
    const featured = page.locator('.featured')
    await featured.getByText('Read case study').click()
    assert.equal(await featured.locator('details').getAttribute('open'), '')
    assert.equal(await featured.getByText('Problem', { exact: true }).isVisible(), true)
    assert.equal(await featured.getByRole('link', { name: 'Example report (opens in a new tab)' }).getAttribute('href'), 'https://www.returnsaver.co/demo-report')
    await featured.getByText('Read case study').click()
    assert.equal(await featured.locator('details').getAttribute('open'), null)
    assert.equal(await page.getByText('The direct contact form is currently unavailable.').isVisible(), true)
    await page.evaluate(() => window.scrollTo(0, 0))
    if (process.env.SCREENSHOT_PREFIX) await page.screenshot({ path: process.env.SCREENSHOT_PREFIX + '-desktop.png', fullPage: true })
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 })
      await page.goto(base, { waitUntil: 'networkidle' })
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true)
      const menu = page.getByRole('button', { name: 'Menu' })
      assert.equal(await menu.isVisible(), true)
      assert.equal(await page.locator('#navigation-links').isVisible(), false)
      await menu.click()
      assert.equal(await page.locator('#navigation-links').isVisible(), true)
      await page.locator('#navigation-links').getByRole('link', { name: 'Projects' }).click()
      assert.equal(await page.locator('#navigation-links').isVisible(), false)
      assert.match(page.url(), /#projects$/)
      await page.getByRole('button', { name: 'Full stack', exact: true }).click()
      assert.equal(await page.locator('.project').count(), 2)
      await page.getByRole('button', { name: 'All projects', exact: true }).click()
      await page.evaluate(() => window.scrollTo(0, 0))
      if (width === 390 && process.env.SCREENSHOT_PREFIX) await page.screenshot({ path: process.env.SCREENSHOT_PREFIX + '-mobile.png', fullPage: true })
    }
    assert.deepEqual(errors, [])
    console.log('Browser smoke test passed: desktop, 390px and 320px layouts, navigation, filtering, case study, image, keyboard skip link, no page errors, no live email.')
  } finally { await browser.close() }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
