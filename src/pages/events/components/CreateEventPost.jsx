import React from 'react';
import { Camera, FileText } from 'lucide-react';

const CreateEventPost = ({ onCreateClick }) => {
  return (
    <div style={{
      backgroundColor: 'var(--ig-primary)',
      border: '1px solid var(--ig-border)',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '20px'
    }}>
      <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Create Event Post</h3>
      
      <div style={{ marginBottom: '16px' }}>
        <textarea
          placeholder="Share details about your event..."
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px',
            border: '1px solid var(--ig-border)',
            borderRadius: '8px',
            backgroundColor: 'var(--ig-primary)',
            fontSize: '14px',
            fontFamily: 'inherit',
            resize: 'vertical'
          }}
        />
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        marginBottom: '16px',
        paddingBottom: '16px',
        borderBottom: '1px solid var(--ig-border)'
      }}>
        <button style={{
          flex: 1,
          padding: '10px',
          border: '1px solid var(--ig-border)',
          borderRadius: '8px',
          backgroundColor: 'var(--ig-hover)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          fontSize: '13px',
          color: 'var(--ig-text-primary)'
        }}>
          <Camera className="w-4 h-4" />
          Photo
        </button>
        <button style={{
          flex: 1,
          padding: '10px',
          border: '1px solid var(--ig-border)',
          borderRadius: '8px',
          backgroundColor: 'var(--ig-hover)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          fontSize: '13px',
          color: 'var(--ig-text-primary)'
        }}>
          <FileText className="w-4 h-4" />
          Details
        </button>
      </div>

      <button 
        onClick={onCreateClick}
        className="btn-instagram"
        style={{ 
          width: '100%', 
          fontSize: '14px', 
          padding: '12px',
          backgroundColor: 'var(--ig-blue)',
          color: 'white',
          border: 'none',
          fontWeight: '600'
        }}
      >
        Post Event
      </button>

      <div style={{ 
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid var(--ig-border)',
        fontSize: '12px',
        color: 'var(--ig-text-secondary)',
        textAlign: 'center'
      }}>
        Share event updates with your community
      </div>
    </div>
  );
};

export default CreateEventPost;
