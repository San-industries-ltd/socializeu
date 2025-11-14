import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import onboardingService from '../services/onboardingService'
import LottieLoader from '../components/LottieLoader'
import StepOne from '../components/onboarding/StepOne'
import StepTwo from '../components/onboarding/StepTwo'
import StepThree from '../components/onboarding/StepThree'
import StepComplete from '../components/onboarding/StepComplete'
import toast from 'react-hot-toast'
import '../components/onboarding/onboarding.css'

const OnboardingPage = () => {
  const { user, refreshProfile, completeOnboarding } = useAuth()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [onboardingData, setOnboardingData] = useState({
    language: 'English',
    country: '',
    personal_info: {
      username: '',
      city: '',
      phone_number: '',
      occupation: '',
      age: '',
      birthday: '',
      bio: ''
    },
    interests: {
      selected: [],
      is_private: false
    }
  })

  useEffect(() => {
    initializeOnboarding()
  }, [user])

  const initializeOnboarding = async () => {
    if (!user?.id) return

    try {
      setLoading(true)
      
      // Check if user has existing onboarding progress
      try {
        const progress = await onboardingService.getOnboardingProgress(user.id)
        if (progress.profile_data) {
          // Resume from existing progress
          setCurrentStep(progress.current_step)
          setOnboardingData(prevData => ({
            ...prevData,
            language: progress.profile_data.language || 'English',
            country: progress.profile_data.country || '',
            personal_info: {
              ...prevData.personal_info,
              ...progress.profile_data.personal_info
            },
            interests: {
              ...prevData.interests,
              ...progress.profile_data.interests
            }
          }))
        }
      } catch (progressError) {
        // No existing progress, start new onboarding
        console.log('Starting new onboarding process')
        await onboardingService.startOnboarding(user.id)
      }
    } catch (error) {
      console.error('Error initializing onboarding:', error)
      toast.error('Failed to initialize onboarding. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleStepComplete = async (stepData) => {
    if (!user?.id) return

    try {
      setSubmitting(true)
      
      // Update onboarding data state
      const updatedData = { ...onboardingData, ...stepData }
      setOnboardingData(updatedData)

      // Send update to backend
      await onboardingService.updateOnboarding(user.id, currentStep, stepData)
      
      // Move to next step
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1)
        toast.success('Step completed successfully!')
      }
    } catch (error) {
      console.error('Error updating onboarding:', error)
      toast.error('Failed to save progress. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleComplete = async () => {
    if (!user?.id) return

    try {
      setSubmitting(true)
      
      console.log('[OnboardingPage] Starting completion for user:', user.id)
      
      // Complete onboarding
      const result = await onboardingService.completeOnboarding(user.id)
      console.log('[OnboardingPage] Backend completion response:', result)

      // Update local auth state to reflect completion immediately
      completeOnboarding()
      console.log('[OnboardingPage] Local state updated to completed')

      // Refresh profile to get updated server state
      const updatedProfile = await refreshProfile()
      console.log('[OnboardingPage] Profile refreshed:', updatedProfile)

      toast.success('Welcome! Your profile is now complete.')

      // Navigate to dashboard - OnboardingChecker will handle showing correct content
      setTimeout(() => {
        console.log('[OnboardingPage] Navigating to dashboard')
        navigate('/dashboard', { replace: true })
      }, 500)
    } catch (error) {
      console.error('[OnboardingPage] Error completing onboarding:', error)
      toast.error('Failed to complete onboarding. Please try again.')
      setSubmitting(false)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const getStepProgress = () => {
    return Math.round((currentStep / 4) * 100)
  }

  if (loading) {
    return (
      <div className="onboarding-loading">
        <LottieLoader />
        <p>Setting up your onboarding...</p>
      </div>
    )
  }

  return (
    <div className="onboarding-container">
      {/* Minimal top-left nav */}
      <div style={{ padding: '24px 40px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontWeight: 700, fontSize: 22, color: 'var(--ig-blue, #0ea5e9)' }}>Socialize U</div>
            <div style={{ fontSize: 14, color: 'var(--ig-text-secondary)', fontWeight: 500 }}>
              Step {currentStep} of 4
            </div>
          </div>
        </div>
      </div>

      {/* Glass canvas */}
      <div className="glass-card">
        <div style={{ padding: '40px 48px' }}>
          {/* Stepper / Progress */}
          <div className="progress-container" style={{ marginBottom: 32 }}>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${getStepProgress()}%` }} />
            </div>
            <div className="step-indicators" style={{ marginTop: 16 }}>
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className={`step-indicator ${step <= currentStep ? 'active' : ''} ${step < currentStep ? 'completed' : ''}`}>
                  {step < currentStep ? '✓' : step}
                </div>
              ))}
            </div>
          </div>

          {/* Title */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h2 style={{ margin: 0, fontSize: 32, fontWeight: 700, color: 'var(--ig-text-primary, #1f2937)' }}>
              Let's complete your profile
            </h2>
            <p style={{ margin: '12px 0 0 0', fontSize: 16, color: 'var(--ig-text-secondary, #6b7280)' }}>
              Quick, secure and only takes a minute.
            </p>
          </div>

          {/* Step Content (single-column, Lottie handled inside each step) */}
          <div style={{ display: 'block' }}>
            {currentStep === 1 && (
              <StepOne data={onboardingData} onComplete={handleStepComplete} submitting={submitting} />
            )}
            {currentStep === 2 && (
              <StepTwo data={onboardingData} onComplete={handleStepComplete} onPrevious={goToPreviousStep} submitting={submitting} />
            )}
            {currentStep === 3 && (
              <StepThree data={onboardingData} onComplete={handleStepComplete} onPrevious={goToPreviousStep} submitting={submitting} />
            )}
            {currentStep === 4 && (
              <StepComplete data={onboardingData} onComplete={handleComplete} onPrevious={goToPreviousStep} submitting={submitting} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage