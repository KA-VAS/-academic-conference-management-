import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { initStorage, getData } from './utils/storage'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import AdminHome from './pages/AdminHome'
import AdminPapers from './pages/AdminPapers'
import AdminSessions from './pages/AdminSessions'
import AuthorDashboard from './pages/AuthorDashboard'
import ReviewerDashboard from './pages/ReviewerDashboard'
import ParticipantDashboard from './pages/ParticipantDashboard'

export default function App(){
  const [dark, setDark] = useState(false)
  const loc = useLocation()

  useEffect(()=>{ initStorage(); const d = JSON.parse(localStorage.getItem('ui_dark')||'false'); setDark(d); document.documentElement.classList.toggle('dark', d) }, [])

  function toggle(){ const n = !dark; setDark(n); document.documentElement.classList.toggle('dark', n); localStorage.setItem('ui_dark', JSON.stringify(n)) }

  const user = getData('currentUser')

  return (
    <div className="app">
      <Navbar onToggleDark={toggle} dark={dark} />
      <div className="wrap">
        <Sidebar />
        <main className="main">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin" element={<ProtectedRoute roles={["Admin"]}><AdminHome /></ProtectedRoute>} />
            <Route path="/admin/papers" element={<ProtectedRoute roles={["Admin"]}><AdminPapers /></ProtectedRoute>} />
            <Route path="/admin/sessions" element={<ProtectedRoute roles={["Admin"]}><AdminSessions /></ProtectedRoute>} />
            <Route path="/author" element={<ProtectedRoute roles={["Author"]}><AuthorDashboard /></ProtectedRoute>} />
            <Route path="/reviewer" element={<ProtectedRoute roles={["Reviewer"]}><ReviewerDashboard /></ProtectedRoute>} />
            <Route path="/participant" element={<ProtectedRoute roles={["Participant"]}><ParticipantDashboard /></ProtectedRoute>} />
            <Route path="*" element={<div className="page"><h2>Not Found</h2><Link to="/">Home</Link></div>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
