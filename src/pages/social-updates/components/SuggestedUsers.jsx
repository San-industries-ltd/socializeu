import React from 'react';
import { UserPlus } from 'lucide-react';

const suggestedUsers = [
  { name: 'Vikram Singh', username: '@vikram_s', avatar: '👨‍💼', mutual: 12 },
  { name: 'Meera Nair', username: '@meera_n', avatar: '👩‍🏫', mutual: 8 },
  { name: 'Arjun Kumar', username: '@arjun_k', avatar: '👨‍🔬', mutual: 15 }
];

const SuggestedUsers = () => {
  return (
    <div 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '20px'
      }}
    >
      <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>
        Suggested For You
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {suggestedUsers.map((user, index) => (
          <div 
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
              <div 
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0
                }}
              >
                {user.avatar}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ig-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.name}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                  {user.mutual} mutual friends
                </div>
              </div>
            </div>
            <button 
              style={{
                padding: '6px 16px',
                fontSize: '13px',
                fontWeight: 600,
                backgroundColor: 'var(--ig-blue)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                flexShrink: 0,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1876d1';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ig-blue)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <UserPlus className="w-3 h-3" />
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestedUsers;
