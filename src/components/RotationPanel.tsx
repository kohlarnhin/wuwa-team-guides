import { Check, CornerDownLeft, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { characters } from '@/data/characters'
import type { Rotation, Step } from '@/data/types'
import { cn } from '@/lib/utils'
import { CharAvatar } from './CharAvatar'
import { Connector, KeyToken } from './KeyToken'

const circled = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧']

function StepRow({
  step,
  index,
  done,
  current,
  onToggle,
}: {
  step: Step
  index: number
  done: boolean
  current: boolean
  onToggle: () => void
}) {
  const c = characters[step.char]
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={done}
      aria-label={`第${index + 1}步 ${c.name}${done ? '，已完成' : ''}`}
      data-testid="step-row"
      data-state={done ? 'done' : current ? 'current' : 'idle'}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
      className={cn(
        'group/row relative -mx-2 flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2 transition-colors outline-none hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-ring/60',
        current && 'bg-primary/[0.04] hover:bg-primary/[0.06]',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-2 bottom-2 left-0 w-0.5 rounded-full transition-colors',
          current ? 'bg-primary' : 'bg-transparent',
        )}
      />
      <div className={cn('flex w-14 shrink-0 flex-col items-center gap-1 transition-opacity', done && 'opacity-45')}>
        <CharAvatar char={step.char} />
        <span className="flex items-center text-[11px] font-medium whitespace-nowrap text-neutral-700">
          {done ? (
            <Check className="mr-0.5 size-3 text-primary" strokeWidth={3} />
          ) : (
            <span className="mr-0.5 text-neutral-400">{circled[index]}</span>
          )}
          {c.name}
        </span>
        {step.intro && (
          <span className="flex items-center gap-1 text-[10px] leading-none text-neutral-500">
            <span className="size-1 rounded-full bg-primary" />
            变奏
          </span>
        )}
      </div>
      <div className={cn('min-w-0 flex-1 pt-1.5 transition-opacity', done && 'opacity-45')}>
        <div className="flex flex-wrap items-start gap-y-3">
          {step.tokens.map((tk, i) => (
            <span key={i} className="flex items-start">
              {i > 0 && <Connector plus={tk.with} />}
              <KeyToken token={tk} char={step.char} />
            </span>
          ))}
        </div>
        {step.note && <p className="mt-1.5 text-[11px] text-neutral-500">{step.note}</p>}
      </div>
    </div>
  )
}

export function RotationPanel({
  rotation,
  done,
  onToggle,
  onReset,
  className,
}: {
  rotation: Rotation
  done: number[]
  onToggle: (index: number) => void
  onReset: () => void
  className?: string
}) {
  const current = done.length ? rotation.steps.findIndex((_, i) => !done.includes(i)) : -1
  return (
    <Card className={cn('gap-0 py-0 shadow-xs', className)} data-testid="rotation-panel">
      <CardHeader className="flex h-12 flex-row items-center gap-3 border-b border-neutral-100 px-4 !py-0 lg:px-5">
        <CardTitle className="text-base font-semibold tracking-tight max-lg:sr-only">{rotation.title}</CardTitle>
        {rotation.subtitle && (
          <span className="truncate text-xs text-neutral-500 lg:ml-auto">{rotation.subtitle}</span>
        )}
        {done.length > 0 && (
          <button
            type="button"
            onClick={onReset}
            aria-label={`重置${rotation.title}进度`}
            className={cn(
              'flex h-7 shrink-0 items-center gap-1 rounded-md px-2 text-xs text-neutral-500 transition-colors outline-none hover:bg-neutral-100 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-ring/60',
              rotation.subtitle ? 'max-lg:ml-auto' : 'ml-auto',
            )}
          >
            <RotateCcw className="size-3" />
            重置
          </button>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col px-3 py-2 sm:px-3.5">
        <div className="flex flex-col gap-0.5">
          {rotation.steps.map((s, i) => (
            <StepRow
              key={i}
              step={s}
              index={i}
              done={done.includes(i)}
              current={i === current}
              onToggle={() => onToggle(i)}
            />
          ))}
        </div>
        {rotation.loopBack && (
          <div className="mt-1 flex items-center gap-2 border-t border-neutral-100 pt-2 pb-1 pl-1 text-xs text-neutral-500">
            <CornerDownLeft className="size-3.5" />
            {rotation.loopBack}
          </div>
        )}
        {rotation.footer && (
          <div className="mt-auto pt-3 pb-1">
            <div className="rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-600">{rotation.footer}</div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
