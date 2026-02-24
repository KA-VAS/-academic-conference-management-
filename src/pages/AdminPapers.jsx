import React, { useEffect, useState } from 'react'
import { getData, setData } from '../utils/storage'
import PaperCard from '../components/PaperCard'

export default function AdminPapers(){
  const [papers, setPapers] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(()=>{
    setPapers(getData('papers') || [])
  }, [])

  function updatePaper(updated){
    const all = (getData('papers')||[]).map(p=>p.id===updated.id?updated:p)
    setData('papers', all)
    setPapers(all)
  }

  function accept(p){ updatePaper({...p, status:'accepted'}) }
  function reject(p){ updatePaper({...p, status:'rejected'}) }

  const filtered = papers.filter(p=>p.title.toLowerCase().includes(search.toLowerCase()))
    .filter(p=> filter==='all' ? true : p.status===filter)

  return (
    <div className="page">
      <h2>Papers</h2>
      <div className="controls">
        <input placeholder="Search papers" value={search} onChange={e=>setSearch(e.target.value)} />
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <div className="cards" style={{marginTop:12}}>
        {filtered.length===0 && <div className="empty">No papers found</div>}
        {filtered.map(p=> <PaperCard key={p.id} paper={p} onAction={[{label:'Accept', type:'primary', onClick:accept},{label:'Reject', type:'danger', onClick:reject}]} />)}
      </div>
    </div>
  )
}
