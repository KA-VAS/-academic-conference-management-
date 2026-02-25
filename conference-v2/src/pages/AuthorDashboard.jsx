import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import PaperCard from '../components/PaperCard'

export default function AuthorDashboard(){
  const user = getData('currentUser')
  const [title, setTitle] = useState('')
  const [abs, setAbs] = useState('')
  const [papers, setPapers] = useState([])

  useEffect(()=> setPapers((getData('papers')||[]).filter(p=>p.authorId===user?.id)), [])

  function submit(e){ e.preventDefault(); if(!title||!abs) return alert('Fill'); const p = { id: makeId(), title, abstract:abs, authorId:user.id, authorName:user.name, status:'pending' }; const all = [...(getData('papers')||[]), p]; setData('papers', all); setPapers(all.filter(x=>x.authorId===user.id)); setTitle(''); setAbs('') }

  return (
    <div className="page">
      <h2>Author</h2>
      <div className="grid">
        <div>
          <h3>Submit Paper</h3>
          <form className="form" onSubmit={submit}>
            <label>Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} />
            <label>Abstract</label>
            <textarea value={abs} onChange={e=>setAbs(e.target.value)} rows={6}></textarea>
            <div className="form-actions"><button className="btn primary">Submit</button></div>
          </form>
        </div>
        <aside>
          <h3>My Papers</h3>
          <div className="cards">
            {papers.length===0 && <div className="empty">No papers</div>}
            {papers.map(p=> <PaperCard key={p.id} paper={p} />)}
          </div>
        </aside>
      </div>
    </div>
  )
}
