export function getData(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('getData error', e)
    return null
  }
}

export function setData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('setData error', e)
  }
}

function uid() {
  return Date.now() + Math.floor(Math.random() * 10000)
}

export function initStorage() {
  const seedIfEmpty = (k, v) => {
    if (!getData(k)) setData(k, v)
  }

  seedIfEmpty('users', [])
  seedIfEmpty('papers', [])
  seedIfEmpty('reviews', [])
  seedIfEmpty('sessions', [])
  seedIfEmpty('registrations', [])
  seedIfEmpty('conference', { id: uid(), name: 'Sample Conference', year: new Date().getFullYear() })
}

export function makeId() {
  return uid()
}
