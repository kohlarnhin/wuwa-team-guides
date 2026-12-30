import type { Team } from '../types'

export const ailinmo: Team = {
  id: 'ailinmo',
  name: '爱琳莫 · 震谐队',
  nickname: '爱琳莫',
  tagline: '约25秒一轮 · 稳定4R',
  members: ['aemeath', 'lynae', 'mornye'],
  builds: [
    { char: 'aemeath', summary: '3链+专武', chain: '3链', weapon: '专武「永远的启明星」', energy: '115' },
    { char: 'lynae', summary: '2链无专武', chain: '2链', weapon: '无专武', energy: '125–130' },
    { char: 'mornye', summary: '1链', chain: '1链', energy: '260' },
  ],
  buildNote: '本攻略基于练度：爱弥斯3链+专武、琳奈2链无专武、莫宁1链。共效为参考值；约25秒一轮，矩阵2分钟稳定4R。',
  startup: {
    title: '启动轴',
    subtitle: '莫宁起手 → 琳奈 → 爱弥斯；1链以上爱弥斯开战前脱战4秒',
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
          { t: 'wait', text: '变奏命中后', hint: '变奏技能打中敌人之后再放大招，别提前按' },
          { t: 'key', key: 'R', hint: '等变奏打中敌人再按；变奏入场R已亮就先R，避免E的能量溢出；R没亮就先E再R' },
          { t: 'key', key: 'E', hint: '变奏给100溢彩，E再给20，正好120满才能蓄力' },
          { t: 'key', key: 'A', hold: true, label: '三级蓄力', hint: '大招动画结束后长按A蓄力' },
          { t: 'echo', with: true, label: '蓄力时点', hint: '蓄力期间放Q' },
          { t: 'wait', text: '自动出手', hint: '流光蓄满自动打出，两段伤害出来再跳，跳早会丢协奏' },
          { t: 'jump', times: 3, hint: '每跳消耗40流光（1/3上限），三跳正好120' },
          { t: 'key', key: 'A', label: '下砸' },
        ],
      },
      {
        char: 'aemeath',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', times: 2, label: 'A3+A4', hint: '官方技能：变奏后短按普攻直接出人形第3段，点两下即A3、A4；A4给「光翼共奏之时」5秒' },
          { t: 'key', key: 'F', label: '处决', hint: '谐度破坏（处决）；放在A4之后、R1之前' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '一段R', hint: '一段大招，放完立刻接强化E' },
          { t: 'key', key: 'E', enhanced: true, label: '机兵强化E', hint: '机兵强化技能' },
          { t: 'key', key: 'A', hold: true, label: '辉芒重击', hint: '1链以上：开战前脱战4秒获得即刻响应·辉芒，强化E之后长按重击二段蓄力给100同步率，同时吃满buff；0链跳过这步' },
        ],
      },
      {
        char: 'aemeath',
        tokens: [
          { t: 'key', key: 'A', times: 2, label: 'A3+A4', hint: '官方技能：重击二段蓄力后短按普攻接第3段，点两下即A3、A4；不打辉芒重击（0链）就打人形A2–4' },
          { t: 'key', key: 'E', enhanced: true, label: '人形强化E', hint: '人形强化技能' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '强化重击', hint: '机兵强化重击A' },
          { t: 'key', key: 'R', label: '二段R', hint: '二段大招' },
          { t: 'key', key: 'E', label: '切回机兵', hint: '二段R后按E切回机兵形态' },
          { t: 'key', key: 'A', label: '机兵普攻', hint: '点机兵普攻，直到E图标变化' },
          { t: 'key', key: 'E', label: '切回人形', hint: '机兵普攻时盯E图标，图标变了就按E切回人形（普通合击·启明之音，不是强化E）' },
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
          { t: 'wait', text: '变奏命中后', hint: '变奏技能打中敌人之后再放大招，别提前按' },
          { t: 'key', key: 'R', hint: '等变奏打中敌人再按；变奏入场R已亮就先R，避免E的能量溢出；R没亮就先E再R' },
          { t: 'key', key: 'E', hint: '变奏给100溢彩，E再给20，正好120满才能蓄力' },
          { t: 'key', key: 'A', hold: true, label: '三级蓄力', hint: '大招动画结束后长按A蓄力' },
          { t: 'echo', with: true, label: '蓄力时点', hint: '蓄力期间放Q' },
          { t: 'wait', text: '自动出手', hint: '流光蓄满自动打出，两段伤害出来再跳，跳早会丢协奏' },
          { t: 'jump', times: 3, hint: '每跳消耗40流光（1/3上限），三跳正好120' },
          { t: 'key', key: 'A', label: '下砸' },
        ],
      },
      {
        char: 'aemeath',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', times: 2, label: 'A3+A4', hint: '官方技能：变奏后短按普攻直接出人形第3段，点两下即A3、A4；A4给「光翼共奏之时」5秒' },
          { t: 'key', key: 'F', label: '处决', hint: '谐度破坏（处决）；放在A4之后、R1之前' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '一段R', hint: '一段大招，放完立刻接强化E' },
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
          { t: 'key', key: 'E', label: '切回机兵', hint: '二段R后按E切回机兵形态' },
          { t: 'key', key: 'A', label: '机兵普攻', hint: '点机兵普攻，直到E图标变化' },
          { t: 'key', key: 'E', label: '切回人形', hint: '机兵普攻时盯E图标，图标变了就按E切回人形（普通合击·启明之音，不是强化E）' },
        ],
      },
    ],
    loopBack: '回到莫宁',
    footer: '二段R后：E切回机兵 → 点普攻到E图标变 → E切回人形（普通合击），把同步率存到下一轮；循环比启动多一下人形A1',
  },
  tips: [
    '爱弥斯变奏后点普攻直接是A3，点两下到A4再处决',
    '盯E图标，变成强化E就按（要同步率≥100且在A4后5秒内）',
    '一段R后立刻强化E；1链以上的辉芒重击放在这个强化E之后，开局别用',
    '琳奈变奏打中敌人后再放大招；大招结束后蓄力，蓄力期间放Q',
    '琳奈蓄满自动出手，两段伤害出来再跳',
    '机兵强化重击要等炮打出去再按R2，否则会被吞',
    '怪没落地先别按F',
  ],
  reasons: [
    { title: '变奏后是A3不是A1', body: '官方技能：施放变奏后短按普攻将施放普攻·爱弥斯第3段；谐度破坏后同样接第3段。' },
    { title: '强化E（光翼共奏）的条件', body: '施放人形或机兵第4段时获得「光翼共奏之时」5秒，且同步率≥100才能放，消耗100同步率、给1点共鸣率。' },
    { title: '变奏 + R1 = 2颗星', body: '过载给1点共鸣率，流光增幅状态（变奏获得，15秒）下再额外给1点；两次光翼再给2点，凑满4点。' },
    { title: '二段R的条件', body: '处于R1后的「于此释放」状态（60秒），同步率200且共鸣率4；机兵强化重击把同步率补满。' },
    { title: '处决放在强化E前', body: '每个响应震谐干涉的角色给强化E震谐倍率+0.4，满队+1.2。0链莫宁增伤只有处决后8秒，1链20秒。' },
    { title: '二段R后切回机兵接启明之音', body: '二段R会清空同步率；机兵普攻和普通合击给同步率，存到下一轮，循环就不用再切人暖机。这里的E是普通合击，不是强化E。' },
    {
      title: '琳奈先R还是先E',
      body: '变奏给100溢彩，E给20，凑满120才能蓄力，两种顺序都能蓄满；区别在能量：入场R已亮先R不溢出。共效约120–140。',
    },
  ],
  mistakes: [
    '变奏后多打一下以为是A2，A4没出来就按处决',
    '处决放在强化E之后',
    '同步率不够100就按E，放出来是普通合击',
    '琳奈没等两段伤害就跳，丢协奏',
    '机兵重击没打出去就按R2被吞',
    '二段R后忘记切回机兵、再E切回人形',
  ],
  fiveR: {
    conditions: ['首个R2需在19秒内', '爱弥斯1链、琳奈1链、莫宁3链', '共效较高：爱弥斯120–125+，琳奈130+'],
  },
  updatedAt: '2026-12-30',
}











