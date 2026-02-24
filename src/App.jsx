import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { initStorage, getData } from './utils/storage'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import AdminHome from './pages/AdminHome'
import AdminPapers from './pages/AdminPapers'
import AdminSessions from './pages/AdminSessions'
import AuthorDashboard from './pages/AuthorDashboard'
import ReviewerDashboard from './pages/ReviewerDashboard'
import ParticipantDashboard from './pages/ParticipantDashboard'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){
  const [collapsed, setCollapsed] = useState(false)
  const [dark, setDark] = useState(false)
  const location = useLocation()

  useEffect(()=>{
    initStorage()
    const stored = getData('ui_dark')
    setDark(!!stored)
    document.documentElement.classList.toggle('dark', !!stored)
  }, [])

  useEffect(()=>{
    // collapse sidebar on mobile routes change
    if (window.innerWidth < 700) setCollapsed(true)
  }, [location.pathname])

  function toggleDark(){
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('ui_dark', JSON.stringify(next))
  }

  return (
    <div className="app-root">
      <Navbar onToggleDark={toggleDark} dark={dark} />
      <div className="app-body">
        <Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(!collapsed)} />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Login />} />
              <Route path="/admin" element={<ProtectedRoute roles={["Admin"]}><AdminHome /></ProtectedRoute>} />
              <Route path="/admin/papers" element={<ProtectedRoute roles={["Admin"]}><AdminPapers /></ProtectedRoute>} />
              <Route path="/admin/sessions" element={<ProtectedRoute roles={["Admin"]}><AdminSessions /></ProtectedRoute>} />
            <Route path="/author" element={<ProtectedRoute roles={["Author"]}><AuthorDashboard /></ProtectedRoute>} />
            <Route path="/reviewer" element={<ProtectedRoute roles={["Reviewer"]}><ReviewerDashboard /></ProtectedRoute>} />
            <Route path="/participant" element={<ProtectedRoute roles={["Participant"]}><ParticipantDashboard /></ProtectedRoute>} />
            <Route path="*" element={<div className="page"><h2>Not Found</h2><Link to="/">Go Home</Link></div>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
