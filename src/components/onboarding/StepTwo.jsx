import React, { useState, useEffect } from 'react'
import LottieLoader from '../LottieLoader'

const StepTwo = ({ data, onComplete, onPrevious, submitting }) => {
  const [animationData, setAnimationData] = useState(null)

  useEffect(() => {
    let mounted = true
    fetch('/Creative Team..json')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load animation')
        return r.json()
      })
      .then((d) => { 
        if (mounted) {
          console.log('StepTwo: Creative Team..json loaded successfully')
          setAnimationData(d)
        }
      })
      .catch((err) => {
        console.error('StepTwo: Failed to load Creative Team..json', err)
      })
    return () => { mounted = false }
  }, [])

  const [formData, setFormData] = useState({
    username: data?.personal_info?.username || '',
    city: data?.personal_info?.city || '',
    phone_number: data?.personal_info?.phone_number || '',
    occupation: data?.personal_info?.occupation || '',
    age: data?.personal_info?.age || '',
    birthday: data?.personal_info?.birthday || '',
    bio: data?.personal_info?.bio || ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.username.trim()) {
      alert('Please enter a username')
      return
    }

    onComplete({
      personal_info: {
        ...formData,
        age: formData.age ? parseInt(formData.age) : null
      }
    })
  }

  const getCurrentAge = (birthDate) => {
    if (!birthDate) return ''
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age.toString()
  }

  const handleBirthdayChange = (e) => {
    const birthday = e.target.value
    setFormData(prev => ({
      ...prev,
      birthday,
      age: getCurrentAge(birthday)
    }))
  }

  return (
    <div className="onboarding-step step-two">
      {/* Lottie Animation (left) */}
      <div className="step-animation-center">
        <LottieLoader animationData={animationData} size={240} showText={false} showSubtitle={false} />
      </div>

      <div className="step-content">
        <div className="step-header">
          <h2>Introduce Yourself</h2>
          <p>Tell us a bit about yourself to help others connect with you.</p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-grid">
            {/* Username */}
            <div className="form-group">
              <label htmlFor="username">
                <span className="label-icon">👤</span>
                Username *
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Choose a unique username"
                required
                maxLength="30"
                pattern="^[a-zA-Z0-9_]+$"
                title="Username can only contain letters, numbers, and underscores"
              />
            </div>

            {/* City */}
            <div className="form-group">
              <label htmlFor="city">
                <span className="label-icon">🏙️</span>
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Where are you based?"
              />
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label htmlFor="phone_number">
                <span className="label-icon">📱</span>
                Phone Number
              </label>
              <input
                type="tel"
                id="phone_number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleInputChange}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            {/* Occupation */}
            <div className="form-group">
              <label htmlFor="occupation">
                <span className="label-icon">💼</span>
                Occupation
              </label>
              <input
                type="text"
                id="occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleInputChange}
                placeholder="What do you do for work?"
              />
            </div>

            {/* Birthday */}
            <div className="form-group">
              <label htmlFor="birthday">
                <span className="label-icon">🎂</span>
                Birthday
              </label>
              <input
                type="date"
                id="birthday"
                name="birthday"
                value={formData.birthday}
                onChange={handleBirthdayChange}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Age (auto-calculated) */}
            <div className="form-group">
              <label htmlFor="age">
                <span className="label-icon">🔢</span>
                Age
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder="Your age"
                min="13"
                max="120"
                readOnly={formData.birthday}
              />
              {formData.birthday && (
                <small className="field-note">Auto-calculated from birthday</small>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="form-group full-width">
            <label htmlFor="bio">
              <span className="label-icon">📝</span>
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us something interesting about yourself..."
              rows="4"
              maxLength="500"
            />
            <small className="char-counter">
              {formData.bio.length}/500 characters
            </small>
          </div>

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
              disabled={submitting || !formData.username.trim()}
            >
              {submitting ? 'Saving...' : 'Continue →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StepTwo