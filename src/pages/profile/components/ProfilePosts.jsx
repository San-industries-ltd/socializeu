import React, { useState } from 'react';
import { Grid, List, Heart, MessageCircle, Share2 } from 'lucide-react';

const gradients = {
  'gradient-1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'gradient-2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'gradient-3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
};

const ProfilePosts = ({ posts }) => {
  const [view, setView] = useState('grid'); // 'grid' or 'list'

  return (
    <div
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '24px'
      }}
    >
      {/* Header with View Toggle */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--ig-border)'
        }}
      >
        <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Posts</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setView('grid')}
            style={{
              padding: '8px 12px',
              backgroundColor: view === 'grid' ? 'var(--ig-blue)' : 'var(--ig-hover)',
              color: view === 'grid' ? 'white' : 'var(--ig-text-secondary)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('list')}
            style={{
              padding: '8px 12px',
              backgroundColor: view === 'list' ? 'var(--ig-blue)' : 'var(--ig-hover)',
              color: view === 'list' ? 'white' : 'var(--ig-text-secondary)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      {view === 'grid' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '16px'
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                aspectRatio: '1',
                background: post.image ? gradients[post.image] : 'var(--ig-hover)',
                borderRadius: '12px',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {post.image && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '48px'
                  }}
                >
                  ✨
                </div>
              )}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0, 0, 0, 0.4)',
                  opacity: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  transition: 'opacity 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = 1;
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Heart className="w-4 h-4" />
                  {post.likes}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MessageCircle className="w-4 h-4" />
                  {post.comments}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Posts List */}
      {view === 'list' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                backgroundColor: 'var(--ig-hover)',
                border: '1px solid var(--ig-border)',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ig-primary)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  backgroundColor: 'rgba(0, 149, 246, 0.1)',
                  color: 'var(--ig-blue)',
                  borderRadius: '12px',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}
              >
                {post.category}
              </div>
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--ig-text-primary)',
                  marginBottom: '12px',
                  lineHeight: 1.5
                }}
              >
                {post.content}
              </p>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '13px',
                  color: 'var(--ig-text-secondary)'
                }}
              >
                <span>{post.timestamp}</span>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Heart className="w-4 h-4" />
                    {post.likes}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MessageCircle className="w-4 h-4" />
                    {post.comments}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Share2 className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePosts;
