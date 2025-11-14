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

// Handle 401 globally: clear storage and redirect to login
axiosInstance.interceptors.response.use(
  (r) => r,
  (err) => {
    const status = err?.response?.status
    // Do not auto-redirect for authentication endpoints (signin/signup) so login/register flows
    // can handle the error inline and avoid page reloads.
    const requestUrl = err?.config?.url || ''
    const isAuthEndpoint = requestUrl.includes('/signin') || requestUrl.includes('/signup')

    if (status === 401 && !isAuthEndpoint) {
      try { localStorage.removeItem('cj_token'); localStorage.removeItem('cj_user') } catch {}
      // redirect to login page for protected resource failures
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }

    return Promise.reject(err)
  }
)

const normalizeAndStoreUser = (data, fallbackEmail, fallbackName) => {
  const user = {}
  if (data.user) {
    // nested user object
    user.email = data.user.email ?? data.email ?? fallbackEmail
    user.full_name = data.user.full_name ?? data.full_name ?? fallbackName
    user.id = data.user.id || data.user.user_id || data.user._id
  } else {
    // top-level fields
    user.id = data.user_id || data.user?.user_id || data.user?.id || data.user?._id
    user.email = data.email ?? fallbackEmail
    user.full_name = data.full_name ?? fallbackName
  }

  try { localStorage.setItem('cj_user', JSON.stringify(user)) } catch {}
  return user
}

const login = async (payload) => {
  const res = await axiosInstance.post('/auth/signin', payload)
  const data = res.data
  if (data && data.access_token) {
    localStorage.setItem('cj_token', data.access_token)
  }
  const user = normalizeAndStoreUser(data, payload.email)
  return { token: data.access_token, user }
}

const register = async (payload) => {
  const res = await axiosInstance.post('/auth/signup', payload)
  const data = res.data
  if (data && data.access_token) {
    localStorage.setItem('cj_token', data.access_token)
  }
  const user = normalizeAndStoreUser(data, payload.email, payload.full_name)
  return { token: data.access_token, user }
}

// Variant of register that does NOT persist token/user to localStorage.
// Use this when you want the user to explicitly sign in after creating an account.
const signupOnly = async (payload) => {
  const res = await axiosInstance.post('/auth/signup', payload)
  return res.data
}

const logout = () => {
  try { localStorage.removeItem('cj_token'); localStorage.removeItem('cj_user') } catch {}
}

const getToken = () => localStorage.getItem('cj_token')

const getUser = () => {
  try {
    const raw = localStorage.getItem('cj_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const getProfile = async () => {
  // calls /auth/profile to get fresh user data for the session
  const res = await axiosInstance.get('/auth/profile')
  const data = res.data
  // expected response: { user_id, email, full_name, onboarding_completed, ... }
  const user = {
    id: data.user_id || data.user_id || data.user?.user_id || data.user?.id,
    email: data.email ?? data.user?.email,
    full_name: data.full_name ?? data.user?.full_name,
    onboarding_completed: data.onboarding_completed ?? false
  }
  try { localStorage.setItem('cj_user', JSON.stringify(user)) } catch {}
  return user
}

const trackActivity = async (event, payload = {}) => {
  // Best-effort tracking call — backend may or may not have this endpoint
  try {
    await axiosInstance.post('/api/track-activity', { event, data: payload })
  } catch (err) {
    // swallow errors (analytics should not block UX)
    return
  }
}

const changePassword = async (email, new_password) => {
  // The backend expects { email, new_password } in the request body for the reset flow
  try {
    const res = await axiosInstance.post('/auth/change-password', { 
      email: email.trim(), 
      new_password 
    })
    return res.data
  } catch (error) {
    // Add more specific error logging for debugging
    console.error('Password change error:', {
      status: error?.response?.status,
      data: error?.response?.data,
      message: error?.message
    })
    throw error
  }
}

export default { login, register, signupOnly, logout, getToken, getUser, getProfile, trackActivity, changePassword }