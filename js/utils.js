export const $ = (selector, root=document) => root.querySelector(selector)
export const $$ = (selector, root=document) => [...root.querySelectorAll(selector)]
export const number = i => String(i+1).padStart(2,'0')
export const repeat = (count, draw) => Array.from({length:count}, (_,i)=>draw(i)).join('')

// Только для текстовых узлов и заключённых в кавычки значений атрибутов.
export function escapeText(text) {
  const special = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }
  return String(text).replace(/[&<>"']/g, char => special[char])
}

const paths = {
  arrow:'M3 12H21M13 4l8 8-8 8', next:'M4 20 20 4M4 4h16v16',
  down:'M12 2v20M3 13l9 9 9-9', close:'M4 4l16 16M20 4 4 20',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l6 6',
  copy:'M8 8h13v13H8ZM16 5V3H3v13h2',
  download:'M12 2v14m-6-6 6 6 6-6M3 17v4h18v-4',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  check:'M2 12l7 7L22 5', swap:'M2 7h19l-5-5M22 17H3l5 5'
}
export function icon(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="${name==='grid'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='grid'?0:1.75}" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}

let timeout
export function notify(text) {
  $('#notice').textContent = text
  clearTimeout(timeout)
  timeout = setTimeout(()=> { $('#notice').textContent='' }, 3000)
}
export function options(items,selected) {
  return Object.entries(items).map(([id,label])=>`<option value="${id}" ${String(selected)===id?'selected':''}>${label}</option>`).join('')
}

export function linkTo(id) {
  return id === 'constructor' ? '#/constructor/brief' : '#/section/'+id
}
