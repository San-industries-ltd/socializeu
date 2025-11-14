import React from 'react';
import { MapPin, Star, Clock, Calendar } from 'lucide-react';

const ServiceCard = ({ service, isSample = false }) => {
  const location = service.location || {};
  const pricing = service.pricing || {};
  const availability = service.availability || {};
  const locality = location.locality || '';
  const area = location.area || '';
  const region = location.region || '';
  const district = location.district || '';
  const state = location.state || '';
  const country = location.country || '';
  const startingPrice = pricing.starting_price || 0;
  const priceType = pricing.price_type || 'per service';
  const rating = service.rating || 0;
  const totalBookings = service.total_bookings || 0;
  const status = service.status || 'closed';
  const days = availability.days || 'N/A';
  const timings = availability.timings || 'N/A';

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
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          <div style={{
            fontSize: '64px',
            opacity: 0.3
          }}>
            {service.category === 'Electronics' ? '📱' :
             service.category === 'House Care' ? '🏠' :
             service.category === 'Nursery' ? '🌿' :
             service.category === 'Health' ? '⚕️' :
             service.category === 'Tuition' ? '📚' :
             service.category === 'Parcels' ? '📦' : '🔧'}
          </div>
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
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: status === 'open' ? 'rgba(76, 217, 100, 0.95)' : 'rgba(255, 48, 64, 0.95)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 700,
            color: 'white',
            textTransform: 'uppercase'
          }}>
            {status}
          </div>
        </div>

        {/* Content Section */}
        <div style={{ padding: '20px' }}>
          {/* Category Badge */}
          <div style={{
            display: 'inline-block',
            backgroundColor: 'rgba(0, 149, 246, 0.1)',
            color: 'var(--ig-blue)',
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '11px',
            fontWeight: 700,
            marginBottom: '12px',
            textTransform: 'uppercase'
          }}>
            {service.category}
          </div>

          {/* Service Name & Provider */}
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ 
              fontSize: '18px', 
              fontWeight: 700, 
              marginBottom: '6px',
              color: 'var(--ig-text-primary)'
            }}>
              {service.service_name}
            </h4>
            <div style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--ig-blue)',
              marginBottom: '8px'
            }}>
              by {service.provider_name}
            </div>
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
            {service.description}
          </p>

          {/* Services Offered */}
          {service.services_offered && service.services_offered.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '6px'
              }}>
                {service.services_offered.map((offered, idx) => (
                  <span key={idx} style={{
                    fontSize: '11px',
                    backgroundColor: 'var(--ig-hover)',
                    color: 'var(--ig-text-primary)',
                    padding: '4px 8px',
                    borderRadius: '8px',
                    border: '1px solid var(--ig-border)'
                  }}>
                    {offered}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Availability Info */}
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--ig-border)',
            fontSize: '13px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--ig-text-secondary)' }}>
              <Calendar className="w-4 h-4" />
              <span>{days}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--ig-text-secondary)' }}>
              <Clock className="w-4 h-4" />
              <span>{timings}</span>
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
              <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{rating.toFixed(1)}</span>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--ig-text-secondary)' }}>
              <span style={{ fontWeight: 600, color: 'var(--ig-text-primary)' }}>{totalBookings}</span> bookings
            </div>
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
                ₹{startingPrice}
              </div>
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--ig-text-secondary)',
                marginTop: '2px'
              }}>
                {priceType}
              </div>
            </div>
            <button 
              className="btn-instagram"
              style={{ 
                fontSize: '14px', 
                padding: '12px 24px',
                fontWeight: 700,
                borderRadius: '10px',
                backgroundColor: status === 'open' ? 'var(--ig-blue)' : 'var(--ig-text-secondary)',
                color: 'white',
                border: 'none',
                cursor: status === 'open' ? 'pointer' : 'not-allowed',
                boxShadow: status === 'open' ? '0 4px 12px rgba(0, 149, 246, 0.3)' : 'none'
              }}
              disabled={status !== 'open'}
            >
              {status === 'open' ? 'Book Now' : 'Closed'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Regular API service card (similar structure but simpler)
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
        <div style={{ flex: 1 }}>
          <div style={{
            display: 'inline-block',
            backgroundColor: 'rgba(0, 149, 246, 0.1)',
            color: 'var(--ig-blue)',
            padding: '3px 8px',
            borderRadius: '10px',
            fontSize: '10px',
            fontWeight: 700,
            marginBottom: '8px',
            textTransform: 'uppercase'
          }}>
            {service.category}
          </div>
          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
            {service.service_name}
          </h4>
          <div style={{ fontSize: '13px', color: 'var(--ig-blue)', fontWeight: 600, marginBottom: '6px' }}>
            by {service.provider_name}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)', marginBottom: '6px' }}>
            {area} • {region}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star className="w-4 h-4" style={{ color: '#FFD700', fill: '#FFD700' }} />
              <span style={{ fontSize: '14px', fontWeight: 500 }}>{rating.toFixed(1)}</span>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
              {totalBookings} bookings
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ig-blue)' }}>
            ₹{startingPrice}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--ig-text-secondary)' }}>
            {priceType}
          </div>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
        <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar className="w-3 h-3" />
            <span>{days}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock className="w-3 h-3" />
            <span>{timings}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 600,
            color: status === 'open' ? 'var(--ig-green)' : 'var(--ig-red)',
            backgroundColor: status === 'open' ? 'rgba(0, 200, 0, 0.1)' : 'rgba(255, 48, 64, 0.1)',
            padding: '4px 8px',
            borderRadius: '12px',
            textTransform: 'uppercase'
          }}>
            {status}
          </span>
          <button 
            className="btn-instagram"
            style={{ 
              fontSize: '12px', 
              padding: '8px 16px',
              backgroundColor: status === 'open' ? 'var(--ig-blue)' : 'var(--ig-text-secondary)',
              color: 'white',
              border: 'none',
              cursor: status === 'open' ? 'pointer' : 'not-allowed'
            }}
            disabled={status !== 'open'}
          >
            {status === 'open' ? 'Book Now' : 'Closed'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
