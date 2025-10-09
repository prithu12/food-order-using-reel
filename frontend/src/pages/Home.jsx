import React, { useState, useEffect } from 'react'
import ReelFeed from '../components/ReelFeed'

const Home = () => {
  const [foodItems, setFoodItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFoodItems()
  }, [])

  const fetchFoodItems = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/food', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        setFoodItems(data.foodItems || [])
      } else {
        // Load sample videos as fallback
        loadSampleVideos()
      }
    } catch (error) {
      console.error('Error:', error)
      loadSampleVideos()
    } finally {
      setLoading(false)
    }
  }

  const loadSampleVideos = () => {
    const sampleVideos = [
      {
        _id: '1',
        video: '/videos/pasta.mp4',
        description: 'Delicious homemade pasta with fresh basil 🍝',
        likeCount: 245,
        savesCount: 67,
        commentsCount: 23,
        foodPartner: { name: 'Italian Kitchen' }
      },
      {
        _id: '2',
        video: '/videos/chicken.mp4',
        description: 'Crispy golden fried chicken 🍗',
        likeCount: 892,
        savesCount: 156,
        commentsCount: 89,
        foodPartner: { name: 'Chicken Palace' }
      },
      {
        _id: '3',
        video: '/videos/pizza.mp4',
        description: 'Wood-fired margherita pizza 🍕',
        likeCount: 1234,
        savesCount: 345,
        commentsCount: 167,
        foodPartner: { name: 'Pizza House' }
      }
    ]
    setFoodItems(sampleVideos)
  }

  const handleLike = async (item) => {
    try {
      const response = await fetch('http://localhost:3001/api/food/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ foodId: item._id })
      })

      if (response.ok) {
        const data = await response.json()
        setFoodItems(prev => prev.map(food => 
          food._id === item._id 
            ? { ...food, likeCount: data.likeCount }
            : food
        ))
      }
    } catch (error) {
      console.error('Like failed:', error)
    }
  }

  const handleSave = async (item) => {
    try {
      const response = await fetch('http://localhost:3001/api/food/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ foodId: item._id })
      })

      if (response.ok) {
        const data = await response.json()
        setFoodItems(prev => prev.map(food => 
          food._id === item._id 
            ? { ...food, savesCount: data.savesCount }
            : food
        ))
      }
    } catch (error) {
      console.error('Save failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading delicious content...</p>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="home-header">
        <h1>🍽️ Food Reels</h1>
        <p>Discover amazing food from local partners</p>
      </div>
      
      <ReelFeed 
        items={foodItems}
        onLike={handleLike}
        onSave={handleSave}
      />
    </div>
  )
}

export default Home