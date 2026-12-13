import {$, $$, notify} from './utils.js'
import {fields, fonts} from './data.js'
import {state,update} from './state.js'
import {footer} from './navigation.js'
import {renderRoute,validateTransition} from './router.js'
import {checkField} from './constructor.js'
import {mockups} from './templates.js'
import {weightOptions,sample,typeSample} from './controls.js'
import {pairing} from './co-branding.js'
import {copyColor} from './chapters.js'
import {openSearch} from './search.js'

// Обновляем только области предпросмотра, сохраняя фокус и положение курсора.
function refreshExamples() {
  const draw={'[data-sample]':sample,'[data-type]':typeSample,'[data-pair]':pairing,'[data-mockups]':mockups}
  for (const [selector,render] of Object.entries(draw)) {
    const node=$(selector)
    if (node) node.innerHTML=render()
  }
  if ($('#size')) $('#size').textContent=state.fontSize+' px'
  for (const btn of $$('[data-choice]')) btn.setAttribute('aria-pressed',state[btn.dataset.choice]===btn.value)
}

document.addEventListener('draftchange',refreshExamples)
document.addEventListener('input',event=>{
  const field=event.target.dataset.field
  if (!field) return
  const value=event.target.value
  update({[field]:['fontSize','fontWeight'].includes(field)?Number(value):value})
  if (field==='fontId') $('[data-field="fontWeight"]').innerHTML=weightOptions()
  if (Object.hasOwn(fields,field)) checkField(field)
})

document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if (button) {
    if (button.id==='open-search') openSearch()
    if (button.hasAttribute('data-up')) { window.scrollTo(0,0); $('.signature').focus() }
    if (button.dataset.choice) update({[button.dataset.choice]:button.value})
    if (button.dataset.copy) copyColor(button.dataset.copy)
    if (button.hasAttribute('data-motion')) {
      const logo=$('#motion')
      logo.classList.remove('play')
      void logo.offsetWidth
      logo.classList.add('play')
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) notify('Анимация отключена в настройках устройства')
    }
  }
  const link=e.target.closest('a')
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  if (link.classList.contains('skip')) {
    e.preventDefault()
    $('#main').focus()
    return
  }
  if (link.hash.startsWith('#/constructor/') && link.hash!=='#/constructor/brief' && !validateTransition()) {
    e.preventDefault()
  } else if (link.hash && link.hash===location.hash) {
    e.preventDefault()
    renderRoute()
  }
})

document.addEventListener('keydown',e=>{
  if (e.key===' ' && e.target.matches('a[href]')) {
    e.preventDefault()
    e.target.click()
  }
  if ((e.ctrlKey||e.metaKey) && e.code==='KeyK' && !$('dialog[open]')) {
    e.preventDefault()
    openSearch()
  }
})

$('footer').innerHTML=footer()
history.scrollRestoration='manual'
window.addEventListener('hashchange',renderRoute)
renderRoute()
// Для прямого перехода к результату загружаем шрифты до повторного измерения строк.
const fontRequests = Object.values(fonts).flatMap(font =>
  font.weights.map(weight=>document.fonts.load(weight+' 40px "'+font.title+'"'))
)
Promise.all(fontRequests)
  .then(refreshExamples).catch(()=>notify('Используется системный шрифт'))
