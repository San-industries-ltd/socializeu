import React from 'react';
import { Plus, Edit } from 'lucide-react';

const UserServices = ({ services, loading, isAuthenticated, onCreateClick }) => {
  return (
    <div style={{
      backgroundColor: 'var(--ig-primary)',
      border: '1px solid var(--ig-border)',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Your Services</h3>
        <button 
          onClick={onCreateClick}
          style={{
            background: 'none',
            border: 'none',
            padding: '6px',
            cursor: 'pointer',
            borderRadius: '50%',
            backgroundColor: 'var(--ig-hover)'
          }}
        >
          <Plus className="w-4 h-4" style={{ color: 'var(--ig-blue)' }} />
        </button>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
            Loading your services...
          </div>
        ) : !isAuthenticated ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
            Please login to see your services
          </div>
        ) : services.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--ig-text-secondary)', fontSize: '13px' }}>
            You haven't listed any services yet
          </div>
        ) : (
          services.map((service) => {
            const location = service.location || {};
            return (
              <div 
                key={service.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--ig-border)',
                  marginBottom: '8px'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px' }}>
                    {service.service_name || 'N/A'}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--ig-text-secondary)' }}>
                    {location.area || 'N/A'} • {service.total_bookings || 0} bookings
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: service.status === 'open' ? 'var(--ig-green)' : service.status === 'under_review' ? '#FFB800' : 'var(--ig-text-secondary)',
                    backgroundColor: service.status === 'open' ? 'rgba(0, 200, 0, 0.1)' : service.status === 'under_review' ? 'rgba(255, 184, 0, 0.1)' : 'var(--ig-hover)',
                    padding: '3px 6px',
                    borderRadius: '6px',
                    textTransform: 'capitalize'
                  }}>
                    {service.status || 'closed'}
                  </span>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '4px',
                      cursor: 'pointer',
                      color: 'var(--ig-text-secondary)'
                    }}
                  >
                    <Edit className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <button 
        onClick={onCreateClick}
        className="btn-instagram"
        style={{ 
          width: '100%', 
          fontSize: '13px', 
          padding: '10px',
          backgroundColor: 'var(--ig-blue)',
          color: 'white',
          border: 'none',
          fontWeight: '600'
        }}
      >
        List New Service
      </button>
    </div>
  );
};

export default UserServices;
