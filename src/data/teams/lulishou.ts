import type { Team } from '../types'

export const lulishou: Team = {
  id: 'lulishou',
  name: '露丽守 · 骇破队',
  nickname: '露丽守',
  tagline: '25秒合轴轮椅 · 1+0 / 0+0 通用',
  members: ['lucy', 'rebecca', 'shorekeeper'],
  builds: [
    { char: 'lucy', summary: '0链/1链 + 相位涟漪', chain: '0链或1链', weapon: '相位涟漪（常驻）；次选停驻之烟、阳焰', energy: '125 / 110', energyNote: '开局放大125%，不放110%' },
    { char: 'rebecca', summary: '0链 + 停驻之烟', chain: '0链', weapon: '停驻之烟（常驻）', energy: '118' },
    { char: 'shorekeeper', summary: '奶位，0链即可', chain: '0链', energy: '≥240', energyNote: '共效越高星域给的暴击/暴伤越多' },
  ],
  buildNote:
    '1+0 和 0+0 按键完全一样：1链只加免疫打断和变奏后攻击+20%。露西的E和4A插在丽贝卡场上提前打，露西变奏进场直接强化E；一轮约25秒，切人启动8次、循环7次。',
  startup: {
    title: '启动轴',
    subtitle: '露西先开大 → 守岸人 → 丽贝卡/露西合轴，切人8次',
    steps: [
      {
        char: 'lucy',
        tokens: [
          { t: 'key', key: 'E', label: 'E1', hint: '有效载荷，挂偏移' },
          { t: 'key', key: 'R', label: '选①–⑤', hint: '开局先放大，选前5个程式；需要共效125%' },
        ],
      },
      {
        char: 'shorekeeper',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'E' },
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'A', hold: true, label: '重击' },
          { t: 'wait', text: '闪避', hint: '重击后闪避取消后摇' },
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'A', hold: true, label: '重击' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '星域', hint: '展开星域，协奏满变奏丽贝卡' },
        ],
      },
      {
        char: 'rebecca',
        intro: true,
        tokens: [{ t: 'key', key: 'E', label: '霰弹E', hint: '变奏进场先E换霰弹枪，然后切露西' }],
      },
      {
        char: 'lucy',
        tokens: [{ t: 'key', key: 'E', label: 'E2', hint: '脉冲干扰，放完切回丽贝卡' }],
      },
      {
        char: 'rebecca',
        tokens: [
          { t: 'key', key: 'A', hold: true, label: '满回路', hint: '长按A打满回路' },
          { t: 'wait', text: '战术闪避', hint: '闪避同时攻击' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '重击', hint: '强化重击，挂骇破·偏移；放完切露西' },
        ],
      },
      {
        char: 'lucy',
        tokens: [{ t: 'key', key: 'A', times: 4, label: '4A', hint: '普攻四下攒满传输协议，然后切回丽贝卡' }],
      },
      {
        char: 'rebecca',
        tokens: [
          { t: 'echo' },
          { t: 'key', key: 'R', label: '满火', hint: '狂欢时间，打到过载满' },
          { t: 'wait', text: '大烟花', hint: '大烟花出来就变奏露西' },
        ],
      },
      {
        char: 'lucy',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', enhanced: true, label: '强化E', hint: '死锁：传输协议已满，进场直接按' },
          { t: 'echo' },
          { t: 'key', key: 'A', times: 3, label: '3A', hint: '算法压缩中普攻，8秒内别停手' },
          { t: 'key', key: 'A', hold: true, label: '回路重击', hint: '双线程接多线程' },
          { t: 'key', key: 'R', label: '选①–⑤', hint: '回路重击之后立刻R，变成暗网深潜' },
          { t: 'key', key: 'A' },
          { t: 'key', key: 'F', label: '处决', hint: '谐度破坏，触发骇破干涉；然后变奏守岸人' },
        ],
      },
      {
        char: 'shorekeeper',
        intro: true,
        tokens: [{ t: 'goto', text: '进入循环轴' }],
      },
    ],
  },
  cycle: {
    title: '循环轴',
    subtitle: '约25秒一轮 · 切人7次',
    steps: [
      {
        char: 'shorekeeper',
        intro: true,
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'E' },
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'A', hold: true, label: '重击' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '星域' },
        ],
      },
      {
        char: 'rebecca',
        intro: true,
        tokens: [{ t: 'key', key: 'E', label: '霰弹E', hint: '变奏进场先E换霰弹枪，然后切露西' }],
      },
      {
        char: 'lucy',
        tokens: [
          { t: 'key', key: 'E', label: 'E1' },
          { t: 'key', key: 'E', label: 'E2', hint: '放完切回丽贝卡' },
        ],
      },
      {
        char: 'rebecca',
        tokens: [
          { t: 'key', key: 'A', hold: true, label: '满回路', hint: '长按A打满回路' },
          { t: 'key', key: 'A', hold: true, enhanced: true, label: '重击', hint: '强化重击；放完切露西' },
        ],
      },
      {
        char: 'lucy',
        tokens: [{ t: 'key', key: 'A', times: 4, label: '4A', hint: '攒满传输协议，然后切回丽贝卡' }],
      },
      {
        char: 'rebecca',
        tokens: [
          { t: 'echo' },
          { t: 'key', key: 'R', label: '满火' },
          { t: 'wait', text: '大烟花', hint: '大烟花出来就变奏露西' },
        ],
      },
      {
        char: 'lucy',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', enhanced: true, label: '强化E', hint: '死锁' },
          { t: 'echo' },
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'A', hold: true, label: '回路重击', hint: '双线程接多线程' },
          { t: 'key', key: 'R', label: '选①–⑤' },
          { t: 'key', key: 'A' },
          { t: 'key', key: 'F', label: '处决', hint: '然后变奏守岸人' },
        ],
      },
    ],
    loopBack: '回到守岸人',
    footer: '丽贝卡场上插露西：E 和 4A 提前打满传输协议，露西变奏进场直接强化E',
  },
  tips: [
    '露西的E和4A插在丽贝卡场上打，露西变奏进来直接强化E',
    '开局露西E1后先放R选①–⑤，共效要125%；不开局放大110%就够',
    'R一定放在回路重击之后',
    '露西R后补一下A再处决，然后变奏守岸人',
    '丽贝卡长按A打满回路再重击，Q-R后等大烟花出来再变奏露西',
    '守岸人R放完再切，丽贝卡、露西两次变奏后星域变金色',
    '0链容易被打断：等boss出完招再进连段，别用闪避打断',
  ],
  reasons: [
    { title: '为什么要合轴', body: '露西的E和4A在丽贝卡场上打，进场时传输协议已满，省掉露西站场攒条，一轮压到约25秒。' },
    { title: 'R放在回路重击之后', body: '放完多线程，大招变成暗网深潜，覆写篡改倍率从894.65%变为1789.29%（10级）。' },
    { title: '丽贝卡给露西接', body: '丽贝卡延奏召唤机枪塔：下一位全伤害加深15%，重击加深最高35%，露西接直接满层。' },
    { title: '骇破怎么触发', body: '先挂【骇破·偏移】，再用谐度破坏打中，目标进入【骇破·干涉】8秒，两人自动骇破响应，同一目标每8秒一次。' },
    { title: '守岸人星域', body: '放R后，队友每变奏一次星域升一级：浅析（回血）→ 深潜（暴击，上限12.5%）→ 解限（暴伤，上限25%）。共效≥240%收益最高。' },
    { title: '1链和0链', body: '1链：有效载荷、脉冲干扰、双线程、多线程免疫打断；变奏后攻击+20%持续14秒。按键不变。' },
    { title: '常驻武器', body: '露西：相位涟漪（约83%）> 停驻之烟（约78%）> 阳焰精5（约74%）。丽贝卡：停驻之烟（约83%）。以专武为100%。' },
  ],
  mistakes: [
    '露西变奏进来还在攒条，说明丽贝卡场上没插露西的E和4A',
    '回路重击之前就按R，放成普通大招',
    '死锁后停手，算法压缩断掉',
    '丽贝卡大烟花没出来就变奏露西',
    '守岸人R没放就切人，露西吃不到金色星域',
  ],
  fiveR: {
    conditions: ['本轴约25秒一轮', '共效：露西125%（开局放大）/110%，丽贝卡118%，守岸人≥240%'],
  },
  updatedAt: '2026-12-30',
}
