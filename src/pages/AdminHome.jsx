import React from 'react'
import { getData, makeId, setData } from '../utils/storage'
import StatsCard from '../components/StatsCard'

export default function AdminHome(){
  function stats(){
    const all = getData('papers') || []
    const regs = getData('registrations') || []
    return {
      total: all.length,
      accepted: all.filter(p=>p.status==='accepted').length,
      rejected: all.filter(p=>p.status==='rejected').length,
      registrations: regs.length
    }
  }

  function seedDemo(){
    if(!confirm('Seed demo data? This will add sample users, papers, sessions, and registrations.')) return
    const uid = makeId
    const users = [
      { id: uid(), name: 'Alice Author', role: 'Author' },
      { id: uid(), name: 'Rita Reviewer', role: 'Reviewer' },
      { id: uid(), name: 'Peter Participant', role: 'Participant' }
    ]
    const papers = [
      { id: uid(), title: 'Deep Learning Advances', abstract: 'An overview of recent progress in deep learning.', authorId: users[0].id, authorName: users[0].name, status: 'pending' },
      { id: uid(), title: 'Quantum Computing 101', abstract: 'Intro to quantum algorithms and hardware.', authorId: users[0].id, authorName: users[0].name, status: 'accepted' }
    ]
    const sessionsDemo = [
      { id: uid(), title: 'Keynote: AI', time: '2026-05-01 09:00', room: 'Main Hall', description: 'Opening keynote on AI trends' },
      { id: uid(), title: 'Workshop: Quantum', time: '2026-05-01 14:00', room: 'Room A', description: 'Hands-on quantum computing' }
    ]
    const reviews = [ { id: uid(), paperId: papers[0].id, score:8, comment:'Promising work', reviewerName: users[1].name } ]
    const registrations = [ { id: uid(), userId: users[2].id, userName: users[2].name, sessionId: sessionsDemo[0].id } ]

    setData('users', [...(getData('users')||[]), ...users])
    setData('papers', [...(getData('papers')||[]), ...papers])
    setData('sessions', [...(getData('sessions')||[]), ...sessionsDemo])
    setData('reviews', [...(getData('reviews')||[]), ...reviews])
    setData('registrations', [...(getData('registrations')||[]), ...registrations])
    alert('Demo data seeded')
    window.location.reload()
  }

  const s = stats()

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <div style={{display:'flex',gap:12,marginTop:12}}>
        <button className="btn" onClick={seedDemo}>Seed Demo Data</button>
      </div>

      <h3 style={{marginTop:20}}>Statistics</h3>
      <div className="stats-grid">
        <StatsCard title="Total Papers" value={s.total} />
        <StatsCard title="Accepted" value={s.accepted} />
        <StatsCard title="Rejected" value={s.rejected} />
        <StatsCard title="Registrations" value={s.registrations} />
      </div>
    </div>
  )
}
