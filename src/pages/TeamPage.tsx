import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, NavLink, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CharAvatar } from '@/components/CharAvatar'
import { RotationPanel } from '@/components/RotationPanel'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { characters } from '@/data/characters'
import { legend } from '@/data/legend'
import { getTeam } from '@/data/teams'
import type { Team } from '@/data/types'
import { cn } from '@/lib/utils'

type View = 'guide' | 'notes'
type Progress = { startup: number[]; cycle: number[] }
type AxisKey = keyof Progress

function Segmented({ team }: { team: Team }) {
  const item = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex h-9 flex-1 items-center justify-center rounded-md px-4 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 sm:h-7 sm:flex-none',
      isActive ? 'bg-white font-medium text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800',
    )
  return (
    <nav aria-label="页面切换" className="flex w-full rounded-lg bg-neutral-200/60 p-0.5 sm:w-auto">
      <NavLink to={`/team/${team.id}`} end className={item}>
        手法
      </NavLink>
      <NavLink to={`/team/${team.id}/notes`} className={item}>
        说明
      </NavLink>
    </nav>
  )
}

/** 页内顶栏：返回、配队名、手法/说明切换。滚动后才出现细分隔线 */
function TeamBar({ team }: { team: Team }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div
      className={cn(
        'sticky top-0 z-30 -mx-4 border-b bg-background/90 px-4 backdrop-blur-md transition-colors sm:-mx-6 sm:px-6',
        scrolled ? 'border-neutral-200/80' : 'border-transparent',
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5 sm:h-14 sm:flex-nowrap sm:py-0">
        <Button asChild variant="ghost" size="icon" className="-ml-2 size-10 text-neutral-500 sm:size-9">
          <Link to="/" aria-label="返回全部配队">
            <ArrowLeft className="size-[18px]" />
          </Link>
        </Button>
        <div className="flex -space-x-1.5">
          {team.members.map((m) => (
            <CharAvatar key={m} char={m} size="sm" className="ring-2 ring-background" />
          ))}
        </div>
        <h1 className="truncate text-lg font-semibold tracking-tight text-neutral-900">{team.name}</h1>
        <span className="hidden truncate text-sm text-neutral-500 md:inline">{team.tagline}</span>
        <div className="w-full sm:ml-auto sm:w-auto">
          <Segmented team={team} />
        </div>
      </div>
    </div>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-neutral-500">
      {legend.map((l) => (
        <span key={l.key} className="flex items-center gap-1">
          <kbd className="rounded border border-neutral-200 bg-white px-1 font-sans text-[11px] font-semibold text-neutral-700">
            {l.key}
          </kbd>
          {l.desc}
        </span>
      ))}
      <span className="flex items-center gap-1">
        <span className="size-1 rounded-full bg-primary" />
        变奏入场
      </span>
      <span className="text-neutral-400">· 点按键看说明，点步骤标记进度</span>
    </div>
  )
}

function BuildStrip({ team }: { team: Team }) {
  return (
    <section
      aria-label="本攻略基于练度"
      className="rounded-xl border border-neutral-200 bg-white shadow-xs lg:grid lg:grid-cols-[auto_repeat(3,minmax(0,1fr))] lg:items-center"
    >
      <div className="px-4 pt-2.5 text-xs font-medium text-neutral-500 lg:py-0 lg:pr-2">本攻略基于练度</div>
      <div className="grid grid-cols-3 divide-x divide-neutral-100 lg:contents">
        {team.builds.map((b) => (
          <div
            key={b.char}
            className="flex flex-col items-center gap-1.5 px-2 py-2.5 text-center sm:flex-row sm:gap-2.5 sm:px-3 sm:text-left lg:border-l lg:border-neutral-100 lg:px-4"
          >
            <CharAvatar char={b.char} size="sm" />
            <div className="min-w-0 text-[13px] leading-snug sm:text-sm">
              <div className="flex flex-col items-center sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-1.5">
                <span className="font-medium text-neutral-800">{characters[b.char].name}</span>
                <span className="text-neutral-600">{b.summary}</span>
              </div>
              <div className="text-xs text-neutral-400">
                共效 <span className="text-neutral-600 tabular-nums">{b.energy}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function GuideView({
  team,
  progress,
  toggle,
  reset,
}: {
  team: Team
  progress: Progress
  toggle: (axis: AxisKey, i: number) => void
  reset: (axis: AxisKey) => void
}) {
  const panel = (axis: AxisKey) => (
    <RotationPanel
      rotation={team[axis]}
      done={progress[axis]}
      onToggle={(i) => toggle(axis, i)}
      onReset={() => reset(axis)}
      className="h-full"
    />
  )
  return (
    <>
      <BuildStrip team={team} />
      <div className="mt-3 hidden items-stretch gap-4 lg:grid lg:grid-cols-2">
        {panel('startup')}
        {panel('cycle')}
      </div>
      <Tabs defaultValue="startup" className="mt-3 lg:hidden">
        <TabsList className="h-10! w-full">
          <TabsTrigger value="startup">启动轴</TabsTrigger>
          <TabsTrigger value="cycle">循环轴</TabsTrigger>
        </TabsList>
        <TabsContent value="startup">{panel('startup')}</TabsContent>
        <TabsContent value="cycle">{panel('cycle')}</TabsContent>
      </Tabs>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Legend />
        <Button asChild variant="outline" className="h-10 shrink-0 self-end sm:h-8">
          <Link to={`/team/${team.id}/notes`}>
            下一页：说明与注意点
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </>
  )
}

const sections = [
  { id: 'tips', title: '按键提示' },
  { id: 'reasons', title: '原理' },
  { id: 'mistakes', title: '常见错误' },
  { id: 'five-r', title: '关于 5R' },
  { id: 'builds', title: '推荐练度' },
] as const

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={`sec-${id}`}
      aria-labelledby={`sec-${id}-title`}
      className="scroll-mt-20 rounded-xl border border-neutral-200 bg-white px-5 py-4 shadow-xs sm:px-6 sm:py-5"
    >
      <h2 id={`sec-${id}-title`} className="text-[15px] font-semibold tracking-tight text-neutral-900">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function Bullets({ items, mark = 'dot' }: { items: string[]; mark?: 'dot' | 'cross' }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm leading-7 text-neutral-600">
          {mark === 'dot' ? (
            <span className="mt-[13px] size-1 shrink-0 rounded-full bg-neutral-300" />
          ) : (
            <span className="shrink-0 text-neutral-400">×</span>
          )}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function Toc() {
  const [active, setActive] = useState<string>(sections[0].id)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(`sec-${s.id}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id.replace('sec-', ''))
      },
      { rootMargin: '-72px 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="本页目录" className="sticky top-20 hidden lg:block">
      <div className="mb-2 px-3 text-xs font-medium text-neutral-400">目录</div>
      <ul className="flex flex-col gap-0.5 border-l border-neutral-200">
        {sections.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => {
                setActive(s.id)
                document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={cn(
                '-ml-px block w-full border-l py-1.5 pl-3 text-left text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
                active === s.id
                  ? 'border-primary font-medium text-neutral-900'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800',
              )}
            >
              {s.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function NotesView({ team }: { team: Team }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,800px)_180px] lg:gap-14">
      <div className="flex min-w-0 flex-col gap-4" data-testid="notes-view">
        <Section id="tips" title="按键提示">
          <Bullets items={team.tips} />
        </Section>
        <Section id="reasons" title="原理">
          <ol className="flex flex-col gap-4">
            {team.reasons.map((r, i) => (
              <li key={r.title} className="flex gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-xs font-semibold text-neutral-500 tabular-nums">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-sm leading-7 font-medium text-neutral-800">{r.title}</div>
                  <p className="text-sm leading-7 text-neutral-600">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="mistakes" title="常见错误">
          <Bullets items={team.mistakes} mark="cross" />
        </Section>
        <Section id="five-r" title="关于 5R">
          <Bullets items={team.fiveR.conditions} />
          {team.fiveR.note && <p className="mt-2 text-sm leading-7 text-neutral-500">{team.fiveR.note}</p>}
        </Section>
        <Section id="builds" title="推荐练度">
          <div className="flex flex-col divide-y divide-neutral-100">
            {team.builds.map((b) => (
              <div key={b.char} className="flex items-center gap-3 py-2.5 first:pt-0">
                <CharAvatar char={b.char} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-neutral-800">
                    {characters[b.char].name} <span className="font-normal text-neutral-500">{b.chain}</span>
                  </div>
                  {b.weapon && <div className="truncate text-xs text-neutral-500">{b.weapon}</div>}
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-neutral-800 tabular-nums">{b.energy}</div>
                  <div className="text-[11px] text-neutral-400">{b.energyNote ?? '共效'}</div>
                </div>
              </div>
            ))}
          </div>
          {team.buildNote && (
            <p className="mt-3 border-t border-neutral-100 pt-3 text-[13px] leading-6 text-neutral-500">{team.buildNote}</p>
          )}
        </Section>
        <div className="pt-1">
          <Button asChild variant="outline" className="h-10 sm:h-8">
            <Link to={`/team/${team.id}`}>
              <ArrowLeft data-icon="inline-start" />
              上一页：手法
            </Link>
          </Button>
        </div>
      </div>
      <div className="hidden pt-1 lg:block">
        <Toc />
      </div>
    </div>
  )
}

export function TeamPage() {
  const { id } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const team = getTeam(id)
  const view: View = /\/notes\/?$/.test(pathname) ? 'notes' : 'guide'
  const [progress, setProgress] = useState<Progress>({ startup: [], cycle: [] })

  const toggle = useCallback((axis: AxisKey, i: number) => {
    setProgress((p) => ({
      ...p,
      [axis]: p[axis].includes(i) ? p[axis].filter((x) => x !== i) : [...p[axis], i],
    }))
  }, [])
  const reset = useCallback((axis: AxisKey) => setProgress((p) => ({ ...p, [axis]: [] })), [])

  // ← / → 切换「手法 | 说明」
  useEffect(() => {
    if (!team) return
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (e.key === 'ArrowRight' && view === 'guide') navigate(`/team/${team.id}/notes`)
      else if (e.key === 'ArrowLeft' && view === 'notes') navigate(`/team/${team.id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, team, view])

  if (!team) return <Navigate to="/" replace />
  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6">
      <TeamBar team={team} />
      <div key={view} className="pt-1 animate-in duration-150 fade-in" data-view={view}>
        {view === 'guide' ? (
          <GuideView team={team} progress={progress} toggle={toggle} reset={reset} />
        ) : (
          <NotesView team={team} />
        )}
      </div>
    </main>
  )
}
