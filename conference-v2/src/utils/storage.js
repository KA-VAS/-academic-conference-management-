export function getData(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null } catch(e){ console.error(e); return null }
}
export function setData(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch(e){ console.error(e) } }
export function makeId(){ return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9) }

export function initStorage() {
  const seedIfEmpty = (k, v) => { if (!getData(k)) setData(k, v) }
  seedIfEmpty('users', [])
  seedIfEmpty('papers', [])
  seedIfEmpty('reviews', [])
  seedIfEmpty('sessions', [])
  seedIfEmpty('registrations', [])
  seedIfEmpty('conference', { id: makeId(), name: 'Conference v2', year: new Date().getFullYear() })
  // first-run auto-seed (small sample) if truly empty
  if ((getData('papers') || []).length === 0) {
    const uid = makeId
    const users = [{ id: uid(), name: 'Demo Author', role: 'Author' }]
    const papers = [{ id: uid(), title: 'Demo Paper', abstract: 'Auto-seeded demo paper.', authorId: users[0].id, authorName: users[0].name, status: 'pending' }]
    setData('users', users)
    setData('papers', papers)
  }
}

export function exportData(){
  const dump = {
    users: getData('users')||[],
    papers: getData('papers')||[],
    reviews: getData('reviews')||[],
    sessions: getData('sessions')||[],
    registrations: getData('registrations')||[],
    conference: getData('conference')||{}
  }
  return JSON.stringify(dump, null, 2)
}

export function importData(jsonStr){
  try{ const obj = JSON.parse(jsonStr); if(obj.users) setData('users', obj.users); if(obj.papers) setData('papers', obj.papers); if(obj.sessions) setData('sessions', obj.sessions); if(obj.reviews) setData('reviews', obj.reviews); if(obj.registrations) setData('registrations', obj.registrations); if(obj.conference) setData('conference', obj.conference); return true } catch(e){console.error(e); return false}
}
