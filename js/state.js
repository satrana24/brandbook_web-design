import { readDraft, storeDraft, reportRepair } from './storage.js'
import { palettes, fonts, layouts, scenarios, demo, fields } from './data.js'
import { roles } from './roles.js'

const defaults = { ...demo, roleId:'all', residentName:'Форма', coBrandingLayoutId:'equal', coBrandingTheme:'light' }
const dictionaries = { roleId:roles, paletteId:palettes, fontId:fonts, layoutId:layouts, coBrandingLayoutId:scenarios }
export const state = { ...defaults }

function valid(key, value) {
  if (typeof value !== typeof defaults[key]) return false
  if (key in dictionaries) return Object.hasOwn(dictionaries[key],value)
  if (key === 'coBrandingTheme') return ['light','dark'].includes(value)
  if (key === 'fontSize') return Number.isInteger(value) && value >= 18 && value <= 96
  if (key === 'fontWeight') return fonts[state.fontId].weights.includes(value)
  return value.length <= (fields[key]?.[1] || (key === 'residentName' ? 45 : 200))
}

// Свойства перебираются по белому списку, шрифт проверяется до его насыщенности.
const saved = readDraft()
if (saved) {
  for (const key of Object.keys(defaults)) {
    if (valid(key,saved[key])) state[key] = saved[key]
    else reportRepair()
  }
}

export function update(changes) {
  Object.assign(state,changes)
  if (!fonts[state.fontId].weights.includes(state.fontWeight)) state.fontWeight = 400
  storeDraft(state)
  document.dispatchEvent(new Event('draftchange'))
}

export function reset() { update(demo) }
