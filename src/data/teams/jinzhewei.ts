import type { Team } from '../types'

export const jinzhewei: Team = {
  id: 'jinzhewei',
  name: '今折维 · 双喷队',
  nickname: '今折维',
  tagline: '约25秒两喷 · 全常驻轮椅',
  members: ['jinhsi', 'zhezhi', 'verina'],
  builds: [
    { char: 'jinhsi', summary: '主C', chain: '待确认', energy: '约110–125', energyNote: '参考值，折枝延奏回15点能量' },
    { char: 'zhezhi', summary: '副C · 轻云出月', chain: '0链即可', energy: '约110–125', energyNote: '参考值，含轻云套10%' },
    { char: 'verina', summary: '奶 · 隐世回光', chain: '0链即可', energy: '约130', energyNote: '参考值' },
  ],
  buildNote:
    '核心只有一条：今汐惊龙破空后送同奏，切折枝；折枝协奏满就直接给今汐变奏，没满就过一手维里奈再给今汐。折枝、维里奈回协奏都快，基本不缺。今汐的R不卡流程，有就放。',
  startup: {
    title: '启动轴',
    subtitle: '维里奈开局 → 今汐第一喷 → 切折枝进循环',
    steps: [
      {
        char: 'verina',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'E', hint: '扩繁试验，给1层光合能量' },
          { t: 'echo' },
          { t: 'key', key: 'R', hint: '草木生长：回血、挂光合标记，队伍攻击+20%' },
          { t: 'jump', times: 1 },
          { t: 'key', key: 'A', label: '星星花', hint: '空中攻击·星星花绽放，吃光合能量回协奏' },
          { t: 'wait', text: '协奏满' },
        ],
      },
      {
        char: 'jinhsi',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', label: '神霓飞芒', hint: '变奏进场E直接起飞，进入乘岁凌霄' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '有就放', hint: '移岁诛邪，不卡流程，别插在两下A中间' },
          { t: 'key', key: 'A', times: 2, label: '2A' },
          { t: 'key', key: 'E', label: '逐天取月' },
          { t: 'key', key: 'A', times: 2, label: '2A', hint: '凌霄普攻第4段打完进游龙廻光' },
          { t: 'key', key: 'E', enhanced: true, label: '惊龙破空', hint: '吃掉韶光，放完获得同奏，5秒内切人' },
        ],
      },
      {
        char: 'zhezhi',
        intro: true,
        tokens: [{ t: 'goto', text: '进入循环轴' }],
      },
    ],
  },
  cycle: {
    title: '循环轴',
    subtitle: '今汐每喷一次切折枝 · 折枝协奏没满才过维里奈',
    steps: [
      {
        char: 'zhezhi',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', hint: '以形写神：60灵韵召唤左右鹤影' },
          { t: 'key', key: 'A', hint: 'E后短按普攻=重击构形，补鹤影·中' },
          { t: 'key', key: 'E', label: '神来之笔' },
          { t: 'key', key: 'E', label: '神来之笔' },
          { t: 'key', key: 'R', label: '有就放', hint: '虚实境趣：墨鹤协同30秒，给今汐叠韶光' },
          { t: 'key', key: 'E', enhanced: true, label: '极意', hint: '两层极意后变极意·神来之笔' },
          { t: 'echo', label: '轻云鸟', hint: '放轻云出月的同时切人' },
          { t: 'wait', text: '满→今汐 / 没满→维' },
        ],
        note: '灵韵不够60就先 AAA 攒（第3下手一抬就能切人）。',
      },
      {
        char: 'verina',
        tokens: [
          { t: 'key', key: 'A', times: 3, label: '3A' },
          { t: 'key', key: 'E' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '有就放' },
          { t: 'jump', times: 1 },
          { t: 'key', key: 'A', label: '星星花' },
          { t: 'wait', text: '协奏满' },
        ],
        note: '折枝协奏已满时跳过这一行，折枝直接给今汐变奏。',
      },
      {
        char: 'jinhsi',
        intro: true,
        tokens: [
          { t: 'key', key: 'E', label: '神霓飞芒' },
          { t: 'echo' },
          { t: 'key', key: 'R', label: '有就放' },
          { t: 'key', key: 'A', times: 2, label: '2A' },
          { t: 'key', key: 'E', label: '逐天取月' },
          { t: 'key', key: 'A', times: 2, label: '2A' },
          { t: 'key', key: 'E', enhanced: true, label: '惊龙破空', hint: '放完同奏切折枝' },
        ],
      },
    ],
    loopBack: '回到折枝',
    footer: '今汐惊龙破空 → 同奏切折枝 → 折枝满了给今汐，没满给维里奈 → 维里奈满了给今汐',
  },
  tips: [
    '今汐惊龙破空后有同奏，5秒内切人，折枝直接变奏进场',
    '折枝放轻云鸟Q的同时切人；协奏满就给今汐，没满就切维里奈',
    '维里奈 E 给光合能量，跳A 吃掉它回协奏',
    '今汐变奏进场E直接起飞，不用先打4A',
    '今汐的R不卡流程，有就放，别插在两下A中间',
    '今汐E后可以用闪避或R取消后摇',
  ],
  reasons: [
    { title: '为什么今汐放完就切折枝', body: '惊龙破空后今汐获得同奏（每25秒一次），切人时下一位直接变奏、今汐打出延奏：韶光叠层间隔从3秒缩到1秒，持续20秒。' },
    { title: '折枝给今汐接', body: '折枝延奏：下一位冷凝伤害加深20%、共鸣技能伤害加深25%，还回15点共鸣能量。今汐主要伤害都是共鸣技能。' },
    { title: '维里奈的用处', body: '草木生长/跳A星星花让全队攻击+20%（20秒）；延奏让全队全伤害加深15%（30秒）；光合标记的协同攻击给今汐多叠韶光。' },
    { title: '韶光怎么来', body: '队友造成属性伤害给1点、协同攻击给2点，同类每3秒一次（吃到今汐延奏后1秒一次），上限50。折枝墨鹤和维里奈标记都是协同攻击。' },
    { title: '今汐E的四个形态', body: '流光夕影 → 神霓飞芒（4A或变奏后，5秒内）→ 逐天取月（乘岁凌霄中）→ 凌霄普攻第4段后变惊龙破空。' },
  ],
  mistakes: [
    '今汐变奏进来先打4A：变奏后E已经是神霓飞芒，直接起飞',
    '惊龙破空后磨蹭超过5秒才切人，同奏没用上',
    '折枝协奏没满硬切今汐，今汐吃不到变奏',
    '维里奈没放E就跳A，没有光合能量回不了协奏',
  ],
  fiveR: {
    conditions: ['约25秒今汐两喷一大', '折枝R冷却25秒，正好一轮一放'],
  },
  updatedAt: '2027-01-02',
}
