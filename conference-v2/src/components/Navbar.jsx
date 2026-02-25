import React from 'react'
import { getData } from '../utils/storage'

export default function Navbar({ onToggleDark, dark }){
  const user = getData('currentUser')
  return (
    <header className="nv">
      <div className="brand">ConfManager<span className="v2">v2</span></div>
      <div className="nav-tools">
        <button className="btn ghost" onClick={onToggleDark}>{dark? '🌞' : '🌙'}</button>
        {user ? (<div className="user">{user.name} • {user.role}</div>) : null}
      </div>
    </header>
  )
}
