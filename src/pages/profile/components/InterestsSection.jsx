import React from 'react';
import { Heart } from 'lucide-react';

const InterestsSection = ({ interests }) => {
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
        <Heart className="w-5 h-5" style={{ color: 'var(--ig-pink)' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Interests</h3>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {interests.map((interest, index) => (
          <span
            key={index}
            style={{
              padding: '8px 16px',
              backgroundColor: 'var(--ig-hover)',
              color: 'var(--ig-text-primary)',
              border: '1px solid var(--ig-border)',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-blue)';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.borderColor = 'var(--ig-blue)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
              e.currentTarget.style.color = 'var(--ig-text-primary)';
              e.currentTarget.style.borderColor = 'var(--ig-border)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {interest}
          </span>
        ))}
      </div>
    </div>
  );
};

export default InterestsSection;
