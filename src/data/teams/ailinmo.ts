import type { Team } from '../types'

export const ailinmo: Team = {
  id: 'ailinmo',
  name: '爱琳莫 · 震谐队',
  nickname: '爱琳莫',
  tagline: '约25秒一轮 · 稳定4R',
  members: ['aemeath', 'lynae', 'mornye'],
  builds: [
    { char: 'aemeath', summary: '6链+专武', chain: '6链', weapon: '专武「永远的启明星」', energy: '115' },
    { char: 'lynae', summary: '2链无专武', chain: '2链', weapon: '无专武', energy: '125–130' },
    { char: 'mornye', summary: '1链', chain: '1链', energy: '260' },
  ],
  buildNote: '本攻略基于练度：爱弥斯6链+专武、琳奈2链无专武、莫宁1链。共效为参考值；约25秒一轮，矩阵2分钟稳定4R。',
  startup: {
    title: '启动轴',
    subtitle: '莫宁起手 → 琳奈 → 爱弥斯',
    steps: [
      {
        char: 'mornye',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '地面AAA', hint: '地面普攻三下' },
          { t: 'key', key: 'A', hold: true, label: '重击升空', hint: '长按A重击升空' },
          { t: 'key', key: 'A', times: 3, label: '空中AAA', hint: '空中普攻三下' },
          { t: 'key', key: 'E', hint: '已在空中，按E没问题' },
          { t: 'key', key: 'A', hold: true, label: '空中重击' },
          { t: 'key', key: 'R' },
          { t: 'echo' },
        ],
      },
      {
        char: 'lynae',
        intro: true,
        tokens: [
          { t: 'key', key: 'R' },
          { t: 'key', key: 'E' },
          { t: 'key', key: 'A', hold: true, label: '三级蓄力', hint: '长按A蓄到三级' },
          { t: 'echo', hint: '蓄力只给100流光，跳三次要120，Q补足' },
          { t: 'key', key: 'A', label: '重击出手', hint: '松开打出重击' },
          { t: 'jump', times: 3 },
          { t: 'key', key: 'A', label: '下砸' },
        ],
      },
      {
        char: 'aemeath',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '人形A2–4', hint: '人形普攻第2–4段' },
          { t: 'key', key: 'F', label: '处决', hint: '谐度破坏（处决）' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '一段R', hint: '一段大招' },
          { t: 'key', key: 'E', enhanced: true, label: '机兵强化E', hint: '机兵强化技能' },
        ],
      },
      {
        char: 'aemeath',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '人形A2–4', hint: '人形普攻第2–4段' },
          { t: 'key', key: 'E', enhanced: true, label: '人形强化E', hint: '人形强化技能' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '强化重击', hint: '机兵强化重击A' },
          { t: 'key', key: 'R', label: '二段R', hint: '二段大招' },
          { t: 'key', key: 'E', label: '变身机兵', hint: '技能变身机兵' },
          { t: 'key', key: 'A', times: 2, label: '机兵A2–3', hint: '机兵普攻第2–3段' },
          { t: 'key', key: 'E', label: '启明之音', hint: '技能：启明之音' },
          { t: 'goto', text: '进入循环轴' },
        ],
      },
    ],
  },
  cycle: {
    title: '循环轴',
    subtitle: '约25秒一轮',
    steps: [
      {
        char: 'mornye',
        intro: true,
        note: '已在空中',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '空中AAA', hint: '变奏入场在空中，普攻三下' },
          { t: 'key', key: 'E', hint: '已在空中，按E没问题' },
          { t: 'key', key: 'A', hold: true, label: '空中重击' },
          { t: 'key', key: 'R' },
          { t: 'echo' },
        ],
      },
      {
        char: 'lynae',
        intro: true,
        tokens: [
          { t: 'key', key: 'R' },
          { t: 'key', key: 'E' },
          { t: 'key', key: 'A', hold: true, label: '三级蓄力', hint: '长按A蓄到三级' },
          { t: 'echo', hint: '蓄力只给100流光，跳三次要120，Q补足' },
          { t: 'key', key: 'A', label: '重击出手', hint: '松开打出重击' },
          { t: 'jump', times: 3 },
          { t: 'key', key: 'A', label: '下砸' },
        ],
      },
      {
        char: 'aemeath',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '人形A2–4', hint: '人形普攻第2–4段' },
          { t: 'key', key: 'F', label: '处决', hint: '谐度破坏（处决）' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '一段R', hint: '一段大招' },
          { t: 'key', key: 'E', enhanced: true, label: '机兵强化E', hint: '机兵强化技能' },
        ],
      },
      {
        char: 'aemeath',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '人形A2–4', hint: '人形普攻第2–4段' },
          { t: 'key', key: 'A', label: '人形A1', hint: '人形普攻第1段' },
          { t: 'key', key: 'E', enhanced: true, label: '人形强化E', hint: '人形强化技能' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '强化重击', hint: '机兵强化重击A' },
          { t: 'key', key: 'R', label: '二段R', hint: '二段大招' },
          { t: 'key', key: 'E', label: '变身机兵', hint: '技能变身机兵' },
          { t: 'key', key: 'A', times: 2, label: '机兵A2–3', hint: '机兵普攻第2–3段' },
          { t: 'key', key: 'E', label: '启明之音', hint: '技能：启明之音' },
        ],
      },
    ],
    loopBack: '回到莫宁',
    footer: '循环比启动多一下人形A1，接在第二段人形A2–4之后',
  },
  tips: [
    '盯E图标，变成强化E就按',
    '莫宁升空后先空中AAA，再E和空中重击',
    '1链莫宁升空后一次反演+E+R协奏就满（0链需两次反演）',
    '怪没落地先别按F',
    '琳奈三级蓄力后点Q补流光，再重击出手跳三次',
  ],
  reasons: [
    { title: '处决要在强化E前', body: '每个响应角色给强化E震谐倍率+0.4，满队+1.2。' },
    { title: '一段R放在处决和机兵强化E之间', body: '一段R开启星屑共振，让强化E打满10段震谐。' },
    { title: '1链莫宁', body: '观测标记增伤40%持续20秒，不需谐度破坏触发；0链只有8秒。' },
    {
      title: '琳奈三级蓄力后点Q',
      body: '蓄力只给100流光，跳三次要120，Q补足。海维夏是脱手声骸，延奏后15秒内下一位变奏角色全属性伤害+10%。',
    },
    {
      title: '莫宁升空前地面E不建议',
      body: '没格挡到攻击不涨回路，还会吃掉武器20秒一次的放技能回协奏；升空后按E没问题。',
    },
  ],
  mistakes: [
    '处决放在强化E之后',
    '处决后拖太久才放一段R',
    '循环里漏掉人形A1',
    '琳奈忘记点Q导致跳不满三次',
    '二段R后忘记变身机兵打完启明之音',
    '把地面E当莫宁起手',
  ],
  fiveR: {
    conditions: ['首个R2需在19秒内', '爱弥斯1链、琳奈1链、莫宁3链', '共效较高：爱弥斯120–125+，琳奈130+'],
  },
  updatedAt: '2026-12-30',
}


