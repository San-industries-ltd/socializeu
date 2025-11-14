import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const gradients = {
  'gradient-1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'gradient-2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'gradient-3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'gradient-4': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'gradient-5': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'gradient-6': 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
};

const typeColors = {
  event: '#f093fb',
  service: '#43e97b',
  fundraiser: '#4facfe',
  post: '#667eea'
};

const FeaturedCard = ({ content }) => {
  return (
    <div 
      style={{
        backgroundColor: 'var(--ig-primary)',
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: '1px solid var(--ig-border)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Image */}
      <div 
        style={{
          width: '100%',
          height: '200px',
          background: gradients[content.image] || gradients['gradient-1'],
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '48px'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: typeColors[content.type],
            color: 'white',
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'uppercase',
            backdropFilter: 'blur(10px)'
          }}
        >
          {content.type}
        </div>
        ✨
      </div>

      {/* Content */}
      <div style={{ padding: '16px' }}>
        <h4 
          style={{
            fontSize: '15px',
            fontWeight: 600,
            marginBottom: '8px',
            color: 'var(--ig-text-primary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {content.title}
        </h4>
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span 
            style={{
              fontSize: '13px',
              color: 'var(--ig-text-secondary)'
            }}
          >
            by {content.author}
          </span>
          <span 
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--ig-blue)'
            }}
          >
            {content.engagement}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCard;
