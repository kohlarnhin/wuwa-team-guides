import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

/** 站点标志：黑色共鸣声痕，透明底直接放在浅色页面上（public/mark-black.png） */
export function SiteMark({ className }: { className?: string }) {
  return (
    <img
      src={asset('mark-black.png')}
      alt=""
      aria-hidden="true"
      width={192}
      height={192}
      draggable={false}
      className={cn('size-11 shrink-0 select-none object-contain sm:size-14', className)}
    />
  )
}
