import {state, reset} from './state.js'
import {steps, fields, privacy, palettes, fonts, layouts} from './data.js'
import { $, icon, escapeText as esc, number, notify } from './utils.js'
import { mockups } from './templates.js'
import { sample, palettesForm, paletteStrip, typeForm, typeSample, layoutForm } from './controls.js'
import {chapterHead,chapterEnd} from './navigation.js'

const ids=Object.keys(steps)
const url=id=>'#/constructor/'+id

function brief() {
  return `<form class="controls" id="brief" novalidate>
    ${Object.entries(fields).map(([key,[title,max]])=>{
      const attrs=`id="${key}" name="${key}" data-field="${key}" required maxlength="${max}" aria-describedby="${key}-error"`
      return `<label>${title}
        ${key==='name' ? `<input ${attrs} value="${esc(state[key])}">` : `<textarea ${attrs} rows="2">${esc(state[key])}</textarea>`}
        <span class="error" id="${key}-error" aria-live="polite"></span>
      </label>`
    }).join('')}
  </form>`
}

export function checkField(key) {
  const valid=!!state[key].trim()
  const input=$('#'+key)
  if (input) {
    input.setAttribute('aria-invalid',!valid)
    $('#'+key+'-error').textContent=valid ? '' : fields[key][2]
  }
  return valid
}

export function missingFields() {
  return Object.keys(fields).filter(key=>!checkField(key))
}

function result() {
  const p=palettes[state.paletteId]
  return `<article id="result">
    <div class="summary">
      <div class="summary-heading"><span>Итоговый брендбук</span><h2>${esc(state.name)}</h2><p>${esc(state.slogan)}</p></div>
      <h3>01 / Бриф</h3>
      <dl>${['audience','goal','character'].map(key=>`<div><dt>${fields[key][0]}</dt><dd>${esc(state[key])}</dd></div>`).join('')}</dl>
      <h3>02 / Палитра «${p.title}»</h3>
      ${paletteStrip(p)}
      <h3>03 / Типографика</h3>
      <p>${fonts[state.fontId].title} · ${state.fontSize} px · Насыщенность ${state.fontWeight}</p>
      ${typeSample()}
    </div>
    <div class="result-art">
      <h3>04 / Композиция «${layouts[state.layoutId][0]}»</h3>
      <div data-mockups>${mockups()}</div>
      <p class="hint">Учебные макеты · Событие и дата вымышлены</p>
    </div>
  </article>
  <div class="result-actions row">
    <button class="solid" id="print">Печать / PDF ${icon('next')}</button>
    <a class="button" href="${url('brief')}">Вернуться к редактированию</a>
  </div>`
}

const stepControls={
  brief:[brief,'Все поля обязательны. По мере ввода название и слоган появляются на обоих макетах.'],
  colors:[palettesForm,'Первая палитра — основная. Две следующие предложены для экспериментов.'],
  typography:[typeForm,'Текст пробы не заменяет слоган. Макеты используют выбранный кегль с поправкой на формат и длину строк.'],
  application:[layoutForm,'Сравните расположение текста и графики на обоих носителях. Событие и дата в примерах вымышлены.']
}

function editor(step) {
  const [controls,hint]=stepControls[step]
  return `<div class="editor">
    <section><h2>${steps[step]}</h2><p>${hint}</p>${controls()}</section>
    <div class="preview">
      ${step==='colors'?`<div data-sample>${sample()}</div>`:''}
      ${step==='typography'?`<div data-type>${typeSample()}</div>`:''}
      <div data-mockups>${mockups()}</div>
    </div>
  </div>`
}

export function constructorPage(step) {
  const index=ids.indexOf(step)
  return `${chapterHead('constructor')}
    <nav id="steps" class="step-nav" aria-label="Шаги конструктора">
    ${Object.entries(steps).map(([id,title],i)=>`<a href="${url(id)}" title="${title}" aria-label="Шаг ${i+1}. ${title}" ${id===step?'aria-current="step"':''}><span>${number(i)}</span><span class="step-label">${title}</span></a>`).join('')}
    </nav>
    <div class="step-meta"><span>Шаг ${index+1} из 5</span><span>Изменения применяются только к вашим примерам</span></div>
    ${step==='result'?result():editor(step)}
    <div class="step-actions">
      ${index>0?`<a class="button back" href="${url(ids[index-1])}">${icon('arrow')}Назад</a>`:''}
      ${index<4?`<a class="button solid" href="${url(ids[index+1])}">${index===3?'Смотреть итог':'Далее'}${icon('arrow')}</a>`:''}
    </div>
    <aside class="draft"><p>${privacy}</p><button class="plain" id="reset">Сбросить настройки</button></aside>
    ${chapterEnd('constructor')}`
}

export function bindConstructor() {
  const dialog=$('#confirm')
  $('#reset').onclick=()=> {
    dialog.returnValue='cancel'
    dialog.showModal()
  }
  dialog.onclose=()=> {
    if (dialog.returnValue!=='reset') return
    reset()
    if (location.hash===url('brief')) window.dispatchEvent(new Event('hashchange'))
    else location.hash=url('brief')
    notify('Настройки конструктора сброшены')
  }
  $('#brief')?.addEventListener('submit',e=>{
    e.preventDefault()
    if (!missingFields().length) location.hash=url('colors')
    else $('#'+missingFields()[0]).focus()
  })
  $('#print')?.addEventListener('click',async ()=>{
    await document.fonts.ready
    $('[data-mockups]').innerHTML=mockups()
    await document.fonts.ready
    window.print()
  })
}
