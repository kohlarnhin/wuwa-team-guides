import { Link } from 'react-router-dom'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/70 bg-white">
      <div className="mx-auto flex h-13 max-w-[1400px] items-center px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md border border-neutral-200 bg-white">
            <span className="size-2 rounded-full bg-primary" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-neutral-900">鸣潮配队手法</span>
        </Link>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-neutral-200/70">
      <div className="mx-auto max-w-[1400px] px-4 py-6 text-xs leading-relaxed text-neutral-400 sm:px-6">
        角色头像与技能图标来自 BWIKI 鸣潮 WIKI，版权归库洛游戏所有，仅用于攻略学习交流。
      </div>
    </footer>
  )
}
