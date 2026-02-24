import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import SessionCard from '../components/SessionCard'

export default function ParticipantDashboard(){
  const [sessions, setSessions] = useState([])
  const [registered, setRegistered] = useState([])
  const user = getData('currentUser')

  useEffect(()=>{
    setSessions(getData('sessions') || [])
    const regs = (getData('registrations') || []).filter(r => r.userId === (user && user.id))
    setRegistered(regs)
  }, [])

  function register(session){
    const regs = getData('registrations') || []
    const already = regs.find(r => r.userId === user.id && r.sessionId === session.id)
    if (already) return alert('Already registered for this session')
    const r = { id: makeId(), userId: user.id, userName: user.name, sessionId: session.id }
    const all = [...regs, r]
    setData('registrations', all)
    setRegistered(all.filter(x=>x.userId===user.id))
    alert('Registered')
  }

  return (
    <div className="page">
      <h2>Participant Dashboard</h2>
      <div className="grid">
        <div>
          <h3>Sessions</h3>
          <div className="cards">
            {sessions.length===0 && <div className="empty">No sessions scheduled</div>}
            {sessions.map(s=> <SessionCard key={s.id} session={s} onRegister={register} showRegister={true} />)}
          </div>
        </div>

        <aside>
          <h3>My Registrations</h3>
          <div className="cards">
            {registered.length===0 && <div className="empty">No registrations</div>}
            {registered.map(r => (
              <div className="card" key={r.id}><strong>{r.userName}</strong><div className="muted">Session ID: {r.sessionId}</div></div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
