import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(category.path)}
      style={{
        background: category.color,
        borderRadius: '20px',
        padding: '28px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '180px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
      }}
    >
      {/* Background Pattern */}
      <div 
        style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '120%',
          height: '120%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div 
          style={{
            fontSize: '48px',
            marginBottom: '12px',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
          }}
        >
          {category.icon}
        </div>
        <h3 
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: 'white',
            marginBottom: '6px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          {category.title}
        </h3>
        <p 
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '12px',
            textShadow: '0 1px 2px rgba(0,0,0,0.1)'
          }}
        >
          {category.description}
        </p>
      </div>

      {/* Footer */}
      <div 
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <span 
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: 'rgba(255,255,255,0.95)',
            backgroundColor: 'rgba(255,255,255,0.2)',
            padding: '4px 10px',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)'
          }}
        >
          {category.stats}
        </span>
        <ArrowRight 
          className="w-5 h-5" 
          style={{ 
            color: 'white',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
          }} 
        />
      </div>
    </div>
  );
};

export default CategoryCard;
