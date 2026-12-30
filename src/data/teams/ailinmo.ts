import type { Team } from '../types'

export const ailinmo: Team = {
  id: 'ailinmo',
  name: '爱琳莫 · 震谐队',
  nickname: '爱琳莫',
  tagline: '爱弥斯 + 琳奈 + 莫宁，约 25 秒一轮的震谐循环',
  members: ['aemeath', 'lynae', 'mornye'],
  tags: ['震谐', '矩阵', '4R'],
  stats: [
    { label: '一轮', value: '约25秒' },
    { label: '矩阵', value: '2分钟稳定4R' },
    { label: '练度', value: '6+1 · 2+0 · 1链' },
  ],
  builds: [
    { char: 'aemeath', chain: '6链', weapon: '专武「永远的启明星」', energy: '115', energyNote: '5R需120+' },
    { char: 'lynae', chain: '2链', weapon: '无专武', energy: '125–130', energyNote: '无专武' },
    { char: 'mornye', chain: '1链', energy: '260' },
  ],
  buildNote: '共效为参考值。约25秒一轮，矩阵2分钟稳定4R。',
  startup: {
    title: '启动轴',
    subtitle: '脱战4秒后开；不行就从莫宁 AAA 起',
    steps: [
      {
        char: 'aemeath',
        tokens: [
          { t: 'key', key: 'A', hold: true, label: '重击', hint: '重击A（长按左键）：同步率满100 / 敌人身上斩击特效出现即切' },
        ],
        note: '同步率满100 / 敌人身上斩击特效出现即切',
      },
      {
        char: 'lynae',
        tokens: [{ t: 'key', key: 'E', label: '点按', hint: 'E 共鸣技能：点按' }],
      },
      {
        char: 'mornye',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: 'A A A', hint: '普攻三下' },
          { t: 'key', key: 'A', hold: true, label: '升空', hint: '重击A升空' },
          { t: 'key', key: 'R', label: '满能量', hint: '能量满先R，防止溢出' },
          { t: 'key', key: 'E', hint: 'E 共鸣技能' },
          { t: 'key', key: 'A', hold: true, label: '反演', hint: '长按A自动反演' },
          { t: 'wait', text: '反演伤害跳出' },
          { t: 'echo', hint: '反演伤害跳出后再按 Q 声骸技能' },
        ],
      },
      {
        char: 'lynae',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', hint: 'E 共鸣技能' },
          { t: 'key', key: 'R', label: '预按重击', hint: 'R 共鸣解放：动画中预按重击A' },
          { t: 'key', key: 'A', hold: true, label: '蓄力', hint: '重击A蓄力' },
          { t: 'echo', with: true, label: '蓄力时点', hint: '重击A蓄力时点 Q：蓄力只给100流光，跳三次要120' },
          { t: 'jump', times: 3, hint: '跳三次' },
          { t: 'key', key: 'A', label: '下砸', hint: 'A 下砸' },
        ],
      },
      {
        char: 'aemeath',
        intro: true,
        tokens: [{ t: 'goto', text: '进入循环轴' }],
      },
    ],
  },
  cycle: {
    title: '循环轴',
    subtitle: '约25秒一轮',
    steps: [
      {
        char: 'aemeath',
        intro: true,
        tokens: [
          { t: 'key', key: 'F', label: 'F', hint: 'F 谐度破坏：必须在第一个强化E之前' },
          { t: 'key', key: 'A', times: 2, label: 'A3+A4', hint: 'A3+A4：接着F点两下左键' },
          { t: 'key', key: 'R', label: 'R1', hint: 'R1：A4 后5秒内释放，开启星屑共振' },
          { t: 'key', key: 'E', enhanced: true, label: '强化E', hint: '强化E：盯E图标，变成强化E就按' },
          { t: 'key', key: 'A', hold: true, label: '重击', hint: '重击A（长按左键）' },
          { t: 'key', key: 'A', times: 2, label: 'A3+A4', hint: 'A3+A4：接着重击A点两下左键' },
          { t: 'key', key: 'E', enhanced: true, label: '强化E', hint: '强化E' },
          { t: 'key', key: 'A', hold: true, label: '重击', hint: '重击A（长按左键）' },
          { t: 'echo', hint: 'Q 声骸技能' },
          { t: 'key', key: 'R', label: 'R2', hint: 'R2' },
        ],
      },
      {
        char: 'mornye',
        intro: true,
        note: '已在空中',
        tokens: [
          { t: 'key', key: 'E', hint: 'E 共鸣技能（已在空中，按E没问题）' },
          { t: 'key', key: 'A', hold: true, label: '反演', hint: '长按A自动反演' },
          { t: 'wait', text: '反演伤害后' },
          { t: 'key', key: 'R', hint: '反演伤害跳出后再 R，别打断' },
          { t: 'echo', hint: 'Q 声骸技能' },
        ],
      },
      {
        char: 'lynae',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', hint: 'E 共鸣技能' },
          { t: 'key', key: 'R', label: '预按重击', hint: 'R 共鸣解放：预按重击A' },
          { t: 'key', key: 'A', hold: true, label: '蓄力', hint: '重击A蓄力' },
          { t: 'echo', with: true, label: '蓄力时点', hint: '重击A蓄力时点 Q' },
          { t: 'jump', times: 3, hint: '跳三次' },
          { t: 'key', key: 'A', label: 'A', hint: 'A' },
        ],
      },
    ],
    loopBack: '回到爱弥斯',
    footer: 'F 必须在第一个强化E之前；A4 后5秒内接 R1 → 强化E',
  },
  tips: [
    'A3+A4 = 接着F或重击A点两下左键',
    '盯E图标，变成强化E就按',
    '莫宁满能量升空后可先R',
    '1链莫宁升空后一次反演+E+R协奏就满（0链需两次反演）',
    '怪没落地先别按F',
  ],
  reasons: [
    { title: 'F 要在第一个强化E前', body: '每个响应角色给强化E震谐倍率+0.4，满队+1.2。' },
    { title: 'R1 放在 A4 和强化E之间', body: '强化E须在A4后5秒内释放；R1开启星屑共振，让强化E打满10段震谐。' },
    { title: 'F 放循环开头', body: '偏谐值没满就先A3+A4，但仍在第一个强化E之前。' },
    { title: '1链莫宁', body: '观测标记增伤40%持续20秒，不需谐度破坏触发；0链只有8秒。' },
    {
      title: '1链小爱：重击A起手',
      body: '脱战4秒获得即刻响应·辉芒，重击二段蓄力给100同步率——所以用重击A起手。3+1和6+1按键相同，只有1链改变起手。',
    },
    {
      title: '琳奈蓄力时点Q',
      body: '蓄力只给100流光，跳三次要120，Q补足。海维夏是脱手声骸，延奏后15秒内下一位变奏角色全属性伤害+10%。',
    },
    {
      title: '莫宁升空前地面E不建议',
      body: '没格挡到攻击不涨回路，还会吃掉武器20秒一次的放技能回协奏；升空后按E没问题。',
    },
  ],
  mistakes: [
    'F放在强化E之后',
    'A4后拖太久才R1导致强化E过期',
    '莫宁反演伤害没跳就R打断',
    '琳奈忘记蓄力时点Q导致跳不满三次',
    '把地面E当莫宁起手',
  ],
  fiveR: {
    conditions: ['首个R2在19秒内', '爱1链 · 琳1链 · 莫3链', '高共效：爱120–125+，琳130+'],
    note: 'Karin 当前练度不追5R。',
  },
  updatedAt: '2026-12-30',
}

