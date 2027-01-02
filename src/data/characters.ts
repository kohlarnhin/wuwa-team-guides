import { asset } from '@/lib/asset'
import type { CharId, Character } from './types'

const icons = (id: CharId): Character['icons'] => ({
  A: asset(`img/icons/${id}_A.webp`),
  E: asset(`img/icons/${id}_E.webp`),
  R: asset(`img/icons/${id}_R.webp`),
  F: asset(`img/icons/${id}_F.webp`),
})

export const characters: Record<CharId, Character> = {
  aemeath: {
    id: 'aemeath',
    name: '爱弥斯',
    avatar: asset('img/portraits/aemeath_avatar.webp'),
    icons: icons('aemeath'),
  },
  lynae: {
    id: 'lynae',
    name: '琳奈',
    avatar: asset('img/portraits/lynae_avatar.webp'),
    icons: icons('lynae'),
  },
  mornye: {
    id: 'mornye',
    name: '莫宁',
    avatar: asset('img/portraits/mornye_avatar.webp'),
    icons: icons('mornye'),
  },
  lucy: {
    id: 'lucy',
    name: '露西',
    avatar: asset('img/portraits/lucy_avatar.webp'),
    icons: icons('lucy'),
  },
  rebecca: {
    id: 'rebecca',
    name: '丽贝卡',
    avatar: asset('img/portraits/rebecca_avatar.webp'),
    icons: icons('rebecca'),
  },
  shorekeeper: {
    id: 'shorekeeper',
    name: '守岸人',
    avatar: asset('img/portraits/shorekeeper_avatar.webp'),
    icons: icons('shorekeeper'),
  },
  jinhsi: {
    id: 'jinhsi',
    name: '今汐',
    avatar: asset('img/portraits/jinhsi_avatar.webp'),
    icons: icons('jinhsi'),
  },
  zhezhi: {
    id: 'zhezhi',
    name: '折枝',
    avatar: asset('img/portraits/zhezhi_avatar.webp'),
    icons: icons('zhezhi'),
  },
  verina: {
    id: 'verina',
    name: '维里奈',
    avatar: asset('img/portraits/verina_avatar.webp'),
    icons: icons('verina'),
  },
}
