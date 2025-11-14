import React, { useState, useEffect } from 'react'
import LottieLoader from '../LottieLoader'

const StepThree = ({ data, onComplete, onPrevious, submitting }) => {
  const [animationData, setAnimationData] = useState(null)

  useEffect(() => {
    let mounted = true
    fetch('/Man Working on Laptop in Office.json')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load animation')
        return r.json()
      })
      .then((d) => { 
        if (mounted) {
          console.log('StepThree: User Profile.json loaded successfully')
          setAnimationData(d)
        }
      })
      .catch((err) => {
        console.error('StepThree: Failed to load User Profile.json', err)
      })
    return () => { mounted = false }
  }, [])

  const [selectedInterests, setSelectedInterests] = useState(
    data?.interests?.selected || []
  )
  const [isPrivate, setIsPrivate] = useState(
    data?.interests?.is_private || false
  )

  const interestCategories = [
    {
      category: '🎨 Creative',
      interests: ['Art', 'Design', 'Photography', 'Music', 'Writing', 'Dancing', 'Crafts']
    },
    {
      category: '💻 Technology',
      interests: ['AI', 'Programming', 'Gaming', 'Robotics', 'Blockchain', 'Data Science', 'Cybersecurity']
    },
    {
      category: '🏃‍♂️ Sports & Fitness',
      interests: ['Running', 'Gym', 'Yoga', 'Swimming', 'Basketball', 'Football', 'Tennis', 'Badminton', 'Cricket']
    },
    {
      category: '📚 Learning',
      interests: ['Reading', 'Languages', 'History', 'Science', 'Philosophy', 'Psychology', 'Cooking']
    },
    {
      category: '🎭 Entertainment',
      interests: ['Movies', 'TV Shows', 'Theater', 'Comedy', 'Podcasts', 'Concerts', 'Festivals']
    },
    {
      category: '🌍 Lifestyle',
      interests: ['Travel', 'Food', 'Fashion', 'Nature', 'Meditation', 'Volunteering', 'Gardening']
    },
    {
      category: '💼 Business',
      interests: ['Entrepreneurship', 'Marketing', 'Finance', 'Leadership', 'Networking', 'Innovation']
    },
    {
      category: '🔬 Science',
      interests: ['Physics', 'Chemistry', 'Biology', 'Astronomy', 'Medicine', 'Engineering']
    }
  ]

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev => {
      if (prev.includes(interest)) {
        return prev.filter(item => item !== interest)
      } else {
        return [...prev, interest]
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (selectedInterests.length < 3) {
      alert('Please select at least 3 interests to continue.')
      return
    }

    onComplete({
      interests: {
        selected: selectedInterests,
        is_private: isPrivate
      }
    })
  }

  return (
    <div className="onboarding-step step-three">
      <div className="step-animation-center">
        <LottieLoader animationData={animationData} size={240} showText={false} showSubtitle={false} />
      </div>

      <div className="step-content">
        <div className="step-header">
          <h2>What interests you?</h2>
          <p>Select topics you're passionate about to help us connect you with like-minded people.</p>
          <div className="selection-counter">
            <span className={`counter ${selectedInterests.length >= 3 ? 'valid' : ''}`}>
              {selectedInterests.length} selected (minimum 3)
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="interests-container">
            {interestCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="interest-category">
                <h3 className="category-title">{category.category}</h3>
                <div className="interests-grid">
                  {category.interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      className={`interest-tag ${selectedInterests.includes(interest) ? 'selected' : ''}`}
                      onClick={() => handleInterestToggle(interest)}
                    >
                      <span className="interest-name">{interest}</span>
                      {selectedInterests.includes(interest) && (
                        <span className="interest-check">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Privacy Settings */}
          <div className="privacy-section">
            <div className="privacy-toggle">
              <label className="toggle-container">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                />
                <span className="toggle-slider"></span>
                <span className="toggle-label">
                  <span className="label-icon">🔒</span>
                  Keep my interests private
                </span>
              </label>
              <p className="privacy-description">
                {isPrivate 
                  ? 'Your interests will only be visible to you and used for personalization.'
                  : 'Your interests will be visible to other users to help with connections.'
                }
              </p>
            </div>
          </div>

          {/* Selected Interests Preview */}
          {selectedInterests.length > 0 && (
            <div className="selected-preview">
              <h4>Your selected interests:</h4>
              <div className="selected-tags">
                {selectedInterests.map((interest) => (
                  <span key={interest} className="selected-tag">
                    {interest}
                    <button
                      type="button"
                      className="remove-tag"
                      onClick={() => handleInterestToggle(interest)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn-secondary"
              onClick={onPrevious}
              disabled={submitting}
            >
              ← Back
            </button>
            <button 
              type="submit" 
              className="btn-primary"
              disabled={submitting || selectedInterests.length < 3}
            >
              {submitting ? 'Saving...' : 'Continue →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StepThree