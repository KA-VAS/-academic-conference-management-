import React, { useEffect, useState } from 'react'
import { getData, setData, makeId } from '../utils/storage'
import PaperCard from '../components/PaperCard'
import SessionCard from '../components/SessionCard'
import StatsCard from '../components/StatsCard'

export default function AdminDashboard() {
  const [papers, setPapers] = useState([])
  const [sessions, setSessions] = useState([])
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [room, setRoom] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setPapers(getData('papers') || [])
    setSessions(getData('sessions') || [])
  }, [])

  function updatePaper(updated) {
    const all = (getData('papers') || []).map(p => p.id === updated.id ? updated : p)
    setData('papers', all)
    setPapers(all)
  }

  function accept(paper) {
    updatePaper({ ...paper, status: 'accepted' })
  }
  function reject(paper) {
    updatePaper({ ...paper, status: 'rejected' })
  }

  function createSession(e) {
    e.preventDefault()
    if (!title || !time || !room) return alert('Fill all fields')
    const s = { id: makeId(), title, time, room, description: '' }
    const all = [...(getData('sessions') || []), s]
    setData('sessions', all)
    setSessions(all)
    setTitle(''); setTime(''); setRoom('')
  }

  function seedDemo() {
    if (!confirm('Seed demo data? This will add sample users, papers, sessions, and registrations.')) return
    const users = [
      { id: makeId(), name: 'Alice Author', role: 'Author' },
      { id: makeId(), name: 'Rita Reviewer', role: 'Reviewer' },
      { id: makeId(), name: 'Peter Participant', role: 'Participant' }
    ]
    const papers = [
      { id: makeId(), title: 'Deep Learning Advances', abstract: 'An overview of recent progress in deep learning.', authorId: users[0].id, authorName: users[0].name, status: 'pending' },
      { id: makeId(), title: 'Quantum Computing 101', abstract: 'Intro to quantum algorithms and hardware.', authorId: users[0].id, authorName: users[0].name, status: 'accepted' }
    ]
    const sessionsDemo = [
      { id: makeId(), title: 'Keynote: AI', time: '2026-05-01 09:00', room: 'Main Hall', description: 'Opening keynote on AI trends' },
      { id: makeId(), title: 'Workshop: Quantum', time: '2026-05-01 14:00', room: 'Room A', description: 'Hands-on quantum computing' }
    ]
    const reviews = [
      { id: makeId(), paperId: papers[0].id, score: 8, comment: 'Promising work', reviewerName: users[1].name }
    ]
    const registrations = [
      { id: makeId(), userId: users[2].id, userName: users[2].name, sessionId: sessionsDemo[0].id }
    ]

    // merge with existing data
    setData('users', [...(getData('users')||[]), ...users])
    setData('papers', [...(getData('papers')||[]), ...papers])
    setData('sessions', [...(getData('sessions')||[]), ...sessionsDemo])
    setData('reviews', [...(getData('reviews')||[]), ...reviews])
    setData('registrations', [...(getData('registrations')||[]), ...registrations])

    // refresh local state
    setPapers(getData('papers') || [])
    setSessions(getData('sessions') || [])
    alert('Demo data seeded')
  }

  const stats = () => {
    const all = getData('papers') || []
    const regs = getData('registrations') || []
    return {
      total: all.length,
      accepted: all.filter(p => p.status === 'accepted').length,
      rejected: all.filter(p => p.status === 'rejected').length,
      registrations: regs.length
    }
  }

  const filtered = papers.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter(p => filter === 'all' ? true : p.status === filter)

  return (
    <div className="page admin-page">
      <div className="grid">
        <div>
          <h2>Admin Dashboard</h2>
          <div className="controls">
            <input placeholder="Search papers" value={search} onChange={e=>setSearch(e.target.value)} />
            <select value={filter} onChange={e=>setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="pending">Pending</option>
            </select>
            <button className="btn" onClick={seedDemo} style={{marginLeft:8}}>Seed Demo Data</button>
          </div>

          <section>
            <h3>Papers</h3>
            <div className="cards">
              {filtered.length === 0 && <div className="empty">No papers found</div>}
              {filtered.map(p => (
                <PaperCard key={p.id} paper={p} onAction={[{ label: 'Accept', type: 'primary', onClick: accept }, { label: 'Reject', type: 'danger', onClick: reject }]} />
              ))}
            </div>
          </section>
        </div>

        <aside>
          <h3>Create Session</h3>
          <form onSubmit={createSession} className="form">
            <label>Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} />
            <label>Time</label>
            <input value={time} onChange={e=>setTime(e.target.value)} placeholder="e.g. 2026-03-01 10:00" />
            <label>Room</label>
            <input value={room} onChange={e=>setRoom(e.target.value)} />
            <div className="form-actions"><button className="btn" type="submit">Create</button></div>
          </form>

          <h3>Sessions</h3>
          <div className="cards">
            {sessions.length === 0 && <div className="empty">No sessions</div>}
            {sessions.map(s => <SessionCard key={s.id} session={s} />)}
          </div>

          <h3>Statistics</h3>
          <div className="stats-grid">
            <StatsCard title="Total Papers" value={stats().total} />
            <StatsCard title="Accepted" value={stats().accepted} />
            <StatsCard title="Rejected" value={stats().rejected} />
            <StatsCard title="Registrations" value={stats().registrations} />
          </div>
        </aside>
      </div>
    </div>
  )
}
