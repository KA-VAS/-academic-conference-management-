import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import SessionCard from '../components/SessionCard'

export default function AdminSessions(){
  const [sessions, setSessions] = useState([])
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [room, setRoom] = useState('')

  useEffect(()=>{
    setSessions(getData('sessions') || [])
  }, [])

  function createSession(e){
    e.preventDefault()
    if(!title || !time || !room) return alert('Fill all fields')
    const s = { id: makeId(), title, time, room, description: '' }
    const all = [...(getData('sessions')||[]), s]
    setData('sessions', all)
    setSessions(all)
    setTitle(''); setTime(''); setRoom('')
  }

  return (
    <div className="page">
      <h2>Sessions</h2>
      <div className="grid">
        <div>
          <form onSubmit={createSession} className="form">
            <label>Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} />
            <label>Time</label>
            <input value={time} onChange={e=>setTime(e.target.value)} placeholder="e.g. 2026-03-01 10:00" />
            <label>Room</label>
            <input value={room} onChange={e=>setRoom(e.target.value)} />
            <div className="form-actions"><button className="btn" type="submit">Create</button></div>
          </form>
        </div>

        <aside>
          <h3>Sessions</h3>
          <div className="cards">
            {sessions.length===0 && <div className="empty">No sessions</div>}
            {sessions.map(s=> <SessionCard key={s.id} session={s} />)}
          </div>
        </aside>
      </div>
    </div>
  )
}
