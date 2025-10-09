import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/reels.css'

const ReelFeed = ({ 
  items = [], 
  onLike, 
  onSave, 
  emptyMessage = 'No videos yet.'
}) => {
  const videoRefs = useRef({})
  const [mediaErrors, setMediaErrors] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch(() => { /* ignore autoplay errors */ })
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0.6] }
    )

    Object.values(videoRefs.current).forEach((video) => {
      if (video) observer.observe(video)
    })

    return () => observer.disconnect()
  }, [items])

  const handleMediaError = (itemId) => {
    setMediaErrors(prev => new Set([...prev, itemId]))
  }

  const handleLike = async (item) => {
    try {
      if (onLike) {
        await onLike(item)
      }
    } catch (error) {
      console.error('Like failed:', error)
    }
  }

  const handleSave = async (item) => {
    try {
      if (onSave) {
        await onSave(item)
      }
    } catch (error) {
      console.error('Save failed:', error)
    }
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>No videos yet!</h3>
        <p>Food partners can upload amazing food videos here.</p>
      </div>
    )
  }

  return (
    <div className="reel-feed">
      {items.map((item) => (
        <div key={item._id} className="reel-item">
          {!mediaErrors.has(item._id) ? (
            <video
              ref={(el) => videoRefs.current[item._id] = el}
              className="reel-video"
              src={item.video}
              muted
              loop
              playsInline
              onError={() => handleMediaError(item._id)}
            />
          ) : (
            <div className="video-error">
              <p>Video not available</p>
            </div>
          )}

          <div className="reel-overlay">
            <div className="reel-actions">
              <button
                onClick={() => handleLike(item)}
                className="action-btn like-btn"
              >
                ❤️ {item.likeCount || 0}
              </button>
              
              <button
                onClick={() => handleSave(item)}
                className="action-btn save-btn"
              >
                🔖 {item.savesCount || 0}
              </button>
              
              <button className="action-btn comment-btn">
                💬 {item.commentsCount || 0}
              </button>
            </div>

            <div className="reel-info">
              <p className="reel-description">{item.description}</p>
              <p className="reel-partner">
                👨‍🍳 {item.foodPartner?.name || 'Food Partner'}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ReelFeed
