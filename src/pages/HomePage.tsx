import { SiteMark } from '@/components/SiteMark'
import { TeamCard } from '@/components/TeamCard'
import { teams } from '@/data/teams'

export function HomePage() {
  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6">
      <header className="flex items-center gap-3.5 pt-10 pb-7 sm:pt-16 sm:pb-9">
        <SiteMark className="size-11 sm:size-12" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-[28px]">鸣潮配队手法</h1>
          <p className="mt-1 text-[15px] text-neutral-500">常用配队的启动轴、循环轴与按键说明，照着打就行。</p>
        </div>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {teams.map((t) => (
          <TeamCard key={t.id} team={t} />
        ))}
        <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 p-5 text-center">
          <span className="text-sm text-neutral-400">更多配队整理中</span>
        </div>
      </div>
    </main>
  )
}
