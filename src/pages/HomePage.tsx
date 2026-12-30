import { BookOpen, Layers, Timer } from 'lucide-react'
import { PortraitCrop } from '@/components/PortraitCrop'
import { TeamCard } from '@/components/TeamCard'
import { teams } from '@/data/teams'

export function HomePage() {
  return (
    <main className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-sm">
        <div className="bg-dots absolute inset-0 opacity-60" />
        <div className="absolute -top-24 right-10 size-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div className="px-6 py-10 sm:px-10 md:py-14">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-xs text-neutral-500">
              <span className="size-1.5 rounded-full bg-primary" />
              鸣潮 · 配队手法库
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              把配队轴，压成一屏速查
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-neutral-500">
              启动轴、循环轴、每一步按什么键、为什么这么按。打开就能照着打，不用再翻视频找时间点。
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-neutral-600">
              <span className="flex items-center gap-1.5"><Timer className="size-4 text-primary" />启动 + 循环一屏看完</span>
              <span className="flex items-center gap-1.5"><Layers className="size-4 text-primary" />游戏内技能图标</span>
              <span className="flex items-center gap-1.5"><BookOpen className="size-4 text-primary" />附原理与常见错误</span>
            </div>
          </div>
          <div className="hidden h-[300px] items-end pr-6 md:flex">
            <PortraitCrop char="lynae" width={720} faceTop={96} className="h-full w-48" />
            <PortraitCrop char="aemeath" width={800} faceTop={80} className="z-10 -mx-10 h-full w-56" />
            <PortraitCrop char="mornye" width={720} faceTop={110} className="h-full w-48" />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900">全部配队</h2>
            <p className="mt-1 text-sm text-neutral-500">共 {teams.length} 套，持续补充中</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((t) => (
            <TeamCard key={t.id} team={t} />
          ))}
          <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-white/50 p-6 text-center">
            <span className="text-sm font-medium text-neutral-600">更多配队整理中</span>
            <span className="mt-1 text-xs text-neutral-400">新配队会按同样格式加入</span>
          </div>
        </div>
      </section>
    </main>
  )
}

