import React from 'react';
import { Award } from 'lucide-react';

const BadgesSection = ({ badges }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '20px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <Award className="w-5 h-5" style={{ color: 'var(--ig-blue)' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Achievements</h3>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '16px'
        }}
      >
        {badges.map((badge) => (
          <div
            key={badge.id}
            style={{
              backgroundColor: 'var(--ig-hover)',
              border: `2px solid ${badge.color}33`,
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = badge.color;
              e.currentTarget.style.boxShadow = `0 8px 16px ${badge.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = `${badge.color}33`;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>{badge.icon}</div>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: badge.color
              }}
            >
              {badge.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BadgesSection;
