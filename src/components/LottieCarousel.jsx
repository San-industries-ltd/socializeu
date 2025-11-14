import React, { useEffect, useState } from 'react'
import Lottie from 'lottie-react'

const LottieCarousel = ({ animations, autoPlay = true, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loadedAnimations, setLoadedAnimations] = useState([])

  useEffect(() => {
    let mounted = true
    const loadAnimations = async () => {
      try {
        const loadedAnims = await Promise.all(
          animations.map(async (animPath) => {
            const res = await fetch(animPath)
            if (!res.ok) throw new Error(`Failed to load ${animPath}`)
            return await res.json()
          })
        )
        if (mounted) setLoadedAnimations(loadedAnims)
      } catch (err) {
        console.error('Error loading animations:', err)
      }
    }

    if (animations && animations.length > 0) {
      loadAnimations()
    }

    return () => { mounted = false }
  }, [animations])

  useEffect(() => {
    if (!autoPlay || loadedAnimations.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex((p) => (p + 1) % loadedAnimations.length)
    }, interval)
    return () => clearInterval(timer)
  }, [autoPlay, interval, loadedAnimations.length])

  const goToSlide = (index) => setCurrentIndex(index)

  if (!loadedAnimations || loadedAnimations.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'rgba(255,255,255,0.8)' }}>
        Loading animations...
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '500px' }}>
        <div style={{ width: '100%', height: '100%', maxHeight: '400px' }}>
          <Lottie animationData={loadedAnimations[currentIndex]} loop={true} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '20px 0', position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)' }}>
        {loadedAnimations.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            style={{
              width: idx === currentIndex ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: idx === currentIndex ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.5)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default LottieCarousel