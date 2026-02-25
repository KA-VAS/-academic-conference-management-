import React from 'react'

export default function PaperCard({ paper, actions }){
  return (
    <article className="card paper">
      <div className="paper-head">
        <h4>{paper.title}</h4>
        <span className={`pill ${paper.status||'pending'}`}>{paper.status||'pending'}</span>
      </div>
      <p className="muted">By {paper.authorName}</p>
      <p className="paper-abs">{paper.abstract}</p>
      {actions && (
        <div className="card-actions">{actions.map(a=> <button key={a.label} className={`btn ${a.type||''}`} onClick={()=>a.onClick(paper)}>{a.label}</button>)}</div>
      )}
    </article>
  )
}
