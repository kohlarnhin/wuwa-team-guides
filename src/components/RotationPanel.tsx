import { Fragment } from 'react'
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
    <div className="flex items-start gap-2.5 border-b border-neutral-100 py-2 last:border-0">
      <div className="flex w-[56px] shrink-0 flex-col items-center gap-1 pt-0.5">
        <CharAvatar char={step.char} />
        <span className="text-[11px] font-medium whitespace-nowrap text-neutral-700">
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
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start gap-x-0.5 gap-y-2.5 pt-1.5">
          {step.tokens.map((tk, i) => (
            <Fragment key={i}>
              {i > 0 && <Connector plus={tk.with} />}
              <KeyToken token={tk} char={step.char} />
            </Fragment>
          ))}
        </div>
        {step.note && <p className="mt-1.5 text-[11px] text-neutral-500">{step.note}</p>}
      </div>
    </div>
  )
}

export function RotationPanel({ rotation, className }: { rotation: Rotation; className?: string }) {
  return (
    <Card className={cn('gap-0 py-0 shadow-xs', className)} data-testid="rotation-panel">
      <CardHeader className="flex flex-row items-baseline gap-3 border-b border-neutral-100 px-5 !py-3">
        <CardTitle className="text-base font-semibold tracking-tight">{rotation.title}</CardTitle>
        {rotation.subtitle && <span className="ml-auto text-xs text-neutral-500">{rotation.subtitle}</span>}
      </CardHeader>
      <CardContent className="px-4 py-1">
        {rotation.steps.map((s, i) => (
          <StepRow key={i} step={s} index={i} />
        ))}
        {rotation.loopBack && (
          <div className="flex items-center gap-2 border-t border-neutral-100 py-2 text-xs text-neutral-500">
            <CornerDownLeft className="size-3.5" />
            {rotation.loopBack}
          </div>
        )}
      </CardContent>
      {rotation.footer && (
        <div className="mx-4 mb-3 rounded-md bg-neutral-50 px-3 py-2 text-xs text-neutral-600">{rotation.footer}</div>
      )}
    </Card>
  )
}
