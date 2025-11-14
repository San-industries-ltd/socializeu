import React, { createContext, useContext, useEffect, useState } from 'react'
import authService from '../services/authService'
import onboardingService from '../services/onboardingService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => authService.getUser())
  const [token, setToken] = useState(() => authService.getToken())
  const [onboardingCompleted, setOnboardingCompleted] = useState(null)

  const isAuthenticated = Boolean(token)

  useEffect(() => {
    let mounted = true
    // If there's a token but no user, try to fetch profile
    if (token && !user) {
      authService.getProfile()
        .then((p) => {
          if (mounted) {
            setUser(p)
            checkOnboardingStatus(p)
          }
        })
        .catch(() => {})
    } else if (user) {
      checkOnboardingStatus(user)
    }
    return () => { mounted = false }
  }, [token, user])

  const checkOnboardingStatus = async (userInfo = user) => {
    if (!userInfo?.id || !token) {
      console.log('[AuthContext] Cannot check onboarding: missing user or token')
      return
    }
    
    try {
      const profile = await authService.getProfile()
      console.log('[AuthContext] Profile response:', profile)
      // Check if the backend response includes onboarding status
      const completed = profile.onboarding_completed === true
      console.log('[AuthContext] Onboarding completed status:', completed)
      setOnboardingCompleted(completed)
    } catch (error) {
      console.error('[AuthContext] Error checking onboarding status:', error)
      setOnboardingCompleted(false)
    }
  }

  const login = async (payload) => {
    const res = await authService.login(payload)
    const newToken = res.token || authService.getToken()
    const newUser = res.user || authService.getUser()
    setToken(newToken)
    setUser(newUser)
    
    // Check onboarding status after login
    await checkOnboardingStatus(newUser)
    
    return res
  }

  const register = async (payload) => {
    const res = await authService.register(payload)
    const newToken = res.token || authService.getToken()
    const newUser = res.user || authService.getUser()
    setToken(newToken)
    setUser(newUser)
    
    // New users always need onboarding
    setOnboardingCompleted(false)
    
    return res
  }

  const logout = () => {
    authService.logout()
    setToken(null)
    setUser(null)
    setOnboardingCompleted(null)
  }

  const refreshProfile = async () => {
    try {
      const p = await authService.getProfile()
      setUser(p)
      await checkOnboardingStatus(p)
      return p
    } catch (err) {
      return null
    }
  }

  const completeOnboarding = () => {
    setOnboardingCompleted(true)
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      isAuthenticated, 
      onboardingCompleted,
      login, 
      register, 
      logout, 
      refreshProfile,
      completeOnboarding,
      checkOnboardingStatus
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

export default AuthContext
