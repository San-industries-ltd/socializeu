import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import axios from 'axios';

const mockMessages = [
  { id: 1, username: 'sarah.design', message: 'Thanks for the feedback on the design!', time: '2m', avatar: 'SD', unread: true, online: true },
  { id: 2, username: 'alex_codes', message: 'Did you see the new React update? 🚀', time: '1h', avatar: 'AC', unread: false, online: false },
  { id: 3, username: 'emma_photos', message: 'Love your recent post 😍', time: '3h', avatar: 'EP', unread: true, online: true },
  { id: 4, username: 'john_dev', message: 'Let\'s catch up soon!', time: '5h', avatar: 'JD', unread: false, online: false },
  { id: 5, username: 'maya_ux', message: 'Great work on that project 👏', time: '1d', avatar: 'MU', unread: false, online: true },
];

const RightSidebar = ({ isAuthenticated }) => {
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('cj_token');
        if (!token) return;

        const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const response = await axios.get(`${API_BASE}/auth/users`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'accept': 'application/json'
          }
        });

        if (response.data && Array.isArray(response.data)) {
          setSuggestedUsers(response.data);
        }
      } catch (error) {
        console.error('Error fetching users:', error);
        setSuggestedUsers([]);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchUsers();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <div className="right-sidebar-content">
      {/* User Profile Section */}
      <div className="sidebar-section">
        <div className="profile-info">
          <div className="avatar">
            <div className="avatar-inner">
              <User className="w-6 h-6" />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0 }}>informal_01</h3>
            <p style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', margin: 0 }}>Sanjay S</p>
          </div>
          <button className="see-all-btn" style={{ color: 'var(--ig-blue)' }}>
            Switch
          </button>
        </div>
      </div>

      {/* Messages Section */}
      <div className="sidebar-section">
        <div className="section-header">
          <h2 className="section-title">Messages</h2>
        </div>
        
        <div>
          {mockMessages.map((chat) => (
            <div key={chat.id} className="message-item">
              <div style={{ position: 'relative' }}>
                <div className="avatar" style={{ width: '48px', height: '48px' }}>
                  <div className="avatar-inner" style={{ fontSize: '14px' }}>
                    {chat.avatar}
                  </div>
                </div>
                {chat.online && (
                  <span style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '12px',
                    height: '12px',
                    backgroundColor: 'var(--ig-green)',
                    borderRadius: '50%',
                    border: '2px solid var(--ig-primary)'
                  }}></span>
                )}
                {chat.unread && (
                  <span style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    width: '16px',
                    height: '16px',
                    backgroundColor: 'var(--ig-red)',
                    borderRadius: '50%',
                    border: '2px solid var(--ig-primary)'
                  }}></span>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{chat.username}</h3>
                  <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', flexShrink: 0, marginLeft: '8px' }}>{chat.time}</span>
                </div>
                <p style={{
                  fontSize: '12px',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  color: chat.unread ? 'var(--ig-text-primary)' : 'var(--ig-text-secondary)',
                  fontWeight: chat.unread ? 500 : 400
                }}>
                  {chat.message}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <button style={{
          width: '100%',
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--ig-blue)',
          fontWeight: 600,
          marginTop: '12px',
          padding: '8px 0',
          border: 'none',
          background: 'none',
          cursor: 'pointer'
        }}>
          See All Messages
        </button>
      </div>

      {/* Suggested For You */}
      <div className="sidebar-section">
        <div className="section-header">
          <h2 className="section-title">Suggested for you</h2>
          <button className="see-all-btn">See All</button>
        </div>
        <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '8px' }}>
          {loading ? (
            <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', textAlign: 'center', padding: '20px 0' }}>Loading users...</p>
          ) : suggestedUsers.length === 0 ? (
            <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', textAlign: 'center', padding: '20px 0' }}>No users found</p>
          ) : (
            suggestedUsers.map((user, index) => {
              const fullName = user.full_name || user.email || 'Unknown User';
              const initials = fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
              
              return (
                <div key={user.user_id || user.id || index} className="suggestion-item">
                  <div className="avatar">
                    <div className="avatar-inner" style={{ fontSize: '12px' }}>
                      {initials}
                    </div>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 600, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fullName}</h3>
                  </div>
                  <button className="follow-btn">
                    Follow
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ paddingTop: '24px', borderTop: '1px solid var(--ig-border)' }}>
        <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', lineHeight: 1.4 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>About</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Help</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Press</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>API</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Jobs</a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Locations</a>
            <span>•</span>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Language</a>
          </div>
          <p style={{ margin: 0, fontWeight: 600 }}>© 2025 SOCIALIZE U FROM META</p>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
