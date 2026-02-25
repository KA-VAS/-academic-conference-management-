import React from 'react'

export default function SessionCard({ session, onRegister }){
  return (
    <article className="card session">
      <h4>{session.title}</h4>
      <div className="muted">{session.time} • {session.room}</div>
      <p className="paper-abs">{session.description}</p>
      {onRegister && <div className="card-actions"><button className="btn" onClick={()=>onRegister(session)}>Register</button></div>}
    </article>
  )
}
