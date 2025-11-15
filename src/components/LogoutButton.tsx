import React, { useContext, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'

export default function LogoutButton() {
  const {logout}  = useContext(AuthContext)
  const [loading, setLoading] = useState(false)

  async function handleLogout() {
    setLoading(true)
    await logout()
    setLoading(false)
     
    window.location.href = '/login'
  }

  return (
    <button
      onClick={handleLogout}
      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
      disabled={loading}
    >
      {loading ? 'Logging out...' : 'Logout'}
    </button>
  )
}
