import React, { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GlassmorphicToast = ({ message, category, onClose }) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleNavigate = () => {
    if (category?.path) {
      navigate(category.path);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        transform: isVisible ? 'translateX(0)' : 'translateX(400px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        minWidth: '320px',
        maxWidth: '420px'
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: category?.color 
              ? `linear-gradient(90deg, ${category.color}, ${category.color}dd)` 
              : 'linear-gradient(90deg, #667eea, #764ba2)'
          }}
        />

        {/* Close Button */}
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(0, 0, 0, 0.05)',
            border: 'none',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.05)';
          }}
        >
          <X className="w-4 h-4" style={{ color: '#666' }} />
        </button>

        {/* Content */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '8px' }}>
          {/* Icon */}
          {category?.icon && (
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${category.color}22, ${category.color}11)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                flexShrink: 0
              }}
            >
              {category.icon}
            </div>
          )}

          {/* Text Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <CheckCircle 
                className="w-5 h-5" 
                style={{ 
                  color: category?.color || '#667eea',
                  flexShrink: 0
                }} 
              />
              <h4
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  margin: 0
                }}
              >
                {message}
              </h4>
            </div>
            {category && (
              <p
                style={{
                  fontSize: '13px',
                  color: '#666',
                  margin: '4px 0 12px 0',
                  lineHeight: 1.4
                }}
              >
                {category.description}
              </p>
            )}
            {category?.path && (
              <button
                onClick={handleNavigate}
                style={{
                  background: category.color || '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                }}
              >
                Go to {category.title}
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'rgba(0, 0, 0, 0.05)',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              height: '100%',
              background: category?.color || '#667eea',
              animation: 'progress 3s linear',
              transformOrigin: 'left'
            }}
          />
        </div>

        <style>
          {`
            @keyframes progress {
              from { transform: scaleX(1); }
              to { transform: scaleX(0); }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default GlassmorphicToast;
