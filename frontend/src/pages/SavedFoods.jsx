import React, { useState, useEffect } from 'react'
import ReelFeed from '../components/ReelFeed'

const SavedFoods = () => {
  const [savedFoods, setSavedFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSavedFoods()
  }, [])

  const fetchSavedFoods = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/food/saved', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        setSavedFoods(data.savedFoods || [])
      }
    } catch (error) {
      console.error('Error fetching saved foods:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading saved foods...</p>
      </div>
    )
  }

  return (
    <div className="saved-foods">
      <div className="page-header">
        <h1>🔖 Saved Foods</h1>
        <p>Your favorite food videos</p>
      </div>
      
      {savedFoods.length === 0 ? (
        <div className="empty-state">
          <h3>No saved foods yet!</h3>
          <p>Save some delicious videos to see them here.</p>
        </div>
      ) : (
        <ReelFeed items={savedFoods} />
      )}
    </div>
  )
}

export default SavedFoods