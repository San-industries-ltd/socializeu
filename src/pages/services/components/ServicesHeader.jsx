import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServicesHeader = ({ onCreateClick }) => {
  const navigate = useNavigate();

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      backgroundColor: 'var(--ig-primary)',
      borderBottom: '1px solid var(--ig-border)',
      zIndex: 100,
      padding: '16px 20px',
      marginLeft: '-40px',
      marginRight: '-40px',
      marginBottom: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={() => navigate('/dashboard')}
          style={{
            background: 'none',
            border: 'none',
            padding: '8px',
            cursor: 'pointer',
            borderRadius: '50%',
            backgroundColor: 'var(--ig-hover)'
          }}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>Services</h1>
          <p style={{ fontSize: '14px', color: 'var(--ig-text-secondary)', margin: 0 }}>
            Find and offer services in your community
          </p>
        </div>
        <button 
          onClick={onCreateClick}
          className="btn-instagram"
          style={{ 
            fontSize: '14px', 
            padding: '10px 20px',
            backgroundColor: 'var(--ig-blue)',
            color: 'white',
            border: 'none'
          }}
        >
          List Your Service
        </button>
      </div>
    </div>
  );
};

export default ServicesHeader;
