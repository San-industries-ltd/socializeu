import React from 'react';
import { User, Settings, RefreshCw, LogOut, ChevronDown, Menu } from 'lucide-react';

const HeaderBar = ({ isAuthenticated, showProfileMenu, setShowProfileMenu, showMobileSidebar, setShowMobileSidebar, onLogout }) => {
  if (!isAuthenticated) return null;
  
  return (
    <header className="mobile-header">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowMobileSidebar(!showMobileSidebar)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold" style={{ 
          background: 'var(--ig-gradient)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Socialize U
        </h1>
      </div>
      
      <div className="relative">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="avatar">
            <div className="avatar-inner">
              <User className="w-4 h-4" />
            </div>
          </div>
          <ChevronDown className="w-4 h-4" />
        </button>
        
        {showProfileMenu && (
          <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50">
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <Settings className="w-5 h-5" />
              <span className="text-sm">Account Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-5 h-5" />
              <span className="text-sm">Switch Account</span>
            </button>
            <hr className="border-gray-200" />
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-center px-4 py-3 hover:bg-red-50 transition-colors"
              style={{ color: '#ed4956' }}
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderBar;
