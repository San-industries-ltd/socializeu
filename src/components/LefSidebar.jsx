import React from 'react'
import { Home, Search, Compass, MessageSquare, Heart, PlusSquare, User, X, LogOut } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'

const NavItem = ({ icon: Icon, label, onClick, badge, isActive = false }) => (
  <button 
    onClick={onClick} 
    className={`nav-item ${isActive ? 'active' : ''}`}
  >
    <Icon className="w-6 h-6" />
    <span>{label}</span>
    {badge && <span className="badge">{badge}</span>}
  </button>
)

const LefSidebar = ({ onClose }) => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    toast((t) => (
      <div style={{ 
        display: 'flex', 
        alignItems: 'flex-start', 
        gap: '16px',
        padding: '8px'
      }}>
        {/* Icon with gradient background */}
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
        }}>
          👋
        </div>
        
        {/* Content */}
        <div style={{ flex: 1 }}>
          <div style={{ 
            fontSize: '16px', 
            fontWeight: 700, 
            color: '#1a1a1a',
            marginBottom: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            Logout Confirmation
            <span style={{ fontSize: '14px' }}>✨</span>
          </div>
          <p style={{ 
            fontSize: '14px', 
            color: '#666',
            margin: '0 0 16px 0',
            lineHeight: 1.5
          }}>
            Are you sure you want to logout? We'll miss you! 😊
          </p>
          
          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                // Show success toast
                toast.success('See you soon! 👋', {
                  duration: 2000,
                  style: {
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: 600,
                    padding: '16px 24px',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)'
                  },
                  iconTheme: {
                    primary: 'white',
                    secondary: '#667eea'
                  }
                });
                setTimeout(() => {
                  logout();
                  navigate('/login');
                }, 500);
              }}
              style={{
                flex: 1,
                padding: '10px 20px',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(239, 68, 68, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
              }}
            >
              Yes, Logout
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              style={{
                flex: 1,
                padding: '10px 20px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    ), {
      duration: 0,
      style: {
        minWidth: '420px',
        maxWidth: '480px',
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5)'
      },
    });
  };

  const navigationItems = [
    { icon: Home, label: 'Home', onClick: () => navigate('/dashboard'), isActive: location.pathname === '/dashboard' },
    { icon: Search, label: 'Search', onClick: () => navigate('/search'), isActive: location.pathname === '/search' },
    { icon: Compass, label: 'Explore', onClick: () => navigate('/explore'), isActive: location.pathname === '/explore' },
    // { icon: MessageSquare, label: 'Messages', onClick: () => navigate('/messages'), badge: 4, isActive: location.pathname === '/messages' },
    // { icon: Heart, label: 'Support', onClick: () => navigate('/support'), badge: 2, isActive: location.pathname === '/support' },
    // { icon: PlusSquare, label: 'Communities', onClick: () => navigate('/communities'), isActive: location.pathname === '/communities' },
    { icon: User, label: 'Profile', onClick: () => navigate('/profile'), isActive: location.pathname === '/profile' },
  ]

  return (
    <>
      {/* Brand Header */}
      <div className="nav-brand">
        <div className="flex items-center justify-between">
          <h1>Socialize U</h1>
          {onClose && (
            <button onClick={onClose} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="nav-menu">
        {navigationItems.map((item, index) => (
          <NavItem 
            key={index} 
            icon={item.icon} 
            label={item.label} 
            onClick={item.onClick}
            badge={item.badge}
            isActive={item.isActive}
          />
        ))}
      </nav>

      {/* User Profile Section */}
      <div className="sidebar-profile">
        {isAuthenticated ? (
          <div className="profile-info">
            <div className="avatar">
              <div className="avatar-inner">
                {(user?.full_name || user?.email || 'U')[0].toUpperCase()}
              </div>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{user?.full_name || user?.email}</div>
              <div className="text-xs" style={{ color: 'var(--ig-text-secondary)' }}>Premium Member</div>
            </div>
            <button 
              onClick={handleLogout} 
              className="logout-button"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#dc2626'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#ef4444'}
            >
              <LogOut className="w-3 h-3" />
              Logout
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <button onClick={() => navigate('/login')} className="w-full btn-instagram">
              Sign in
            </button>
            <button onClick={() => navigate('/register')} className="w-full btn-secondary">
              Create account
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default LefSidebar
