import { cn } from '@/lib/utils'

/** 站点标志：潮汐波纹 + 共鸣弧，与 favicon 同源 */
export function SiteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <rect width="64" height="64" rx="15" fill="#EC7A30" />
      <path d="M21 30a11 11 0 0 1 22 0" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M11 41.5q5.25-8 10.5 0t10.5 0 10.5 0 10.5 0"
        fill="none"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
