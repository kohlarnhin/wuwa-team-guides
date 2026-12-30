import { characters } from '@/data/characters'
import type { CharId } from '@/data/types'
import { cn } from '@/lib/utils'

const sizes = { sm: 28, md: 40, lg: 44 } as const

/** 圆形头像 */
export function CharAvatar({
  char,
  size = 'md',
  className,
}: {
  char: CharId
  size?: keyof typeof sizes
  className?: string
}) {
  const c = characters[char]
  const px = sizes[size]
  return (
    <img
      src={c.avatar}
      alt={c.name}
      width={px}
      height={px}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={{ width: px, height: px }}
      className={cn('shrink-0 rounded-full bg-neutral-100 object-cover ring-1 ring-neutral-200', className)}
    />
  )
}
