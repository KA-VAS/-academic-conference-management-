import React, { useEffect, useState } from 'react'
import { getData, setData } from '../utils/storage'
import PaperCard from '../components/PaperCard'

export default function AdminPapers(){
  const [papers, setPapers] = useState([])
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(()=> setPapers(getData('papers')||[]), [])

  function update(p){ const all = (getData('papers')||[]).map(x=>x.id===p.id?p:x); setData('papers', all); setPapers(all) }
  function accept(p){ update({...p, status:'accepted'}) }
  function reject(p){ update({...p, status:'rejected'}) }

  const list = papers.filter(p=> p.title.toLowerCase().includes(q.toLowerCase())).filter(p=> filter==='all' ? true : p.status===filter)

  return (
    <div className="page">
      <h2>Papers</h2>
      <div className="controls">
        <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div className="cards" style={{marginTop:12}}>
        {list.length===0 && <div className="empty">No papers</div>}
        {list.map(p => <PaperCard key={p.id} paper={p} actions={[{label:'Accept', type:'primary', onClick:accept},{label:'Reject', type:'danger', onClick:reject}]} />)}
      </div>
    </div>
  )
}
