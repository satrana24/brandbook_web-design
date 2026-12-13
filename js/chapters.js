import {sections, values, wording} from './content.js'
import {colors,fonts,demo} from './data.js'
import {chapterHead,chapterEnd} from './navigation.js'
import {illustration} from './art.js'
import {icon,number, $, notify} from './utils.js'
import {overview,simulator} from './co-branding.js'
import {printArt} from './templates.js'
import {library} from './materials.js'
import {palettesForm,sample,typeForm,typeSample} from './controls.js'

const toConstructor=(step='brief')=>`<a class="button solid start" href="#/constructor/${step}">В конструктор ${icon('next')}</a>`
const graphics = id => `<div class="duo">${['gray','dark'].map(theme=>`<div class="art-panel ${theme}">${illustration(id)}</div>`).join('')}</div>`
const logo = '<b class="wordmark">КРЕСТЫ</b>'
function comparisons(pairs) {
  return `<div class="duo">${pairs.map(([text,detail],i)=>`<figure>
    <div class="comparison ${i?'wrong':''}">${text}</div>
    <figcaption>${i?'Избегайте':'Рекомендуем'} · ${detail}</figcaption></figure>`).join('')}</div>`
}

function colorCards() {
  return `<div class="swatches">${colors.map(([title,hex,rgb,use],i)=>`<article class="${['dark','light','red'][i]}">
    <h3>${title}</h3>
    <button class="plain" data-copy="${hex}" aria-label="Скопировать HEX ${hex}">${hex}${icon('copy')}</button>
    <span>RGB ${rgb}</span><p>${use}</p>
  </article>`).join('')}</div>`
}
function alphabet() {
  return Object.values(fonts).map(font=>`<div class="alphabet">
    <div><h3 style="font-family:'${font.title}'">${font.title}</h3><p>${font.use}</p></div>
    <div style="font-family:'${font.title}'">Аа Бб Вв Гг Дд Ее Ёё Жж Зз Ии Йй Кк Лл Мм Нн Оо Пп Рр Сс Тт Уу Фф Хх Цц Чч Шш Щщ Ъъ Ыы Ьь Ээ Юю Яя<br>0123456789 · №?! % &amp; + «» @</div>
  </div>`).join('')
}
function eventArt(square, slogan, event, date, paletteId, layoutId) {
  return `<figure>${printArt({...demo,slogan,layoutId,paletteId},square,event,date)}
    <figcaption>${event} · ${slogan}</figcaption></figure>`
}

const examples={
  about:{
    concept:()=>`<figure class="scheme">${illustration('about')}<figcaption>Авторская схема · Условный вид комплекса</figcaption></figure>`,
    mission:()=>`<div class="facts">${values.map(([title,text],i)=>`<article><b>${number(i)}</b><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>`,
    direction:()=>'<div class="quote dark">Пространство<br>новых смыслов<span class="stop">.</span></div>'
  },
  logo:{
    wordmark:()=>`<div class="duo"><div class="logo-box gray">${logo}</div><div class="logo-box dark">${logo}</div></div>`,
    margin:()=>`<div class="clearspace"><div>${logo}</div></div>`,
    usage:()=>comparisons([[logo,'Монохромное написание'],[logo,'Искажение пропорций']]),
    motion:()=>`<div class="logo-box dark" id="motion"><img src="./assets/icons/mark.svg" alt="">${logo}</div>
      <button class="start" data-motion>Воспроизвести анимацию</button>`
  },
  colors:{
    codes:colorCards,
    contrast:()=>`<div class="contrast">${['light','dark','red'].map((theme,i)=>`<div class="${theme}"><span>Новые смыслы</span><small>${['Светлый фон · 9,8','Тёмный фон · 9,8','Текст #171010 · 4,98'][i]} к 1</small></div>`).join('')}</div>`,
    palettes:()=>`<div class="editor">${palettesForm()}<div data-sample>${sample()}</div></div>${toConstructor('colors')}`
  },
  typography:{
    fonts:alphabet,
    scale:()=>`<div class="scale"><h3>Открытая мастерская</h3><p>Как меняется здание, когда в нём появляются художники? На встрече обсудим, как авторы работают с пространством и что замечают в нём первыми.</p><small>21 июня · 18:00 · Вход свободный</small></div>`,
    test:()=>`<div class="editor">${typeForm()}<div data-type>${typeSample()}</div></div>${toConstructor('typography')}`
  },
  graphics:{grid:()=>graphics('grid'),modules:()=>graphics('modules'),rhythm:()=>graphics('resident')},
  events:{
    poster:()=>`<div class="event single">${eventArt(false,'Музыка двора','Вечер звука','04.07 / 19:00','contrast','modular')}</div>`,
    show:()=>`<div class="event duo">${eventArt(false,'Слои времени','Выставка','10.05 — 10.06','history','center')}${eventArt(false,'Читая город','Лекция','17.05 / 18:00','architecture','center')}</div>`,
    social:()=>`<div class="event single">${eventArt(true,'Линии и формы','Мастерская','09.06 / 12:00','architecture','modular')}</div>${toConstructor()}`
  },
  cobranding:{principles:overview,simulator}
}

export function chapter(id,anchor) {
  const blocks=sections[id].blocks
  return chapterHead(id)+`<nav class="anchor-links" aria-label="Подразделы">${blocks.map(([key,title],i)=>
    `<a href="#/section/${id}/${key}">${number(i)} / ${title}</a>`).join('')}</nav>`+
    blocks.map(([key,title,text],i)=>{
      let example
      if (id==='materials') example=library(anchor)
      else if (id==='voice') example=comparisons(wording[key].map((phrase,j)=>['«'+phrase+'»',j?'Тяжёлая или размытая фраза':'Простая формулировка']))
      else example=examples[id]?.[key]?.() || ''
      return `<section class="block" id="${key}" tabindex="-1">
        <div class="rule"><h2><span>${number(i)} /</span> ${title}</h2><p>${text}</p></div>
        ${example}
      </section>`
    }).join('')+chapterEnd(id)
}

export async function copyColor(value) {
  try {
    await navigator.clipboard.writeText(value)
    notify('Скопировано '+value)
  } catch {
    // Запасной вариант для локальных серверов без Clipboard API.
    const temp=document.createElement('input')
    temp.value=value
    temp.style.cssText='position:fixed;top:0;left:-500px'
    const active=document.activeElement
    document.body.append(temp)
    temp.select()
    let success=false
    try { success=document.execCommand('copy') } catch {}
    temp.remove()
    active.focus()
    if (success) notify('Скопировано '+value)
    else window.prompt('Скопируйте HEX-код вручную',value)
  }
}
