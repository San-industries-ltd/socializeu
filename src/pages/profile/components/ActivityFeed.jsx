import React from 'react';
import { Activity } from 'lucide-react';

const ActivityFeed = ({ activities }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '20px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <Activity className="w-5 h-5" style={{ color: 'var(--ig-blue)' }} />
        <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>Recent Activity</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {activities.map((activity) => (
          <div
            key={activity.id}
            style={{
              display: 'flex',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(0, 149, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0
              }}
            >
              {activity.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--ig-text-primary)',
                  marginBottom: '4px'
                }}
              >
                {activity.title}
              </div>
              <div
                style={{
                  fontSize: '13px',
                  color: 'var(--ig-text-secondary)',
                  marginBottom: '4px'
                }}
              >
                {activity.description}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                {activity.timestamp}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
