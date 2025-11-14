import React from 'react';
import { TrendingUp, Hash } from 'lucide-react';

const trendingTopics = [
  { tag: 'CommunityCleanup', posts: '2.4K posts' },
  { tag: 'YogaMorning', posts: '1.8K posts' },
  { tag: 'GardenFresh', posts: '1.2K posts' },
  { tag: 'SafetyFirst', posts: '956 posts' },
  { tag: 'LocalEvents', posts: '742 posts' }
];

const TrendingWidget = () => {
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
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <TrendingUp className="w-5 h-5" style={{ color: 'var(--ig-blue)' }} />
        <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
          Trending Topics
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {trendingTopics.map((topic, index) => (
          <div 
            key={index}
            style={{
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Hash className="w-4 h-4" style={{ color: 'var(--ig-blue)' }} />
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ig-text-primary)' }}>
                {topic.tag}
              </span>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', paddingLeft: '24px' }}>
              {topic.posts}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingWidget;
