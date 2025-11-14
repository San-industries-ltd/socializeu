import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL 
const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})

// Attach token automatically if available
axiosInstance.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('cj_token')
  if (token) {
    cfg.headers = cfg.headers || {}
    cfg.headers.Authorization = `Bearer ${token}`
  }
  return cfg
})

// Start onboarding process
const startOnboarding = async (userId) => {
  const res = await axiosInstance.post('/onboarding/start', {
    user_id: userId
  })
  return res.data
}

// Update onboarding step with data
const updateOnboarding = async (userId, step, data) => {
  const res = await axiosInstance.put('/onboarding/update', {
    user_id: userId,
    step,
    data
  })
  return res.data
}

// Get onboarding progress
const getOnboardingProgress = async (userId) => {
  const res = await axiosInstance.get(`/onboarding/progress/${userId}`)
  return res.data
}

// Complete onboarding
const completeOnboarding = async (userId) => {
  const res = await axiosInstance.post('/onboarding/complete', {
    user_id: userId
  })
  return res.data
}

// Check if user has completed onboarding
const checkOnboardingStatus = async () => {
  try {
    // Get user profile to check onboarding status
    const res = await axiosInstance.get('/auth/profile')
    return res.data
  } catch (error) {
    console.error('Error checking onboarding status:', error)
    throw error
  }
}

export default {
  startOnboarding,
  updateOnboarding,
  getOnboardingProgress,
  completeOnboarding,
  checkOnboardingStatus
}