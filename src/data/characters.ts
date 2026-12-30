import { asset } from '@/lib/asset'
import type { CharId, Character } from './types'

const icons = (id: CharId, outro = true): Character['icons'] => ({
  A: asset(`img/icons/${id}_A.png`),
  E: asset(`img/icons/${id}_E.png`),
  R: asset(`img/icons/${id}_R.png`),
  F: asset(`img/icons/${id}_F.png`),
  circuit: asset(`img/icons/${id}_circuit.png`),
  intro: asset(`img/icons/${id}_intro.png`),
  outro: outro ? asset(`img/icons/${id}_outro.png`) : asset(`img/icons/${id}_intro.png`),
})

export const characters: Record<CharId, Character> = {
  aemeath: {
    id: 'aemeath',
    name: '爱弥斯',
    color: 'oklch(0.72 0.15 355)',
    avatar: asset('img/portraits/aemeath_avatar.webp'),
    portrait: asset('img/portraits/aemeath.webp'),
    icons: icons('aemeath'),
    face: { x: 0.49, y: 0.23, scale: 1 },
  },
  lynae: {
    id: 'lynae',
    name: '琳奈',
    color: 'oklch(0.72 0.12 180)',
    avatar: asset('img/portraits/lynae_avatar.webp'),
    portrait: asset('img/portraits/lynae.webp'),
    icons: icons('lynae', false),
    face: { x: 0.488, y: 0.19, scale: 1 },
  },
  mornye: {
    id: 'mornye',
    name: '莫宁',
    color: 'oklch(0.68 0.11 280)',
    avatar: asset('img/portraits/mornye_avatar.webp'),
    portrait: asset('img/portraits/mornye.webp'),
    icons: icons('mornye'),
    face: { x: 0.48, y: 0.25, scale: 1.25 },
  },
}

