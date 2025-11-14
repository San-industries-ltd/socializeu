import React from 'react'
import LottieLoader from '../LottieLoader'

const StepComplete = ({ data, onComplete, onPrevious, submitting }) => {
  const [animationData, setAnimationData] = React.useState(null)

  React.useEffect(() => {
    let mounted = true
    fetch('/Company employees sharing thoughts and ideas.json')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load animation')
        return r.json()
      })
      .then((d) => { 
        if (mounted) {
          console.log('StepComplete: Company employees sharing thoughts and ideas.json loaded successfully')
          setAnimationData(d)
        }
      })
      .catch((err) => {
        console.error('StepComplete: Failed to load Company employees sharing thoughts and ideas.json', err)
      })
    return () => { mounted = false }
  }, [])
  const handleSubmit = (e) => {
    e.preventDefault()
    onComplete()
  }

  const getInterestSummary = () => {
    if (!data?.interests?.selected?.length) return []
    return data.interests.selected.slice(0, 6) // Show first 6 interests
  }

  return (
    <div className="onboarding-step step-complete">
      {/* Lottie Animation */}
      <div className="step-animation-center">
        <LottieLoader animationData={animationData} size={260} showText={false} showSubtitle={false} />
      </div>

      <div className="step-content">
        <div className="step-header">
          <h2>You're All Set! 🎉</h2>
          <p>Your profile is complete and ready to connect with the Socialize U community.</p>
        </div>
        {/* Top: visual step preview */}
        <div className="step-preview-row" style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          {[
            { label: 'Language', ok: !!data.language },
            { label: 'Personal', ok: !!data.personal_info?.username },
            { label: 'Interests', ok: (data.interests?.selected?.length || 0) >= 1 },
            { label: 'Ready', ok: true }
          ].map((s, i) => (
            <div key={i} className={`preview-step ${s.ok ? 'ok' : ''}`} style={{ flex: 1, padding: 12, background: s.ok ? 'linear-gradient(90deg,#ecfdf5,#f0f9ff)' : '#fff', borderRadius: 10, border: '1px solid rgba(0,0,0,0.06)'}}>
              <div style={{ fontSize: 14, fontWeight: 700, color: s.ok ? '#059669' : '#1f2937' }}>{s.label}</div>
              <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>{s.ok ? 'Completed' : 'Missing'}</div>
            </div>
          ))}
        </div>

        <div className="profile-summary">
          <h3>Profile Summary</h3>
          
          <div className="summary-grid">
            {/* Personal Info */}
            <div className="summary-card">
              <h4>
                <span className="card-icon">👤</span>
                Personal Info
              </h4>
              <div className="summary-details">
                <div className="detail-row">
                  <span className="detail-label">Username:</span>
                  <span className="detail-value">{data?.personal_info?.username || 'Not provided'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{data?.personal_info?.city || 'Not provided'}, {data?.country || 'Not provided'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Occupation:</span>
                  <span className="detail-value">{data?.personal_info?.occupation || 'Not provided'}</span>
                </div>
                {data?.personal_info?.age && (
                  <div className="detail-row">
                    <span className="detail-label">Age:</span>
                    <span className="detail-value">{data.personal_info.age}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Preferences */}
            <div className="summary-card">
              <h4>
                <span className="card-icon">🌍</span>
                Preferences
              </h4>
              <div className="summary-details">
                <div className="detail-row">
                  <span className="detail-label">Language:</span>
                  <span className="detail-value">{data?.language || 'English'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Privacy:</span>
                  <span className="detail-value">
                    {data?.interests?.is_private ? 'Private interests' : 'Public interests'}
                  </span>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="summary-card interests-card">
              <h4>
                <span className="card-icon">❤️</span>
                Interests ({data?.interests?.selected?.length || 0})
              </h4>
              <div className="interests-preview">
                {getInterestSummary().map((interest, index) => (
                  <span key={index} className="interest-chip">
                    {interest}
                  </span>
                ))}
                {data?.interests?.selected?.length > 6 && (
                  <span className="interest-chip more">
                    +{data.interests.selected.length - 6} more
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Bio Preview */}
          {data?.personal_info?.bio && (
            <div className="bio-preview">
              <h4>
                <span className="card-icon">📝</span>
                About Me
              </h4>
              <p className="bio-text">{data.personal_info.bio}</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="completion-message">
            <div className="message-box">
              <h3>🚀 Welcome to Socialize U!</h3>
              <p>
                Your profile has been created successfully. You can now connect with people who share your interests, 
                join communities, and explore everything Socialize U has to offer.
              </p>
              <ul className="feature-list">
                <li>✓ Connect with like-minded people</li>
                <li>✓ Join interest-based communities</li>
                <li>✓ Discover events and activities</li>
                <li>✓ Share and explore content</li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn-secondary"
              onClick={onPrevious}
              disabled={submitting}
            >
              Previous
            </button>
            <button 
              type="submit" 
              className="btn-primary btn-large"
              disabled={submitting}
            >
              {submitting ? (
                <span className="btn-loading">
                  <span className="spinner"></span>
                  Completing Setup...
                </span>
              ) : (
                <>
                  <span>Complete & Get Started</span>
                  <span className="btn-icon">🎯</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StepComplete