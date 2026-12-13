import { roles } from './roles.js'
import { sections, values, wording } from './content.js'
import { state } from './state.js'
import { palettes, fonts, colors, fields, layouts, scenarios, steps } from './data.js'
import { available, types } from './materials.js'
import { $, $$, icon, linkTo } from './utils.js'

const normalize = str => str.toLocaleLowerCase('ru').replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim()
const extra = {
  mission:values.flat().join(' '), principles:Object.values(scenarios).flat().join(' '),
  codes:colors.flat().join(' '), palettes:Object.values(palettes).map(p=>p.title).join(' '),
  fonts:Object.values(fonts).map(f=>f.title+' '+f.use).join(' '),
  ...Object.fromEntries(Object.entries(wording).map(([id,text])=>[id,text.join(' ')]))
}
const stepTags = {
  brief:Object.values(fields).flat().join(' '),colors:extra.palettes,
  typography:'текст пробы размер шрифт насыщенность '+extra.fonts,
  application:'постер карточка макеты композиция '+Object.values(layouts).flat().join(' '),
  result:'сохранить сброс настроек печать pdf'
}

// Строим индекс по тем же данным, которые используются при выводе страниц.
function results(role,query) {
  const tokens=normalize(query).split(' ').filter(Boolean)
  const list=[]
  function append(title,subtitle,url,keywords='') {
    const titleWords=normalize(title)
    const words=normalize(title+' '+subtitle+' '+keywords)
    if (tokens.every(token=>words.includes(token))) {
      list.push({title,subtitle,url,match:tokens.every(t=>titleWords.includes(t))})
    }
  }
  for(const id of roles[role].sections) {
    const section=sections[id]
    append(section.title,section.intro,linkTo(id),section.tags)
    if (!tokens.length) continue
    for(const [key,title,rule] of section.blocks) {
      append(title,section.title,linkTo(id)+'/'+key,rule+' '+(extra[key]||''))
    }
    if (id==='constructor') {
      for (const [step,title] of Object.entries(steps)) append(title,section.title,'#/constructor/'+step,stepTags[step])
    }
    if (id==='materials') {
      for (const item of available(role)) append(item.title,'Материалы · SVG',linkTo(id)+'/'+item.id,types[item.type]+' скачать файл шаблон')
    }
  }
  return list.sort((a,b)=>Number(b.match)-Number(a.match))
}

export function openSearch() {
  const dialog=$('#search')
  dialog.innerHTML=`<div class="search-head"><h2 id="search-title">Поиск по брендбуку</h2>
    <button class="plain" aria-label="Закрыть поиск" id="close">${icon('close')}</button></div>
    <label class="query">${icon('search')}<input type="search" aria-label="Поисковый запрос" placeholder="Например, логотип" autofocus></label>
    ${state.roleId==='all'?'':`<label class="scope"><input id="scope" type="checkbox">Искать по всему брендбуку</label>`}
    <div class="result-count" role="status"></div><div class="search-results"></div>`
  const input=$('.query input')
  function refresh() {
    const role=$('#scope')?.checked?'all':state.roleId
    const hits=results(role,input.value)
    $('.result-count').textContent=roles[role].label+' · Найдено: '+hits.length
    $('.search-results').innerHTML=hits.length?hits.map(item=>
      `<a href="${item.url}"><span>${item.title}<small>${item.subtitle}</small></span>${icon('next')}</a>`).join('')
      :'<p>Ничего не найдено. Попробуйте другое слово или расширьте область поиска.</p>'
    $('.search-results').scrollTop=0
  }
  dialog.oninput=refresh
  dialog.onclick=e=>{
    if (e.target.closest('#close,a')||e.target===dialog && (e.offsetX<0||e.offsetX>dialog.clientWidth||e.offsetY<0||e.offsetY>dialog.clientHeight)) dialog.close()
  }
  dialog.onkeydown=e=>{
    const links=$$('.search-results a')
    if (!links.length) return
    const index=links.indexOf(document.activeElement)
    if (e.key==='Enter' && document.activeElement===input) {
      e.preventDefault()
      links[0].click()
    }
    if (e.key==='ArrowDown' || e.key==='ArrowUp') {
      e.preventDefault()
      if (e.key==='ArrowUp' && index===0) input.focus()
      else links[e.key==='ArrowDown'?(index+1)%links.length:index<0?links.length-1:index-1].focus()
    }
  }
  refresh()
  dialog.showModal()
  input.focus()
}
