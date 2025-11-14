import React from 'react';
import { MapPin, Star } from 'lucide-react';

const ParkingSpotCard = ({ spot, isSample = false }) => {
  const location = spot.location || {};
  const pricing = spot.pricing || {};
  const locality = location.locality || '';
  const area = location.area || '';
  const region = location.region || '';
  const district = location.district || '';
  const state = location.state || '';
  const country = location.country || '';
  const hourlyRate = pricing.hourly_rate || 0;
  const totalSpots = spot.total_spots || 0;
  const availableSpots = spot.available_spots || 0;
  const rating = spot.rating || 0;

  if (isSample) {
    return (
      <div 
        style={{
          backgroundColor: 'var(--ig-primary)',
          border: '2px solid var(--ig-blue)',
          borderRadius: '16px',
          overflow: 'hidden',
          marginBottom: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(0, 149, 246, 0.15)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 149, 246, 0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 149, 246, 0.15)';
        }}
      >
        {/* Image Section */}
        <div style={{ 
          width: '100%', 
          height: '200px', 
          backgroundColor: 'var(--ig-hover)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <img 
            src={spot.image} 
            alt={`${locality} parking`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--ig-blue)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
          }}>
            Featured
          </div>
        </div>

        {/* Content Section */}
        <div style={{ padding: '20px' }}>
          {/* Location Hierarchy */}
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ 
              fontSize: '18px', 
              fontWeight: 700, 
              marginBottom: '8px',
              color: 'var(--ig-text-primary)'
            }}>
              {locality}
            </h4>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              fontSize: '13px',
              color: 'var(--ig-text-secondary)',
              marginBottom: '6px',
              flexWrap: 'wrap'
            }}>
              <MapPin className="w-3 h-3" style={{ color: 'var(--ig-blue)' }} />
              <span>{area}</span>
              <span>•</span>
              <span>{region}</span>
            </div>
            <div style={{ 
              fontSize: '12px',
              color: 'var(--ig-text-secondary)',
              fontStyle: 'italic'
            }}>
              {district}, {state}, {country}
            </div>
          </div>

          {/* Description */}
          <p style={{
            fontSize: '13px',
            color: 'var(--ig-text-secondary)',
            marginBottom: '16px',
            lineHeight: 1.5
          }}>
            {spot.description}
          </p>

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
              <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{rating.toFixed(1)}</span>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>
              <span style={{ fontWeight: 600, color: 'var(--ig-text-primary)' }}>{totalSpots}</span> total slots
            </div>
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--ig-green)',
              backgroundColor: 'rgba(0, 200, 0, 0.15)',
              padding: '4px 10px',
              borderRadius: '12px'
            }}>
              {availableSpots} available
            </span>
          </div>

          {/* Price and Action */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ 
                fontSize: '24px', 
                fontWeight: 700, 
                color: 'var(--ig-blue)',
                lineHeight: 1
              }}>
                ₹{hourlyRate}
              </div>
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--ig-text-secondary)',
                marginTop: '2px'
              }}>
                per hour
              </div>
            </div>
            <button 
              className="btn-instagram"
              style={{ 
                fontSize: '14px', 
                padding: '12px 24px',
                fontWeight: 700,
                borderRadius: '10px',
                backgroundColor: 'var(--ig-blue)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 149, 246, 0.3)'
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Regular API spot card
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
        e.currentTarget.style.borderColor = 'var(--ig-blue)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--ig-border)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
            {locality}, {area}
          </h4>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginBottom: '6px' }}>
            {region} • {district}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
            <span style={{ fontSize: '14px', fontWeight: 500 }}>{rating.toFixed(1)}</span>
            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginLeft: '8px' }}>
              {totalSpots} total spots
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ig-blue)' }}>
            ₹{hourlyRate}/hour
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
            per hour
          </div>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin className="w-4 h-4" style={{ color: 'var(--ig-text-secondary)' }} />
            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
              {spot.description || '5 min walk from main entrance'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            color: availableSpots > 5 ? 'var(--ig-green)' : availableSpots > 0 ? '#FFB800' : 'var(--ig-red)',
            backgroundColor: availableSpots > 5 ? 'rgba(0, 200, 0, 0.1)' : availableSpots > 0 ? 'rgba(255, 184, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
            padding: '4px 8px',
            borderRadius: '12px'
          }}>
            {availableSpots > 0 ? `${availableSpots} available` : 'Full'}
          </span>
          <button 
            className="btn-instagram"
            style={{ 
              fontSize: '12px', 
              padding: '8px 16px',
              backgroundColor: availableSpots === 0 ? 'var(--ig-text-secondary)' : 'var(--ig-blue)',
              color: 'white',
              border: 'none',
              cursor: availableSpots === 0 ? 'not-allowed' : 'pointer'
            }}
            disabled={availableSpots === 0}
          >
            {availableSpots > 0 ? 'Book Now' : 'Waitlist'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParkingSpotCard;
