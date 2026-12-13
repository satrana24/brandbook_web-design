import { repeat } from './utils.js'

// Модульные иллюстрации плашек и образцы графического языка.
export const cross = 'M-23 -70H23V-23H70V23H23V70H-23V23H-70V-23H-23Z'
const art = {
  designer: () => `<g transform="translate(137 139) scale(1 .62) rotate(45) scale(1.13)" fill="var(--surface)" stroke="currentColor" stroke-width="2.1">
    ${repeat(9,i=>`<path d="${cross}" transform="translate(${-i*9} ${-i*9})" />`)}
    </g>`,
  organizer: () => `<g transform="translate(140 100)" fill="currentColor">${repeat(30,i=>`<path d="M-5 -93H5L2 -23H-2Z" transform="rotate(${i*12})"/>`)}</g>`,
  resident: () => `<g fill="currentColor">
    ${repeat(6,i=>`<path transform="translate(${42+i*25} ${20+i*9})" d="M0 130V37a37 37 0 0 1 74 0v93H60V37a23 23 0 0 0-46 0v93Z" fill-rule="evenodd"/>`)}</g>`,
  marketing: () => `<g transform="translate(130 118) scale(.91) rotate(-23)" stroke="var(--red)" stroke-width="4" fill="none">
    ${repeat(14,i=>`<ellipse cx="${i*13-84}" cy="0" rx="${16+i*2.7}" ry="${23+i*5.3}"/>`)}</g>`,
  grid: () => `<g stroke="currentColor" stroke-width="1">${repeat(10,i=>`<path d="M${50+i*20} 10v180M50 ${10+i*20}h180"/>`)}</g><path fill="var(--red)" d="${cross}" transform="translate(130 90) scale(.86)"/>`,
  modules: () => repeat(24,i=>`<path fill="${i===14?'var(--red)':'currentColor'}" transform="translate(${40+(i%6)*40} ${40+Math.floor(i/6)*40}) scale(.23)" d="${cross}"/>`),
  logo: () => '<text x="140" y="120" text-anchor="middle" fill="currentColor" font-family="Inter" font-size="57" font-weight="850" letter-spacing="-4">КРЕСТЫ</text>',
  typography: () => '<text x="140" y="145" text-anchor="middle" font-size="156" font-family="Anonymous Pro" font-weight="bold" fill="currentColor">Аа</text>',
  colors: () => '<path d="M34 30h78v140H34z" fill="#433333"/><path d="M112 30h66v140h-66z" fill="#e9e9e9"/><path d="M178 30h68v140h-68z" fill="#EB4A38"/>',
  voice: () => '<text x="140" y="135" text-anchor="middle" font-size="160" font-family="Inter" font-weight="800" fill="currentColor">«»</text>',
  cobranding: () => `<path d="${cross}" fill="var(--red)" transform="translate(74 100) scale(.66)"/><path d="M140 47v106" stroke="currentColor"/><circle cx="206" cy="100" r="46" fill="currentColor"/>`,
  events: () => `<g transform="rotate(-10 140 100)"><rect x="81" y="15" width="118" height="170" fill="var(--red)"/><text x="90" y="50" font-size="31" font-weight="bold">21.06</text><g transform="translate(70 65) scale(.5)">${art.organizer()}</g></g>`,
  constructor: () => `<rect x="26" y="26" width="105" height="148" fill="var(--red)"/><rect x="145" y="69" width="105" height="105" fill="currentColor"/><g transform="translate(13 64) scale(.46)">${art.organizer()}</g><path d="${cross}" fill="var(--surface)" transform="translate(197 121) scale(.55)"/>`,
  materials: () => repeat(6,i=>`<rect x="${36+i*17}" y="${14+i*10}" width="125" height="123" stroke="currentColor" stroke-width="2" fill="var(--surface)"/>`)+'<path d="M184 90v68m-27-27 27 27 27-27" stroke="currentColor" stroke-width="4" fill="none"/>'
}
export function illustration(id) {
  if (id === 'about') return '<img src="./assets/graphics/architecture.svg" alt="Условная аксонометрия исторического комплекса">'
  return `<svg aria-hidden="true" viewBox="0 0 280 200">${art[id==='graphics'?'modules':id]()}</svg>`
}
