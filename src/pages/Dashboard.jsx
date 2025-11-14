import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LefSidebar from '../components/LefSidebar'
import CategoryBar from '../components/CategoryBar'
import CreatePost from './social-updates/components/CreatePost'
import PostCard from './social-updates/components/PostCard'
import TrendingWidget from './social-updates/components/TrendingWidget'
import SuggestedUsers from './social-updates/components/SuggestedUsers'
import { samplePosts } from './social-updates/data/samplePosts'
import authService from '../services/authService'
import { useAuth } from '../contexts/AuthContext'
import { Home } from 'lucide-react'

const Dashboard = () => {
  const navigate = useNavigate()
  const { user: authUser } = useAuth()
  const [user, setUser] = useState(authService.getUser())
  const [loading, setLoading] = useState(false)
  const [posts] = useState(samplePosts)

  useEffect(() => {
    let mounted = true
    const loadProfile = async () => {
      setLoading(true)
      try {
        const fresh = await authService.getProfile()
        if (mounted) setUser(fresh)
        authService.trackActivity('page_view', { page: '/dashboard', user_id: fresh?.id })
      } catch (err) {
        // fallback already set from local storage
      } finally {
        if (mounted) setLoading(false)
      }
    }
    loadProfile()
    return () => { mounted = false }
  }, [])

  return (
    <div className="instagram-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <LefSidebar />
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed */}
        <main className="center-feed">
          <div style={{ width: '100%', maxWidth: '630px' }}>
            {/* Header */}
            <div style={{ marginBottom: '20px', padding: '20px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <Home className="w-8 h-8" style={{ color: 'var(--ig-blue)' }} />
                <h1 style={{ fontSize: '32px', fontWeight: 700, margin: 0 }}>
                  Home
                </h1>
              </div>
              <p style={{ fontSize: '16px', color: 'var(--ig-text-secondary)', margin: 0 }}>
                Welcome back, {user?.full_name || 'Friend'}! 👋
              </p>
            </div>

            {/* Category Bar */}
            <div style={{ marginLeft: '-40px', marginRight: '-40px', marginBottom: '20px' }}>
              <CategoryBar />
            </div>

            {/* Create Post */}
            <CreatePost 
              userAvatar={authUser?.avatar || user?.avatar || '👤'} 
              userName={user?.full_name || 'You'} 
            />

            {/* Posts Feed */}
            <div>
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="right-sidebar">
          <div style={{ padding: '0 20px' }}>
            <TrendingWidget />
            <SuggestedUsers />
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Dashboard