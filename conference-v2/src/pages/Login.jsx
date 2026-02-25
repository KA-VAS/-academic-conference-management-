import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getData, setData, makeId } from '../utils/storage'

export default function Login(){
  const [name, setName] = useState('')
  const [role, setRole] = useState('Author')
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    if(!name.trim()) return alert('Enter name')
    const users = getData('users') || []
    const id = makeId()
    const user = { id, name: name.trim(), role }
    users.push(user)
    setData('users', users)
    setData('currentUser', user)
    if(role==='Admin') nav('/admin')
    else if(role==='Author') nav('/author')
    else if(role==='Reviewer') nav('/reviewer')
    else nav('/participant')
  }

  return (
    <div className="page center">
      <div className="card auth">
        <h2>Welcome</h2>
        <form className="form" onSubmit={submit}>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
          <label>Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option>Admin</option>
            <option>Author</option>
            <option>Reviewer</option>
            <option>Participant</option>
          </select>
          <div className="form-actions"><button className="btn primary">Enter</button></div>
        </form>
      </div>
    </div>
  )
}
