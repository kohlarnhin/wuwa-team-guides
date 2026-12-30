import type { CSSProperties } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Gauge,
  Keyboard,
  Lightbulb,
  Target,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CharAvatar } from "@/components/CharAvatar";
import { PortraitCrop } from "@/components/PortraitCrop";
import { RotationPanel } from "@/components/RotationPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { characters } from "@/data/characters";
import { legend } from "@/data/legend";
import { getTeam } from "@/data/teams";
import type { Team } from "@/data/types";

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-500">
      {legend.map((l) => (
        <span key={l.key} className="flex items-center gap-1.5">
          <kbd className="rounded-md border border-neutral-200 bg-white px-1.5 py-px font-sans text-[11px] font-semibold text-neutral-700 shadow-xs">
            {l.key}
          </kbd>
          {l.desc}
        </span>
      ))}
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded-full ring-2 ring-emerald-500 ring-offset-1" />
        变奏入场
      </span>
    </div>
  );
}

function Tips({ team }: { team: Team }) {
  return (
    <div className="border-t border-neutral-100 px-5 py-3">
      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
        <Keyboard className="size-3.5 text-primary" />
        按键小提示
      </div>
      <ul className="grid gap-x-4 gap-y-1 text-xs leading-relaxed text-neutral-600 xl:grid-cols-2">
        {team.tips.map((t) => (
          <li key={t} className="flex gap-1.5">
            <span className="mt-[7px] size-1 shrink-0 rounded-full bg-neutral-300" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hero({ team }: { team: Team }) {
  const [a, b, c] = team.members;
  const glow = (id: typeof a, x: string) =>
    `radial-gradient(40% 90% at ${x} 40%, color-mix(in oklch, ${characters[id].color} 16%, transparent), transparent)`;
  return (
    <section className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-sm">
      <div className="bg-dots absolute inset-0 opacity-50" />
      <div
        className="absolute inset-y-0 right-0 w-[760px] max-w-full [mask-image:linear-gradient(to_right,transparent,black_35%)]"
        style={{
          background: [glow(b, "20%"), glow(a, "55%"), glow(c, "88%")].join(
            ",",
          ),
        }}
      />
      <div className="relative flex items-stretch justify-between gap-4">
        <div className="flex min-w-0 flex-col justify-center gap-2 px-5 py-3 sm:px-6">
          <Button
            asChild
            variant="ghost"
            size="xs"
            className="-ml-2 w-fit text-neutral-500"
          >
            <Link to="/">
              <ArrowLeft data-icon="inline-start" />
              全部配队
            </Link>
          </Button>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
              {team.name}
            </h1>
            <div className="flex -space-x-1.5">
              {team.members.map((m) => (
                <CharAvatar key={m} char={m} size="sm" />
              ))}
            </div>
          </div>
          <p className="text-sm text-neutral-500">{team.tagline}</p>
          <div className="flex flex-wrap gap-2">
            {team.stats.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white/80 px-2.5 py-1 text-xs"
              >
                <span className="text-neutral-400">{s.label}</span>
                <span className="font-medium text-neutral-800">{s.value}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="hidden h-[136px] shrink-0 items-end pr-4 md:flex">
          <PortraitCrop
            char={b}
            width={520}
            faceTop={50}
            className="h-full w-36"
          />
          <PortraitCrop
            char={a}
            width={560}
            faceTop={46}
            className="z-10 -mx-7 h-full w-40"
          />
          <PortraitCrop
            char={c}
            width={520}
            faceTop={64}
            className="h-full w-36"
          />
        </div>
      </div>
    </section>
  );
}

function BuildCard({ team }: { team: Team }) {
  return (
    <Card className="gap-3 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Gauge className="size-4 text-primary" />
          练度 / 共效
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {team.builds.map((b) => {
          const c = characters[b.char];
          return (
            <div
              key={b.char}
              className="flex items-center gap-3"
              style={{ "--char": c.color } as CSSProperties}
            >
              <CharAvatar char={b.char} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-neutral-800">{c.name}</span>
                  <Badge variant="secondary" className="h-5 text-neutral-600">
                    {b.chain}
                  </Badge>
                </div>
                <div className="truncate text-xs text-neutral-500">
                  {b.weapon ?? "—"}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-neutral-800 tabular-nums">
                  {b.energy}
                </div>
                <div className="text-[11px] text-neutral-400">
                  {b.energyNote ?? "共效"}
                </div>
              </div>
            </div>
          );
        })}
        <Separator />
        {team.buildNote && (
          <p className="text-xs text-neutral-500">{team.buildNote}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function TeamPage() {
  const { id } = useParams();
  const team = getTeam(id);
  if (!team) return <Navigate to="/" replace />;

  const panels = {
    startup: <RotationPanel rotation={team.startup} className="h-full" />,
    cycle: (
      <RotationPanel rotation={team.cycle} accent="约25秒" className="h-full">
        <Tips team={team} />
      </RotationPanel>
    ),
  };

  return (
    <main className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <div className="mt-3">
        <Hero team={team} />
      </div>

      <section className="mt-3">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-neutral-800">手法速查</h2>
          <Legend />
        </div>
        {/* 桌面：左右两栏一屏看完 */}
        <div className="hidden items-stretch gap-4 lg:grid lg:grid-cols-2">
          {panels.startup}
          {panels.cycle}
        </div>
        {/* 移动端：切换查看 */}
        <Tabs defaultValue="startup" className="lg:hidden">
          <TabsList className="w-full">
            <TabsTrigger value="startup">启动轴</TabsTrigger>
            <TabsTrigger value="cycle">循环轴</TabsTrigger>
          </TabsList>
          <TabsContent value="startup">{panels.startup}</TabsContent>
          <TabsContent value="cycle">{panels.cycle}</TabsContent>
        </Tabs>
      </section>

      <section className="mt-8 grid items-start gap-4 lg:grid-cols-3">
        <Card className="gap-3 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="size-4 text-primary" />
              为什么这么打
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {team.reasons.map((r, i) => (
              <div key={r.title} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-[11px] font-semibold text-neutral-500 tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <div className="text-sm font-medium text-neutral-800">
                    {r.title}
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">
                    {r.body}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="gap-3 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="size-4 text-primary" />
                常见错误
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {team.mistakes.map((m) => (
                  <li
                    key={m}
                    className="flex gap-2 text-[13px] leading-relaxed text-neutral-600"
                  >
                    <span className="mt-[3px] flex size-4 shrink-0 items-center justify-center rounded-full bg-red-50 text-[10px] font-bold text-red-500">
                      ×
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="gap-3 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="size-4 text-primary" />
                关于 5R
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <ul className="flex flex-col gap-1.5">
                {team.fiveR.conditions.map((c) => (
                  <li
                    key={c}
                    className="flex gap-2 text-[13px] text-neutral-600"
                  >
                    <span className="mt-[7px] size-1 shrink-0 rounded-full bg-neutral-400" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-500">
                {team.fiveR.note}
              </p>
            </CardContent>
          </Card>

          <BuildCard team={team} />
        </div>
      </section>
    </main>
  );
}
