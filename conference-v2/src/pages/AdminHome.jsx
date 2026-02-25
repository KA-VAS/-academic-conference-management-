import React from 'react'
import { getData, setData, makeId } from '../utils/storage'
import StatsCard from '../components/StatsCard'

export default function AdminHome(){
  function stats(){
    const papers = getData('papers') || []
    const regs = getData('registrations') || []
    return { total: papers.length, accepted: papers.filter(p=>p.status==='accepted').length, rejected: papers.filter(p=>p.status==='rejected').length, registrations: regs.length }
  }

  function seed(){
    if(!confirm('Seed sample data?')) return
    const uid = makeId
    const users = [{ id: uid(), name:'Seed Author', role:'Author' }]
    const papers = [{ id: uid(), title:'Seed Paper', abstract:'Seeded', authorId:users[0].id, authorName:users[0].name, status:'pending' }]
    setData('users', [...(getData('users')||[]), ...users])
    setData('papers', [...(getData('papers')||[]), ...papers])
    alert('Seeded')
    window.location.reload()
  }

  const s = stats()
  return (
    <div className="page">
      <h2>Admin Overview</h2>
      <div style={{display:'flex',gap:12}}>
        <button className="btn" onClick={seed}>Seed Sample</button>
        <button className="btn" onClick={()=>{navigator.clipboard?.writeText(location.href); alert('Copied URL')}}>Share</button>
      </div>
      <div className="stats-grid" style={{marginTop:16}}>
        <StatsCard title="Total Papers" value={s.total} />
        <StatsCard title="Accepted" value={s.accepted} />
        <StatsCard title="Rejected" value={s.rejected} />
        <StatsCard title="Registrations" value={s.registrations} />
      </div>
    </div>
  )
}
