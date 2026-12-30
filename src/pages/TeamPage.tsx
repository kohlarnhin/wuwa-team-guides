import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { CharAvatar } from '@/components/CharAvatar'
import { RotationPanel } from '@/components/RotationPanel'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { characters } from '@/data/characters'
import { legend } from '@/data/legend'
import { getTeam } from '@/data/teams'
import type { Team } from '@/data/types'
import { cn } from '@/lib/utils'

type View = 'guide' | 'notes'

function Segmented({ team }: { team: Team }) {
  const item = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex-1 rounded-md px-3.5 py-1 text-center text-sm transition-colors sm:flex-none',
      isActive ? 'bg-white font-medium text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-800',
    )
  return (
    <nav aria-label="页面切换" className="flex w-full shrink-0 rounded-lg bg-neutral-100 p-0.5 sm:inline-flex sm:w-auto">
      <NavLink to={`/team/${team.id}`} end className={item}>
        手法
      </NavLink>
      <NavLink to={`/team/${team.id}/notes`} className={item}>
        说明
      </NavLink>
    </nav>
  )
}

function TeamHeader({ team }: { team: Team }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 pb-3">
      <Button asChild variant="ghost" size="icon-sm" className="-ml-2 text-neutral-500">
        <Link to="/" aria-label="返回全部配队">
          <ArrowLeft />
        </Link>
      </Button>
      <div className="flex -space-x-1.5">
        {team.members.map((m) => (
          <CharAvatar key={m} char={m} size="sm" className="ring-2 ring-white" />
        ))}
      </div>
      <h1 className="text-xl font-semibold tracking-tight text-neutral-900">{team.name}</h1>
      <span className="hidden text-sm text-neutral-500 sm:inline">{team.tagline}</span>
      <div className="w-full sm:ml-auto sm:w-auto">
        <Segmented team={team} />
      </div>
    </div>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-neutral-500">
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
    </div>
  )
}

function BuildStrip({ team }: { team: Team }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 shadow-xs">
      <span className="text-xs font-medium text-neutral-500">本攻略基于练度</span>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {team.builds.map((b) => (
          <div key={b.char} className="flex items-center gap-2 text-sm">
            <CharAvatar char={b.char} size="sm" />
            <span className="font-medium text-neutral-800">{characters[b.char].name}</span>
            <span className="text-neutral-600">{b.summary}</span>
            <span className="text-xs text-neutral-400">
              共效 <span className="text-neutral-600 tabular-nums">{b.energy}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="xl:ml-auto">
        <Legend />
      </div>
    </div>
  )
}

function GuideView({ team }: { team: Team }) {
  const startup = <RotationPanel rotation={team.startup} className="h-full" />
  const cycle = <RotationPanel rotation={team.cycle} className="h-full" />
  return (
    <>
      <BuildStrip team={team} />
      <div className="mt-3 hidden items-stretch gap-4 lg:grid lg:grid-cols-2">
        {startup}
        {cycle}
      </div>
      <Tabs defaultValue="startup" className="mt-3 lg:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="startup">启动轴</TabsTrigger>
          <TabsTrigger value="cycle">循环轴</TabsTrigger>
        </TabsList>
        <TabsContent value="startup">{startup}</TabsContent>
        <TabsContent value="cycle">{cycle}</TabsContent>
      </Tabs>
      <div className="mt-3 flex justify-end">
        <Button asChild variant="outline" size="sm">
          <Link to={`/team/${team.id}/notes`}>
            下一页：说明与注意点
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </>
  )
}

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={cn('gap-3 shadow-xs', className)}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-[13px] leading-relaxed text-neutral-600">
          <span className="mt-[9px] size-1 shrink-0 rounded-full bg-neutral-300" />
          {t}
        </li>
      ))}
    </ul>
  )
}

function NotesView({ team }: { team: Team }) {
  return (
    <>
      <div className="grid items-start gap-4 lg:grid-cols-3" data-testid="notes-view">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Section title="按键提示">
            <Bullets items={team.tips} />
          </Section>
          <Section title="原理">
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {team.reasons.map((r, i) => (
                <div key={r.title} className="flex gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-[11px] font-semibold text-neutral-500 tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-neutral-800">{r.title}</div>
                    <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">{r.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
        <div className="flex flex-col gap-4">
          <Section title="常见错误">
            <ul className="flex flex-col gap-1.5">
              {team.mistakes.map((m) => (
                <li key={m} className="flex gap-2 text-[13px] leading-relaxed text-neutral-600">
                  <span className="shrink-0 text-neutral-400">×</span>
                  {m}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="关于 5R">
            <Bullets items={team.fiveR.conditions} />
            {team.fiveR.note && <p className="mt-2 text-xs text-neutral-500">{team.fiveR.note}</p>}
          </Section>
          <Section title="推荐练度">
            <div className="flex flex-col gap-3">
              {team.builds.map((b) => (
                <div key={b.char} className="flex items-center gap-3">
                  <CharAvatar char={b.char} size="sm" />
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
              {team.buildNote && <p className="border-t border-neutral-100 pt-3 text-xs text-neutral-500">{team.buildNote}</p>}
            </div>
          </Section>
        </div>
      </div>
      <div className="mt-4">
        <Button asChild variant="outline" size="sm">
          <Link to={`/team/${team.id}`}>
            <ArrowLeft data-icon="inline-start" />
            上一页：手法
          </Link>
        </Button>
      </div>
    </>
  )
}

export function TeamPage({ view }: { view: View }) {
  const { id } = useParams()
  const team = getTeam(id)
  if (!team) return <Navigate to="/" replace />
  return (
    <main className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <TeamHeader team={team} />
      {view === 'guide' ? <GuideView team={team} /> : <NotesView team={team} />}
    </main>
  )
}
