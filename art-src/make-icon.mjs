// 站点图标生成：鸣潮 PV「共鸣声痕」—— 贯穿全宽的细光线 + 中央少量不规则火焰状尖峰，下方为较矮的水面倒影，背后细圆环与淡光晕（黑底白色）
// usage: node art-src/make-icon.mjs [previewOut.png]
// 生成 public/favicon.svg、favicon-32.png、apple-touch-icon.png、icon-192.png、icon-512.png 与 src/components/SiteMark.tsx
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(path.join(os.homedir(), 'hark-workspace/.tools/img/package.json'))
const sharp = require('sharp')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = path.join(root, 'public')

const BG = '#0a0a0a'
const f = (n) => +n.toFixed(2)

/**
 * 单个尖峰（64×64 坐标）：底宽 2w、高 h，dir=-1 向上 / 1 向下。
 * 侧缘为三次贝塞尔：根部外扩（火焰体）→ 中段收束 → 针尖。
 * lean：针尖左右偏移；body：火焰体饱满度（0 细针 ~ 1 水滴）
 */
function peak(cx, cy, { dx, h, w: w0, lean = 0, body = 0.35 }, dir) {
  // 向下的峰镜像底宽方向，使所有子路径绕向一致（nonzero 填充下重叠处不会镂空）
  const w = dir < 0 ? w0 : -w0
  const x = cx + dx
  const tx = x + lean
  const ty = cy + dir * h
  const by = cy + dir * 0.02
  const L = [x - w, by]
  const R = [x + w, by]
  // 左侧：根部 → 针尖
  const l1 = [x - w * (0.55 - body * 0.25), cy + dir * h * (0.06 + body * 0.22)]
  const l2 = [tx - w * (0.08 + body * 0.18), cy + dir * h * (0.5 + body * 0.1)]
  // 右侧：针尖 → 根部
  const r1 = [tx + w * (0.08 + body * 0.18), cy + dir * h * (0.5 + body * 0.1)]
  const r2 = [x + w * (0.55 - body * 0.25), cy + dir * h * (0.06 + body * 0.22)]
  const p = (a) => `${f(a[0])},${f(a[1])}`
  return `M${p(L)}C${p(l1)} ${p(l2)} ${p([tx, ty])}C${p(r1)} ${p(r2)} ${p(R)}Z`
}

// 贯穿全宽的细线：中间厚、两端收成尖
function line(cx, cy, x0, x1, t) {
  const p = (x, y) => `${f(x)},${f(y)}`
  return (
    `M${p(x0, cy)}Q${p((x0 + cx) / 2, cy - t)} ${p(cx, cy - t)}Q${p((x1 + cx) / 2, cy - t)} ${p(x1, cy)}` +
    `Q${p((x1 + cx) / 2, cy + t)} ${p(cx, cy + t)}Q${p((x0 + cx) / 2, cy + t)} ${p(x0, cy)}Z`
  )
}

/**
 * 声痕：peaks 为上半尖峰；下半为倒影（高度 × lower × 每峰微调 k，宽度略收）
 */
function scar({ cx = 32, cy, x0, x1, t, peaks, lower, mound = null }) {
  const ds = [line(cx, cy, x0, x1, t)]
  // 峰群下的低矮连体（让尖峰连成一团，而不是一根根独立的刺）
  if (mound) {
    const [W, hu] = mound
    const hd = hu * lower * 1.1
    const p = (x, y) => `${f(x)},${f(y)}`
    ds.push(
      `M${p(cx - W, cy)}C${p(cx - W * 0.45, cy - hu * 0.15)} ${p(cx - W * 0.4, cy - hu)} ${p(cx, cy - hu)}` +
        `C${p(cx + W * 0.4, cy - hu)} ${p(cx + W * 0.45, cy - hu * 0.15)} ${p(cx + W, cy)}` +
        `C${p(cx + W * 0.45, cy + hd * 0.15)} ${p(cx + W * 0.4, cy + hd)} ${p(cx, cy + hd)}` +
        `C${p(cx - W * 0.4, cy + hd)} ${p(cx - W * 0.45, cy + hd * 0.15)} ${p(cx - W, cy)}Z`,
    )
  }
  for (const pk of peaks) ds.push(peak(cx, cy, pk, -1))
  for (const pk of peaks) {
    const k = pk.k ?? 1
    ds.push(peak(cx, cy, { ...pk, h: pk.h * lower * k, w: pk.w * 0.92, lean: -(pk.lean ?? 0) * 0.6 }, 1))
  }
  return ds.join('')
}

