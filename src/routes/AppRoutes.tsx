import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Welcome from '../pages/Welcome'
import Login from '../pages/Auth/Login'

import DashboardRH from '../pages/rh/DashboardRH'
import Employees from '../pages/rh/Employees'
import CongesRH from '../pages/rh/CongesRH'
import Rapports from '../pages/rh/Rapports'

import DashboardRESP from '../pages/responsable/DashboardRESP'

import Profile from '../pages/employee/main'
import MyLeaves from '../pages/employee/mes_conges'
import RequestLeave from '../pages/employee/demander_conge'

import ProtectedRoute from '../components/ProtectedRoute'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/rh/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRH />
          </ProtectedRoute>
        }
      />
      <Route
        path="/rh/employees"
        element={
          <ProtectedRoute>
            <Employees />
          </ProtectedRoute>
        }
      />
      <Route
        path="/rh/conges"
        element={
          <ProtectedRoute>
            <CongesRH />
          </ProtectedRoute>
        }
      />
      <Route
        path="/rh/rapports"
        element={
          <ProtectedRoute>
            <Rapports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resp/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRESP />
          </ProtectedRoute>
        }
      />

      <Route
        path="/emp/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/emp/my-leaves"
        element={
          <ProtectedRoute>
            <MyLeaves />
          </ProtectedRoute>
        }
      />
      <Route
        path="/emp/request-leave"
        element={
          <ProtectedRoute>
            <RequestLeave />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
