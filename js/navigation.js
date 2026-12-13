import {roles} from './roles.js'
import {sections} from './content.js'
import {state} from './state.js'
import {illustration} from './art.js'
import {icon, number, linkTo} from './utils.js'

const mark = '<span class="mark"><img width="35" height="35" src="./assets/icons/mark.svg" alt="">КРЕСТЫ</span>'
const complete = `<a class="full-book" href="#/role/all">Смотреть весь брендбук ${icon('next')}</a>`
const roleLink = `<a class="plain change" href="#/home/roles">${icon('swap')}Сменить роль</a>`
export const catalog = () => '#/role/'+state.roleId
export function header(isHome) {
  return `<a href="#/home" class="signature" aria-label="Кресты, главная">${mark}<span>Интерактивный брендбук</span></a>
  <nav aria-label="Главное меню">
    ${!isHome ? roleLink:''}
    <button class="plain" id="open-search" aria-label="Поиск" aria-haspopup="dialog">${icon('search')}<span>Поиск</span></button>
    <a class="button solid" href="#/role/all" aria-label="Содержание, весь брендбук">${icon('grid')}<span>Содержание</span></a>
  </nav>`
}
export function footer() {
  return `<a href="#/home" aria-label="Кресты, главная">${mark}</a><span>Учебная версия · Айдентика и правила предварительные</span>
    <button class="plain" data-up>Наверх ${icon('down')}</button>`
}
export function crumbs(title,atCatalog=false) {
  return `<nav class="crumbs" aria-label="Хлебные крошки"><a href="#/home">Главная</a>
    ${atCatalog?'':`<a href="${catalog()}">${roles[state.roleId].label}</a>`}<span aria-current="page">${title}</span></nav>`
}
function tile(id,item,i,theme,isRole=false) {
  return `<a href="${isRole?'#/role/'+id:linkTo(id)}" class="tile ${theme}">
    <div class="tile-top"><span>${number(i)}${isRole && state.roleId===id?' · Выбрано':''}</span>${icon('next')}</div>
    <div class="tile-art">${illustration(id)}</div>
    <h3>${item.title}</h3><p>${item.description || item.intro}</p>
  </a>`
}
export function home() {
  return `<section class="hero">
    <div><h1>Пространство<br>новых смыслов<span class="stop">.</span></h1>
    <p>Интерактивное руководство по визуальной идентичности общественного пространства „Кресты“. Изучайте принципы бренда, находите необходимые материалы и создавайте собственные композиции.</p></div>
    <div class="hero-art">${illustration('about')}</div>
  </section>
  <section id="roles" class="roles"><h2>Выберите свою роль ${icon('down')}</h2>
    <div class="tile-grid">${Object.entries(roles).slice(0,4).map(([id,item],i)=>tile(id,item,i,['red','dark','gray','dark'][i],true)).join('')}</div>
    ${complete}
  </section>`
}
const themes = {about:'gray',logo:'dark',colors:'gray',typography:'red',graphics:'dark',voice:'gray',events:'dark',cobranding:'gray',constructor:'dark',materials:'red'}
export function rolePage(picks) {
  const role = roles[state.roleId]
  return `${crumbs(role.label,true)}
  <section class="heading"><h1>${role.title}</h1><p>${role.description}</p></section>
  <h2 class="small-heading">Часто нужны</h2><div class="picks">${picks}</div>
  <h2 class="small-heading">Разделы брендбука <span>/ ${role.sections.length}</span></h2>
  <div class="tile-grid chapters">${role.sections.map((id,i)=>tile(id,sections[id],roles.all.sections.indexOf(id),themes[id])).join('')}</div>
  ${state.roleId!=='all'?complete:''}`
}
export function chapterHead(id) {
  const chapter=sections[id]
  return `${crumbs(chapter.title)}
    <div class="heading"><h1><span class="index">${number(roles.all.sections.indexOf(id))}</span>${chapter.title}</h1><p>${chapter.intro}</p></div>
    ${!roles[state.roleId].sections.includes(id)?'<p class="outside">Этот раздел открыт вне подборки вашей роли.</p>':''}`
}
export function chapterEnd(id) {
  let ids=roles[state.roleId].sections
  if (!ids.includes(id)) ids=roles.all.sections
  const i=ids.indexOf(id)
  const prev=ids.at(i-1), next=ids[(i+1)%ids.length]
  return `<nav class="neighbors" aria-label="Переходы по разделам">
    <a href="${linkTo(prev)}" rel="prev">${icon('arrow')}<span>${sections[prev].title}</span></a>
    <a href="${catalog()}">${icon('grid')}К каталогу</a>
    <a href="${linkTo(next)}" rel="next"><span>${sections[next].title}</span>${icon('arrow')}</a>
  </nav>`
}
