import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'
import LogoutButton from '../components/LogoutButton'

export default function MainLayout({ children }) {
  const { user } = useContext(AuthContext)

  return (
    <div className="min-h-screen bg-gray-100">
      

      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  )
}
