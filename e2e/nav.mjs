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
    const mark = await page.evaluate(() => {
      const img = document.querySelector('header img')
      return img ? { src: img.getAttribute('src'), w: img.naturalWidth, h: img.getBoundingClientRect().height } : null
    })
    if (!mark) fail('首页缺少站点标志')
    else if (!/mark-black\.png$/.test(mark.src) || !mark.w) fail('首页站点标志未加载：' + JSON.stringify(mark))
    else if (mark.h < 40 || mark.h > 60) fail('首页站点标志尺寸不对：' + mark.h)

    const tap = (loc) => (opts.hasTouch ? loc.tap() : loc.click())
    await tap(page.locator('[data-testid=team-card]').first())
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '点击卡片后的轴面板')
    if (!page.url().includes('#/team/ailinmo')) fail('点击卡片后地址不对：' + page.url())
    await checkText(page, '手法页')

    // 按键说明：桌面悬停、触屏点按都能打开
    const chip = page.locator('[data-testid=key-chip]:visible').first()
    if (opts.hasTouch) await chip.tap()
    else await chip.hover()
    try {
      await page.locator('[data-slot=popover-content]').waitFor({ state: 'visible', timeout: 3000 })
      const tip = await page.locator('[data-slot=popover-content]').innerText()
      if (!/普攻|重击/.test(tip)) fail('按键说明内容不对：' + tip)
    } catch {
      fail('按键说明没有弹出')
    }
    await page.keyboard.press('Escape')
    await page.locator('[data-slot=popover-content]').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => fail('按键说明无法关闭'))
    if (!page.url().includes('#/team/ailinmo') || page.url().includes('notes')) fail('点按键不应跳转页面')

    // 步骤行只是展示：不可点、无进度状态、无重置按钮
    const row = page.locator('[data-testid=step-row]:visible').first()
    const rowInfo = await row.evaluate((el) => ({
      role: el.getAttribute('role'),
      tab: el.getAttribute('tabindex'),
      state: el.getAttribute('data-state'),
      cursor: getComputedStyle(el).cursor,
    }))
    if (rowInfo.role || rowInfo.tab !== null || rowInfo.state) fail('步骤行不应可交互：' + JSON.stringify(rowInfo))
    if (rowInfo.cursor === 'pointer') fail('步骤行不应显示手型光标')
    await tap(row.locator('span').first())
    if ((await page.getByRole('button', { name: /重置/ }).count()) > 0) fail('不应出现重置按钮')
    if (await page.locator('[data-state=done], [data-state=current]').count()) fail('不应出现步骤进度状态')
    if (/标记进度/.test(await page.evaluate(() => document.body.innerText))) fail('不应出现「标记进度」提示')
    if (label === 'desktop') {
      const h = await page.evaluate(() => document.documentElement.scrollHeight)
      if (h > 900) fail(`手法页在 1440x900 下需要滚动（高度 ${h}）`)
    }

    // 站点图标
    const icon = await page.evaluate(() => document.querySelector('link[rel=icon]')?.href)
    if (!icon) fail('缺少 favicon')
    else if (!/\/wuwa-team-guides\/favicon-32\.png$/.test(icon)) fail('favicon 应为 favicon-32.png：' + icon)
    else if ((await page.request.get(icon)).status() !== 200) fail('favicon 加载失败：' + icon)

    await tap(page.getByRole('link', { name: '说明', exact: true }))
    await expectVisible(page, '[data-testid=notes-view]', '说明页')
    await checkText(page, '说明页')

    await page.goBack()
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '后退回手法页')
    await page.goBack()
    await expectVisible(page, '[data-testid=team-card]', '后退回首页')
    await page.goForward()
    await expectVisible(page, '[data-testid=rotation-panel]:visible', '前进到手法页')

    // 键盘 ←/→ 切换手法与说明（桌面）
    if (!opts.hasTouch) {
      await page.mouse.click(5, 5)
      await page.keyboard.press('ArrowRight')
      await expectVisible(page, '[data-testid=notes-view]', '按 → 进入说明页')
      await page.keyboard.press('ArrowLeft')
      await expectVisible(page, '[data-testid=rotation-panel]:visible', '按 ← 回到手法页')
    }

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
