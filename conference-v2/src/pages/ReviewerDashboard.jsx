import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import PaperCard from '../components/PaperCard'

export default function ReviewerDashboard(){
  const [papers, setPapers] = useState([])
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(5)
  const [comment, setComment] = useState('')

  useEffect(()=> setPapers(getData('papers')||[]), [])

  function open(p){ setSelected(p); setScore(5); setComment('') }
  function save(e){ e.preventDefault(); if(!selected) return; const r = { id: makeId(), paperId:selected.id, score:Number(score), comment, reviewerName:(getData('currentUser')||{}).name }; setData('reviews', [...(getData('reviews')||[]), r]); alert('Saved'); setSelected(null) }

  return (
    <div className="page">
      <h2>Reviewer</h2>
      <div className="grid">
        <div>
          <h3>All Papers</h3>
          <div className="cards">
            {papers.length===0 && <div className="empty">No papers</div>}
            {papers.map(p=> <PaperCard key={p.id} paper={p} actions={[{label:'Review', onClick:open}]} />)}
          </div>
        </div>
        <aside>
          <h3>Review</h3>
          {selected ? (
            <form className="form" onSubmit={save}>
              <div className="muted">{selected.title}</div>
              <label>Score</label>
              <input type="number" min="1" max="10" value={score} onChange={e=>setScore(e.target.value)} />
              <label>Comment</label>
              <textarea value={comment} onChange={e=>setComment(e.target.value)} rows={6}></textarea>
              <div className="form-actions"><button className="btn primary">Save</button></div>
            </form>
          ) : <div className="empty">Select paper to review</div>}
        </aside>
      </div>
    </div>
  )
}
