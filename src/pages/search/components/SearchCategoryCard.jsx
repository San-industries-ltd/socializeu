import React from 'react';
import { ArrowRight } from 'lucide-react';

const SearchCategoryCard = ({ category, onClick }) => {
  return (
    <div
      onClick={() => onClick(category)}
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        e.currentTarget.style.borderColor = category.color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--ig-border)';
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          background: `linear-gradient(135deg, ${category.color}22, ${category.color}11)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          flexShrink: 0,
          border: `2px solid ${category.color}33`
        }}
      >
        {category.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 600,
            color: 'var(--ig-text-primary)',
            marginBottom: '4px'
          }}
        >
          {category.title}
        </h3>
        <p
          style={{
            fontSize: '13px',
            color: 'var(--ig-text-secondary)',
            margin: 0
          }}
        >
          {category.description}
        </p>
      </div>

      {/* Arrow */}
      <ArrowRight
        className="w-5 h-5"
        style={{
          color: category.color,
          flexShrink: 0,
          transition: 'transform 0.3s ease'
        }}
      />
    </div>
  );
};

export default SearchCategoryCard;
