import React, { useState } from 'react'
import { useUser } from '@clerk/clerk-react'

const FoodPartnerDashboard = () => {
  const { user } = useUser()
  const [isUploading, setIsUploading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    video: null
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsUploading(true)

    try {
      const uploadData = new FormData()
      uploadData.append('name', formData.name)
      uploadData.append('description', formData.description)
      uploadData.append('video', formData.video)

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/food`, {
        method: 'POST',
        body: uploadData,
        credentials: 'include'
      })

      if (response.ok) {
        alert('Food item uploaded successfully!')
        setFormData({ name: '', description: '', video: null })
      } else {
        const error = await response.json()
        alert(`Upload failed: ${error.message}`)
      }
    } catch (error) {
      alert(`Upload failed: ${error.message}`)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>👨‍🍳 Food Partner Dashboard</h1>
        <p>Welcome back, {user?.firstName || 'Chef'}!</p>
      </div>

      <div className="upload-section">
        <h2>📱 Upload New Food Reel</h2>
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-group">
            <label htmlFor="name">🍽️ Food Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Margherita Pizza"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">📝 Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your delicious food..."
              required
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="video">🎥 Video File</label>
            <input
              type="file"
              id="video"
              accept="video/*,image/*"
              onChange={(e) => setFormData(prev => ({ ...prev, video: e.target.files[0] }))}
              required
            />
          </div>

          <button 
            type="submit" 
            className="upload-btn"
            disabled={isUploading}
          >
            {isUploading ? '⏳ Uploading...' : '🚀 Upload Food Reel'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FoodPartnerDashboard