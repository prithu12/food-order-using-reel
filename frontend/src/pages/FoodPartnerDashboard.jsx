import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const FoodPartnerDashboard = () => {
  const { foodPartner } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  })
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const uploadData = new FormData()
    uploadData.append('name', formData.name)
    uploadData.append('description', formData.description)
    uploadData.append('mama', file)

    try {
      const response = await fetch('http://localhost:3001/api/food', {
        method: 'POST',
        credentials: 'include',
        body: uploadData
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Food item uploaded successfully!')
        setFormData({ name: '', description: '' })
        setFile(null)
      } else {
        setMessage(data.message || 'Upload failed')
      }
    } catch (error) {
      setMessage('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>👨‍🍳 Food Partner Dashboard</h1>
        <p>Welcome, {foodPartner?.name}!</p>
      </div>

      <div className="upload-section">
        <h2>📱 Upload New Food Reel</h2>
        
        <form onSubmit={handleSubmit} className="upload-form">
          {message && (
            <div className={message.includes('success') ? 'success' : 'error'}>
              {message}
            </div>
          )}
          
          <div className="form-group">
            <label>🍽️ Food Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Margherita Pizza"
              required
            />
          </div>

          <div className="form-group">
            <label>📝 Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your delicious food..."
              required
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>🎥 Video File</label>
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              required
            />
          </div>

          <button type="submit" disabled={loading} className="upload-btn">
            {loading ? '⏳ Uploading...' : '🚀 Upload Food Reel'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FoodPartnerDashboard