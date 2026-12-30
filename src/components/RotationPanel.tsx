import { Fragment } from 'react'
import { CornerDownLeft, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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
      <div className="flex w-[56px] shrink-0 flex-col items-center gap-1.5 pt-0.5">
        <CharAvatar char={step.char} intro={step.intro} />
        <span className="mt-1 text-[11px] font-medium whitespace-nowrap text-neutral-600">
          <span className="mr-0.5 text-neutral-400">{circled[index]}</span>
          {c.name}
        </span>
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

export function RotationPanel({
  rotation,
  accent,
  className,
  children,
}: {
  rotation: Rotation
  accent?: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <Card className={cn('gap-0 py-0 shadow-sm', className)}>
      <CardHeader className="flex flex-row items-center gap-3 border-b border-neutral-100 px-5 !py-3">
        <span className="h-4 w-1 rounded-full bg-primary" />
        <CardTitle className="text-base font-semibold tracking-tight">{rotation.title}</CardTitle>
        {accent && (
          <Badge variant="outline" className="border-primary/25 text-primary">
            {accent}
          </Badge>
        )}
        {rotation.subtitle && (
          <span className="ml-auto flex items-center gap-1 text-xs text-neutral-500">
            <Info className="size-3.5" />
            {rotation.subtitle}
          </span>
        )}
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
        <div className="mx-5 mb-4 rounded-lg border border-amber-200/80 bg-amber-50/60 px-3 py-2 text-xs font-medium text-amber-800">
          {rotation.footer}
        </div>
      )}
      {children}
    </Card>
  )
}

