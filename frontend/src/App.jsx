import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import Home from './pages/Home'
import UserLogin from './pages/UserLogin'
import UserRegister from './pages/UserRegister'
import FoodPartnerLogin from './pages/FoodPartnerLogin'
import FoodPartnerRegister from './pages/FoodPartnerRegister'
import FoodPartnerDashboard from './pages/FoodPartnerDashboard'
import SavedFoods from './pages/SavedFoods'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              {/* Public Routes */}
              <Route path="/user/login" element={<UserLogin />} />
              <Route path="/user/register" element={<UserRegister />} />
              <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
              <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
              
              {/* Protected User Routes */}
              <Route 
                path="/" 
                element={
                  <ProtectedRoute userType="user">
                    <Home />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/saved" 
                element={
                  <ProtectedRoute userType="user">
                    <SavedFoods />
                  </ProtectedRoute>
                } 
              />
              
              {/* Protected Food Partner Routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute userType="foodPartner">
                    <FoodPartnerDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
