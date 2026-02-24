import React from 'react'

export default function PaperCard({ paper, onAction, showActions=true }) {
  return (
    <div className="card paper-card">
      <h3>{paper.title}</h3>
      <p className="muted">By: {paper.authorName}</p>
      <p>{paper.abstract}</p>
      <div className="paper-meta">
        <span className={`status ${paper.status || 'pending'}`}>{paper.status || 'pending'}</span>
        <span className="muted">ID: {paper.id}</span>
      </div>
      {showActions && (
        <div className="card-actions">
          {onAction && onAction.map(a => (
            <button key={a.label} className={`btn ${a.type || ''}`} onClick={() => a.onClick(paper)}>{a.label}</button>
          ))}
        </div>
      )}
    </div>
  )
}
