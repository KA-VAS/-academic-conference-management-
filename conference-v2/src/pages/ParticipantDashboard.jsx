import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import SessionCard from '../components/SessionCard'

export default function ParticipantDashboard(){
  const user = getData('currentUser')
  const [sessions, setSessions] = useState([])
  const [regs, setRegs] = useState([])

  useEffect(()=>{ setSessions(getData('sessions')||[]); setRegs((getData('registrations')||[]).filter(r=>r.userId===user?.id)) }, [])

  function register(s){ const all = getData('registrations')||[]; if(all.find(r=>r.userId===user.id && r.sessionId===s.id)) return alert('Already registered'); const r = { id: makeId(), userId:user.id, userName:user.name, sessionId:s.id }; setData('registrations', [...all, r]); setRegs(prev=>[...prev, r]); alert('Registered') }

  return (
    <div className="page">
      <h2>Participant</h2>
      <div className="grid">
        <div>
          <h3>Sessions</h3>
          <div className="cards">
            {sessions.length===0 && <div className="empty">No sessions</div>}
            {sessions.map(s=> <SessionCard key={s.id} session={s} onRegister={register} />)}
          </div>
        </div>
        <aside>
          <h3>My Registrations</h3>
          <div className="cards">
            {regs.length===0 && <div className="empty">No registrations</div>}
            {regs.map(r=> <div className="card" key={r.id}><strong>{r.userName}</strong><div className="muted">Session: {r.sessionId}</div></div>)}
          </div>
        </aside>
      </div>
    </div>
  )
}
