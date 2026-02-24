import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import PaperCard from '../components/PaperCard'

export default function AuthorDashboard() {
  const user = getData('currentUser')
  const [title, setTitle] = useState('')
  const [abstract, setAbstract] = useState('')
  const [papers, setPapers] = useState([])
  const [search, setSearch] = useState('')

  useEffect(()=>{
    const all = (getData('papers') || []).filter(p => p.authorId === user.id)
    setPapers(all)
  }, [])

  function submit(e){
    e.preventDefault()
    if (!title.trim() || !abstract.trim()) return alert('Fill in all fields')
    const p = { id: makeId(), title: title.trim(), abstract: abstract.trim(), authorId: user.id, authorName: user.name, status: 'pending' }
    const all = [...(getData('papers') || []), p]
    setData('papers', all)
    setPapers(all.filter(x => x.authorId === user.id))
    setTitle(''); setAbstract('')
  }

  const filtered = papers.filter(p=>p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="page">
      <h2>Author Dashboard</h2>
      <div className="grid">
        <div>
          <h3>Submit Paper</h3>
          <form onSubmit={submit} className="form">
            <label>Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} />
            <label>Abstract</label>
            <textarea value={abstract} onChange={e=>setAbstract(e.target.value)} rows={6} />
            <div className="form-actions"><button className="btn primary">Submit</button></div>
          </form>
        </div>

        <aside>
          <h3>My Papers</h3>
          <input placeholder="Search by title" value={search} onChange={e=>setSearch(e.target.value)} />
          <div className="cards">
            {filtered.length === 0 && <div className="empty">No submissions yet</div>}
            {filtered.map(p=> <PaperCard key={p.id} paper={p} showActions={false} />)}
          </div>
        </aside>
      </div>
    </div>
  )
}
