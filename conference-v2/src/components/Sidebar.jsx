import React from 'react'
import { NavLink } from 'react-router-dom'
import './sidebar.css'

export default function Sidebar(){
  return (
    <aside className="side">
      <nav>
        <NavLink to="/admin" end>Dashboard</NavLink>
        <NavLink to="/admin/papers">Papers</NavLink>
        <NavLink to="/admin/sessions">Sessions</NavLink>
      </nav>
      <div className="side-footer">LocalStorage demo</div>
    </aside>
  )
}
