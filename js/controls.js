import { palettes, fonts, layouts } from './data.js'
import { state } from './state.js'
import { $, number, escapeText as esc, icon, options } from './utils.js'

// В образцах действуют локальные параметры черновика. Они не затрагивают интерфейс.
export function paletteStrip(p) {
  return `<span class="strip">${['bg','ink','accent'].map((key,i)=>`<span><i style="background:${p[key]}"></i><small>${['Фон','Текст','Акцент'][i]}</small>${p[key]}</span>`).join('')}</span>`
}
export function palettesForm() {
  return `<div class="choices" aria-label="Выбор палитры" role="group">${Object.entries(palettes).map(([id,p],i)=>
    `<button data-choice="paletteId" value="${id}" aria-pressed="${state.paletteId===id}">
      <span class="option-title">${number(i)} / ${p.title}${icon('check')}</span>
      ${paletteStrip(p)}
    </button>`).join('')}</div>`
}
export function sample() {
  const p = palettes[state.paletteId]
  return `<div class="sample" style="background:${p.bg};color:${p.ink}">
    <span class="sample-mark" style="color:${p.accent}">+</span>
    <h3>${esc(state.name || 'Название')}</h3><p>${esc(state.slogan || 'Слоган')}</p>
    <span class="button-sample" style="background:${p.accent};color:${p.button}">Вход свободный</span>
  </div>`
}
const weights={400:'Обычное',500:'Среднее',600:'Полужирное',700:'Жирное',800:'Сверхжирное'}
export function weightOptions() {
  return options(Object.fromEntries(fonts[state.fontId].weights.map(num=>[num,weights[num]+' · '+num])),state.fontWeight)
}

export function typeForm() {
  return `<div class="controls">
    <label>Шрифт<select data-field="fontId">${options({anonymous:fonts.anonymous.title,inter:fonts.inter.title},state.fontId)}</select></label>
    <label>Насыщенность<select data-field="fontWeight">${weightOptions()}</select></label>
    <label>Текст для пробы<textarea data-field="previewText" maxlength="200">${esc(state.previewText)}</textarea></label>
    <label>Размер шрифта <output id="size" for="slider">${state.fontSize} px</output>
      <input id="slider" type="range" min="18" max="96" step="1" value="${state.fontSize}" data-field="fontSize">
    </label>
  </div>`
}

export function typeSample() {
  const p=palettes[state.paletteId]
  return `<div class="type-sample" style="background:${p.bg};color:${p.ink}">
    <div style="font:${state.fontWeight} ${state.fontSize}px/1.1 '${fonts[state.fontId].title}', sans-serif">${esc(state.previewText || 'Введите текст для пробы')}</div></div>`
}

export function layoutForm() {
  return `<div class="choices" role="group" aria-label="Выбор композиции">${Object.entries(layouts).map(([id,[title,description]],i)=>
    `<button data-choice="layoutId" value="${id}" aria-pressed="${state.layoutId===id}">
      <span class="option-title">${number(i)} / ${title}${icon('check')}</span><span>${description}</span>
    </button>`).join('')}</div>`
}
