import React, { useState } from 'react';
import { ImagePlus, Video, Smile, Send } from 'lucide-react';

const CreatePost = ({ userAvatar = '👤', userName = 'You' }) => {
  const [postContent, setPostContent] = useState('');

  const handlePost = () => {
    if (postContent.trim()) {
      console.log('Posting:', postContent);
      setPostContent('');
      // API call would go here
    }
  };

  return (
    <div 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
      }}
    >
      {/* User Avatar & Input */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div 
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            flexShrink: 0
          }}
        >
          {userAvatar}
        </div>
        
        <textarea
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
          placeholder="What's happening in your community?"
          style={{
            flex: 1,
            minHeight: '80px',
            padding: '12px 16px',
            borderRadius: '12px',
            border: '1px solid var(--ig-border)',
            backgroundColor: 'var(--ig-hover)',
            color: 'var(--ig-text-primary)',
            fontSize: '15px',
            resize: 'vertical',
            fontFamily: 'inherit',
            outline: 'none',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--ig-blue)';
            e.target.style.backgroundColor = 'var(--ig-primary)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--ig-border)';
            e.target.style.backgroundColor = 'var(--ig-hover)';
          }}
        />
      </div>
      
      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn-instagram-secondary"
            style={{
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px',
              borderRadius: '10px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 149, 246, 0.1)';
              e.currentTarget.style.color = 'var(--ig-blue)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
              e.currentTarget.style.color = 'var(--ig-text-primary)';
            }}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Photo</span>
          </button>
          <button 
            className="btn-instagram-secondary"
            style={{
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px',
              borderRadius: '10px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 149, 246, 0.1)';
              e.currentTarget.style.color = 'var(--ig-blue)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
              e.currentTarget.style.color = 'var(--ig-text-primary)';
            }}
          >
            <Video className="w-4 h-4" />
            <span>Video</span>
          </button>
          <button 
            className="btn-instagram-secondary"
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 149, 246, 0.1)';
              e.currentTarget.style.color = 'var(--ig-blue)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
              e.currentTarget.style.color = 'var(--ig-text-primary)';
            }}
          >
            <Smile className="w-4 h-4" />
          </button>
        </div>
        
        <button 
          className="btn-instagram"
          onClick={handlePost}
          disabled={!postContent.trim()}
          style={{
            padding: '10px 24px',
            fontSize: '14px',
            fontWeight: 600,
            backgroundColor: postContent.trim() ? 'var(--ig-blue)' : 'var(--ig-hover)',
            color: postContent.trim() ? 'white' : 'var(--ig-text-secondary)',
            border: 'none',
            borderRadius: '10px',
            cursor: postContent.trim() ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            boxShadow: postContent.trim() ? '0 4px 12px rgba(0, 149, 246, 0.3)' : 'none'
          }}
        >
          <Send className="w-4 h-4" />
          Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
