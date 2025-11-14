import React, { useState, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react'
const LottieCarousel = React.lazy(() => import('../components/LottieCarousel'))
import authService from '../services/authService'
import { useNavigate } from 'react-router-dom'

const passwordRegex = /^(?=.*[A-Za-z]).{7,}$/

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', new_password: '', confirmPassword: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const lottieAnimations = [
    '/User Profile.json',
    '/Startup and teamwork concept web banner.json',
    '/Company employees sharing thoughts and ideas.json'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((p) => ({ ...p, [name]: value }))
    if (error) setError('')
    if (fieldErrors[name]) setFieldErrors((p) => ({ ...p, [name]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!formData.email.trim()) errs.email = 'Email is required'
    if (!formData.new_password) errs.new_password = 'New password is required'
    else if (!passwordRegex.test(formData.new_password)) errs.new_password = 'Password must be at least 7 characters with at least one letter'
    if (!formData.confirmPassword) errs.confirmPassword = 'Please confirm your new password'
    else if (formData.new_password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!validate()) {
      setError('Please fix the errors below')
      return
    }
    setIsSubmitting(true)
    setError('')
    try {
      await authService.changePassword(formData.email, formData.new_password)
      // redirect to login with info
      navigate('/login', { state: { email: formData.email, info: 'Password successfully reset. Please sign in.' } })
    } catch (err) {
      console.error(err)
      const status = err?.response?.status
      const data = err?.response?.data
      let friendly = 'Password reset failed. Please try again.'
      if (status === 404) {
        friendly = 'No account found with this email address. Please check your email or sign up for a new account.'
        setFieldErrors({ email: 'Email not registered' })
      } else if (status === 401) {
        friendly = 'Unauthorized request.'
      } else if (status === 422) {
        // Validation errors from FastAPI
        if (data && Array.isArray(data.detail)) {
          friendly = data.detail.map((d) => d.msg || d.message || JSON.stringify(d)).join('. ')
        } else if (data && data.detail) {
          friendly = String(data.detail)
        }
      } else if (data && data.detail) {
        friendly = String(data.detail)
      }
      setError(friendly)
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
            style={{ textAlign: 'center', marginBottom: '1rem' }}
          >
            <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Forgot Password</h1>
            <p style={{ color: '#6b7280', marginTop: 8 }}>We will update your password — then sign in with the new password.</p>
          </motion.div>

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
                    fontSize: '1rem' 
                  }} 
                />
              </div>
              {fieldErrors.email && (<p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.email}</p>)}
            </div>

            <div>
              <label htmlFor="new_password" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>New Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input 
                  id="new_password" 
                  name="new_password" 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Enter new password" 
                  value={formData.new_password} 
                  onChange={handleChange} 
                  disabled={isSubmitting} 
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 3rem 0.75rem 2.75rem', 
                    border: '1px solid #d1d5db', 
                    borderRadius: '8px', 
                    fontSize: '1rem' 
                  }} 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ 
                    position: 'absolute', 
                    right: '12px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    color: '#9ca3af', 
                    padding: 0, 
                    display: 'flex', 
                    alignItems: 'center' 
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldErrors.new_password && (<p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.new_password}</p>)}
            </div>

            <div>
              <label htmlFor="confirmPassword" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>Confirm New Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  type={showConfirmPassword ? 'text' : 'password'} 
                  placeholder="Confirm new password" 
                  value={formData.confirmPassword} 
                  onChange={handleChange} 
                  disabled={isSubmitting} 
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem 3rem 0.75rem 2.75rem', 
                    border: '1px solid #d1d5db', 
                    borderRadius: '8px', 
                    fontSize: '1rem' 
                  }} 
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ 
                    position: 'absolute', 
                    right: '12px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    background: 'none', 
                    border: 'none', 
                    cursor: 'pointer', 
                    color: '#9ca3af', 
                    padding: 0, 
                    display: 'flex', 
                    alignItems: 'center' 
                  }}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (<p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{fieldErrors.confirmPassword}</p>)}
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
                gap: '0.5rem' 
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                  Resetting...
                </>
              ) : (
                'Reset Password'
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default ForgotPassword