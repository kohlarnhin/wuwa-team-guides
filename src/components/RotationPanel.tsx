import { CornerDownLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { characters } from '@/data/characters'
import type { Rotation, Step } from '@/data/types'
import { cn } from '@/lib/utils'
import { CharAvatar } from './CharAvatar'
import { Connector, KeyToken } from './KeyToken'

const circled = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧']

function StepRow({ step, index }: { step: Step; index: number }) {
  const c = characters[step.char]
  return (
    <div data-testid="step-row" className="-mx-2 flex items-start gap-2.5 rounded-lg px-2 py-2">
      <div className="flex w-14 shrink-0 flex-col items-center gap-1">
        <CharAvatar char={step.char} />
        <span className="flex items-center text-[11px] font-medium whitespace-nowrap text-neutral-700">
          <span className="mr-0.5 text-neutral-400">{circled[index]}</span>
          {c.name}
        </span>
        {step.intro && (
          <span className="flex items-center gap-1 text-[10px] leading-none text-neutral-500">
            <span className="size-1 rounded-full bg-primary" />
            变奏
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1 pt-1.5">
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
  className,
}: {
  rotation: Rotation
  className?: string
}) {
  return (
    <Card className={cn('gap-0 py-0 shadow-xs', className)} data-testid="rotation-panel">
      <CardHeader className="flex h-12 flex-row items-center gap-3 border-b border-neutral-100 px-4 !py-0 lg:px-5">
        <CardTitle className="text-base font-semibold tracking-tight max-lg:sr-only">{rotation.title}</CardTitle>
        {rotation.subtitle && (
          <span className="truncate text-xs text-neutral-500 lg:ml-auto">{rotation.subtitle}</span>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col px-3 py-2 sm:px-3.5">
        <div className="flex flex-col gap-0.5">
          {rotation.steps.map((s, i) => (
            <StepRow key={i} step={s} index={i} />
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
