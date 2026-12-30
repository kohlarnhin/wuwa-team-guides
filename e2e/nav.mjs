// 点击导航回归测试：从首页点进配队页、切换「手法 | 说明」、浏览器后退/前进，确认不出现空白页且没有整页刷新。
// 用法：先 `pnpm build && pnpm preview`，再 `pnpm test:e2e`（可用 BASE_URL 指向线上地址）。
import { chromium, devices, webkit } from 'playwright'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/wuwa-team-guides/'
const BANNED = /一屏|速查|压成|Karin|Hark|brief|练度不追/
const engines = (process.env.ENGINES ?? 'chromium,webkit').split(',')
const { defaultBrowserType: _ignored, ...iphone } = devices['iPhone 13']
const sizes = [
  ['desktop', { viewport: { width: 1440, height: 900 } }],
  ['mobile', iphone],
]

let failed = 0
const fail = (msg) => {
  failed++
  console.error('  ✗ ' + msg)
}

async function expectVisible(page, selector, what) {
  try {
    await page.locator(selector).first().waitFor({ state: 'visible', timeout: 5000 })
  } catch {
    fail(`${what} 不可见（${page.url()}）`)
  }
}

async function checkText(page, where) {
  const text = await page.evaluate(() => document.body.innerText)
  if (text.trim().length < 20) fail(`${where} 页面内容为空`)
  const m = text.match(BANNED)
  if (m) fail(`${where} 出现了不该出现的文字：「${m[0]}」`)
}

for (const name of engines) {
  const type = name === 'webkit' ? webkit : chromium
  const browser = await type.launch()
  for (const [label, opts] of sizes) {
    console.log(`${name} / ${label}`)
    const ctx = await browser.newContext(opts)
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() => (window.__noReload = true))
    await expectVisible(page, '[data-testid=team-card]', '首页配队卡片')
    await checkText(page, '首页')

    const tap = (loc) => (opts.hasTouch ? loc.tap() : loc.click())
    await tap(page.locator('[data-testid=team-card]').first())
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '点击卡片后的轴面板')
    if (!page.url().includes('#/team/ailinmo')) fail('点击卡片后地址不对：' + page.url())
    await checkText(page, '手法页')

    await tap(page.getByRole('link', { name: '说明', exact: true }))
    await expectVisible(page, '[data-testid=notes-view]', '说明页')
    await checkText(page, '说明页')

    await page.goBack()
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '后退回手法页')
    await page.goBack()
    await expectVisible(page, '[data-testid=team-card]', '后退回首页')
    await page.goForward()
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '前进到手法页')

    await tap(page.getByRole('link', { name: /下一页/ }))
    await expectVisible(page, '[data-testid=notes-view]', '「下一页」进入说明页')
    await tap(page.getByRole('link', { name: /上一页/ }))
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '「上一页」回到手法页')
    await tap(page.getByRole('link', { name: '返回全部配队' }))
    await expectVisible(page, '[data-testid=team-card]', '返回按钮回到首页')

    if (!(await page.evaluate(() => window.__noReload === true))) fail('导航过程中页面整页刷新了')
    if (errors.length) fail('控制台错误：' + errors.join(' | '))
    await ctx.close()
  }
  await browser.close()
}

if (failed) {
  console.error(`\n${failed} 项失败`)
  process.exit(1)
}
console.log('\n全部通过')
