import React, { createContext, useState, useEffect } from 'react'
import axiosClient from '../api/axiosClient'
import api from '../api'

export const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function fetchUser() {
      try {
        const res = await axiosClient.get('/api/user')
        if (mounted) setUser(res.data)
      } catch (e) {
        
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    fetchUser()
    return () => (mounted = false)
  }, [])

  async function login(credentials) {
   
    try {
      await axiosClient.get('/sanctum/csrf-cookie')
    } catch (e) {
    
    }

    try {
      await api.loginApi(credentials)
     
      const res = await axiosClient.get('/api/user')
      setUser(res.data)
      return { success: true }
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Login failed'
      return { success: false, message }
    }
  }

  async function logout() {
    try {
      await api.logoutApi()
    } catch (e) {
    
    }
    setUser(null)
  }

  const value = { user, loading, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
