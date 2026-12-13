import { $, icon, options, notify } from './utils.js'
import { roles } from './roles.js'
import { state } from './state.js'
import { demo, palettes } from './data.js'
import { cross } from './art.js'
import { printArt } from './templates.js'

export const types = {
  color:'Цвета', graphic:'Графика', logo:'Логотипы', poster:'Афиши', social:'Соцсети', partner:'Совместное брендирование'
}
const everyone=['designer','organizer','resident','marketing']
export const materials=[
  ['wordmark','Логотип на светлом фоне','logo',everyone],
  ['inverse','Светлый логотип','logo',everyone],
  ['colors','Цветовые значения HEX','color',everyone],
  ['cross','Модульный крест','graphic',['designer','marketing']],
  ['grid','Архитектурная сетка','graphic',['designer','marketing']],
  ['poster','Афиша открытой программы','poster',['designer','organizer','marketing']],
  ['invite','Анонс лекции','social',['organizer','marketing','designer']],
  ['social','Карточка для соцсетей','social',['marketing','designer','resident']],
  ['pair','Равноправные логотипы','partner',everyone],
  ['resident','Подпись резидента','partner',['resident','designer']]
].map(([id,title,type,roles])=>({id,title,type,roles}))

// Содержимое файла и изображение в каталоге получаются из одного SVG.
export function materialSvg(id) {
  const d=palettes.architecture
  const label=(title,x,y,size,fill=d.ink)=>`<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-weight="800" text-anchor="middle" fill="${fill}" font-size="${size}">${title}</text>`
  if (id==='poster') return printArt(demo)
  if (id==='social') return printArt({...demo, layoutId:'center',paletteId:'contrast'},true)
  if (id==='invite') return printArt({...demo,slogan:'Город и человек',paletteId:'history'},true,'Открытая лекция','16.05 / 17:00')
  const pictures = {
    wordmark:label('КРЕСТЫ',300,202,105),
    inverse:label('КРЕСТЫ',300,202,105,d.bg),
    colors:[d.bg,d.ink,d.accent].map((c,i)=>`<rect width="200" height="320" x="${200*i}" fill="${c}"/>`+label(c,100+i*200,170,28,[d.ink,d.bg,d.button][i])).join(''),
    cross:`<path fill="${d.accent}" transform="translate(300 160) scale(1.7)" d="${cross}"/>`,
    grid:`<defs><pattern id="cells" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="${d.ink}" stroke-width="2" fill="none"/></pattern></defs><rect width="600" height="320" fill="url(#cells)"/><path d="M0 160H600M320 0V320" stroke="${d.accent}" stroke-width="5"/>`,
    pair:label('КРЕСТЫ',157,178,51)+label('ФОРМА',440,178,51)+`<path d="M300 110v100" stroke="${d.ink}" stroke-width="3"/>`,
    resident:label('ФОРМА',300,160,91)+label('Резидент пространства «Кресты»',300,220,25)
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320">
    <rect width="600" height="320" fill="${id==='inverse'?d.ink:d.bg}"/>${pictures[id]}</svg>`
}

function download(id) {
  const url=URL.createObjectURL(new Blob([materialSvg(id)],{type:'image/svg+xml;charset=utf-8'}))
  const link=document.createElement('a')
  link.download='kresty-'+id+'.svg'
  link.href=url
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(url),2000)
  notify('SVG подготовлен к скачиванию')
}

export function recommended() {
  return roles[state.roleId].picks.map(id=>`<a href="#/section/materials/${id}">${materials.find(item=>item.id===id).title}${icon('next')}</a>`).join('')
}

export function available(role,type='all') {
  return materials.filter(item=>(role==='all'||item.roles.includes(role)) && (type==='all'||type===item.type))
}

function cards(role,type,focus) {
  const items=available(role,type)
  return items.length ? items.map(item=>`<article id="${item.id}" tabindex="-1" class="file ${focus===item.id?'target':''}">
    <div class="file-art" aria-hidden="true">${materialSvg(item.id)}</div>
    <small>${types[item.type]}</small><h3>${item.title}</h3>
    <button data-download="${item.id}" aria-label="Скачать SVG, ${item.title}">Скачать SVG ${icon('download')}</button>
  </article>`).join(''):'<p>Для этой роли таких файлов нет. Измените тип или выберите «Все роли».</p>'
}

export function library(focus) {
  const role=focus && !available(state.roleId).some(item=>item.id===focus)?'all':state.roleId
  return `<div class="filters">
    <label>Тип материала<select id="type-filter">${options({all:'Все типы',...types},'all')}</select></label>
    <label>Профессиональная роль<select id="role-filter">${options({all:'Все роли',...Object.fromEntries(Object.entries(roles).slice(0,4).map(([id,r])=>[id,r.label]))},role)}</select></label>
  </div>
  <div class="files" aria-live="polite">${cards(role,'all',focus)}</div>`
}
export function bindLibrary() {
  $('.filters').onchange=()=>{
    $('.files').innerHTML=cards($('#role-filter').value,$('#type-filter').value)
  }
  $('.files').onclick=e=>{
    const button=e.target.closest('[data-download]')
    if (button) download(button.dataset.download)
  }
}
