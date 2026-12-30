import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, ChevronRight, ChevronsUp, Hourglass, Plus, Sparkles } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { characters } from '@/data/characters'
import type { CharId, Token } from '@/data/types'
import { cn } from '@/lib/utils'

const keyName: Record<string, string> = { A: '普攻', E: '共鸣', R: '解放', F: '谐度破坏' }

function Tip({ hint, children }: { hint?: string; children: ReactNode }) {
  if (!hint) return <>{children}</>
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" className="max-w-64 text-xs leading-relaxed">
        {hint}
      </TooltipContent>
    </Tooltip>
  )
}

/** 图标 + 下方小字的通用按键外形 */
function Chip({
  tile,
  label,
  className,
  hint,
}: {
  tile: ReactNode
  label?: string
  className?: string
  hint?: string
}) {
  return (
    <Tip hint={hint}>
      <div className={cn('flex w-10 flex-col items-center gap-1 select-none', className)} tabIndex={hint ? 0 : undefined}>
        {tile}
        <span className="max-w-14 text-center text-[10.5px] leading-tight font-medium whitespace-nowrap text-neutral-500">
          {label}
        </span>
      </div>
    </Tip>
  )
}

const darkTile =
  'relative flex size-10 items-center justify-center rounded-xl bg-gradient-to-b from-neutral-600 to-neutral-900 shadow-sm shadow-neutral-900/20'
const lightTile =
  'relative flex size-10 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-xs'

function Corner({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'absolute rounded-full px-1 text-[9px] leading-[14px] font-semibold whitespace-nowrap shadow-xs',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function KeyToken({ token, char }: { token: Token; char: CharId }) {
  const c = characters[char]
  const style = { '--char': c.color } as CSSProperties

  switch (token.t) {
    case 'key': {
      const isF = token.key === 'F'
      return (
        <Chip
          hint={token.hint}
          label={token.label ?? (isF ? '谐度破坏' : token.key)}
          tile={
            <div
              style={style}
              className={cn(
                darkTile,
                isF && 'ring-2 ring-amber-400 ring-offset-2 ring-offset-white',
                token.enhanced && 'ring-2 ring-[color:var(--char)] ring-offset-2 ring-offset-white',
              )}
            >
              <img src={c.icons[token.key]} alt={keyName[token.key]} className="size-8" draggable={false} />
              <Corner className="-top-1.5 -left-1.5 bg-white text-neutral-700 ring-1 ring-neutral-200">{token.key}</Corner>
              {token.hold && (
                <Corner className="-top-1.5 -right-2 bg-white text-primary ring-1 ring-primary/30">长按</Corner>
              )}
              {token.enhanced && (
                <Corner className="-top-1.5 -right-1.5 bg-white p-0.5 text-[color:var(--char)] ring-1 ring-neutral-200">
                  <Sparkles className="size-2.5" />
                </Corner>
              )}
              {token.times && token.times > 1 && (
                <Corner className="-right-1.5 -bottom-1.5 bg-neutral-800 text-white">×{token.times}</Corner>
              )}
            </div>
          }
        />
      )
    }
    case 'echo':
      return (
        <Chip
          hint={token.hint}
          label={token.label ?? '声骸'}
          tile={
            <div className={lightTile}>
              <div className="flex flex-col items-center leading-none">
                <span className="text-[15px] font-bold text-neutral-800">Q</span>
                <span className="mt-0.5 text-[8.5px] font-medium text-neutral-500">声骸</span>
              </div>
            </div>
          }
        />
      )
    case 'jump':
      return (
        <Chip
          hint={token.hint}
          label={token.label ?? `跳×${token.times}`}
          tile={
            <div className={lightTile}>
              <ChevronsUp className="size-5 text-neutral-700" />
              <Corner className="-right-1.5 -bottom-1.5 bg-neutral-800 text-white">×{token.times}</Corner>
            </div>
          }
        />
      )
    case 'wait':
      return (
        <div className="mt-2.5 flex h-6 items-center gap-1 rounded-full border border-dashed border-neutral-300 bg-neutral-50 px-2 text-[11px] whitespace-nowrap text-neutral-500">
          <Hourglass className="size-3" />
          {token.text}
        </div>
      )
    case 'goto':
      return (
        <div className="mt-2 flex h-7 items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3 text-xs font-medium whitespace-nowrap text-primary">
          {token.text}
          <ArrowRight className="size-3.5" />
        </div>
      )
  }
}

export function Connector({ plus }: { plus?: boolean }) {
  return plus ? (
    <Plus className="mt-3.5 size-2.5 shrink-0 text-neutral-400" />
  ) : (
    <ChevronRight className="mt-3 size-3.5 shrink-0 text-neutral-300" />
  )
}

