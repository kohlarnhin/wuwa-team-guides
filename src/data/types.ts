/** 角色 id，对应 public/img 下的素材文件名前缀 */
export type CharId = 'aemeath' | 'lynae' | 'mornye'

/** 有技能图标的按键：A=普攻 E=共鸣技能 R=共鸣解放 F=谐度破坏(处决) */
export type SkillKey = 'A' | 'E' | 'R' | 'F'

export interface Character {
  id: CharId
  name: string
  /** 角色主题色（CSS 颜色），只用于描边、小点等点缀 */
  color: string
  avatar: string
  portrait: string
  icons: Record<SkillKey | 'circuit' | 'intro' | 'outro', string>
  /** 立绘中脸部中心的相对坐标（0–1）与展示缩放，用于裁切 hero */
  face: { x: number; y: number; scale: number }
}

interface TokenBase {
  /** 鼠标悬停显示的完整说明 */
  hint?: string
  /** true 表示与上一个键同时/穿插（用 + 连接），否则用箭头 */
  with?: boolean
}

/**
 * 轴上的一个元素。注意：延奏不是按键，不要建模成 token；
 * 每一行以最后一个真实按键结束，下一行即代表切人。
 */
export type Token =
  | (TokenBase & {
      t: 'key'
      key: SkillKey
      /** 长按（重击A） */
      hold?: boolean
      /** 强化形态（如强化E） */
      enhanced?: boolean
      /** 图标下方的小字 */
      label?: string
      /** 连按次数 */
      times?: number
    })
  | (TokenBase & { t: 'echo'; label?: string }) // Q 声骸技能
  | (TokenBase & { t: 'jump'; times: number; label?: string })
  | (TokenBase & { t: 'wait'; text: string }) // 时机条件，不是按键
  | (TokenBase & { t: 'goto'; text: string }) // 流程跳转

export interface Step {
  char: CharId
  /** 变奏入场 */
  intro?: boolean
  tokens: Token[]
  note?: string
}

export interface Rotation {
  title: string
  subtitle?: string
  steps: Step[]
  /** 末尾回到哪里，如「回到爱弥斯」 */
  loopBack?: string
  footer?: string
}

export interface MemberBuild {
  char: CharId
  chain: string
  weapon?: string
  energy: string
  energyNote?: string
}

export interface Reason {
  title: string
  body: string
}

export interface Team {
  id: string
  name: string
  nickname: string
  tagline: string
  members: CharId[]
  tags: string[]
  stats: { label: string; value: string }[]
  builds: MemberBuild[]
  buildNote?: string
  startup: Rotation
  cycle: Rotation
  tips: string[]
  reasons: Reason[]
  mistakes: string[]
  fiveR: { conditions: string[]; note: string }
  updatedAt: string
}

