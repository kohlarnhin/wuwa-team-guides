import type { Team } from '../types'

export const lulimo: Team = {
  id: 'lulimo',
  name: '露丽莫 · 骇破队',
  nickname: '露丽莫',
  tagline: '轮切轮椅轴 · 1+0 / 0+0 通用',
  members: ['lucy', 'rebecca', 'mornye'],
  builds: [
    { char: 'lucy', summary: '0链/1链 + 相位涟漪', chain: '0链或1链', weapon: '相位涟漪（常驻）；次选停驻之烟、阳焰', energy: '120–125' },
    { char: 'rebecca', summary: '0链 + 停驻之烟', chain: '0链', weapon: '停驻之烟（常驻）', energy: '117–120' },
    { char: 'mornye', summary: '奶位', chain: '—', energy: '260', energyNote: '没有莫宁换守岸人，约差6%' },
  ],
  buildNote:
    '1+0 和 0+0 按键完全一样：1链只加免疫打断和变奏后攻击+20%。没有莫宁换守岸人（各家都说只差约6%），维里奈是新手替代。千咲、琳奈、散华没有攻略放这个位置。',
  startup: {
    title: '启动轴',
    subtitle: '莫宁起手 → 丽贝卡 → 露西，每人打满协奏再切',
    steps: [
      {
        char: 'mornye',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '地面AAA', hint: '地面普攻三下' },
          { t: 'key', key: 'A', hold: true, label: '重击升空', hint: '静质量能满后长按A升空' },
          { t: 'key', key: 'A', times: 3, label: '空中AAA', hint: '空中普攻三下' },
          { t: 'key', key: 'E', hint: '已在空中，按E没问题' },
          { t: 'key', key: 'A', hold: true, label: '空中重击', hint: '相对动能满后长按A反演' },
          { t: 'key', key: 'R' },
          { t: 'echo' },
        ],
      },
      {
        char: 'rebecca',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', label: '普攻到满', hint: '点普攻直到【狂热】满120' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '强化重击', hint: '狂热满后重击变成哒哒哒/砰砰砰，会挂骇破·偏移' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '狂欢时间', hint: '切成重机枪，减伤50%且免疫打断' },
          { t: 'key', key: 'A', times: 2, label: '点两下', hint: '大招中点两下普攻' },
          { t: 'key', key: 'R', label: '大烟花', hint: '再按R放出大烟花，放出就可以切露西' },
        ],
      },
      {
        char: 'lucy',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', label: '有效载荷', hint: '共鸣技能第一段，挂偏移' },
          { t: 'key', key: 'E', label: '脉冲干扰', hint: '共鸣技能第二段' },
          { t: 'key', key: 'A', label: '普攻', hint: '点普攻（约3下）直到E图标变成死锁' },
          { t: 'key', key: 'E', enhanced: true, label: '死锁', hint: '传输协议满100后E变死锁，进入算法压缩8秒' },
          { t: 'key', key: 'A', times: 4, label: '线程撕裂', hint: '算法压缩中普攻变线程撕裂，8秒内别停手' },
          { t: 'key', key: 'A', hold: true, label: '双线程', hint: '根权限满后重击变双线程' },
          { t: 'key', key: 'A', label: '多线程', hint: '双线程后在空中接多线程' },
          { t: 'key', key: 'R', label: '暗网深潜', hint: '多线程之后立刻R；选前5个程式（2链才能全选）' },
        ],
      },
      {
        char: 'mornye',
        intro: true,
        tokens: [{ t: 'goto', text: '进入循环轴' }],
      },
    ],
  },
  cycle: {
    title: '循环轴',
    subtitle: '约30秒一轮',
    steps: [
      {
        char: 'mornye',
        intro: true,
        note: '已在空中',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '空中AAA', hint: '变奏入场在空中，普攻三下' },
          { t: 'key', key: 'E', hint: '已在空中，按E没问题' },
          { t: 'key', key: 'A', hold: true, label: '空中重击', hint: '长按A反演' },
          { t: 'key', key: 'R' },
          { t: 'echo' },
        ],
      },
      {
        char: 'rebecca',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', label: '换枪', hint: '第二轮起先E切换模式；手感火热满120时触发「小孩子才做选择！」' },
          { t: 'key', key: 'A', label: '普攻到满', hint: '点普攻直到【狂热】满120' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '强化重击', hint: '哒哒哒/砰砰砰，挂骇破·偏移' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '狂欢时间' },
          { t: 'key', key: 'A', times: 2, label: '点两下', hint: '大招中点两下普攻' },
          { t: 'key', key: 'R', label: '大烟花', hint: '放出大烟花就切露西' },
        ],
      },
      {
        char: 'lucy',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', label: '有效载荷' },
          { t: 'key', key: 'E', label: '脉冲干扰' },
          { t: 'key', key: 'A', label: '普攻', hint: '点普攻直到E图标变成死锁' },
          { t: 'key', key: 'E', enhanced: true, label: '死锁', hint: '进入算法压缩8秒' },
          { t: 'key', key: 'A', times: 4, label: '线程撕裂', hint: '8秒内别停手' },
          { t: 'key', key: 'A', hold: true, label: '双线程' },
          { t: 'key', key: 'A', label: '多线程', hint: '双线程后在空中接多线程' },
          { t: 'key', key: 'R', label: '暗网深潜', hint: '多线程之后立刻R，选前5个程式' },
        ],
      },
    ],
    loopBack: '回到莫宁',
    footer: '处决：条满就打，尽量让露西或丽贝卡按；露西在两段E之后或死锁之后处决',
  },
  tips: [
    '露西：E两下 → 普攻到E变死锁 → 死锁 → 线程撕裂约4下 → 双线程 → 多线程 → R',
    'R一定放在多线程之后',
    '死锁后8秒内不要停手，停了会退出算法压缩',
    '丽贝卡大招中点两下普攻再按R出大烟花，出来就切',
    '露西爆发期间别切人，延奏buff切人就断',
    '0链容易被打断：等boss出完招再进连段，别用闪避打断',
  ],
  reasons: [
    { title: 'R放在多线程之后', body: '放完多线程，大招变成暗网深潜，覆写篡改倍率从894.65%变为1789.29%（10级）。' },
    { title: '丽贝卡给露西接', body: '丽贝卡延奏召唤机枪塔：下一位全伤害加深15%，重击加深最高35%，露西接直接满层。' },
    { title: '骇破怎么触发', body: '先挂【骇破·偏移】，再用谐度破坏打中，目标进入【骇破·干涉】8秒，两人自动骇破响应，同一目标每8秒一次。' },
    { title: '1链和0链', body: '1链：有效载荷、脉冲干扰、双线程、多线程免疫打断；变奏后攻击+20%持续14秒。轮切每轮都是变奏进场，所以自动吃到，按键不变。' },
    { title: '第三位', body: '莫宁 > 守岸人 > 维里奈。官方、Prydwen、叫我棉被都把莫宁放第一，守岸人只差约6%且更稳。' },
    { title: '常驻武器', body: '露西：相位涟漪（约83%）> 停驻之烟（约78%）> 阳焰精5（约74%）。丽贝卡：停驻之烟（约83%）。以专武为100%。' },
  ],
  mistakes: [
    '多线程之前就按R，放成普通大招',
    '死锁后停手，算法压缩断掉',
    '露西爆发中途切人',
    '丽贝卡大烟花没放出来就切',
    '0链在boss出招时硬进连段被打断',
  ],
  fiveR: {
    conditions: ['轮椅轴每轮压在30秒内', '5R需要大量互切合轴（如苏寒依的进阶轴），不是轮椅轴'],
  },
  updatedAt: '2026-12-30',
}
