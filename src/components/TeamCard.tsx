import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { characters } from '@/data/characters'
import type { Team } from '@/data/types'
import { CharAvatar } from './CharAvatar'

export function TeamCard({ team }: { team: Team }) {
  const names = team.members.map((m) => characters[m].name).join(' · ')
  return (
    <Link
      to={`/team/${team.id}`}
      data-testid="team-card"
      aria-label={`${team.name}：${names}，${team.tagline}`}
      className="group block rounded-xl border border-neutral-200 bg-white p-5 shadow-xs transition-[border-color,box-shadow,transform,background-color] duration-150 outline-none hover:-translate-y-px hover:border-neutral-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:bg-neutral-50 active:shadow-xs"
    >
      <div className="flex -space-x-2">
        {team.members.map((m) => (
          <CharAvatar key={m} char={m} size="lg" className="ring-2 ring-white" />
        ))}
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight text-neutral-900">{team.name}</h3>
      <p className="mt-1 text-sm text-neutral-500">{names}</p>
      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-[13px]">
        <span className="text-neutral-600">{team.tagline}</span>
        <span className="flex items-center gap-1 font-medium text-primary">
          查看
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
