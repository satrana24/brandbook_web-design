import { state } from './state.js'
import { palettes, fonts } from './data.js'
import { escapeText as esc, repeat } from './utils.js'
import { cross } from './art.js'

// Измеряем строку в выбранном шрифте. Сам плакат состоит из векторных объектов SVG.
const measure = document.createElement('canvas').getContext('2d')
function splitLines(text,width) {
  const lines=[]
  let line=''
  for (const word of text.trim().split(/\s+/)) {
    const candidate = line ? line+' '+word : word
    if (measure.measureText(candidate).width<=width) { line=candidate; continue }
    if (line) lines.push(line)
    line=''
    for (const ch of word) {
      if (measure.measureText(line+ch).width>width) { lines.push(line); line='' }
      line+=ch
    }
  }
  if (line) lines.push(line)
  // Если длинное название без пробелов всё же разделено, уравниваем строки.
  if (!/\s/.test(text) && lines.length>1) {
    const chars=Array.from(text)
    const length=Math.ceil(chars.length/lines.length)
    const balanced=[]
    for(let i=0;i<chars.length;i+=length) balanced.push(chars.slice(i,i+length).join(''))
    if (balanced.every(row=>measure.measureText(row).width<=width)) return balanced
  }
  return lines
}

// Размер задаёт верхнюю границу. Уменьшаем кегль только при нехватке места.
function textBlock(text, font, weight, size, x, y, width, height, center) {
  let lines
  const startSize=size
  const words=text.trim().split(/\s+/)
  do {
    measure.font=weight+' '+size+'px "'+font+'"'
    lines=splitLines(text, width-6)
    // По возможности сохраняем слова целиком, особенно короткие названия.
    const needsWrap=words.some(word=>measure.measureText(word).width>width-6)
    if ((!needsWrap || size<=startSize*.55) && lines.length*size*1.12<=height || size<=12) break
    size--
  } while (true)
  const top = y + (center ? (height-lines.length*size*1.12)/2 : 0)
  return `<text font-size="${size}" font-weight="${weight}" text-anchor="${center?'middle':'start'}">
    ${lines.map((line,i)=>`<tspan x="${x}" y="${top+(i*1.12+.87)*size}">${esc(line)}</tspan>`).join('')}
  </text>`
}

function modularArt(height, p) {
  const unit=height/2
  return `<g transform="translate(36 0)">
    <path d="M0 0H528V${height}H0Z" fill="${p.ink}"/>
    <path d="M0 0H${unit*2}V${height}H0Z" fill="${p.accent}"/>
    <g transform="translate(${unit} ${unit}) scale(${height/180})">
      <path d="${cross}" fill="${p.ink}"/>
    </g>
    <g transform="translate(${height} 0) scale(${(528-height)/200} ${height/200})">
      ${repeat(10,i=>`<path d="M${10+i*20} 0V200" stroke="${p.bg}" stroke-width="${2+i*1.6}"/>`)}
    </g>
  </g>`
}

function centralArt(y, size,p) {
  return `<g transform="translate(300 ${y}) scale(${size/200})">
    ${repeat(32,i=>`<path fill="${p.accent}" transform="rotate(${i*11.25})" d="M-5 -100h10L3 -50H-3Z"/>`)}
    <path d="${cross}" transform="scale(.48)" fill="${p.ink}"/>
  </g>`
}

export function printArt(data=state, square=false, event='Открытая программа', date='21.06 / 18:00') {
  const p=palettes[data.paletteId], family=fonts[data.fontId].title, size=data.fontSize
  const central=data.layoutId==='center', h=square?600:600*Math.SQRT2
  const typography=(text,fs,y,height)=>textBlock(text,family,data.fontWeight,fs,central?300:36,y,528,height,central)
  const label=square?'Карточка для соцсетей':'Постер мероприятия'
  const name=data.name.trim().toUpperCase() || 'Название'
  const slogan=data.slogan.trim() || 'Слоган'
  const top=square?130:180, bottom=square?112:145
  const content=central
    ? typography(name,size+12,82,top)+centralArt(h*.51,square?165:263,p)+typography(slogan,Math.round(size*.68),h-bottom-79,bottom)
    : typography(name,Math.round(size*1.42),91,top)+typography(slogan,Math.round(size*.64),97+top,bottom)+
      `<g transform="translate(0 ${square?363:460})">${modularArt(square?155:300,p)}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label+': '+name+'. '+slogan)}"
    viewBox="0 0 600 ${h}" style="font-family:'${family}',sans-serif;letter-spacing:normal" fill="${p.ink}">
    <rect width="600" height="${h}" fill="${p.bg}"/>
    <g font-size="21" font-weight="${data.fontWeight}">
      <text x="36" y="51">${event}</text><text x="564" y="51" text-anchor="end">${date}</text>
      <path d="M36 70H564M36 ${h-62}H564" stroke="${p.ink}" stroke-width="2"/>
      <text x="36" y="${h-27}">Вход свободный</text>
      <text x="564" y="${h-27}" text-anchor="end">${square?'02 / 02':'01 / 02'}</text>
    </g>${content}
  </svg>`
}

export function mockups() {
  return `<div class="mockups">
    <figure>${printArt()}<figcaption>01 / Постер · А-серия</figcaption></figure>
    <figure>${printArt(state,true)}<figcaption>02 / Соцсети · 1:1</figcaption></figure>
  </div>`
}
