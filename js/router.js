import { state,update } from './state.js'
import { sections } from './content.js'
import { roles } from './roles.js'
import { steps } from './data.js'
import { $,notify } from './utils.js'
import { home,header,rolePage } from './navigation.js'
import { chapter } from './chapters.js'
import { constructorPage,bindConstructor,missingFields } from './constructor.js'
import { recommended,bindLibrary,materials } from './materials.js'

function setPosition(anchor) {
  const target=anchor && document.getElementById(anchor)
  if (target) {
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView()
  } else {
    $('#main').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
}

export function validateTransition() {
  const missing=missingFields()
  if (!missing.length) return true
  const first=$('#'+missing[0])
  if (first) first.focus()
  else location.hash='#/constructor/brief'
  notify('Заполните обязательные поля брифа')
  return false
}

export function renderRoute() {
  const [route,id,part]=location.hash.slice(2).split('/')
  let html, title='Интерактивный брендбук', anchor, init, isHome=false
  $('#search').close()
  $('#confirm').close('cancel')
  if (route==='role' && Object.hasOwn(roles,id)) {
    if (state.roleId!==id) update({roleId:id})
    title=roles[id].title
    html=rolePage(recommended())
  } else if (route==='section' && id==='constructor') {
    location.replace('#/constructor/brief')
    return
  } else if (route==='section' && Object.hasOwn(sections,id)) {
    title=sections[id].title
    if (sections[id].blocks.some(([key])=>key===part)) anchor=part
    if (id==='materials') {
      if (materials.some(item=>item.id===part)) anchor=part
      init=bindLibrary
    }
    html=chapter(id,anchor)
  } else if (route==='constructor' && Object.hasOwn(steps,id)) {
    if (id!=='brief' && missingFields().length) {
      history.replaceState(null,'','#/constructor/brief')
      notify('Сначала заполните бриф')
      renderRoute()
      return
    }
    if ($('#steps')) anchor='steps'
    title=steps[id]+' · Конструктор'
    html=constructorPage(id)
    init=()=>{
      bindConstructor()
      if (id==='brief') missingFields()
    }
  } else if (route==='home' || !location.hash) {
    isHome=true
    html=home()
    if (id==='roles') anchor=id
  } else {
    title='Страница не найдена'
    html='<section class="block"><h1>Страница не найдена</h1><a class="button start" href="#/home">На главную</a></section>'
  }
  document.title=title+' — Кресты'
  $('#header').innerHTML=header(isHome)
  const main=$('#main')
  main.classList.remove('enter')
  main.innerHTML=html
  init?.()
  setPosition(anchor)
  main.classList.add('enter')
}
