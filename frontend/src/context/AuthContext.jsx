import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [foodPartner, setFoodPartner] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on app start
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      // This would typically make an API call to verify the token
      // For now, we'll check localStorage for user data
      const userData = localStorage.getItem('user')
      const foodPartnerData = localStorage.getItem('foodPartner')
      
      if (userData) {
        setUser(JSON.parse(userData))
      }
      if (foodPartnerData) {
        setFoodPartner(JSON.parse(foodPartnerData))
      }
    } catch (error) {
      console.error('Auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const loginUser = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const loginFoodPartner = (partnerData) => {
    setFoodPartner(partnerData)
    localStorage.setItem('foodPartner', JSON.stringify(partnerData))
  }

  const logout = () => {
    setUser(null)
    setFoodPartner(null)
    localStorage.removeItem('user')
    localStorage.removeItem('foodPartner')
    
    // Make API call to logout
    fetch('http://localhost:3001/api/auth/user/logout', {
      method: 'GET',
      credentials: 'include'
    }).catch(console.error)
  }

  const logoutFoodPartner = () => {
    setUser(null)
    setFoodPartner(null)
    localStorage.removeItem('user')
    localStorage.removeItem('foodPartner')
    
    // Make API call to logout
    fetch('http://localhost:3001/api/auth/food-partner/logout', {
      method: 'GET',
      credentials: 'include'
    }).catch(console.error)
  }

  const value = {
    user,
    foodPartner,
    loading,
    loginUser,
    loginFoodPartner,
    logout,
    logoutFoodPartner,
    isAuthenticated: !!(user || foodPartner),
    isUser: !!user,
    isFoodPartner: !!foodPartner
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}