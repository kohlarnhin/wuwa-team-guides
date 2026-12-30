import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { characters } from '@/data/characters'
import type { Team } from '@/data/types'
import { PortraitCrop } from './PortraitCrop'

export function TeamCard({ team }: { team: Team }) {
  return (
    <Card className="group gap-0 overflow-hidden py-0 shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/team/${team.id}`} className="relative block h-52 overflow-hidden bg-neutral-50">
        <div className="bg-dots absolute inset-0 opacity-70" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(60% 80% at 20% 30%, color-mix(in oklch, ${characters[team.members[1]].color} 18%, transparent), transparent),
              radial-gradient(60% 80% at 55% 20%, color-mix(in oklch, ${characters[team.members[0]].color} 18%, transparent), transparent),
              radial-gradient(60% 80% at 90% 40%, color-mix(in oklch, ${characters[team.members[2]].color} 18%, transparent), transparent)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 flex h-full items-end justify-center">
          {[team.members[1], team.members[0], team.members[2]].map((m, i) => (
            <PortraitCrop
              key={m}
              char={m}
              width={i === 1 ? 560 : 500}
              faceTop={i === 1 ? 70 : 82}
              className={i === 1 ? 'z-10 -mx-6 h-full w-44' : 'h-full w-40'}
            />
          ))}
        </div>
      </Link>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-neutral-900">{team.name}</h3>
            <p className="mt-0.5 text-sm text-neutral-500">{team.tagline}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {team.members.map((m) => (
            <Badge key={m} variant="outline" className="gap-1.5 border-neutral-200 bg-white pl-1 text-neutral-700">
              <img src={characters[m].avatar} alt="" className="size-4 rounded-full" />
              {characters[m].name}
            </Badge>
          ))}
          {team.tags.map((t) => (
            <Badge key={t} variant="secondary" className="text-neutral-600">
              {t}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-neutral-400">更新于 {team.updatedAt}</span>
          <Button asChild size="sm">
            <Link to={`/team/${team.id}`}>
              查看手法
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  )
}
