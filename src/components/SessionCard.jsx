import React from 'react'

export default function SessionCard({ session, onRegister, showRegister }) {
  return (
    <div className="card session-card">
      <h3>{session.title}</h3>
      <p className="muted">{session.time} • Room: {session.room}</p>
      <p>{session.description}</p>
      <div className="card-actions">
        {showRegister && (
          <button className="btn" onClick={() => onRegister && onRegister(session)}>Register</button>
        )}
      </div>
    </div>
  )
}
