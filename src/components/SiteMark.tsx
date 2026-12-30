import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

/** 站点标志：鸣潮「共鸣声痕」黑色图形，透明底，与站点图标同源（public/mark-96.png） */
export function SiteMark({ className }: { className?: string }) {
  return (
    <img
      src={asset('mark-96.png')}
      alt=""
      aria-hidden="true"
      width={96}
      height={96}
      draggable={false}
      className={cn('size-9 shrink-0 select-none object-contain', className)}
    />
  )
}