// 细节版（≥64px）：主焰 + 两侧中峰 + 渐弱小抖动
const CY_D = 35
const D_DETAIL = scar({
  cy: CY_D,
  x0: 2.5,
  x1: 61.5,
  t: 0.42,
  lower: 0.5,
  mound: [15, 2.6],
  peaks: [
    { dx: 0, h: 22, w: 3.3, body: 0.6, k: 1.08 },
    { dx: -1.6, h: 6, w: 1.3, lean: -0.5, body: 0.2, k: 0.7 },
    { dx: 1.8, h: 7.5, w: 1.3, lean: 0.6, body: 0.2, k: 0.6 },
    { dx: -3.6, h: 9, w: 2.0, lean: -0.3, body: 0.3, k: 0.8 },
    { dx: -6.4, h: 13, w: 2.4, lean: -0.5, body: 0.45, k: 0.95 },
    { dx: -9.3, h: 6, w: 1.9, lean: 0.2, body: 0.3, k: 1.25 },
    { dx: -11.8, h: 4, w: 1.6, lean: -0.2, body: 0.25, k: 0.7 },
    { dx: -14.6, h: 2.4, w: 1.3, body: 0.2, k: 1.1 },
    { dx: -17.5, h: 1.5, w: 1.1, body: 0.15 },
    { dx: -20.6, h: 0.9, w: 0.9, body: 0.1 },
    { dx: -23.8, h: 0.6, w: 0.8, body: 0.1 },
    { dx: 3.9, h: 11, w: 2.2, lean: 0.35, body: 0.35, k: 0.85 },
    { dx: 6.8, h: 6.8, w: 1.9, lean: 0.1, body: 0.3, k: 1.3 },
    { dx: 9.5, h: 9, w: 2.0, lean: 0.45, body: 0.35, k: 0.8 },
    { dx: 12.3, h: 3.6, w: 1.6, body: 0.25, k: 1.15 },
    { dx: 15.0, h: 2.4, w: 1.3, body: 0.2, k: 0.8 },
    { dx: 18.0, h: 1.4, w: 1.1, body: 0.15 },
    { dx: 21.2, h: 0.9, w: 0.9, body: 0.1 },
    { dx: 24.4, h: 0.6, w: 0.8, body: 0.1 },
  ],
})

// 中等版（首页标志，约 36px 显示）：峰更少更粗
const CY_M = 35
const D_MID = scar({
  cy: CY_M,
  x0: 2.5,
  x1: 61.5,
  t: 0.75,
  lower: 0.5,
  mound: [14, 3],
  peaks: [
    { dx: 0, h: 22.5, w: 3.8, body: 0.6, k: 1.08 },
    { dx: -6.2, h: 12.5, w: 2.8, lean: -0.4, body: 0.45, k: 0.95 },
    { dx: -3.2, h: 8, w: 2.3, body: 0.3, k: 0.8 },
    { dx: -10.2, h: 5.5, w: 2.3, body: 0.3, k: 1.15 },
    { dx: -14.6, h: 2.6, w: 1.8, body: 0.2 },
    { dx: 3.6, h: 10.5, w: 2.5, lean: 0.3, body: 0.35, k: 0.85 },
    { dx: 8.6, h: 8.5, w: 2.5, lean: 0.4, body: 0.35, k: 1.1 },
    { dx: 13.2, h: 3.4, w: 2, body: 0.2 },
  ],
})

// 小图版（favicon.svg / 32 / 16px）：粗线 + 粗主焰 + 两侧各 2 峰 + 短倒影
const CY_S = 36
const D_SMALL = scar({
  cy: CY_S,
  x0: 1,
  x1: 63,
  t: 1.7,
  lower: 0.5,
  mound: [17, 4],
  peaks: [
    { dx: 0, h: 27, w: 5.4, body: 0.6, k: 1.05 },
    { dx: -7, h: 17, w: 4.4, body: 0.45, k: 0.95 },
    { dx: -13.4, h: 10, w: 4, body: 0.35, k: 1.1 },
    { dx: 7.2, h: 14, w: 4.3, body: 0.45, k: 1.0 },
    { dx: 13.6, h: 11, w: 4, body: 0.35, k: 0.9 },
  ],
})

