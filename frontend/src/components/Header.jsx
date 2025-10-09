import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'

const Header = () => {
  const { user, foodPartner, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/user/login')
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🍽️ Reel+Zomato
        </Link>
        
        <nav className="nav">
          {isAuthenticated ? (
            <>
              {user && (
                <>
                  <Link to="/">Home</Link>
                  <Link to="/saved">Saved</Link>
                  <span className="user-info">Hi, {user.fullName}</span>
                </>
              )}
              
              {foodPartner && (
                <>
                  <Link to="/dashboard">Dashboard</Link>
                  <span className="user-info">Hi, {foodPartner.name}</span>
                </>
              )}
              
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/user/login">User Login</Link>
              <Link to="/food-partner/login">Partner Login</Link>
              <Link to="/user/register">Register</Link>
            </>
          )}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default Header