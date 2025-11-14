import React, { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react'
const LottieCarousel = React.lazy(() => import('../components/LottieCarousel'))
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [info, setInfo] = useState('')
  const location = useLocation()

  // If navigated from signup, prefill email and show success info
  useEffect(() => {
    const state = (location && location.state) || {}
    if (state && state.signupSuccess) {
      setInfo('Account created. Please sign in with your credentials.')
      if (state.email) {
        setFormData((p) => ({ ...p, email: state.email }))
      }
      // remove state by pushing same path without state could be done by navigate, but keep simple
    }
  }, [location])
  const navigate = useNavigate()
  const { login } = useAuth()

  const lottieAnimations = [
    '/User Profile.json',
    '/Startup and teamwork concept web banner.json',
    '/Company employees sharing thoughts and ideas.json'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((p) => ({ ...p, [name]: value }))
    if (error) setError('')
    // clear field specific error when user types
    if (fieldErrors[name]) setFieldErrors((p) => ({ ...p, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    // robustly prevent the browser from performing a native form submit which may reload the page
    e.preventDefault()
    e.stopPropagation()

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const { user } = await login(formData)
      console.log('Login success', user)
      // navigate to protected dashboard
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
      // Parse common API shapes and status codes to produce friendly messages
      const status = err?.response?.status
      const data = err?.response?.data

      let friendly = 'Login failed. Please check your credentials and try again.'

      if (status === 404) {
        friendly = 'Email not found. Please check the address or sign up for a new account.'
      } else if (status === 401) {
        friendly = 'Incorrect password. Please try again or use the reset password option.'
      } else if (status === 400) {
        // generic bad request
        friendly = (data && data.detail) ? String(data.detail) : 'Invalid request. Please check your input.'
      } else if (status === 422) {
        // validation errors array from FastAPI
        if (data && Array.isArray(data.detail)) {
          friendly = data.detail.map((d) => d.msg || d.message || JSON.stringify(d)).join(' ')
        } else if (data && data.detail) {
          friendly = String(data.detail)
        }
      } else if (data && data.detail) {
        friendly = String(data.detail)
      }

      setError(friendly)
      // derive small inline field hints from common prefixes using regex
      const emailNotFound = /email not found/i.test(friendly)
      const incorrectPassword = /incorrect password/i.test(friendly)
      if (emailNotFound) {
        setFieldErrors({ email: 'Incorrect email' })
      } else if (incorrectPassword) {
        setFieldErrors({ password: 'Incorrect password' })
      } else {
        setFieldErrors({})
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <motion.div 
        initial={{ opacity: 0, x: -50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.6 }} 
        style={{ 
          width: '50%', 
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          position: 'relative' 
        }}
      >
        <Suspense fallback={<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>Loading…</div>}>
          <LottieCarousel animations={lottieAnimations} autoPlay interval={5000} />
        </Suspense>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.6 }} 
        style={{ 
          width: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '2rem', 
          background: '#f9fafb' 
        }}
      >
        <div style={{ width: '100%', maxWidth: '450px' }}>
          <motion.div 
            initial={{ y: -20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2, duration: 0.5 }} 
            style={{ textAlign: 'center', marginBottom: '2rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <h1 style={{ 
                fontSize: '3rem', 
                fontWeight: 900,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
                margin: 0
              }}>
                Socialize U
              </h1>
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>Welcome Back</h1>
            <p style={{ color: '#6b7280', fontSize: '1rem' }}>Sign in to Socialize U</p>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.3, duration: 0.5 }} 
            style={{ 
              background: 'white', 
              borderRadius: '16px', 
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)', 
              padding: '2rem' 
            }}
          >
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, textAlign: 'center', marginBottom: '0.5rem', color: '#111827' }}>Sign In</h2>
            <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '2rem', fontSize: '0.875rem' }}>Enter your credentials to access your account</p>

            {info && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                style={{ 
                  background: '#ecffef', 
                  border: '1px solid #bbf7d0', 
                  borderRadius: '8px', 
                  padding: '0.75rem', 
                  marginBottom: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  color: '#065f46' 
                }}
              >
                <span style={{ fontSize: '0.875rem' }}>{info}</span>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                style={{ 
                  background: '#fef2f2', 
                  border: '1px solid #fecaca', 
                  borderRadius: '8px', 
                  padding: '0.75rem', 
                  marginBottom: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  color: '#dc2626' 
                }}
              >
                <AlertCircle size={18} />
                <span style={{ fontSize: '0.875rem' }}>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label htmlFor="email" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    value={formData.email} 
                    onChange={handleChange} 
                    disabled={isSubmitting} 
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem 1rem 0.75rem 2.75rem', 
                      border: '1px solid #d1d5db', 
                      borderRadius: '8px', 
                      fontSize: '1rem', 
                      outline: 'none', 
                      transition: 'all 0.2s', 
                      boxSizing: 'border-box' 
                    }} 
                    onFocus={(e) => (e.target.style.borderColor = '#7c3aed')} 
                    onBlur={(e) => (e.target.style.borderColor = '#d1d5db')} 
                  />
                </div>
                {fieldErrors.email && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.5rem' }} role="alert">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input 
                    id="password" 
                    name="password" 
                    type="password" 
                    placeholder="Enter your password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    disabled={isSubmitting} 
                    style={{ 
                      width: '100%', 
                      padding: '0.75rem 1rem 0.75rem 2.75rem', 
                      border: '1px solid #d1d5db', 
                      borderRadius: '8px', 
                      fontSize: '1rem', 
                      outline: 'none', 
                      transition: 'all 0.2s', 
                      boxSizing: 'border-box' 
                    }} 
                    onFocus={(e) => (e.target.style.borderColor = '#7c3aed')} 
                    onBlur={(e) => (e.target.style.borderColor = '#d1d5db')} 
                  />
                </div>
                {/* Field-specific inline error (password) — show only the specific hint, main error is shown in the top banner */}
                {fieldErrors.password && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.5rem' }} role="alert">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <motion.button 
                type="submit" 
                disabled={isSubmitting} 
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }} 
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }} 
                style={{ 
                  width: '100%', 
                  padding: '0.875rem', 
                  background: isSubmitting ? '#9ca3af' : 'linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontSize: '1rem', 
                  fontWeight: 600, 
                  cursor: isSubmitting ? 'not-allowed' : 'pointer', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem', 
                  transition: 'all 0.2s' 
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </motion.button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
              <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                Don't have an account?{' '}
                <a href="/register" style={{ color: '#7c3aed', fontWeight: 600, textDecoration: 'none' }}>Sign up</a>
              </p>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: 8 }}>
                <a href="/forgot-password" style={{ color: '#7c3aed', fontWeight: 600, textDecoration: 'none' }}>Forgot password?</a>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default Login