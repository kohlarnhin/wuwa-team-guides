import { characters } from '@/data/characters'
import type { CharId } from '@/data/types'
import { cn } from '@/lib/utils'

/**
 * 把全身立绘裁成半身：width 为立绘渲染宽度(px)，faceTop 为脸部中心距容器顶部(px)。
 */
export function PortraitCrop({
  char,
  width,
  faceTop,
  className,
  fade = true,
}: {
  char: CharId
  width: number
  faceTop: number
  className?: string
  fade?: boolean
}) {
  const c = characters[char]
  const w = width * c.face.scale
  const h = w * (2032 / 2048)
  return (
    <div
      className={cn(
        'relative overflow-hidden',
        fade &&
          '[mask-image:linear-gradient(to_bottom,black_62%,transparent),linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [mask-composite:intersect]',
        className,
      )}
    >
      <img
        src={c.portrait}
        alt={c.name}
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none"
        style={{ width: w, height: h, left: `calc(50% - ${c.face.x * w}px)`, top: faceTop - c.face.y * h }}
      />
    </div>
  )
}

