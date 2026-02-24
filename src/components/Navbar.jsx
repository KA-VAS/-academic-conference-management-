import React from 'react'
import { useNavigate } from 'react-router-dom'
import { getData, setData } from '../utils/storage'

export default function Navbar({ onToggleDark, dark }) {
  const navigate = useNavigate()
  const user = getData('currentUser')

  function logout() {
    localStorage.removeItem('currentUser')
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="nav-left">
        <h1 className="brand">ConfManager</h1>
      </div>
      <div className="nav-right">
        <button className="btn small" onClick={onToggleDark} aria-label="toggle dark">{dark ? 'Light' : 'Dark'}</button>
        {user && (
          <>
            <span className="nav-user">{user.name} • {user.role}</span>
            <button className="btn small danger" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </header>
  )
}
