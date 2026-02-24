import React from 'react'
import { Navigate } from 'react-router-dom'
import { getData } from '../utils/storage'

export default function ProtectedRoute({ children, roles }) {
  const user = getData('currentUser')
  if (!user) return <Navigate to="/" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}
