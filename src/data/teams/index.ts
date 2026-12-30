import type { Team } from '../types'
import { ailinmo } from './ailinmo'
import { lulimo } from './lulimo'
import { lulishou } from './lulishou'

/** 新增配队：在 teams/ 下新建文件并加入此数组 */
export const teams: Team[] = [ailinmo, lulimo, lulishou]

export const getTeam = (id: string | undefined) => teams.find((t) => t.id === id)
