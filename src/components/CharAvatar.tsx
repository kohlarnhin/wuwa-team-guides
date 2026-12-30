import type { CSSProperties } from 'react'
import { characters } from '@/data/characters'
import type { CharId } from '@/data/types'
import { cn } from '@/lib/utils'

interface Props {
  char: CharId
  intro?: boolean
  size?: 'sm' | 'md'
  className?: string
}

/** 圆形头像；变奏入场时外圈为绿色 */
export function CharAvatar({ char, intro, size = 'md', className }: Props) {
  const c = characters[char]
  return (
    <div
      className={cn('relative shrink-0', size === 'md' ? 'size-11' : 'size-7', className)}
      style={{ '--char': c.color } as CSSProperties}
    >
      <img
        src={c.avatar}
        alt={c.name}
        className={cn(
          'size-full rounded-full bg-neutral-100 object-cover',
          intro
            ? 'ring-2 ring-emerald-500 ring-offset-2 ring-offset-white'
            : 'ring-2 ring-[color:var(--char)]/60 ring-offset-1 ring-offset-white',
        )}
        draggable={false}
      />
      {intro && size === 'md' && (
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-1.5 text-[9px] leading-[14px] font-semibold whitespace-nowrap text-white shadow-sm">
          变奏
        </span>
      )}
    </div>
  )
}

