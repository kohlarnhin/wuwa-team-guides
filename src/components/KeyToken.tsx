import { useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ChevronRight, ChevronsUp, Hourglass, Plus } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { characters } from '@/data/characters'
import type { CharId, Token } from '@/data/types'
import { cn } from '@/lib/utils'

const keyName: Record<string, string> = { A: '普攻', E: '共鸣技能', R: '共鸣解放', F: '谐度破坏' }

/** 按键的含义：[名称, 解释] */
function tokenMeaning(token: Token): [string, string] | null {
  switch (token.t) {
    case 'key':
      if (token.key === 'A') {
        if (token.hold) return ['重击A', '长按普攻']
        if (token.label?.includes('A3')) return [token.label, '普攻第三、四段']
        if (token.times && token.times > 1) return [`A×${token.times}`, `连点${token.times}下普攻`]
        return ['A', '普攻']
      }
      if (token.key === 'E') return token.enhanced ? ['强化E', '星屑共振期间的E'] : ['E', '共鸣技能']
      if (token.key === 'R') return [token.label && /^R\d$/.test(token.label) ? token.label : 'R', '共鸣解放']
      return ['F', '谐度破坏']
    case 'echo':
      return ['Q', '声骸技能']
    case 'jump':
      return [`跳×${token.times}`, `连跳${token.times}次`]
    default:
      return null
  }
}

/** 悬停（鼠标）或点按（触屏 / 键盘）显示按键说明 */
function KeyInfo({ token, children }: { token: Token; children: ReactNode }) {
  const meaning = tokenMeaning(token)
  const [open, setOpen] = useState(false)
  const pointer = useRef<string>('')
  const timer = useRef<number>(0)
  if (!meaning) return <>{children}</>
  const [name, desc] = meaning
  const hover = (v: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(v), v ? 120 : 80)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="group/chip flex w-10 flex-col items-center gap-1 rounded-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2"
        aria-label={`${name}：${desc}`}
        data-testid="key-chip"
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        onClick={(e) => {
          e.stopPropagation()
          if (pointer.current === 'mouse') {
            e.preventDefault()
            setOpen(true)
          }
          pointer.current = ''
        }}
      >
        {children}
      </PopoverTrigger>
      <PopoverContent
        side="top"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-baseline gap-1.5">
          <span className="font-semibold text-neutral-900">{name}</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-600">{desc}</span>
        </div>
        {token.hint && <p className="mt-1 leading-relaxed text-neutral-500">{token.hint}</p>}
      </PopoverContent>
    </Popover>
  )
}

/** 图标 + 下方小字的通用按键外形 */
function Chip({ token, tile, label, labelClass }: { token: Token; tile: ReactNode; label?: string; labelClass?: string }) {
  return (
    <KeyInfo token={token}>
      {tile}
      <span
        className={cn(
          'max-w-14 text-center text-[10.5px] leading-tight whitespace-nowrap text-neutral-500 transition-colors group-hover/chip:text-neutral-800',
          labelClass,
        )}
      >
        {label}
      </span>
    </KeyInfo>
  )
}

const tileBase =
  'relative flex size-10 items-center justify-center rounded-lg border bg-white transition-[border-color,box-shadow] group-hover/chip:shadow-sm group-data-[state=open]/chip:shadow-sm'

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
          token={token}
          label={token.label ?? (isF ? '谐度破坏' : token.key)}
          labelClass={isF ? 'font-medium text-primary group-hover/chip:text-primary' : undefined}
          tile={
            <span
              className={cn(
                tileBase,
                isF
                  ? 'border-primary/60 bg-primary/5'
                  : token.enhanced
                    ? 'border-neutral-400 group-hover/chip:border-neutral-500'
                    : 'border-neutral-200 group-hover/chip:border-neutral-300',
              )}
            >
              <img
                src={c.icons[token.key]}
                alt=""
                aria-hidden="true"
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
              <span className="sr-only">{keyName[token.key]}</span>
            </span>
          }
        />
      )
    }
    case 'echo':
      return (
        <Chip
          token={token}
          label={token.label ?? '声骸'}
          tile={
            <span className={cn(tileBase, 'border-neutral-200 group-hover/chip:border-neutral-300')}>
              <span className="text-[15px] font-semibold text-neutral-700">Q</span>
            </span>
          }
        />
      )
    case 'jump':
      return (
        <Chip
          token={token}
          label={token.label ?? `跳×${token.times}`}
          tile={
            <span className={cn(tileBase, 'border-neutral-200 group-hover/chip:border-neutral-300')}>
              <ChevronsUp className="size-5 text-neutral-600" />
              <Mark className="-right-1.5 -bottom-1.5 font-semibold text-neutral-700">×{token.times}</Mark>
            </span>
          }
        />
      )
    case 'wait':
      return (
        <span className="flex h-10 items-center">
          <span className="flex h-6 items-center gap-1 rounded-full border border-dashed border-neutral-300 px-2 text-[11px] whitespace-nowrap text-neutral-500">
            <Hourglass className="size-3" />
            {token.text}
          </span>
        </span>
      )
    case 'goto':
      return (
        <span className="flex h-10 items-center">
          <span className="flex h-7 items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium whitespace-nowrap text-neutral-700">
            {token.text}
            <ArrowRight className="size-3.5 text-neutral-400" />
          </span>
        </span>
      )
  }
}

/** 两个按键之间的连接符，与 40px 图标垂直居中 */
export function Connector({ plus }: { plus?: boolean }) {
  return (
    <span className="flex h-10 w-3 shrink-0 items-center justify-center" aria-hidden="true">
      {plus ? <Plus className="size-2.5 text-neutral-400" /> : <ChevronRight className="size-3.5 text-neutral-300" />}
    </span>
  )
}
