import React, { useState } from 'react'
import HeaderBar from './components/HeaderBar'
import LefSidebar from './components/LefSidebar'
import CenterFeed from './components/CenterFeed'
import RightSidebar from './components/RightSidebar'
import { useAuth } from './contexts/AuthContext'

const App = () => {
  const { isAuthenticated, logout } = useAuth()
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showMobileSidebar, setShowMobileSidebar] = useState(false)

  if (!isAuthenticated) {
    return null; // This will be handled by the routing
  }

  return (
    <div className="instagram-layout">
      {/* Mobile Header */}
      <HeaderBar 
        isAuthenticated={isAuthenticated}
        showProfileMenu={showProfileMenu}
        setShowProfileMenu={setShowProfileMenu}
        showMobileSidebar={showMobileSidebar}
        setShowMobileSidebar={setShowMobileSidebar}
        onLogout={() => logout()}
      />

      {/* Left Sidebar */}
      <aside className={`left-sidebar ${showMobileSidebar ? 'open' : ''}`}>
        <LefSidebar onClose={() => setShowMobileSidebar(false)} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="main-content">
        {/* Center Feed */}
        <main className="center-feed">
          <CenterFeed isAuthenticated={isAuthenticated} />
        </main>

        {/* Right Sidebar - Only on large screens when authenticated */}
        <aside className="right-sidebar">
          <RightSidebar isAuthenticated={isAuthenticated} />
        </aside>
      </div>
    </div>
  )
}

export default App