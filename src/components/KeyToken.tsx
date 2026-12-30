import type { ReactNode } from 'react'
import { ArrowRight, ChevronRight, ChevronsUp, Hourglass, Plus } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { characters } from '@/data/characters'
import type { CharId, Token } from '@/data/types'
import { cn } from '@/lib/utils'

const keyName: Record<string, string> = { A: '普攻', E: '共鸣技能', R: '共鸣解放', F: '谐度破坏' }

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
  labelClass,
  hint,
}: {
  tile: ReactNode
  label?: string
  labelClass?: string
  hint?: string
}) {
  return (
    <Tip hint={hint}>
      <div className="flex w-10 flex-col items-center gap-1 select-none" tabIndex={hint ? 0 : undefined}>
        {tile}
        <span
          className={cn(
            'max-w-14 text-center text-[10.5px] leading-tight whitespace-nowrap text-neutral-500',
            labelClass,
          )}
        >
          {label}
        </span>
      </div>
    </Tip>
  )
}

const tileBase = 'relative flex size-10 items-center justify-center rounded-lg border bg-white'

function Mark({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'absolute rounded bg-white px-0.5 text-[9px] leading-3 font-medium whitespace-nowrap text-neutral-500 ring-1 ring-neutral-200',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function KeyToken({ token, char }: { token: Token; char: CharId }) {
  const c = characters[char]

  switch (token.t) {
    case 'key': {
      const isF = token.key === 'F'
      return (
        <Chip
          hint={token.hint}
          label={token.label ?? (isF ? '谐度破坏' : token.key)}
          labelClass={isF ? 'font-medium text-primary' : undefined}
          tile={
            <div
              className={cn(
                tileBase,
                isF ? 'border-primary/60 bg-primary/5' : token.enhanced ? 'border-neutral-400' : 'border-neutral-200',
              )}
            >
              <img
                src={c.icons[token.key]}
                alt={keyName[token.key]}
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="size-7 opacity-85 invert"
                draggable={false}
              />
              <Mark className="-top-1.5 -left-1.5 font-semibold">{token.key}</Mark>
              {token.hold && <Mark className="-top-1.5 -right-2">长按</Mark>}
              {token.times && token.times > 1 && (
                <Mark className="-right-1.5 -bottom-1.5 font-semibold text-neutral-700">×{token.times}</Mark>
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
            <div className={cn(tileBase, 'border-neutral-200')}>
              <span className="text-[15px] font-semibold text-neutral-700">Q</span>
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
            <div className={cn(tileBase, 'border-neutral-200')}>
              <ChevronsUp className="size-5 text-neutral-600" />
              <Mark className="-right-1.5 -bottom-1.5 font-semibold text-neutral-700">×{token.times}</Mark>
            </div>
          }
        />
      )
    case 'wait':
      return (
        <div className="mt-2.5 flex h-6 items-center gap-1 rounded-full border border-dashed border-neutral-300 px-2 text-[11px] whitespace-nowrap text-neutral-500">
          <Hourglass className="size-3" />
          {token.text}
        </div>
      )
    case 'goto':
      return (
        <div className="mt-2 flex h-7 items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium whitespace-nowrap text-neutral-700">
          {token.text}
          <ArrowRight className="size-3.5 text-neutral-400" />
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
