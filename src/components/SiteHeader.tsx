import { Link, NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-[1400px] items-center gap-6 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="relative flex size-6 items-center justify-center rounded-lg border border-neutral-200 bg-white shadow-xs">
            <span className="size-2 rounded-full bg-primary" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-neutral-900">鸣潮配队手法</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                'rounded-md px-2.5 py-1 text-neutral-500 transition-colors hover:text-neutral-900',
                isActive && 'text-neutral-900',
              )
            }
          >
            配队库
          </NavLink>
        </nav>
        <span className="ml-auto hidden text-xs text-neutral-400 sm:block">Wuthering Waves · 手法速查</span>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-neutral-200/70">
      <div className="mx-auto max-w-[1400px] px-4 py-6 text-xs leading-relaxed text-neutral-400 sm:px-6">
        角色立绘与技能图标来自 BWIKI 鸣潮 WIKI，版权归库洛游戏所有，仅用于攻略学习交流。
      </div>
    </footer>
  )
}

