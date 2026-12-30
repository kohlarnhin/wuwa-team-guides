import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

/** 站点标志：App 图标式方块（近黑圆角底 + 白色共鸣声痕，public/mark-tile.png） */
export function SiteMark({ className }: { className?: string }) {
  return (
    <img
      src={asset('mark-tile.png')}
      alt=""
      aria-hidden="true"
      width={192}
      height={192}
      draggable={false}
      className={cn('size-10 shrink-0 select-none rounded-[22%] object-contain shadow-sm sm:size-12', className)}
    />
  )
}
