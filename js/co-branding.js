import { state } from './state.js'
import { scenarios } from './data.js'
import { options, escapeText as esc, number } from './utils.js'

export function overview() {
  return `<div class="facts">${Object.values(scenarios).map(([title,text],i)=>
    `<article><b>${number(i)}</b><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>`
}

export function pairing() {
  const id=state.coBrandingLayoutId
  const name=esc(state.residentName.trim() || 'Резидент')
  const kresty='<strong>КРЕСТЫ</strong>'
  const resident=`<b>${name}</b>`
  const marks={
    equal:kresty+resident,
    space:kresty+'<span>При участии</span>'+resident,
    resident:resident+'<span>Резидент пространства</span>'+kresty
  }
  return `<div class="pair ${id} ${state.coBrandingTheme}">${marks[id]}</div>
    <p class="pair-caption">${scenarios[id][1]}</p>`
}

export function simulator() {
  return `<div class="editor">
    <div class="controls">
      <label>Название резидента<input maxlength="45" data-field="residentName" value="${esc(state.residentName)}"></label>
      <label>Сценарий<select data-field="coBrandingLayoutId">
        ${options(Object.fromEntries(Object.entries(scenarios).map(([key,[title]])=>[key,title])),state.coBrandingLayoutId)}
      </select></label>
      <div role="group" class="row" aria-label="Фон">
        ${['light','dark'].map((value,i)=>`<button data-choice="coBrandingTheme" value="${value}" aria-pressed="${value===state.coBrandingTheme}">${i?'Тёмный':'Светлый'} фон</button>`).join('')}
      </div>
    </div>
    <div data-pair>${pairing()}</div>
  </div>`
}
