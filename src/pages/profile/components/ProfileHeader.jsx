import React from 'react';
import { MapPin, Calendar, Mail, CheckCircle, Edit2, Settings } from 'lucide-react';

const ProfileHeader = ({ user, isOwnProfile = true }) => {
  return (
    <div style={{ marginBottom: '30px' }}>
      {/* Cover Image */}
      <div
        style={{
          width: '100%',
          height: '240px',
          background: user.cover_gradient,
          borderRadius: '20px',
          marginBottom: '-60px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Pattern Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2) 0%, transparent 60%)',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Profile Info Container */}
      <div
        style={{
          backgroundColor: 'var(--ig-primary)',
          border: '1px solid var(--ig-border)',
          borderRadius: '20px',
          padding: '80px 32px 32px',
          position: 'relative',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)'
        }}
      >
        {/* Avatar */}
        <div
          style={{
            position: 'absolute',
            top: '-60px',
            left: '32px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: user.cover_gradient,
            border: '6px solid var(--ig-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '56px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
          }}
        >
          {user.avatar}
        </div>

        {/* Action Buttons */}
        {isOwnProfile && (
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              display: 'flex',
              gap: '10px'
            }}
          >
            <button
              style={{
                padding: '10px 20px',
                backgroundColor: 'var(--ig-blue)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0, 149, 246, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 149, 246, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 149, 246, 0.3)';
              }}
            >
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </button>
            <button
              style={{
                padding: '10px 16px',
                backgroundColor: 'var(--ig-hover)',
                color: 'var(--ig-text-primary)',
                border: '1px solid var(--ig-border)',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ig-blue)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.borderColor = 'var(--ig-blue)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--ig-hover)';
                e.currentTarget.style.color = 'var(--ig-text-primary)';
                e.currentTarget.style.borderColor = 'var(--ig-border)';
              }}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* User Info */}
        <div style={{ marginTop: '8px' }}>
          {/* Name & Username */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>
              {user.full_name}
            </h1>
            {user.verified && (
              <CheckCircle
                className="w-6 h-6"
                style={{ color: 'var(--ig-blue)', fill: 'var(--ig-blue)' }}
              />
            )}
          </div>
          <p style={{ fontSize: '16px', color: 'var(--ig-text-secondary)', marginBottom: '16px' }}>
            {user.username}
          </p>

          {/* Bio */}
          <p
            style={{
              fontSize: '15px',
              color: 'var(--ig-text-primary)',
              lineHeight: 1.5,
              marginBottom: '20px',
              maxWidth: '600px'
            }}
          >
            {user.bio}
          </p>

          {/* Meta Info */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              fontSize: '14px',
              color: 'var(--ig-text-secondary)',
              marginBottom: '24px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar className="w-4 h-4" />
              <span>Joined {user.joined}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: 'flex',
              gap: '32px',
              paddingTop: '20px',
              borderTop: '1px solid var(--ig-border)'
            }}
          >
            <div style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ig-text-primary)' }}>
                {user.stats.posts.toLocaleString()}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>Posts</div>
            </div>
            <div style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ig-text-primary)' }}>
                {user.stats.followers.toLocaleString()}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>Followers</div>
            </div>
            <div style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ig-text-primary)' }}>
                {user.stats.following.toLocaleString()}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>Following</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
