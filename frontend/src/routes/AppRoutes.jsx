import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'
import Header from '../components/Header'
import Home from '../pages/Home'
import UserLogin from '../pages/UserLogin'
import UserRegister from '../pages/UserRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import FoodPartnerDashboard from '../pages/FoodPartnerDashboard'
import SavedFoods from '../pages/SavedFoods'
import FoodPartnerProfile from '../pages/FoodPartnerProfile'

const AppRoutes = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Header />
          <main className="main-content">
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
              <Route 
                path="/food-partner/:id" 
                element={
                  <ProtectedRoute userType="user">
                    <FoodPartnerProfile />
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
              
              {/* Redirect unknown routes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default AppRoutes