const key = 'kresty-brandbook-draft'
let memoryOnly = false

function warn(message) {
  const box = document.querySelector('#storage-message')
  box.textContent = message
  box.hidden = false
}

function unavailable() {
  memoryOnly = true
  warn('Черновик недоступен. Изменения останутся в памяти до перезагрузки страницы.')
}

export function readDraft() {
  let raw
  try { raw = localStorage.getItem(key) }
  catch { unavailable(); return }
  if (raw === null) return
  try {
    const saved = JSON.parse(raw)
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error()
    return saved
  } catch {
    // Не затираем повреждённую запись при обычной навигации.
    unavailable()
  }
}

export function reportRepair() {
  warn('В черновике не хватало данных или были ошибки. Для этих полей восстановлены исходные значения.')
}

export function storeDraft(data) {
  if (memoryOnly) return
  try { localStorage.setItem(key, JSON.stringify(data)) }
  catch { unavailable() }
}
