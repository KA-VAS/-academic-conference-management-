import React from 'react'
import { NavLink } from 'react-router-dom'
import { getData } from '../utils/storage'

export default function Sidebar({ collapsed, onToggle }) {
  const user = getData('currentUser') || { role: null }
  const role = user.role

  const menus = {
    Admin: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/papers', label: 'Papers' },
      { to: '/admin/sessions', label: 'Sessions' }
    ],
    Author: [
      { to: '/author', label: 'Dashboard' },
      { to: '/author/submit', label: 'Submit Paper' }
    ],
    Reviewer: [
      { to: '/reviewer', label: 'Dashboard' },
      { to: '/reviewer/papers', label: 'Review Papers' }
    ],
    Participant: [
      { to: '/participant', label: 'Dashboard' },
      { to: '/participant/sessions', label: 'Sessions' }
    ]
  }

  return (
    <aside className={"sidebar " + (collapsed ? 'collapsed' : '')}>
      <button className="collapse-btn" onClick={onToggle}>{collapsed ? '☰' : '✕'}</button>
      <nav>
        {(menus[role] || []).map(m => (
          <NavLink key={m.to} to={m.to} className={({isActive}) => isActive ? 'active' : ''}>{m.label}</NavLink>
        ))}
      </nav>
    </aside>
  )
}