function svgOf(d, { cy, rx = 14, rings = 0, glow = false, ringOp = 0.26 } = {}) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    glow
      ? '  <defs><radialGradient id="g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'
      : '',
    `  <rect width="64" height="64"${rx ? ` rx="${rx}"` : ''} fill="${BG}"/>`,
    glow ? `  <circle cx="32" cy="${cy}" r="22" fill="url(#g)"/>` : '',
    glow ? `  <ellipse cx="32" cy="${cy}" rx="27" ry="2.2" fill="url(#h)"/>` : '',
    rings >= 1 ? `  <circle cx="32" cy="${cy}" r="19.5" fill="none" stroke="#fff" stroke-opacity="${ringOp}" stroke-width=".55"/>` : '',
    rings >= 2 ? `  <circle cx="32" cy="${cy}" r="23" fill="none" stroke="#fff" stroke-opacity="${f(ringOp * 0.6)}" stroke-width=".4"/>` : '',
    `  <path d="${d}" fill="#fff"/>`,
    '</svg>',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}

const svgSmall = svgOf(D_SMALL, { cy: CY_S })
const svgMid = svgOf(D_MID, { cy: CY_M, rings: 1, ringOp: 0.3 })
const svgDetail = svgOf(D_DETAIL, { cy: CY_D, rings: 2, glow: true })
const svgDetailSquare = svgOf(D_DETAIL, { cy: CY_D, rx: 0, rings: 2, glow: true })

fs.writeFileSync(path.join(pub, 'favicon.svg'), svgSmall)

const render = (svg, size) =>
  sharp(Buffer.from(svg), { density: Math.max(72, Math.ceil((size / 64) * 72 * 4)) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer()

const outs = [
  ['favicon-32.png', svgSmall, 32],
  ['icon-192.png', svgDetail, 192],
  ['icon-512.png', svgDetail, 512],
  ['apple-touch-icon.png', svgDetailSquare, 180],
]
for (const [name, svg, size] of outs) {
  fs.writeFileSync(path.join(pub, name), await render(svg, size))
  console.log(name, fs.statSync(path.join(pub, name)).size)
}

// 首页标志组件（与站点图标同源）
const tsx = `import { cn } from '@/lib/utils'

/** 站点标志：鸣潮 PV「共鸣声痕」细光线 + 中央火焰尖峰 + 短倒影 + 细圆环，与站点图标同源（由 art-src/make-icon.mjs 生成） */
export function SiteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <rect width="64" height="64" rx="14" fill="${BG}" />
      <circle cx="32" cy="${CY_M}" r="19.5" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".55" />
      <path d="${D_MID}" fill="#fff" />
    </svg>
  )
}
`
fs.writeFileSync(path.join(root, 'src/components/SiteMark.tsx'), tsx)

// 预览：512 / 180 / 48(标志) / 32 / 16，灰底；下排为 32、16 的 8 倍像素放大
if (process.argv[2]) {
  const items = [
    [svgDetail, 512],
    [svgDetailSquare, 180],
    [svgMid, 48],
    [svgSmall, 32],
    [svgSmall, 16],
  ]
  const comps = []
  let x = 30
  for (const [svg, size] of items) {
    comps.push({ input: await render(svg, size), left: x, top: 30 })
    x += size + 40
  }
  let ux = 30
  for (const size of [32, 16]) {
    const buf = await render(svgSmall, size)
    const up = await sharp(buf).resize(size * 8, size * 8, { kernel: 'nearest' }).png().toBuffer()
    comps.push({ input: up, left: 600 + ux, top: 260 })
    ux += size * 8 + 40
  }
  const W = Math.max(x, 600 + ux + 10)
  await sharp({ create: { width: W, height: 600, channels: 4, background: '#d4d4d4' } })
    .composite(comps)
    .png()
    .toFile(process.argv[2])
  console.log('preview', process.argv[2])
}
