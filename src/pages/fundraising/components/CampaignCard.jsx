import React from 'react';
import { MapPin, Heart, Users, TrendingUp } from 'lucide-react';

const CampaignCard = ({ campaign, isSample = false }) => {
  const location = campaign.location || {};
  const area = location.area || '';
  const region = location.region || '';
  const goalAmount = campaign.goal_amount || 0;
  const raisedAmount = campaign.raised_amount || 0;
  const supporters = campaign.supporters || 0;
  const daysLeft = campaign.days_left || 0;
  const percentageRaised = goalAmount > 0 ? Math.round((raisedAmount / goalAmount) * 100) : 0;

  if (isSample) {
    return (
      <div 
        style={{
          backgroundColor: 'var(--ig-primary)',
          border: '2px solid var(--ig-pink)',
          borderRadius: '16px',
          overflow: 'hidden',
          marginBottom: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(228, 64, 95, 0.15)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(228, 64, 95, 0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(228, 64, 95, 0.15)';
        }}
      >
        {/* Image Section */}
        <div style={{ 
          width: '100%', 
          height: '200px', 
          background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--ig-pink)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
          }}>
            Featured
          </div>
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--ig-pink)',
            textTransform: 'uppercase'
          }}>
            {campaign.category}
          </div>
        </div>

        {/* Content Section */}
        <div style={{ padding: '20px' }}>
          {/* Title & Organizer */}
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ 
              fontSize: '18px', 
              fontWeight: 700, 
              marginBottom: '6px',
              color: 'var(--ig-text-primary)'
            }}>
              {campaign.title}
            </h4>
            <div style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--ig-pink)',
              marginBottom: '8px'
            }}>
              by {campaign.organizer}
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              fontSize: '13px',
              color: 'var(--ig-text-secondary)'
            }}>
              <MapPin className="w-3 h-3" style={{ color: 'var(--ig-pink)' }} />
              <span>{area} • {region}</span>
            </div>
          </div>

          {/* Description */}
          <p style={{
            fontSize: '13px',
            color: 'var(--ig-text-secondary)',
            marginBottom: '16px',
            lineHeight: 1.5
          }}>
            {campaign.description}
          </p>

          {/* Progress Bar */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{
              width: '100%',
              height: '8px',
              backgroundColor: 'var(--ig-hover)',
              borderRadius: '4px',
              overflow: 'hidden',
              marginBottom: '8px'
            }}>
              <div style={{
                width: `${Math.min(percentageRaised, 100)}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--ig-pink) 0%, var(--ig-orange) 100%)',
                transition: 'width 0.3s ease'
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
              <span style={{ fontWeight: 600, color: 'var(--ig-text-primary)' }}>
                ₹{raisedAmount.toLocaleString()} raised
              </span>
              <span style={{ color: 'var(--ig-text-secondary)' }}>
                {percentageRaised}% of ₹{goalAmount.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Stats Row */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            marginBottom: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--ig-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Users className="w-4 h-4" style={{ color: 'var(--ig-pink)' }} />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{supporters}</span>
              <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>supporters</span>
            </div>
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: daysLeft > 7 ? 'var(--ig-green)' : 'var(--ig-red)',
              backgroundColor: daysLeft > 7 ? 'rgba(0, 200, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
              padding: '4px 10px',
              borderRadius: '12px'
            }}>
              {daysLeft} days left
            </span>
          </div>

          {/* Action Button */}
          <button 
            className="btn-instagram"
            style={{ 
              width: '100%',
              fontSize: '14px', 
              padding: '12px 24px',
              fontWeight: 700,
              borderRadius: '10px',
              background: 'linear-gradient(90deg, var(--ig-pink) 0%, var(--ig-orange) 100%)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(228, 64, 95, 0.3)'
            }}
          >
            Donate Now
          </button>
        </div>
      </div>
    );
  }

  // Regular API campaign card
  return (
    <div 
      style={{
        backgroundColor: 'var(--ig-primary)',
        border: '1px solid var(--ig-border)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '16px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--ig-pink)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--ig-border)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <div style={{
          display: 'inline-block',
          backgroundColor: 'rgba(228, 64, 95, 0.1)',
          color: 'var(--ig-pink)',
          padding: '3px 8px',
          borderRadius: '10px',
          fontSize: '10px',
          fontWeight: 700,
          marginBottom: '8px',
          textTransform: 'uppercase'
        }}>
          {campaign.category}
        </div>
        <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
          {campaign.title}
        </h4>
        <div style={{ fontSize: '13px', color: 'var(--ig-pink)', fontWeight: 600, marginBottom: '8px' }}>
          by {campaign.organizer}
        </div>
        
        {/* Progress Bar */}
        <div style={{ marginBottom: '12px' }}>
          <div style={{
            width: '100%',
            height: '6px',
            backgroundColor: 'var(--ig-hover)',
            borderRadius: '3px',
            overflow: 'hidden',
            marginBottom: '6px'
          }}>
            <div style={{
              width: `${Math.min(percentageRaised, 100)}%`,
              height: '100%',
              backgroundColor: 'var(--ig-pink)',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
            <span style={{ fontWeight: 600, color: 'var(--ig-text-primary)' }}>
              ₹{raisedAmount.toLocaleString()}
            </span> of ₹{goalAmount.toLocaleString()} • {percentageRaised}%
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Users className="w-3 h-3" />
            <span>{supporters} supporters</span>
          </div>
          <span style={{
            fontSize: '11px',
            fontWeight: 600,
            color: daysLeft > 7 ? 'var(--ig-green)' : 'var(--ig-red)',
            backgroundColor: daysLeft > 7 ? 'rgba(0, 200, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
            padding: '3px 8px',
            borderRadius: '10px'
          }}>
            {daysLeft}d left
          </span>
        </div>
      </div>
      
      <button 
        className="btn-instagram"
        style={{ 
          width: '100%',
          fontSize: '12px', 
          padding: '10px',
          backgroundColor: 'var(--ig-pink)',
          color: 'white',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Donate Now
      </button>
    </div>
  );
};

export default CampaignCard;
