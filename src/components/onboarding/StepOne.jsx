import React, { useState, useEffect } from 'react'
import LottieLoader from '../LottieLoader'

const StepOne = ({ data, onComplete, submitting }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(data?.language || 'English')
  const [selectedCountry, setSelectedCountry] = useState(data?.country || '')
  const [animationData, setAnimationData] = useState(null)

  useEffect(() => {
    let mounted = true
    fetch('/Get in touch with us  Online managers.json')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load animation')
        return r.json()
      })
      .then((d) => { 
        if (mounted) {
          console.log('StepOne: Business analyst.json loaded successfully')
          setAnimationData(d)
        }
      })
      .catch((err) => {
        console.error('StepOne: Failed to load Business analyst.json', err)
      })
    return () => { mounted = false }
  }, [])

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  ]

  const countries = [
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'IN', name: 'India', flag: '🇮🇳' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
    { code: 'CN', name: 'China', flag: '🇨🇳' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
    { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: 'RU', name: 'Russia', flag: '🇷🇺' },
    { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedLanguage && selectedCountry) {
      onComplete({
        language: selectedLanguage,
        country: selectedCountry
      })
    }
  }

  return (
    <div className="onboarding-step step-one">
      <div className="step-animation">
        <div className="lottie-container">
          <LottieLoader animationData={animationData} size={240} showText={false} showSubtitle={false} />
        </div>
      </div>

      <div className="step-content">
        <div className="step-header">
          <h2>Welcome to Socialize U!</h2>
          <p>Start by selecting your language and country (you can change this later).</p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-section">
            <label className="section-label">
              <span className="label-icon">🌐</span>
              Choose your preferred language
            </label>
            <div className="selection-grid">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`selection-card ${selectedLanguage === lang.name ? 'selected' : ''}`}
                  onClick={() => setSelectedLanguage(lang.name)}
                >
                  <span className="card-flag">{lang.flag}</span>
                  <span className="card-name">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="section-label">
              <span className="label-icon">📍</span>
              Select your country
            </label>
            <div className="selection-grid">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  className={`selection-card ${selectedCountry === country.name ? 'selected' : ''}`}
                  onClick={() => setSelectedCountry(country.name)}
                >
                  <span className="card-flag">{country.flag}</span>
                  <span className="card-name">{country.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={!selectedLanguage || !selectedCountry || submitting}
            >
              {submitting ? 'Saving...' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StepOne