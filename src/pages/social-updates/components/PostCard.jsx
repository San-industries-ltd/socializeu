import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, CheckCircle } from 'lucide-react';

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(post.liked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [saved, setSaved] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  // Generate gradient background for image posts
  const gradients = {
    'gradient-1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'gradient-2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'gradient-3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  };

  return (
    <div 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        marginBottom: '20px',
        overflow: 'hidden',
        transition: 'all 0.2s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div 
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}
          >
            {post.author.avatar}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: 600, fontSize: '15px' }}>{post.author.name}</span>
              {post.author.verified && (
                <CheckCircle 
                  className="w-4 h-4" 
                  style={{ color: 'var(--ig-blue)', fill: 'var(--ig-blue)' }} 
                />
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ig-text-secondary)' }}>
              <span>{post.author.username}</span>
              <span>•</span>
              <span>{post.timestamp}</span>
            </div>
          </div>
        </div>
        <button 
          style={{
            background: 'none',
            border: 'none',
            padding: '8px',
            cursor: 'pointer',
            borderRadius: '50%',
            transition: 'background 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--ig-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <MoreHorizontal className="w-5 h-5" style={{ color: 'var(--ig-text-secondary)' }} />
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '0 20px 16px' }}>
        <p style={{ fontSize: '15px', lineHeight: 1.5, margin: 0, color: 'var(--ig-text-primary)' }}>
          {post.content}
        </p>
      </div>

      {/* Image (if exists) */}
      {post.image && (
        <div 
          style={{
            width: '100%',
            height: '300px',
            background: gradients[post.image] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            marginBottom: '12px'
          }}
        >
          🌟
        </div>
      )}

      {/* Category Tag */}
      <div style={{ padding: '0 20px 12px' }}>
        <span 
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            backgroundColor: 'rgba(0, 149, 246, 0.1)',
            color: 'var(--ig-blue)',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 600
          }}
        >
          {post.category}
        </span>
      </div>

      {/* Actions */}
      <div style={{ padding: '12px 20px', borderTop: '1px solid var(--ig-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            {/* Like */}
            <button 
              onClick={handleLike}
              style={{
                background: 'none',
                border: 'none',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: liked ? 'var(--ig-red)' : 'var(--ig-text-secondary)',
                transition: 'all 0.2s ease'
              }}
            >
              <Heart 
                className="w-5 h-5" 
                style={{ fill: liked ? 'currentColor' : 'none' }}
              />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{likesCount}</span>
            </button>

            {/* Comment */}
            <button 
              style={{
                background: 'none',
                border: 'none',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--ig-text-secondary)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ig-blue)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--ig-text-secondary)'}
            >
              <MessageCircle className="w-5 h-5" />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{post.comments}</span>
            </button>

            {/* Share */}
            <button 
              style={{
                background: 'none',
                border: 'none',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--ig-text-secondary)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ig-green)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--ig-text-secondary)'}
            >
              <Share2 className="w-5 h-5" />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{post.shares}</span>
            </button>
          </div>

          {/* Bookmark */}
          <button 
            onClick={handleSave}
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              cursor: 'pointer',
              color: saved ? 'var(--ig-blue)' : 'var(--ig-text-secondary)',
              transition: 'all 0.2s ease'
            }}
          >
            <Bookmark 
              className="w-5 h-5" 
              style={{ fill: saved ? 'currentColor' : 'none' }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
