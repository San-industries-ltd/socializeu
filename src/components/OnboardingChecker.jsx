import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import OnboardingPage from '../pages/OnboardingPage'
import LottieLoader from './LottieLoader'

const OnboardingChecker = ({ children }) => {
  const { isAuthenticated, user, onboardingCompleted, checkOnboardingStatus } = useAuth()
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const checkStatus = async () => {
      if (isAuthenticated && user) {
        console.log('[OnboardingChecker] Checking onboarding status for user:', user)
        try {
          await checkOnboardingStatus()
        } catch (error) {
          console.error('[OnboardingChecker] Error checking onboarding:', error)
        }
      }
      setLoading(false)
    }

    checkStatus()
  }, [isAuthenticated, user])

  // Show loading while checking onboarding status
  if (loading && isAuthenticated) {
    return (
      <div className="onboarding-loading">
        <LottieLoader />
        <p>Checking your profile...</p>
      </div>
    )
  }

  // If user is authenticated but hasn't completed onboarding, redirect to onboarding page
  // Allow access to /onboarding route itself
  if (isAuthenticated && onboardingCompleted === false && location.pathname !== '/onboarding') {
    console.log('[OnboardingChecker] User not completed onboarding, redirecting to /onboarding')
    navigate('/onboarding', { replace: true })
    return null
  }

  // If user has completed onboarding but is on onboarding page, redirect to dashboard
  if (isAuthenticated && onboardingCompleted === true && location.pathname === '/onboarding') {
    console.log('[OnboardingChecker] User completed onboarding, redirecting to /dashboard')
    navigate('/dashboard', { replace: true })
    return null
  }

  console.log('[OnboardingChecker] Rendering children. onboardingCompleted:', onboardingCompleted, 'path:', location.pathname)
  return children
}

export default OnboardingChecker