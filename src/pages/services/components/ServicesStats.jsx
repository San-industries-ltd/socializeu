import React from 'react';

const ServicesStats = ({ stats, loading }) => {
  return (
    <div style={{
      backgroundColor: 'var(--ig-primary)',
      border: '1px solid var(--ig-border)',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '20px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Services Availability</h3>
        <span style={{ fontSize: '14px', color: 'var(--ig-text-secondary)' }}>Live status</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        <div style={{
          padding: '16px',
          backgroundColor: 'rgba(0, 149, 246, 0.1)',
          borderRadius: '8px',
          border: '1px solid var(--ig-blue)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--ig-green)'
            }} />
            <span style={{ fontSize: '14px', fontWeight: 600 }}>Open</span>
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-blue)' }}>
            {loading ? '...' : stats.totalOpen}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>services available</div>
        </div>
        <div style={{
          padding: '16px',
          backgroundColor: 'rgba(255, 48, 64, 0.1)',
          borderRadius: '8px',
          border: '1px solid var(--ig-red)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--ig-red)'
            }} />
            <span style={{ fontSize: '14px', fontWeight: 600 }}>Closed</span>
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ig-red)' }}>
            {loading ? '...' : stats.totalClosed}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>temporarily unavailable</div>
        </div>
      </div>
    </div>
  );
};

export default ServicesStats;
