import React, { useState } from 'react';
import { ImagePlus, FileText, Heart } from 'lucide-react';

const CreateCampaignPost = () => {
  const [postContent, setPostContent] = useState('');

  const handlePost = () => {
    if (postContent.trim()) {
      console.log('Posting campaign:', postContent);
      setPostContent('');
      // API call would go here
    }
  };

  return (
    <div 
      className="right-sidebar-section" 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px'
      }}
    >
      <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>
        Create Campaign Update
      </h3>
      
      <textarea
        value={postContent}
        onChange={(e) => setPostContent(e.target.value)}
        placeholder="Share updates about your campaign..."
        style={{
          width: '100%',
          minHeight: '100px',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid var(--ig-border)',
          backgroundColor: 'var(--ig-primary)',
          color: 'var(--ig-text-primary)',
          fontSize: '14px',
          resize: 'vertical',
          fontFamily: 'inherit',
          marginBottom: '12px'
        }}
      />
      
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '12px'
      }}>
        <button 
          className="btn-instagram-secondary"
          style={{
            flex: 1,
            fontSize: '12px',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <ImagePlus className="w-4 h-4" />
          Photo
        </button>
        <button 
          className="btn-instagram-secondary"
          style={{
            flex: 1,
            fontSize: '12px',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <FileText className="w-4 h-4" />
          Details
        </button>
      </div>
      
      <button 
        className="btn-instagram"
        onClick={handlePost}
        disabled={!postContent.trim()}
        style={{
          width: '100%',
          fontSize: '14px',
          padding: '10px',
          backgroundColor: postContent.trim() ? 'var(--ig-pink)' : 'var(--ig-hover)',
          color: postContent.trim() ? 'white' : 'var(--ig-text-secondary)',
          border: 'none',
          cursor: postContent.trim() ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontWeight: 600
        }}
      >
        <Heart className="w-4 h-4" />
        Post Update
      </button>
    </div>
  );
};

export default CreateCampaignPost;
