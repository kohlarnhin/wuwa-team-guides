// 站点图标生成：鸣潮「共鸣声痕」—— 上下镜像的尖刺声波（黑底白波形）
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

// 确定性伪随机
function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * 声波轮廓（64×64 坐标）。
 * spikes：尖刺数（奇数，中心为最高针尖）；x0/x1：波形区；line：两端平线到达位置；
 * amp：中心最高半高；base：平线半厚；lower：下半相对上半比例；valley：谷底相对包络比例
 */
function wave({ spikes, x0, x1, line0, line1, amp, base, lower, valley, seed, cy = 32, gap = 0, heights = null }) {
  const r = rng(seed)
  const mid = (spikes - 1) / 2
  const step = (x1 - x0) / (spikes - 1)
  const env = (d) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(d), 1.6)), 1.15) // d∈[-1,1]
  const top = [] // [x, h] 上半轮廓（相对中心线的高度）
  top.push([line0, base])
  top.push([x0 - Math.min(step * 0.9, x0 - line0), base])
  for (let i = 0; i < spikes; i++) {
    const d = (i - mid) / (mid + 0.6)
    const e = env(d)
    let h
    if (heights) h = Math.max(base * 1.8, amp * heights[i])
    else if (i === mid) h = amp
    else {
      const jag = 0.42 + 0.58 * r()
      h = Math.max(base * 1.8, amp * 0.86 * e * jag)
    }
    const jitter = i === mid || heights ? 0 : (r() - 0.5) * step * 0.35
    const x = x0 + i * step + jitter
    top.push([x, h])
    if (i < spikes - 1 && gap) {
      const vx = x0 + (i + 0.5) * step
      top.push([vx - gap / 2, base], [vx + gap / 2, base])
    } else if (i < spikes - 1) {
      // 谷：靠近中心线，随机深浅
      const dv = (i + 0.5 - mid) / (mid + 0.6)
      const vh = Math.max(base, amp * env(dv) * valley * (0.3 + 0.7 * r()))
      top.push([x0 + (i + 0.5) * step + (r() - 0.5) * step * 0.25, vh])
    }
  }
  top.push([x1 + Math.min(step * 0.9, line1 - x1), base])
  top.push([line1, base])
  const up = top.map(([x, h]) => `${f(x)},${f(cy - h)}`)
  const down = top
    .slice()
    .reverse()
    .map(([x, h]) => `${f(x)},${f(cy + Math.max(base, h * lower))}`)
  return 'M' + up.join('L') + 'L' + down.join('L') + 'Z'
}

// 四角星
function star(cx, cy, R, r) {
  const p = []
  for (let k = 0; k < 8; k++) {
    const a = (Math.PI / 4) * k - Math.PI / 2
    const rr = k % 2 ? r : R
    p.push(`${f(cx + rr * Math.cos(a))},${f(cy + rr * Math.sin(a))}`)
  }
  return 'M' + p.join('L') + 'Z'
}

// 细节版（≥64px）：更多尖刺 + 微弱圆环 + 星芒
const D_DETAIL = wave({ spikes: 23, x0: 15, x1: 49, line0: 7, line1: 57, amp: 20, base: 0.22, lower: 0.78, valley: 0.08, seed: 7 })
// 中等版（favicon.svg / 首页标志）：尖刺更少更粗
const D_MID = wave({ spikes: 13, x0: 14.5, x1: 49.5, line0: 7.5, line1: 56.5, amp: 20.5, base: 1.1, lower: 0.8, valley: 0.14, seed: 11 })
// 小图版（favicon.svg / 32 / 16px）：7 根粗刺，刺间留缝
const D_SMALL = wave({ spikes: 7, x0: 8, x1: 56, line0: 3, line1: 61, amp: 23, base: 0.8, lower: 0.82, valley: 0, seed: 3, gap: 2.4, heights: [0.28, 0.6, 0.42, 1, 0.55, 0.7, 0.26] })

const STAR = star(43.5, 15.5, 3.6, 0.75)

function svgOf(d, { rx = 14, ring = false, sparkle = false } = {}) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    `  <rect width="64" height="64"${rx ? ` rx="${rx}"` : ''} fill="${BG}"/>`,
    ring ? '  <circle cx="32" cy="32" r="21" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".7"/>' : '',
    `  <path d="${d}" fill="#fff" stroke="#fff" stroke-width=".25" stroke-linejoin="miter" stroke-miterlimit="20"/>`,
    sparkle ? `  <path d="${STAR}" fill="#fff"/>` : '',
    '</svg>',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}

const svgFavicon = svgOf(D_SMALL)
const svgMid = svgOf(D_MID, { ring: true, sparkle: true })
const svgDetail = svgOf(D_DETAIL, { ring: true, sparkle: true })
const svgDetailSquare = svgOf(D_DETAIL, { rx: 0, ring: true, sparkle: true })
const svgSmall = svgOf(D_SMALL)

fs.writeFileSync(path.join(pub, 'favicon.svg'), svgFavicon)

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

// 首页标志组件（与 favicon.svg 同源）
const tsx = `import { cn } from '@/lib/utils'

/** 站点标志：鸣潮「共鸣声痕」上下镜像尖刺声波，与站点图标同源（由 art-src/make-icon.mjs 生成） */
export function SiteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <rect width="64" height="64" rx="14" fill="${BG}" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth=".7" />
      <path
        d="${D_MID}"
        fill="#fff"
        stroke="#fff"
        strokeWidth=".25"
        strokeMiterlimit={20}
      />
      <path d="${STAR}" fill="#fff" />
    </svg>
  )
}
`
fs.writeFileSync(path.join(root, 'src/components/SiteMark.tsx'), tsx)

// 预览：512 / 180 / 32 / 16（上排白底，下排灰底；32、16 另附 8 倍放大像素图）
if (process.argv[2]) {
  const items = [
    [svgDetail, 512, 512],
    [svgDetailSquare, 180, 180],
    [svgSmall, 32, 32],
    [svgFavicon, 16, 16],
    [svgMid, 48, 48],
  ]
  const comps = []
  let x = 30
  const H = 560
  for (const [svg, size] of items) {
    const b = await render(svg, size)
    comps.push({ input: b, left: x, top: 30 })
    comps.push({ input: b, left: x, top: H + 30 })
    if (size <= 32) {
      const big = await sharp(b).resize(size * 8, size * 8, { kernel: 'nearest' }).png().toBuffer()
      comps.push({ input: big, left: x, top: 30 + size + 20 })
      x += Math.max(size * 8, 60) + 40
    } else x += size + 40
  }
  await sharp({ create: { width: x, height: H * 2, channels: 3, background: '#ffffff' } })
    .composite([{ input: { create: { width: x, height: H, channels: 3, background: '#d4d4d4' } }, left: 0, top: H }, ...comps])
    .png()
    .toFile(process.argv[2])
  console.log('preview', process.argv[2])
}
