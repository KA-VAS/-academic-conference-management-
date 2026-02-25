import React from 'react'

export default function StatsCard({ title, value }){
  return (
    <div className="card stat">
      <div className="num">{value}</div>
      <div className="muted">{title}</div>
    </div>
  )
}
